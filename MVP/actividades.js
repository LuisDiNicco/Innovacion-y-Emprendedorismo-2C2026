/* =========================================================
   Actividades, códigos y perfil del comercio.
   · Una sola ficha de actividad: crearla, proponerla, revisarla y mostrarla usa los mismos datos.
     Nada de lo que ve el estudiante se completa solo: si no se cargó, no aparece.
   · Códigos de 4 dígitos: uno por canje y uno por inscripción. Cada código se valida una sola vez.
   · Perfil del comercio: lo edita el comercio y lo ven los estudiantes y Bienestar.
   Se carga después de datos.js y antes de roles.js.
   ========================================================= */

/* ---------- la ficha ---------- */
const listOf = a => (a || []).join(', ');
/* mode: 'admin' (crear, editar o revisar), 'student' o 'shop' (proponer). x: datos ya cargados */
function actForm(x, mode) {
  const v = t => esc(unesc(t)), admin = mode === 'admin';
  const types = Object.entries(TYPES).map(([k, t]) => `<button type="button" class="chip${k === actType ? ' on' : ''}" data-ptype="${k}">${ic(k)}${t.label}</button>`).join('');
  const from = admin ? TODAY : TODAY + 1, day = x.day ?? TODAY + 1;
  const days = WEEK.filter(w => w.n >= from || w.n === day).map(w => `<option value="${w.n}"${day === w.n ? ' selected' : ''}>${dowFor(w.n)} ${dm(w.n)}</option>`).join('');
  const allies = Object.keys(SPONSORS).filter(n => (S.shopStatus[n] || 'active') === 'active' || n === x.sponsor);
  if (x.sponsor && !allies.includes(x.sponsor)) allies.push(x.sponsor);
  const f = (id, label, html) => `<label><span class="mono">${label}</span>${html}</label>`;
  const inp = (id, val, ph, extra = 'maxlength="90"') => `<input id="af-${id}" ${extra} placeholder="${ph}" value="${v(val)}">`;
  return `<div class="form">
    ${f('title', 'Título *', inp('title', x.title, 'Ej: Ronda de lectura al sol', 'maxlength="80"'))}
    <div class="q"><div class="mono">Tipo *</div><div class="chips">${types}</div></div>
    <div class="two">${f('day', 'Día *', `<select id="af-day">${days}</select>`)}${f('time', 'Hora *', `<input id="af-time" type="time" value="${x.time || '13:00'}">`)}</div>
    ${f('place', 'Lugar *', inp('place', x.place, 'Ej: Patio del Dto. de Humanidades'))}
    <div class="${admin ? 'three' : 'two'}">${f('mins', 'Duración (min) *', inp('mins', x.mins ?? '', '30', 'type="number" min="5" step="5"'))}${f('cap', 'Cupo *', inp('cap', x.cap ?? '', '20', 'type="number" min="1"'))}${admin ? f('pts', 'Puntos *', inp('pts', x.pts ?? '', '30', 'type="number" min="5" step="5"')) : ''}</div>
    ${f('org', 'Quién organiza *', inp('org', x.org, 'Ej: Centro de Estudiantes'))}
    ${f('text', 'De qué se trata *', `<textarea id="af-text" rows="3" placeholder="Qué se hace y cómo es">${v(x.text)}</textarea>`)}
    ${f('bring', 'Qué llevar, separado por comas', inp('bring', listOf(x.bring), 'Guantes, botella de agua', 'maxlength="160"'))}
    <div class="q"><div class="mono">Lo que genera la actividad</div></div>
    ${f('social', 'Aporte social', inp('social', x.social, 'Ej: Compartís un rato con gente de otras carreras', 'maxlength="140"'))}
    <div class="two">${f('yn', 'Resultado: cantidad', inp('yn', x.yieldN, 'Ej: 12', 'maxlength="12"'))}${f('yt', 'De qué', inp('yt', x.yieldT, 'Ej: plantines en la huerta', 'maxlength="110"'))}</div>
    ${f('support', 'Quién pone los insumos', inp('support', x.support, mode === 'shop' ? 'Ej: Tu comercio' : 'Ej: Extensión universitaria'))}
    ${admin ? f('sponsor', 'Comercio que apoya', `<select id="af-sponsor"><option value="">Ninguno</option>${allies.map(n => `<option value="${encodeURIComponent(n)}"${n === x.sponsor ? ' selected' : ''}>${n}</option>`).join('')}</select>`) : ''}
    ${mode === 'student' ? '' : f('sponsortxt', admin ? 'Qué aporta el comercio' : 'Qué aportás vos', inp('sponsortxt', x.sponsorTxt, 'Ej: Dona los plantines', 'maxlength="110"'))}
  </div>`;
}
/* lee y valida la ficha; si falta algo, lo marca y no sigue */
function readAct(mode) {
  const el = k => document.getElementById('af-' + k), val = k => (el(k)?.value || '').trim(), admin = mode === 'admin';
  const need = ['title', 'time', 'place', 'mins', 'cap', 'org', 'text', ...(admin ? ['pts'] : [])];
  const min = { mins: 5, cap: 1, pts: 5 }, missing = need.filter(k => !val(k) || (min[k] && !(+val(k) >= min[k])));
  need.forEach(k => el(k).classList.toggle('err', missing.includes(k)));
  const yn = val('yn'), yt = val('yt'), half = !!yn !== !!yt;
  ['yn', 'yt'].forEach(k => el(k).classList.toggle('err', half && !val(k)));
  if (missing.length || half) {
    const first = el(missing[0] || (yn ? 'yt' : 'yn')); first.focus({ preventScroll: true }); scrollInside(document.getElementById('sheet'), first);
    toast(`${ic('bell')} Completá los campos marcados`); return null;
  }
  const mins = Math.round(+val('mins'));
  return {
    title: esc(val('title')), type: actType, day: +val('day'), time: val('time'), place: esc(val('place')), mins, cap: Math.round(+val('cap')), long: mins >= 90,
    org: esc(val('org')), text: esc(val('text')), bring: val('bring').split(',').map(t => esc(t.trim())).filter(Boolean),
    social: esc(val('social')), yieldN: esc(yn), yieldT: esc(yt), support: esc(val('support')),
    ...(admin ? { pts: Math.round(+val('pts')), sponsor: decodeURIComponent(val('sponsor')) || undefined } : {}),
    ...(mode === 'student' ? {} : { sponsorTxt: esc(val('sponsortxt')) || undefined }),
  };
}
const impactName = t => ['soli', 'pares', 'desc'].includes(t) ? 'Comunidad' : 'Ambiental';
/* la misma ficha, para leer: es lo que ve quien revisa una propuesta */
function actInfo(x) {
  const rows = [['Duración', x.mins && durTxt(x.mins)], ['Cupo', x.cap && `${x.cap} lugares`], ['Organiza', x.org], ['Qué llevar', listOf(x.bring)], ['Social', x.social], [impactName(x.type), x.yieldN && `${x.yieldN} ${x.yieldT}`], ['Insumos', x.support]].filter(y => y[1]);
  return rows.length ? `<dl class="ainfo">${rows.map(([k, t]) => `<div><dt>${k}</dt><dd>${t}</dd></div>`).join('')}</dl>` : '';
}

