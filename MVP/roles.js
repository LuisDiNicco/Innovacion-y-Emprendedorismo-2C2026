/* =========================================================
   Una app, tres vistas.
   · Estudiante: la app de siempre (app.js).
   · Administrador: gestiona actividades, propuestas, usuarios y comercios.
   · Comercio: ve su publicidad, propone o se suma a actividades y canjea beneficios.
   Usa el estado y los componentes de app.js (mismo script global).
   ========================================================= */

const SHOP = 'Vivero Las Talas';                 /* el comercio de ejemplo del modo Comercio */
const shopPerk = () => PERKS.find(p => p.n === SHOP);
const shopLive = p => (S.shopStatus[p.n] || 'active') === 'active';
const dayLbl = n => dowFor(n) + ' ' + dnum(n);
const fmt = n => Number(n).toLocaleString('es-AR');
const sponsorLive = c => !c.sponsor || (S.shopStatus[c.sponsor] || 'active') === 'active';   /* un comercio pausado deja de aparecer */
const suspended = () => S.userState.me === 'suspended';
const goingOf = c => c.going + (isJoined(c.id) ? 1 : 0);                                      /* incluye tu propia inscripción */
const perkOf = n => PERKS.find(p => p.n === n);
const canjesOf = n => { const p = perkOf(n); if (!p) return 0; if (p.isNew) return S.perks.includes(p.id) ? 1 : 0; return 9 + (n.length * 7) % 31 + (p && S.perks.includes(p.id) ? 1 : 0); };   /* un solo número para admin y comercio */
const suspendedCount = () => Object.values(S.userState).filter(v => v === 'suspended').length;
const raCount = (arr, st) => arr.filter(p => p.status === st).length;

/* recompensa editada por el comercio */
function applyPerkOver() { Object.entries(S.perkOver || {}).forEach(([id, o]) => { const p = PERKS.find(x => x.id === id); if (p) Object.assign(p, o); }); }
applyPerkOver(); applyShopOver();

/* ---------- barra inferior según el rol ---------- */
const TB_STUDENT = tabbar.innerHTML;
const IC_P = {
  grid: '<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>',
  cal: '<path d="M4 6h16v14H4ZM4 10h16M8 3.5V7M16 3.5V7M8 14h2M14 14h2M8 17h2"/>',
  users: '<path d="M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM2.5 20c.6-3.5 3.2-5.5 6.5-5.5s5.9 2 6.5 5.5M16 4.2a3.4 3.4 0 0 1 0 6.6M18 14.8c2 .6 3.2 2.4 3.5 5.2"/>',
  shop: '<path d="M4 9 5.5 4h13L20 9M4 9v11h16V9M4 9h16M9 20v-6h6v6"/>',
  chart: '<path d="M4 20h16M7 20v-7M12 20V5M17 20v-10"/>',
  gift: '<path d="M4 10h16v10H4ZM3 7h18v3H3ZM12 7v13M12 7c-1.5-3-5-3.5-5-1.2C7 7 9.5 7 12 7Zm0 0c1.5-3 5-3.5 5-1.2C17 7 14.5 7 12 7Z"/>',
};
const tb = (tab, p, label) => `<button data-tab="${tab}"><svg viewBox="0 0 24 24">${IC_P[p]}</svg><span>${label}</span></button>`;
const TABS = {
  admin: [tb('a_home', 'grid', 'Resumen'), tb('a_stats', 'chart', 'Estadísticas'), tb('a_acts', 'cal', 'Actividades'), tb('a_users', 'users', 'Usuarios'), tb('a_shops', 'shop', 'Comercios')],
  shop: [tb('s_home', 'chart', 'Métricas'), tb('s_acts', 'cal', 'Actividades'), tb('s_redeem', 'gift', 'Validar')],
};
DEST.push('a_home', 'a_stats', 'a_acts', 'a_users', 'a_shops', 's_home', 's_acts', 's_redeem');
let tbRole = 'student';
function renderTabbar() {
  const role = S.role || 'student';
  if (role === tbRole) return;
  tbRole = role;
  tabbar.innerHTML = TABS[role] ? TABS[role].join('') : TB_STUDENT;
  tabbar.style.gridTemplateColumns = TABS[role] ? `repeat(${TABS[role].length},minmax(0,1fr))` : '';
}

function setRole(role, silent) {
  if (S.role === role && !silent) return;
  S.role = role; save(); trail.length = 0; closeSheet(); renderTabbar();
  if (silent) return;
  toast(role === 'admin' ? `${ic('build')} Vista de administración` : role === 'shop' ? `${ic('shop')} Vista de comercio` : `${ic('user')} Vista de estudiante`);
  go(role === 'student' ? (S.onboarded ? 'home' : 'welcome') : ROLE_HOME[role]);
}

/* ---------- piezas comunes ---------- */
const head = (eyebrow, title) => `<div class="page-h"><div class="eyebrow mono" ${r(0)}>${eyebrow}</div><h1 class="h-display" ${r(1)}>${title}</h1></div>`;
const segs = (opts, cur, act) => `<div class="seg pad" ${r(2)}><div style="grid-template-columns:repeat(${opts.length},1fr)">${opts.map(([k, l]) => `<button class="${k === cur ? 'on' : ''}" data-ra="${act}" data-rid="${k}">${l}</button>`).join('')}</div></div>`;
const trio = (arr, i) => `<div class="sec pad trio" ${r(i)}>${arr.map(([n, l]) => `<div><b data-count="${n}">0</b><span>${l}</span></div>`).join('')}</div>`;
const kpi = (n, l, sub) => `<div class="kpi2"><b>${n}</b><span>${l}</span>${sub ? `<small>${sub}</small>` : ''}</div>`;
const stPill = st => ({ active: ['Activo', 'ok'], pending: ['Pendiente', 'wait'], paused: ['Pausado', 'off'], suspended: ['Suspendido', 'off'], approved: ['Publicada', 'ok'], rejected: ['Rechazada', 'off'] }[st] || ['', '']);
const pill = st => { const [l, c] = stPill(st); return `<span class="stp ${c}">${l}</span>`; };
const actRow = (c, i, edit) => `<div class="ag-item${edit ? '' : ' wide'}" style="--c:${TYPES[c.type].c}" ${r(8 + Math.min(i, 8))}>
    <div class="ag-when"><b>${c.time}</b><span>${c.dow} ${dnum(c.day)}</span></div>
    <button class="ag-body" data-go="detail" data-p="${c.id}"><span class="mono">${TYPES[c.type].label} · ${durTxt(c.mins)}</span><b>${c.title}</b><small>${ic('people')}${goingOf(c)} de ${c.cap} inscriptos${isDone(c.id) ? ' · 1 sello nuevo' : ''}</small>${c.sponsor ? `<small>${ic('shop')}${c.sponsor}</small>` : ''}</button>
    ${edit ? `<button class="ag-act" data-editact="${c.id}" aria-label="Editar actividad">${ic('arrow')}</button>` : ''}
  </div>`;
const sortedCH = () => [...CH].sort((a, b) => a.day - b.day || a.time.localeCompare(b.time));

/* ========================= ADMINISTRADOR ========================= */
const USERS = [
  { id: 'u1', n: 'Mica Benítez', car: 'Humanidades', pts: 620, acts: 9 }, { id: 'u2', n: 'Tomás Rey', car: 'Informática', pts: 410, acts: 6 },
  { id: 'u3', n: 'Sofía Ferreyra', car: 'Nutrición', pts: 1040, acts: 17 }, { id: 'u4', n: 'Agustín Gómez', car: 'Ingeniería', pts: 150, acts: 3 },
  { id: 'u5', n: 'Pilar Vega', car: 'Derecho', pts: 530, acts: 8 }, { id: 'u6', n: 'Nico Iglesias', car: 'Económicas', pts: 95, acts: 2 },
];
/* sus asistencias y departamento son los mismos que cuentan las estadísticas */
const liveUsers = () => { const { people, acts } = getLog(), deps = U().deps.filter(x => x !== 'Otra'); return USERS.map((u, i) => ({ ...u, car: deps[people[i + 1].di], acts: acts[i + 1], pts: acts[i + 1] * 45 })); };
const lvlOf = pts => [...LEVELS].reverse().find(l => pts >= l[1])[0];
const shopNames = () => Object.keys(SPONSORS);