/* ---------- crear y editar (Bienestar) ---------- */
function activitySheet(id) {
  const c = id ? byId(id) : null; actType = c ? c.type : 'fore';
  openSheet(`<h2>${c ? 'Editar actividad' : 'Crear actividad'}</h2>
    <p class="sub">${c ? 'Los cambios se ven al instante.' : 'Se publica al instante y les avisamos a los estudiantes.'}</p>
    ${actForm(c || { org: S.adminOrg }, 'admin')}
    <div style="height:18px"></div>
    <button class="btn" data-saveact="${c ? c.id : ''}">${c ? 'Guardar cambios' : 'Publicar actividad'}</button>
    ${c ? `<div style="height:10px"></div><button class="btn ghost danger" data-delact="${c.id}">Eliminar actividad</button>` : ''}`);
}
function putActivity(a) {
  const i = CH.findIndex(x => x.id === a.id);
  if (i >= 0) CH[i] = a; else CH.push(a);
  S.created = S.created.filter(x => x.id !== a.id).concat(a);
}
function saveActivity(id) {
  const prev = id ? byId(id) : null, x = readAct('admin'); if (!x) return;
  if (prev && x.cap < goingOf(prev)) { document.getElementById('af-cap').classList.add('err'); return toast(`${ic('people')} Ya hay ${goingOf(prev)} inscriptos: el cupo no puede ser menor`); }
  const a = { ...(prev || { id: 'a' + Date.now().toString(36), going: 0, isNew: true }), ...x, created: true, dow: dowFor(x.day) };
  /* la dirección y el Instagram salen del perfil del comercio; solo se conservan si el de siempre no tiene perfil */
  if (!prev || a.sponsor !== prev.sponsor || SPONSORS[a.sponsor]) a.sponsorWhere = a.sponsorIg = undefined;
  const when = `${a.dow} ${a.time} · ${a.place}`;
  if (!prev) notify('student', a.type, `Nueva actividad: ${a.title}`, when, ['detail', a.id]);
  else if (isJoined(a.id) && !isDone(a.id) && (prev.day !== a.day || prev.time !== a.time || prev.place !== a.place)) notify('student', 'bell', `Cambió una actividad tuya: ${a.title}`, when, ['detail', a.id]);
  if (a.sponsor === SHOP && prev?.sponsor !== SHOP) notify('shop', 'check', 'Figurás como comercio que apoya', a.title, ['detail', a.id]);
  putActivity(a); save(); closeSheet(); refresh();
  toast(prev ? `${ic('check')} Cambios guardados` : `${ic('bell')} Actividad publicada`);
}