Object.assign(VIEWS, {
  a_home() {
    const pend = raCount(S.proposals, 'pending'), susp = suspendedCount();
    const activeShops = shopNames().filter(n => (S.shopStatus[n] || 'active') === 'active').length;
    const top = [...CH].sort((a, b) => goingOf(b) - goingOf(a)).slice(0, 3);
    return `${head('Panel de administración', 'Resumen')}
      <div class="duo-w top-w"><div class="sec pad" ${r(3)}><div class="me-card admin"><span class="photo">${esc(initials(S.adminName))}</span><span><b>${esc(S.adminName)}</b><small>Administrador · ${esc(S.adminOrg)}</small></span><button class="mono me-go" data-editadmin>Editar ${ic('arrow')}</button></div></div>
      ${trio([[1284 - susp, 'estudiantes activos'], [CH.length, 'actividades publicadas'], [activeShops, 'comercios aliados']], 4)}</div>
      <div class="sec pad" ${r(5)}>${pend
        ? `<button class="propose" data-ra="gopend">${ic('bell')}<span><b>${pend} ${pend === 1 ? 'propuesta espera' : 'propuestas esperan'} tu revisión</b><small>De estudiantes y comercios. Aprobá para publicarlas en Desafíos.</small></span></button>`
        : `<div class="privacy">${ic('check')}<p><b>Todo al día.</b> No hay propuestas pendientes.</p></div>`}</div>
      <div class="duo-w main-w"><div class="sec pad">${attCard()}</div><div class="sec"><div class="sec-h pad" ${r(6)}><h2>Últimos movimientos</h2><button class="link" data-bell>Ver todos</button></div>
        <div class="note-list pad" ${r(6)}>${notesOf('admin').slice(0, 4).map(noteRow).join('')}</div></div></div>
      <div class="sec"><div class="sec-h pad" ${r(7)}><h2>Más inscriptos</h2></div><div class="ag-list pad">${top.map((c, i) => actRow(c, i, false)).join('')}</div></div>`;
  },

  a_acts() {
    const pend = raCount(S.proposals, 'pending'), tab = S.admTab === 'pub' ? 'pub' : 'pend';
    const prop = p => `<div class="prop" ${r(4)}>
        <div class="prop-h"><span class="frm ${p.from}">${p.from === 'shop' ? ic('shop') + 'Comercio' : ic('user') + 'Estudiante'}</span><span class="mono">${p.by}</span></div>
        <b>${p.title}</b>
        <small>${p.kind === 'support' ? 'Ofrece apoyar una actividad ya publicada' : `${TYPES[p.type].label} · ${dayLbl(p.day)} ${p.time} · ${p.place}`}</small>
        ${p.text ? `<p>${p.text}</p>` : ''}
        ${p.kind === 'support' ? '' : actInfo(p)}
        ${p.sponsorTxt ? `<div class="prop-sp">${ic('gift')}<span><b>Aporta:</b> ${p.sponsorTxt}</span></div>` : ''}
        ${p.uid && S.userState[p.uid] === 'suspended' ? `<div class="prop-sp">${ic('bell')}<span>Este usuario está suspendido. Reactivalo en Usuarios para publicar su propuesta.</span></div>` : ''}
        ${p.status === 'pending'
          ? `<div class="prop-act"><button class="btn ghost sm" data-ra="reject" data-rid="${p.id}">Rechazar</button><button class="btn sm" data-ra="approve" data-rid="${p.id}" ${p.uid && S.userState[p.uid] === 'suspended' ? 'disabled' : ''}>${p.kind === 'support' ? 'Aprobar apoyo' : 'Revisar y publicar'}</button></div>`
          : `<div class="prop-done">${pill(p.status)}</div>`}
      </div>`;
    const todo = S.proposals.filter(p => p.status === 'pending'), done = S.proposals.filter(p => p.status !== 'pending');
    const body = tab === 'pend'
      ? `<div class="sec pad prop-list">${todo.length ? todo.map(prop).join('') : `<div class="ag-empty" ${r(4)}><p>No hay propuestas por revisar.</p></div>`}</div>
         ${done.length ? `<div class="sec"><div class="sec-h pad"><h2>Resueltas</h2></div><div class="sec pad prop-list">${done.map(prop).join('')}</div></div>` : ''}`
      : `<div class="duo-w same"><div class="sec pad" ${r(4)}><button class="propose" data-newact>${ic('plus')}<span><b>Crear actividad</b><small>Se publica en Desafíos para todos los estudiantes.</small></span></button></div>
         <div class="sec pad" ${r(4)}>${codeBox('Validar una asistencia', 'Cargá el código de 4 dígitos que el estudiante ve en su actividad.')}</div></div>
         <div class="sec"><div class="sec-h pad" ${r(5)}><h2>Todas las actividades</h2><span class="mono" style="color:var(--ink-3)">${rangeLbl(16, 22, true)}</span></div><div class="ag-list pad">${sortedCH().map((c, i) => actRow(c, i, true)).join('')}</div></div>`;
    return `${head('Administración', 'Actividades')}${segs([['pend', `Propuestas${pend ? ' · ' + pend : ''}`], ['pub', 'Publicadas']], tab, 'admtab')}${body}`;
  },

  a_users() {
    const info = (car, lv, n) => `<small>${car}</small><small>Nivel ${lv} · ${n} ${n === 1 ? 'sello' : 'sellos'}</small>`;
    const state = u => S.userState[u.id] || 'active', susp = suspendedCount(), meOff = suspended();
    const row = (u, i) => `<div class="usr${state(u) === 'suspended' ? ' off' : ''}" ${r(5 + i)}>
        <span class="av">${initials(u.n)}</span>
        <span><b>${u.n}</b>${info(u.car, lvlOf(u.pts), u.acts)}</span>
        <button class="chip sm${state(u) === 'suspended' ? ' on' : ''}" data-ra="usr" data-rid="${u.id}">${state(u) === 'suspended' ? 'Reactivar' : 'Suspender'}</button>
      </div>`;
    return `${head('Administración', 'Usuarios')}
      ${trio([[1284 - susp, 'estudiantes activos'], [getLog().people.filter(p => p.ago < 7).length, 'se sumaron esta semana'], [susp, 'suspendidos']], 3)}
      <div class="sec"><div class="sec-h pad" ${r(4)}><h2>Estudiantes</h2><span class="mono" style="color:var(--ink-3)">${USERS.length + 1} de ${num(ACTIVE)}</span></div>
        <div class="usr-list pad">
          <div class="usr me${meOff ? ' off' : ''}" ${r(5)}><span class="av">${esc(initials(S.name))}</span><span><b>${esc(S.name)}</b>${info(esc(S.carrera), level().name, getLog().acts[0] + S.done.length)}</span><button class="chip sm${meOff ? ' on' : ''}" data-ra="usr" data-rid="me">${meOff ? 'Reactivar' : 'Suspender'}</button></div>
          ${liveUsers().map(row).join('')}
        </div></div>`;
  },

  a_shops() {
    const st = n => S.shopStatus[n] || 'active';
    const card = (n, i) => { const sp = SPONSORS[n], k = st(n), apoya = CH.filter(c => c.sponsor === n).length;
      const acts = k === 'pending' ? `<button class="btn ghost sm" data-ra="shopst" data-rid="${encodeURIComponent(n)}|paused">Rechazar</button><button class="btn sm" data-ra="shopst" data-rid="${encodeURIComponent(n)}|active">Aprobar</button>`
        : k === 'active' ? `<button class="btn ghost sm" data-ra="shopst" data-rid="${encodeURIComponent(n)}|paused">Pausar</button>` : `<button class="btn sm" data-ra="shopst" data-rid="${encodeURIComponent(n)}|active">Reactivar</button>`;
      return `<div class="shopc" style="--c:${sp.c}" ${r(5 + Math.min(i, 8))}>
        <div class="shopc-h"><span class="pk-ic">${ic(sp.ic)}</span><div><span class="mono">${sp.cat}</span><b>${n}</b><small>${ic('pin')}${sp.where}</small></div>${pill(k)}</div>
        <div class="shopc-m"><span><b>${canjesOf(n)}</b> canjes</span><span><b>${apoya}</b> ${apoya === 1 ? 'actividad' : 'actividades'}</span>${sp.ig ? `<span>@${sp.ig}</span>` : '<span></span>'}</div>
        ${perkOf(n) ? `<div class="shopc-rw">${ic('gift')}<span>${perkOf(n).what}</span><b>${perkOf(n).cost} pts</b></div>` : `<div class="shopc-rw none">${ic('gift')}<span>Solo apoya actividades · sin beneficio canjeable</span></div>`}
        <div class="prop-act">${acts}</div>
      </div>`; };
    const names = shopNames().sort((x, y) => !!perkOf(y)?.isNew - !!perkOf(x)?.isNew), sug = S.suggested;
    return `${head('Administración', 'Comercios')}
      ${trio([[names.filter(n => st(n) === 'active').length, 'activos'], [names.filter(n => st(n) === 'pending').length, 'pendientes'], [names.reduce((a, n) => a + canjesOf(n), 0), 'canjes este mes']], 3)}
      <div class="sec pad" ${r(4)}><button class="propose" data-joinbiz>${ic('plus')}<span><b>Invitar a un comercio</b><small>Entra en Solicitudes. Hasta que lo sumás como aliado, no aparece para los estudiantes.</small></span></button></div>
      ${sug.length ? `<div class="sec"><div class="sec-h pad"><h2>Solicitudes</h2><span class="mono" style="color:var(--ink-3)">${sug.length}</span></div><div class="sec pad shop-list">${sug.map(g => `<div class="shopc sug"><div class="shopc-h" style="grid-template-columns:1fr auto"><div><span class="mono">${g.by}</span><b>${g.name}</b><small>${ic('pin')}${g.where || 'Sin dirección'}</small></div>${g.status === 'new' ? '<span class="stp wait">Nueva</span>' : '<span class="stp ok">Contactado</span>'}</div><div class="prop-act"><button class="btn ghost sm" data-ra="sugdel" data-rid="${g.id}">Descartar</button>${g.status === 'new' ? `<button class="btn sm" data-ra="sugok" data-rid="${g.id}">Contactar</button>` : `<button class="btn sm" data-ra="addform" data-rid="${g.id}">Sumar como aliado</button>`}</div></div>`).join('')}</div></div>` : ''}
      <div class="sec"><div class="sec-h pad"><h2>Aliados</h2><span class="mono" style="color:var(--ink-3)">${names.length}</span></div><div class="sec pad shop-list">${names.map(card).join('')}</div></div>`;
  },

/* ========================= COMERCIO ========================= */
  s_acts() {
    const tab = S.shTab === 'props' ? 'props' : 'mine';
    const mine = CH.filter(c => c.sponsor === SHOP).sort((a, b) => a.day - b.day);
    const free = CH.filter(c => !c.sponsor).sort((a, b) => a.day - b.day);
    const offered = id => S.proposals.some(p => p.kind === 'support' && p.target === id && p.by === SHOP && p.status === 'pending');
    const my = S.proposals.filter(p => p.by === SHOP);
    const body = tab === 'mine'
      ? `<div class="sec pad" ${r(4)}><button class="propose" data-ra="newprop">${ic('plus')}<span><b>Proponer una actividad</b><small>Tu idea pasa por Bienestar y, si suma, se publica con tu comercio como sponsor.</small></span></button></div>
         <div class="sec"><div class="sec-h pad" ${r(5)}><h2>Las que apoyás</h2><span class="mono" style="color:var(--ink-3)">${mine.length}</span></div><div class="ag-list pad">${mine.map((c, i) => actRow(c, i, false)).join('')}</div></div>
         <div class="sec"><div class="sec-h pad" ${r(6)}><h2>Buscan sponsor</h2><span class="mono" style="color:var(--ink-3)">${free.length}</span></div>
           <div class="ag-list pad">${free.length ? free.map(c => `<div class="ofr" style="--c:${TYPES[c.type].c}"><button class="ag-body" data-go="detail" data-p="${c.id}"><span class="mono">${TYPES[c.type].label} · ${dayLbl(c.day)} ${c.time}</span><b>${c.title}</b><small>${ic('people')}${goingOf(c)} de ${c.cap} inscriptos</small></button>${offered(c.id) ? '<span class="stp wait">Ofrecido</span>' : `<button class="chip sm" data-ra="offer" data-rid="${c.id}">Sumarme</button>`}</div>`).join('') : '<div class="ag-empty"><p>Todas las actividades ya tienen sponsor.</p></div>'}</div></div>`
      : `<div class="sec pad" ${r(4)}><button class="propose" data-ra="newprop">${ic('plus')}<span><b>Proponer una actividad</b><small>Con día, lugar y qué aportás.</small></span></button></div>
         <div class="sec pad prop-list">${my.length ? my.map(p => `<div class="prop" ${r(5)}><div class="prop-h"><span class="frm shop">${ic('shop')}${p.kind === 'support' ? 'Apoyo' : 'Propuesta'}</span>${pill(p.status === 'pending' ? 'pending' : p.status)}</div><b>${p.title}</b>${p.kind === 'support' ? '' : `<small>${TYPES[p.type].label} · ${dayLbl(p.day)} ${p.time} · ${p.place}</small>`}${p.sponsorTxt ? `<div class="prop-sp">${ic('gift')}<span><b>Aportás:</b> ${p.sponsorTxt}</span></div>` : ''}</div>`).join('') : '<div class="ag-empty"><p>Todavía no enviaste propuestas.</p></div>'}</div>`;
    return `${head('Panel del comercio', 'Actividades')}${segs([['mine', 'Tus actividades'], ['props', `Propuestas${my.length ? ' · ' + my.length : ''}`]], tab, 'shtab')}${body}`;
  },

  s_redeem() {
    const perk = shopPerk(), wait = waiting(), rows = redeemRows();
    return `${head('Panel del comercio', 'Validar')}
      <div class="duo-w"><div><div class="sec pad" ${r(3)}>${codeBox('Código del estudiante', 'Sirve para un canje o para la asistencia a una actividad que apoyás.')}</div>
      ${wait.length ? `<div class="sec"><div class="sec-h pad" ${r(4)}><h2>Por validar</h2><span class="mono" style="color:var(--ink-3)">${wait.length}</span></div>
        <div class="sh-list pad">${wait.map(([i, t, s]) => `<div class="sh-it"><span class="pk-gift">${ic(i)}</span><span><b>${t}</b><small>${s}</small></span><span class="stp wait">Pendiente</span></div>`).join('')}</div></div>` : ''}</div>
      <div class="sec pad" ${r(5)}>
        <div class="pk-reward" style="--c:${perk.c}"><span class="pk-gift">${ic('gift')}</span><div><span class="mono">Tu beneficio</span><b>${perk.what}</b></div><span class="pk-cost">${perk.cost}<small>pts</small></span></div>
        <button class="link rw-edit" data-ra="editshop">Cambiar beneficio</button>
      </div></div>
      <div class="sec"><div class="sec-h pad" ${r(6)}><h2>Últimas validaciones</h2></div>
        <div class="sh-list pad">${rows.slice(0, 8).map(([n, s, t]) => `<div class="sh-it"><span class="pk-gift">${ic('check')}</span><span><b>${n}</b><small>${s}</small></span><em class="mono">${t}</em></div>`).join('')}</div></div>`;
  },
});

/* detalle de una actividad visto por el comercio */
function shopCta(c) {
  if (c.sponsor === SHOP) return `<button class="btn ghost" disabled>${ic('check')} Tu comercio apoya esta actividad</button>`;
  if (c.sponsor) return `<button class="btn ghost" disabled>Ya tiene sponsor: ${c.sponsor}</button>`;
  if (S.proposals.some(p => p.kind === 'support' && p.target === c.id && p.by === SHOP && p.status === 'pending')) return `<button class="btn ghost" disabled>${ic('check')} Ofrecimiento enviado a Bienestar</button>`;
  return `<button class="btn" data-ra="offer" data-rid="${c.id}">Ofrecer apoyo como sponsor <span class="arrow">${ic('arrow')}</span></button>`;
}

function shopSheet(kind) {
  const admin = kind === 'admin';
  openSheet(`<h2>${admin ? 'Invitar a un comercio' : 'Sugerí un comercio'}</h2>
    <p class="sub">${admin ? 'Queda en Solicitudes hasta que lo sumes como aliado.' : 'Contanos qué local te gustaría ver en Beneficios. Bienestar lo contacta.'}</p>
    <div class="form"><label><span class="mono">Nombre del comercio *</span><input id="sg-name" maxlength="50" placeholder="Ej: Kiosco Don Pepe"></label>
    <label><span class="mono">Dirección</span><input id="sg-where" maxlength="80" placeholder="Ej: Rosas 3050, San Justo"></label></div>
    <div style="height:18px"></div><button class="btn" data-ra="sendshop" data-rid="${kind}">${admin ? 'Agregar a Solicitudes' : 'Enviar sugerencia'}</button>`);
}