/* ---------- proponer (estudiante o comercio) ---------- */
function proposalSheet(kind) {
  const shop = kind === 'shop'; actType = 'desc';
  openSheet(`<h2>${shop ? 'Proponer una actividad' : 'Proponé un desafío'}</h2>
    <p class="sub">Bienestar la revisa y define los puntos antes de publicarla.</p>
    ${actForm({ org: shop ? SHOP : `${S.name}, de ${S.carrera}` }, kind)}
    <div style="height:18px"></div><button class="btn" data-ra="sendprop" data-rid="${kind}">Enviar propuesta</button>`);
}
function sendProposal(kind) {
  const shop = kind === 'shop', x = readAct(kind); if (!x) return;
  S.proposals.unshift({ ...x, id: 'p' + Date.now().toString(36), uid: shop ? undefined : 'me', from: shop ? 'shop' : 'student', by: shop ? SHOP : `${esc(S.name)} · ${esc(S.carrera)}`, status: 'pending' });
  notify('admin', shop ? 'shop' : x.type, shop ? 'Nueva propuesta de comercio' : 'Nueva propuesta de estudiante', `${shop ? SHOP : esc(S.name)} · ${x.title}`, ['a_acts', null, 'pend']);
  if (shop) S.shTab = 'props';
  save(); closeSheet();
  if (shop) go('s_acts', null, { still: current.name === 's_acts' }); else if (current.name === 'list') refresh();
  toast(`${ic('check')} Propuesta enviada a Bienestar`);
}

/* ---------- revisar y publicar una propuesta ---------- */
function reviewSheet(id) {
  const p = S.proposals.find(x => x.id === id); if (!p || p.status !== 'pending') return;
  actType = p.type;
  openSheet(`<h2>Revisar propuesta</h2><p class="sub">La envió ${p.by}. Podés ajustarla. Así la van a ver los estudiantes.</p>
    ${actForm({ ...p, sponsor: p.from === 'shop' ? p.by : undefined }, 'admin')}
    <div style="height:18px"></div><button class="btn" data-ra="publishprop" data-rid="${p.id}">Aprobar y publicar</button>
    <div style="height:10px"></div><button class="btn ghost danger" data-ra="reject" data-rid="${p.id}" data-close>Rechazar</button>`);
}
function publishProposal(id) {
  const p = S.proposals.find(x => x.id === id); if (!p || p.status !== 'pending') return closeSheet();
  if (p.uid && S.userState[p.uid] === 'suspended') return toast(`${ic('bell')} La cuenta de quien la propuso está suspendida`);
  const x = readAct('admin'); if (!x) return;
  const a = { ...x, id: 'a' + Date.now().toString(36), created: true, isNew: true, going: 0, dow: dowFor(x.day) };
  putActivity(a); Object.assign(p, x, { status: 'approved', actId: a.id });
  if (p.by === SHOP) notify('shop', 'check', 'Publicamos tu actividad', a.title, ['detail', a.id]);
  notify('student', a.type, p.uid === 'me' ? `¡Publicamos tu propuesta: ${a.title}!` : `Nueva actividad: ${a.title}`, `${a.dow} ${a.time} · ${a.place}`, ['detail', a.id]);
  save(); closeSheet(); refresh(); toast(`${ic('bell')} Actividad publicada`);
}
/* un comercio se suma a una actividad que ya existe */
function approveSupport(p) {
  const c = byId(p.target);
  if (!c || c.sponsor) { p.status = 'rejected'; save(); refresh(); return toast(`${ic('bell')} ${c ? 'Esa actividad ya tiene un comercio que la apoya' : 'Esa actividad ya no existe'}`); }
  putActivity({ ...c, created: true, sponsor: p.by, sponsorTxt: p.sponsorTxt }); p.status = 'approved'; p.actId = c.id;
  if (p.by === SHOP) notify('shop', 'check', 'Ya apoyás una actividad', c.title, ['detail', c.id]);
  save(); refresh(); toast(`${ic('check')} ${p.by} ya aparece en la actividad`);
}
function offerSheet(id) {
  const c = byId(id); if (!c) return;
  openSheet(`<h2>Apoyar «${c.title}»</h2><p class="sub">Contale a Bienestar qué aportás. Los estudiantes lo ven en la actividad.</p>
    <div class="form"><label><span class="mono">Qué aportás *</span><input id="of-txt" maxlength="110" placeholder="Ej: Dono los plantines"></label></div>
    <div style="height:18px"></div><button class="btn" data-ra="sendoffer" data-rid="${c.id}">Enviar a Bienestar</button>`);
}
function sendOffer(id) {
  const c = byId(id), el = document.getElementById('of-txt'), t = (el?.value || '').trim(); if (!c) return closeSheet();
  if (!t) { el.classList.add('err'); el.focus({ preventScroll: true }); return toast(`${ic('gift')} Escribí qué aportás`); }
  S.proposals.unshift({ id: 'p' + Date.now().toString(36), from: 'shop', by: SHOP, kind: 'support', target: id, title: 'Quiere apoyar: ' + c.title, sponsorTxt: esc(t), status: 'pending' });
  notify('admin', 'gift', 'Un comercio quiere apoyar una actividad', `${SHOP} · ${c.title}`, ['a_acts', null, 'pend']);
  save(); closeSheet(); refresh(); toast(`${ic('check')} Ofrecimiento enviado a Bienestar`);
}

/* ========================= CÓDIGOS ========================= */
const CODE_MS = 10 * 60e3;                                  /* un código de canje dura 10 minutos */
function newCode() {
  const used = new Set([...Object.values(S.codes), ...Object.values(S.actCodes), ...S.validated]);
  for (;;) { const c = String(1000 + Math.floor(Math.random() * 9000)); if (!used.has(c)) return c; }
}
const codeEnds = id => (S.codeAt[id] || 0) + CODE_MS;
const codeLive = id => !!S.codes[id] && !S.validated.includes(S.codes[id]) && Date.now() < codeEnds(id);
const hhmm = t => { const d = new Date(t); return `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`; };
function issueCode(perkId) { S.codes[perkId] = newCode(); S.codeAt[perkId] = Date.now(); }
/* el código de asistencia se crea una vez por inscripción y queda guardado */
function actCode(id) {
  if (!S.actCodes[id]) { S.actCodes[id] = newCode(); save(); }
  return S.actCodes[id];
}
const codeTag = id => `<div class="acode" data-waitact="${id}"><span><b>Tu código de asistencia</b><small>Mostráselo a quien organiza</small></span><strong>${actCode(id)}</strong></div>`;