const suspBanner = () => suspended() ? `<div class="sec pad"><div class="prop-sp">${ic('bell')}<span><b>Tu cuenta está suspendida.</b> Podés ver la app, pero no sumarte, sellar ni canjear. Escribile a Bienestar Estudiantil.</span></div></div>` : '';
const myProps = () => {
  const mine = S.proposals.filter(p => p.uid === 'me');
  if (!mine.length) return '';
  return `<div class="sec"><div class="sec-h pad"><h2>Tus propuestas</h2><span class="mono" style="color:var(--ink-3)">${mine.length}</span></div><div class="sec pad prop-list">${mine.map(p => `<div class="prop"><div class="prop-h"><b>${p.title}</b>${pill(p.status)}</div><small>${p.status === 'approved' && p.actId && !byId(p.actId) ? 'Se publicó, pero Bienestar la dio de baja' : p.status === 'approved' ? 'Ya está publicada en Desafíos' : p.status === 'rejected' ? 'Bienestar no la pudo sumar esta vez' : 'Bienestar la está revisando'}</small>${byId(p.actId) ? `<button class="link" data-go="detail" data-p="${p.actId}">Ver la actividad</button>` : ''}</div>`).join('')}</div></div>`;
};
['home', 'perks'].forEach(k => { const f = VIEWS[k]; VIEWS[k] = p => suspBanner() + f(p); });
{ const f = VIEWS.list; VIEWS.list = p => suspBanner() + f(p) + myProps(); }