const codeBox = (title, text) => `<div class="shop-val"><div class="mono">${title}</div><p>${text}</p>
  <div class="sv-row"><input id="sh-code" inputmode="numeric" maxlength="4" placeholder="0000" aria-label="Código de 4 dígitos" autocomplete="off"><button class="btn" data-ra="validate">Validar</button></div></div>`;
/* lo que el comercio tiene por validar: sin mostrar los códigos, esos los tiene cada estudiante */
function waiting() {
  const p = shopPerk(), out = [];
  if (codeLive(p.id)) out.push(['gift', p.what, `Canje. El código vence a las ${hhmm(codeEnds(p.id))}`]);
  CH.filter(c => c.sponsor === SHOP && isJoined(c.id) && !isDone(c.id) && S.actCodes[c.id]).forEach(c => out.push([c.type, c.title, `Asistencia. ${c.dow} ${c.time}`]));
  return out;
}
/* historial: lo validado recién y los canjes de las últimas semanas, los mismos que cuenta el panel */
function redeemRows() {
  const p = shopPerk(), own = S.perks.includes(p.id) ? 1 : 0, rows = S.vals.filter(x => x.by === 'shop').map(x => [x.label, `Código ••${x.code.slice(2)}`, hhmm(x.at), new Date(x.at).toDateString() === new Date().toDateString()]);
  shopData().canjes.slice(0, 28).forEach((n, k) => { for (let i = k ? 0 : own; i < n; i++) { const now = new Date().getHours(), h = 9 + Math.floor(seeded(k * 9 + i) * 9); if (!k && h >= now) continue; rows.push(['Canje de beneficio', `Código ••${10 + Math.floor(seeded(k * 13 + i + 8) * 89)}`, `${dayName(k)} ${h}:${String(Math.floor(seeded(k * 5 + i + 3) * 6) * 10).padStart(2, '0')}`, !k]); } });
  return rows;
}
const validatedToday = () => redeemRows().filter(x => x[3]).length;   /* las mismas que se listan en Validar */
function validateCode() {
  const el = document.getElementById('sh-code'), v = (el?.value || '').replace(/\D/g, ''), shop = S.role === 'shop', say = t => toast(`${ic('bell')} ${t}`);
  if (v.length !== 4) return say('Ingresá los 4 dígitos del código');
  if (S.validated.includes(v)) return say('Ese código ya se usó');
  const pid = Object.keys(S.codes).find(k => S.codes[k] === v), aid = Object.keys(S.actCodes).find(k => S.actCodes[k] === v);
  const done = label => { S.validated.push(v); S.vals.unshift({ by: S.role, label, code: v, at: Date.now() }); save(); refresh(); };
  if (pid) {
    const perk = PERKS.find(x => x.id === pid);
    if (!shop || perk !== shopPerk()) return say('Ese código es de un canje en otro comercio');
    if (!codeLive(pid)) return say('Ese código venció. Pedile que genere otro');
    notify('student', 'check', '¡Canje validado!', `${perk.n} · ${perk.what}`, ['perks', perk.id]);
    notify('admin', 'check', 'Canje validado por el comercio', `${perk.n} · ${perk.what}`, ['a_shops']);
    done(perk.what);
    return toast(`${ic('check')} Código válido. Entregá: ${perk.what}`);
  }
  const c = aid && byId(aid);
  if (!c || !isJoined(aid)) return say('Ese código no existe');
  if (shop && c.sponsor !== SHOP) return say('Ese código es de una actividad que no apoyás');
  if (isDone(aid)) return say('Esa asistencia ya está registrada');
  S.done.push(aid); S.points += c.pts; S.earned = (S.earned ?? 0) + c.pts;
  notify('student', 'seal', '¡Asistencia validada!', `${c.title} · +${c.pts} pts`, ['detail', aid]);
  notify('admin', 'seal', shop ? 'Asistencia validada por el comercio' : 'Asistencia validada', c.title, ['detail', aid]);
  done(c.title);
  toast(`${ic('check')} Asistencia registrada: ${c.title}`);
}
/* en el celular: si alguien valida el código que está en pantalla, se actualiza solo */
function codeArrived() {
  if (openRedeem && sheetOpen() && document.querySelector('[data-waiting]') && S.validated.includes(S.codes[openRedeem])) return redeemSheet(openRedeem);
  const w = document.querySelector('#sheet.on [data-waitact]');
  if (w && isDone(w.dataset.waitact)) sealed(w.dataset.waitact);
}
/* la hoja del canje avisa cuando el código venció, aunque nadie toque nada */
setInterval(() => { const w = document.querySelector('#sheet.on [data-waiting]'); if (w && !codeLive(w.dataset.waiting)) redeemSheet(w.dataset.waiting); if (S.role === 'shop') paintBadges(); }, 15e3);
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'sh-code') { e.preventDefault(); validateCode(); } });