/* ---------- acciones ---------- */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-track]');
  if (t && S.role === 'student') { const k = t.dataset.track; S.track[k] = (S.track[k] || 0) + 1; save(); }
  const el = e.target.closest('[data-ra]'); if (!el) return;
  const act = el.dataset.ra, id = el.dataset.rid;
  const val = k => (document.getElementById(k)?.value || '').trim();
  switch (act) {
    case 'admtab': S.admTab = id; save(); return go('a_acts', null, { still: true });
    case 'shtab': S.shTab = id; save(); return go('s_acts', null, { still: true });
    case 'gopend': S.admTab = 'pend'; save(); return go('a_acts');
    case 'approve': { const p = S.proposals.find(x => x.id === id); if (!p || p.status !== 'pending') return; return p.kind === 'support' ? approveSupport(p) : reviewSheet(id); }
    case 'publishprop': return publishProposal(id);
    case 'reject': { const p = S.proposals.find(x => x.id === id); if (!p || p.status !== 'pending') return; p.status = 'rejected';
      if (p.uid === 'me') notify('student', 'bell', 'Esta vez no pudimos sumar tu propuesta', `${p.title} · podés enviar otra cuando quieras`, ['list']);
      if (p.by === SHOP) notify('shop', 'bell', 'Bienestar no aprobó tu propuesta', p.title, ['s_acts', null, 'props']);
      save(); refresh(); return toast(`${ic('check')} Propuesta rechazada · se avisó a quien la envió`); }
    case 'usr': { const on = S.userState[id] === 'suspended'; if (on) delete S.userState[id]; else S.userState[id] = 'suspended';
      if (id === 'me') notify('student', 'bell', on ? 'Tu cuenta volvió a estar activa' : 'Tu cuenta fue suspendida', on ? 'Ya podés sumarte, sellar y canjear.' : 'Podés ver la app, pero no sumarte, sellar ni canjear.', ['home']);
      save(); refresh(); return toast(on ? `${ic('check')} Usuario reactivado` : `${ic('bell')} Usuario suspendido`); }
    case 'shopst': { const [key, st] = id.split('|'), n = decodeURIComponent(key); if (st === 'active') delete S.shopStatus[n]; else S.shopStatus[n] = st;
      if (st === 'active' && perkOf(n)) notify('student', 'gift', `${n} está en Beneficios`, perkOf(n).what, ['perks', perkOf(n).id]);
      if (n === SHOP) notify('shop', 'shop', st === 'active' ? 'Tu comercio está activo' : 'Bienestar pausó tu comercio', st === 'active' ? 'Volvés a aparecer para los estudiantes.' : 'No aparece hasta que lo reactiven.', ['s_home']);
      save(); refresh(); return toast(st === 'active' ? `${ic('check')} ${n} ya aparece para los estudiantes` : `${ic('bell')} ${n} dejó de aparecer`); }
    case 'newprop': return proposalSheet('shop');
    case 'sugok': { const g = S.suggested.find(x => x.id === id); if (g) g.status = 'contacted'; save(); refresh(); return toast(`${ic('check')} ${g?.name}: contacto registrado`); }
    case 'addform': return addShopSheet(id);
    case 'addshop': {
      const g = S.suggested.find(x => x.id === id), what = val('ns-what'), cat = val('ns-cat'), hrs = val('ns-hrs'); if (!g) return;
      ['what', 'cat', 'hrs', 'where'].forEach(k => document.getElementById('ns-' + k).classList.toggle('err', !val('ns-' + k)));
      if (!what || !cat || !hrs || !val('ns-where')) return toast(`${ic('bell')} Completá los campos marcados`);
      const s = { id: 'c' + Date.now().toString(36), n: g.name, where: esc(val('ns-where')), cat: esc(cat), hrs: esc(hrs), ig: esc(val('ns-ig').replace(/^@/, '')), what: esc(what), cost: Math.max(20, +val('ns-cost') || 80) };
      S.newShops.push(s); S.suggested = S.suggested.filter(x => x.id !== id); applyShops(); applyPerkOver();
      notify('student', 'gift', `${s.n} es nuevo comercio aliado`, `${s.what} · ${s.cost} pts`, ['perks', s.id]);
      save(); closeSheet(); refresh(); return toast(`${ic('check')} ${s.n} ya está en Beneficios`);
    }
    case 'sugdel': S.suggested = S.suggested.filter(x => x.id !== id); save(); refresh(); return toast(`${ic('check')} Solicitud descartada`);
    case 'sendshop': {
      const name = clean(val('sg-name').replace(/\|/g, ' ')), where = val('sg-where');
      if (!name) { document.getElementById('sg-name').classList.add('err'); return toast(`${ic('pin')} Escribí el nombre del comercio`); }
      if ([...shopNames(), ...S.suggested.map(g => g.name)].some(n => n.toLowerCase() === name.toLowerCase())) return toast(`${ic('shop')} Ese comercio ya está cargado`);
      S.suggested.unshift({ id: 'g' + Date.now().toString(36), name, where: esc(where), by: id === 'admin' ? 'Bienestar (invitación)' : `${esc(S.name)} · ${esc(S.carrera)}`, status: 'new' });
      if (id !== 'admin') notify('admin', 'shop', 'Comercio sugerido', `${name} · lo sugirió ${esc(S.name)}`, ['a_shops']);
      save(); closeSheet(); if (current.name === 'a_shops') refresh();
      return toast(id === 'admin' ? `${ic('check')} Comercio agregado a Solicitudes` : `${ic('check')} ¡Gracias! Se lo pasamos a Bienestar`);
    }
    case 'offer': return offerSheet(id);
    case 'sendoffer': return sendOffer(id);
    case 'sendprop': return sendProposal(id);
    case 'validate': return validateCode();
    case 'newcode': if (codeLive(id)) return redeemSheet(id); issueCode(id); if (id === shopPerk().id) notify('shop', 'gift', 'Hay un canje para validar', shopPerk().what, ['s_redeem']); save(); return redeemSheet(id);
    case 'editshop': return shopProfileSheet();
    case 'saveshop': return saveShop();
  }
});

/* cada inscripción tiene su código desde el primer momento */
if ((S.role || 'student') === 'student') { const miss = S.joined.filter(x => !isDone(x) && !S.actCodes[x]); miss.forEach(x => { S.actCodes[x] = newCode(); }); if (miss.length) save(); }

/* ---------- arranque según el rol guardado ---------- */
renderTabbar();
go(!S.role || S.role === 'student' ? (S.onboarded ? 'home' : 'welcome') : ROLE_HOME[S.role]);

/* ---------- las dos pantallas de la demo se hablan entre sí ---------- */
/* lo que hace uno (inscribirse, aprobar una propuesta, canjear) lo ve el otro al instante */
let syncT;
addEventListener('storage', e => {
  if (e.key !== 'desafio-bienestar') return;
  if (e.newValue === null) return location.reload();
  /* los datos se toman al instante (así ninguna pantalla guarda una copia vieja encima de un cambio de la otra);
     lo que es de cada pantalla (rol, pestaña, búsqueda, paso del registro) no se pisa */
  const mine = { role: S.role, step: S.step, q: S.q, filter: S.filter, agDay: S.agDay, admTab: S.admTab, shTab: S.shTab, impTab: S.impTab };
  try { S = { ...DEFAULT, ...JSON.parse(e.newValue), ...mine }; } catch { return; }
  applyCreated(); applyShops(); applyPerkOver(); applyShopOver(); applyUni();
  /* se vuelve a dibujar la pantalla de abajo (las hojas abiertas quedan como están);
     la pausa no, porque tiene un temporizador corriendo */
  cancelAnimationFrame(syncT);
  syncT = requestAnimationFrame(() => {
    if (current.name && current.name !== 'pause') {
      const code = document.getElementById('sh-code'), typed = code?.value, focused = code && code === document.activeElement;   /* un código a medio escribir no se pierde */
      refresh();
      const again = document.getElementById('sh-code');
      if (again && typed) { again.value = typed; if (focused) again.focus({ preventScroll: true }); }
    }
    codeArrived();
    paintBadges(); announce();
  });
});
/* el marco de la PC cambia entre Administrador y Comercio sin recargar */
addEventListener('message', e => {
  if (e.source !== window.parent) return;   /* solo la página de la demo (sirve también abriendo el archivo directo) */
  const m = e.data || {};
  if (m.type === 'setrole' && ROLE_HOME[m.role]) { document.body.dataset.role = m.role; setRole(m.role, true); go(ROLE_HOME[m.role]); }
});
/* la barra de la demo elige la universidad */
addEventListener('message', e => {
  if (e.source !== window.parent) return;   /* solo la página de la demo (sirve también abriendo el archivo directo) */
  const m = e.data || {};
  if (m.type !== 'setuni' || !UNIS[m.uni]) return;
  S.uni = m.uni; if (!U().deps.includes(S.carrera)) S.carrera = U().deps[0];
  save(); applyUni(); if (current.name && current.name !== 'pause') refresh();
});