/* ========================= PERFIL DEL COMERCIO ========================= */
const SHOP0 = { ...SPONSORS['Vivero Las Talas'] };
function applyShopOver() {
  const p = shopPerk();
  Object.assign(SPONSORS[SHOP], SHOP0, S.shopOver || {});
  p.where = SPONSORS[SHOP].where; p.cat = SPONSORS[SHOP].cat;
}
function shopProfileSheet() {
  const sp = SPONSORS[SHOP], p = shopPerk(), v = t => esc(unesc(t));
  const f = (id, label, val, extra = 'maxlength="80"') => `<label><span class="mono">${label}</span><input id="sf-${id}" ${extra} value="${v(val)}"></label>`;
  openSheet(`<h2>Editar perfil del comercio</h2><p class="sub">Los cambios se ven al instante en la app de los estudiantes.</p>
    <div class="form">
      <label><span class="mono">Nombre</span><input value="${v(SHOP)}" disabled><small class="hint">Para cambiar el nombre, escribile a Bienestar.</small></label>
      ${f('cat', 'Rubro *', sp.cat, 'maxlength="30"')}${f('where', 'Dirección *', sp.where)}
      <div class="two">${f('hrs', 'Horario *', sp.hrs, 'maxlength="50"')}${f('ig', 'Instagram', '@' + sp.ig, 'maxlength="31"')}</div>
      <div class="q"><div class="mono">Tu beneficio</div></div>
      <div class="two">${f('what', 'Qué entregás *', p.what, 'maxlength="60"')}${f('cost', 'Puntos que cuesta *', p.cost, 'type="number" min="20" step="10"')}</div>
    </div>
    <div style="height:18px"></div><button class="btn" data-ra="saveshop">Guardar cambios</button>`);
}
function saveShop() {
  const el = k => document.getElementById('sf-' + k), val = k => el(k).value.trim();
  const bad = ['cat', 'where', 'hrs', 'what', 'cost'].filter(k => !val(k) || (k === 'cost' && !(+val(k) >= 20)));
  ['cat', 'where', 'hrs', 'what', 'cost'].forEach(k => el(k).classList.toggle('err', bad.includes(k)));
  if (bad.length) { el(bad[0]).focus({ preventScroll: true }); scrollInside(document.getElementById('sheet'), el(bad[0])); return toast(`${ic('bell')} ${bad[0] === 'cost' && val('cost') ? 'El mínimo es de 20 puntos' : 'Completá los campos marcados'}`); }
  /* se guarda solo lo que cambió: el resto sigue adaptándose a cada universidad */
  const changed = k => val(k) !== el(k).defaultValue.trim(), over = {}, p = shopPerk();
  ['cat', 'where', 'hrs'].filter(changed).forEach(k => { over[k] = esc(val(k)); });
  if (changed('ig')) over.ig = esc(val('ig').replace(/^@/, ''));
  const perk = changed('what') || changed('cost');
  if (perk) { S.perkOver[p.id] = { what: changed('what') ? esc(val('what')) : p.what, cost: Math.round(+val('cost')) }; applyPerkOver(); }
  if (Object.keys(over).length) { S.shopOver = { ...(S.shopOver || {}), ...over }; applyShopOver(); }
  if (perk) notify('student', 'gift', `${p.n} cambió su beneficio`, `${p.what} · ${p.cost} pts`, ['perks', p.id]);
  if (perk || Object.keys(over).length) notify('admin', 'shop', 'Un comercio actualizó su perfil', p.n, ['a_shops']);
  save(); closeSheet(); refresh(); toast(`${ic('check')} Perfil actualizado`);
}
