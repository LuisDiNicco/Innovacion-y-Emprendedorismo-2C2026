/* =========================================================
   Datos de los tableros de la PC y de «Mi facu».
   · Comercio: series diarias de ejemplo + lo que el estudiante ve y toca en el celular.
   · Participación: un registro con una fila por asistencia (estudiante, tipo, día y franja).
     Todo se cuenta desde ahí, así los filtros se combinan y los totales siempre coinciden.
   Se carga después de avisos.js y antes de graficos.js.
   ========================================================= */
const num = n => Number(n).toLocaleString('es-AR');
const pct = (a, b, d = 1) => b ? (a / b * 100).toLocaleString('es-AR', { maximumFractionDigits: d }) + '%' : '0%';
const usd = (n, d = 2) => 'US$ ' + Number(n).toLocaleString('es-AR', { minimumFractionDigits: n % 1 ? d : 0, maximumFractionDigits: d });
const sumOf = a => a.reduce((x, y) => x + y, 0);
const unesc = t => String(t ?? '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');

const seeded = k => { const v = Math.sin(k * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
const DOW_W = [.42, 1.12, 1.08, 1.15, 1.1, .98, .6];                 /* domingo a sábado: el campus se llena de lunes a viernes */
const agoDate = k => dateOf(TODAY - k);
const dayName = k => { const d = agoDate(k); return `${DOW3[d.getDay()].toLowerCase()} ${d.getDate()}/${d.getMonth() + 1}`; };
/* el último año va desde el primer día del mes, 11 meses atrás, hasta hoy */
const ATT_DAYS = Math.round((NOW - new Date(NOW.getFullYear(), NOW.getMonth() - 11, 1, 12)) / 864e5) + 1;
/* cada mes, con el tramo de días que ocupa (k = días hacia atrás) */
const MONTHS = Array.from({ length: 12 }, (_, i) => {
  const a = new Date(NOW.getFullYear(), NOW.getMonth() - 11 + i, 1, 12), b = new Date(a.getFullYear(), a.getMonth() + 1, 0, 12);
  const ago = d => Math.round((NOW - d) / 864e5);
  return { name: MES[a.getMonth()], long: `${MESL[a.getMonth()]} de ${a.getFullYear()}`, from: ago(a), to: Math.max(0, ago(b)), done: b <= NOW };
});
/* períodos: el mes son 4 semanas completas, así se compara lunes con lunes */
const RANGES = [[7, '7 días'], [28, 'Último mes'], [365, 'Último año']];
const isYear = n => n > 28, win = n => isYear(n) ? ATT_DAYS : n;
const prevName = n => n > 7 ? 'Mes anterior' : '7 días anteriores';
const dm2 = d => `${d.getDate()}/${d.getMonth() + 1}`;
const dayBuckets = n => Array.from({ length: n }, (_, i) => { const k = n - 1 - i, d = agoDate(k); return { name: n > 7 ? dm2(d) : dayName(k), long: `${DOWL[d.getDay()]} ${d.getDate()} de ${MESL[d.getMonth()]}`, from: k, to: k, done: true }; });
const weekBuckets = () => [3, 2, 1, 0].map(w => { const a = agoDate(w * 7 + 6), b = agoDate(w * 7); return { name: `${dm2(a)} al ${dm2(b)}`, long: `Semana del ${dm2(a)} al ${dm2(b)}`, from: w * 7 + 6, to: w * 7, done: true }; });
const shopBuckets = n => isYear(n) ? MONTHS : dayBuckets(n);
const statBuckets = n => isYear(n) ? MONTHS : n > 7 ? weekBuckets() : dayBuckets(7);
const lastDone = B => { let i = B.length - 1; while (i && !B[i].done) i--; return i; };
const cap1 = t => t.replace(/^./, c => c.toUpperCase());
/* serie diaria: curve marca cuánto había hace k días con respecto a hoy */
const series = (base, curve, seed) => Array.from({ length: ATT_DAYS }, (_, k) => Math.round(base * curve(k) * DOW_W[agoDate(k).getDay()] * (.88 + seeded(k + seed) * .24)));
/* reparte un total entero según pesos, sin perder ni inventar unidades */
function share(total, w) {
  const s = sumOf(w) || 1; let acc = 0, used = 0;
  return w.map(x => { acc += x; const v = Math.round(total * acc / s) - used; used += v; return v; });
}
const ACTIVE = 1284;                                                 /* estudiantes con la app */
const reachOf = imp => Math.round(ACTIVE * (1 - Math.exp(-imp * .5 / ACTIVE)));   /* personas distintas: nunca supera el total */

/* --- comercio: se muestra → abren la ficha → tocan «Cómo llegar» o Instagram → canjean --- */
const BASE_IMP = series(186, k => Math.exp(-k * .0036), 1);
const BASE_FICHA = BASE_IMP.map((v, k) => Math.round(v * (.18 + seeded(k + 500) * .06)));
const BASE_MAPS = BASE_FICHA.map((v, k) => Math.round(v * (.1 + seeded(k + 900) * .1)));
const BASE_IG = BASE_FICHA.map((v, k) => Math.round(v * (.06 + seeded(k + 1300) * .08)));
/* actividades: el campus abre de 8 a 22. La app se mira también a la noche, hasta las 24 */
const HOURS = ['8 a 10', '10 a 12', '12 a 14', '14 a 16', '16 a 18', '18 a 20', '20 a 22'];
const VIEW_HOURS = [...HOURS, '22 a 24'];
const HOUR_W = [.5, .8, 1.35, .8, .95, 1.1, 1.25, .7], HOUR_WE = [.2, .85, 1, .9, .85, .85, 1.05, .8];
const liveOf = k => S.track['v|' + k] || 0;
function shopData() {
  const mineNow = CH.filter(c => c.sponsor === SHOP), own = S.perks.includes(shopPerk().id) ? 1 : 0;
  const liveActs = sumOf(Object.keys(S.track).filter(k => k.startsWith('v|a:')).map(k => S.track[k]));
  const maps = [...BASE_MAPS], ig = [...BASE_IG], imp = [...BASE_IMP], ficha = [...BASE_FICHA];
  const lm = S.track[SHOP + '|maps'] || 0, li = S.track[SHOP + '|ig'] || 0;
  maps[0] += lm; ig[0] += li; ficha[0] += Math.max(liveOf('ficha'), 0); imp[0] += liveOf('inicio') + liveOf('beneficios') + liveActs;
  /* los canjes de los últimos 28 días son los mismos que ve el administrador */
  const months = [canjesOf(SHOP) - own, 23, 19, 16, 13, 11, 9, 8, 7, 6, 5, 4, 3, 3];
  const canjes = months.flatMap((t, b) => share(t, BASE_IMP.slice(b * 28, b * 28 + 28)));
  canjes[0] += own;
  return { imp, ficha, maps, ig, acts: maps.map((v, k) => v + ig[k]), canjes, mineNow };
}
const METRICS = {
  imp: ['Vistas', 'Veces que apareciste en la app', 'vistas'],
  reach: ['Alcance', 'Estudiantes distintos que te vieron', 'estudiantes'],
  ficha: ['Visitas a tu ficha', 'Abrieron tu beneficio', 'visitas'],
  acts: ['Acciones', '«Cómo llegar» e Instagram', 'acciones'],
  maps: ['Cómo llegar', 'Toques en «Cómo llegar»', 'toques'],
  ig: ['Instagram', 'Visitas a tu Instagram', 'visitas'],
  canjes: ['Canjes', 'Códigos generados', 'canjes'],
};
const period = (d, m, from, n) => m === 'reach' ? reachOf(sumOf(d.imp.slice(from, from + n))) : sumOf(d[m].slice(from, from + n));
const seriesOf = (d, m, B, shift = 0) => B.map(b => { const t = sumOf((m === 'reach' ? d.imp : d[m]).slice(b.to + shift, b.from + shift + 1)); return m === 'reach' ? reachOf(t) : t; });
/* en qué partes de la app se ve el comercio: la suma coincide con los totales */
function placements(d, n) {
  const acts = d.mineNow, g = sumOf(acts.map(goingOf)) || 1, lv = k => liveOf(k);
  const rows = [['Comercio destacado', 'En el inicio de la app', .4, .15, 'inicio'], ['Beneficios', 'Sección para canjear puntos', acts.length ? .3 : .6, .34, 'beneficios'],
    ...acts.map(c => [c.title, 'Actividad que apoyás', .3 * (.15 + .85 * goingOf(c) / g), .16 + (c.mins < 60 ? .06 : 0), 'a:' + c.id])];
  const live = rows.map(x => lv(x[4])), liveF = n ? liveOf('ficha') : 0;
  const imp = share(sumOf(d.imp.slice(0, n)) - sumOf(live), rows.map(x => x[2])).map((v, i) => v + live[i]);
  const fic = share(sumOf(d.ficha.slice(0, n)) - liveF, rows.map(x => x[2] * x[3])); fic[1] += liveF;
  return rows.map((x, i) => ({ name: x[0], kind: x[1], imp: imp[i], ficha: fic[i], id: x[4].startsWith('a:') ? x[4].slice(2) : null }));
}
function heatOf(d, n) {
  const g = [1, 2, 3, 4, 5, 6, 0].map(w => [w, VIEW_HOURS.map(() => 0)]);
  d.imp.slice(0, n).forEach((v, k) => { const w = agoDate(k).getDay(); share(v, w % 6 ? HOUR_W : HOUR_WE).forEach((x, j) => { g.find(y => y[0] === w)[1][j] += x; }); });
  let best = [0, 0, 0]; g.forEach(([w, row]) => row.forEach((v, j) => { if (v > best[2]) best = [w, j, v]; }));
  return { g, best };
}

/* lo que pasa de verdad en el celular: cada vez que el estudiante ve el comercio, suma */
function trackSeen(name) {
  if (S.role !== 'student' || !shopLive(shopPerk())) return;
  const add = k => { S.track['v|' + k] = (S.track['v|' + k] || 0) + 1; };
  const id = shopPerk().id, c = name === 'detail' ? byId(current.param) : null;
  if (name === 'home' && view.querySelector(`.allies [data-p="${id}"]`)) add('inicio');
  else if (name === 'perks') { add('beneficios'); if (current.param === id) add('ficha'); }
  else if (c?.sponsor === SHOP) add('a:' + c.id);
  else return;
  save();
}
{ const base = redeemSheet; redeemSheet = function (id) { if (S.role === 'student' && id === shopPerk().id && !sheetOpen()) { S.track['v|ficha'] = (S.track['v|ficha'] || 0) + 1; save(); } return base(id); }; }

/* ---------- participación ---------- */
const BASE_ATT = series(41, k => 1 - k * .0026, 77);
const attendance = () => { const a = [...BASE_ATT]; a[0] += S.done.length; return a; };

const AGES = ['18 a 20', '21 a 24', '25 a 29', '30 a 39', '40 o más'];
const SHIFTS = ['Mañana', 'Tarde', 'Noche'];
const TYPE_KEYS = Object.keys(TYPES);
const MIN_GROUP = 5;                        /* con menos de 5 personas no se muestra el detalle: se podría saber quiénes son */

/* ---------- el registro: se arma una sola vez y siempre da lo mismo ---------- */
let LOG = null;
function getLog() {
  if (LOG) return LOG;
  let seed = 20261;
  const rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const draw = w => { let x = rnd() * sumOf(w); for (let i = 0; i < w.length; i++) if ((x -= w[i]) < 0) return i; return w.length - 1; };
  /* departamento: ingeniería, económicas, humanidades, derecho, salud */
  const DEP = [27, 25, 19, 14, 15], DEP_F = [1, .62, 1.1, .5, 1.45], AGE = [24, 31, 22, 16, 7], AGE_F = [1.15, 1.2, .95, .7, .55], SH = [34, 30, 36], SH_F = [1.1, 1.2, .55];
  /* quienes tienen la app pero casi no participan, según el grupo */
  const NEVER_D = [.2, .37, .23, .46, .1], NEVER_A = [-.03, -.06, .03, .13, .24], NEVER_S = [-.07, -.1, .15];
  /* tipos, en el orden de TYPES: forestación, huerta, caminata, reciclaje, desconexión, solidaria, compost, entre pares */
  const TYP = [8, 13, 20, 8, 19, 10, 6, 16];
  const TYP_DEP = [[1, .8, 1, 1.2, 1, .8, 1.2, 1.7], [.8, .8, 1.1, 1, 1.2, .9, .7, 1.2], [1, 1.2, 1, 1, 1.2, 1.5, 1, .8], [.7, .7, 1.1, .8, 1.2, 1.5, .6, 1.2], [1.1, 1.6, 1.4, 1, 1, 1.3, 1.3, .9]];
  const TYP_AGE = [[.8, .8, .9, .9, 1.3, .9, .7, 1.6], [1, .9, 1, 1, 1.2, 1, .9, 1.2], [1.1, 1.1, 1.1, 1, .9, 1, 1.1, .8], [1.3, 1.5, 1.2, 1.1, .6, 1.1, 1.4, .4], [1.3, 1.9, 1.3, 1, .5, 1.2, 1.5, .2]];
  const TREND = [.2, .3, .1, 0, .5, .2, .3, 1.1];
  const SLOT = [[.9, 1.6, 1.4, .5, .2, .1, .05], [.1, .3, 1.1, 1.5, 1.3, .7, .2], [.05, .1, .2, .3, .8, 1.9, 1.5]];
  const last = ATT_DAYS - 1;
  const people = [{ di: 0, ei: 1, ti: 1, ago: 48, p: 0 }];
  /* los seis estudiantes con nombre de la sección Usuarios */
  [[9, 96], [6, 64], [17, 101], [3, 5], [8, 58], [2, 2]].forEach(([acts, ago], i) => people.push({ di: [2, 0, 4, 0, 3, 1][i], ei: [1, 2, 1, 0, 2, 0][i], ti: i % 3, ago, p: acts / 12 }));
  while (people.length < ACTIVE) {
    const i = people.length, di = draw(DEP), ei = draw(AGE), ti = draw(SH);
    people.push({ di, ei, ti, ago: i < 60 ? last : rnd() < .2 ? last - Math.floor(rnd() * 30) : Math.floor(last * rnd() ** 1.15), p: rnd() < NEVER_D[di] + NEVER_A[ei] + NEVER_S[ti] ? .0015 : (.05 + rnd() ** 1.5) * DEP_F[di] * AGE_F[ei] * SH_F[ti] });
  }
  const order = people.map((_, i) => i).filter(i => i).sort((a, b) => people[b].ago - people[a].ago);
  const mine = { 1: 'desc', 4: 'rec', 11: 'cam', 16: 'fore', 32: 'huerta', 43: 'fore' };    /* el historial de quien usa el celular */
  const events = []; let can = 0;
  for (let k = last; k >= 0; k--) {
    while (can < order.length && people[order[can]].ago >= k) can++;
    const today = new Set(), prog = 1 - k / last;
    for (let j = 0; j < BASE_ATT[k]; j++) {
      let u = 0, t = -1;
      if (!j && mine[k]) t = TYPE_KEYS.indexOf(mine[k]);
      else for (let tries = 0; tries < 40; tries++) { const c = order[Math.floor(rnd() * can)]; if (today.has(c)) continue; u = c; if (rnd() < people[c].p) break; }
      today.add(u);
      const x = people[u];
      if (t < 0) t = draw(TYP.map((w, i) => w * TYP_DEP[x.di][i] * TYP_AGE[x.ei][i] * (1 + TREND[i] * prog)));
      events.push({ k, u, t, h: draw(SLOT[x.ti]) });
    }
  }
  const acts = new Array(people.length).fill(0); events.forEach(e => { acts[e.u]++; });
  return LOG = { people, events, acts };
}
/* el registro de hoy: lo de siempre + el perfil y los sellos del celular */
function liveLog() {
  const { people, events } = getLog(), deps = statDeps(), me = people[0], at = deps.indexOf(S.carrera);
  me.di = at < 0 ? deps.length - 1 : at; me.ti = Math.max(0, SHIFTS.indexOf(S.turno));
  const h = Math.max(0, Math.min(HOURS.length - 1, Math.floor((new Date().getHours() - 8) / 2)));
  const mine = S.done.map(id => ({ k: 0, u: 0, t: Math.max(0, TYPE_KEYS.indexOf(byId(id)?.type)), h }));
  return { people, events: mine.length ? events.concat(mine) : events };
}
/* «Otra» solo aparece si la persona del celular la eligió */
const statDeps = () => { const d = U().deps.filter(x => x !== 'Otra'); return d.includes(S.carrera) ? d : [...d, 'Otra']; };

/* ---------- cálculo: filtros → personas y asistencias → indicadores ---------- */
const DIMS = {
  sdep: { name: 'Departamento', list: statDeps, of: p => p.di },
  sage: { name: 'Edad', list: () => AGES, of: p => p.ei },
  stur: { name: 'Turno', list: () => SHIFTS, of: p => p.ti },
  styp: { name: 'Tipo de actividad', list: () => TYPE_KEYS.map(k => TYPES[k].label) },
};
const picked = d => UI.f[d] === undefined || UI.f[d] === '' ? -1 : +UI.f[d];
/* skip: al comparar los grupos de un filtro, ese filtro no se aplica (se ven todos y el elegido queda resaltado) */
function slice(skip) {
  const { people, events } = liveLog(), on = ['sdep', 'sage', 'stur'].filter(d => d !== skip && picked(d) >= 0), ty = skip === 'styp' ? -1 : picked('styp');
  const inn = people.map(p => on.every(d => DIMS[d].of(p) === picked(d)));
  return { people, inn, events: events.filter(e => inn[e.u] && (ty < 0 || e.t === ty)) };
}
/* indicadores de cada tramo. Las asistencias vienen de la más vieja a la más nueva */
function byBuckets({ people, inn, events }, B) {
  const times = new Map(); let i = 0;
  return B.map(b => {
    const set = new Set(); let att = 0;
    for (; i < events.length && events[i].k >= b.to; i++) { const e = events[i]; times.set(e.u, (times.get(e.u) || 0) + 1); if (e.k <= b.from) { set.add(e.u); att++; } }
    const reg = people.filter((p, j) => inn[j] && p.ago >= b.to).length, parts = set.size;
    return { reg, parts, att, rate: reg ? parts / reg : 0, ret: parts ? [...set].filter(u => times.get(u) > 1).length / parts : null };
  });
}
const STAT = {
  reg: ['Registrados', 'Estudiantes con la app', num],
  parts: ['Participantes', 'Estudiantes que fueron a alguna actividad', num],
  rate: ['Participación', 'De cada 100 registrados, cuántos participaron', v => pct(v, 1, 0)],
  att: ['Asistencias', 'Asistencias registradas', num],
  ret: ['Vuelven', 'Participantes que ya habían ido antes', v => pct(v, 1, 0)],
};
/* compara los grupos de un filtro. a y b: primer y último mes del año, o período anterior y actual */
function groups(dim, n) {
  const sl = slice(dim), B = statBuckets(n), w = win(n), typ = dim === 'styp', list = DIMS[dim].list(), z = lastDone(B);
  const of = e => typ ? e.t : DIMS[dim].of(sl.people[e.u]), at = Array.from({ length: w }, (_, k) => B.findIndex(b => k <= b.from && k >= b.to));
  const res = list.map((label, i) => ({ i, label, reg: 0, att: 0, old: 0, set: new Set(), spark: B.map(() => 0) }));
  sl.people.forEach((p, j) => { if (!sl.inn[j]) return; if (typ) res.forEach(g => { g.reg++; }); else res[DIMS[dim].of(p)].reg++; });
  sl.events.forEach(e => { const g = res[of(e)]; if (e.k < w) { g.att++; g.set.add(e.u); g.spark[at[e.k]]++; } else if (e.k < w * 2) g.old++; });
  return res.map(g => ({ ...g, parts: g.set.size, rate: g.reg ? g.set.size / g.reg : 0, per: g.set.size ? g.att / g.set.size : 0, per100: g.reg ? g.att / g.reg * 100 : 0, a: isYear(n) ? g.spark[0] : g.old, b: isYear(n) ? g.spark[z] : g.att, hide: g.reg < MIN_GROUP || (g.parts > 0 && g.parts < MIN_GROUP) }));
}

/* ---------- «Mi facu» en el celular y el resumen: la misma cuenta ---------- */
function facuStats() {
  const { people, events } = liveLog(), days = Math.min(125, (SEMANA - 1) * 7 + (NOW.getDay() + 6) % 7), reg = people.length;
  const ev = events.filter(e => e.k <= days), set = new Set(ev.map(e => e.u)), deps = statDeps();
  const weeks = Array.from({ length: 7 }, (_, i) => { const w = 6 - i, s = new Set(events.filter(e => e.k >= w * 7 && e.k < w * 7 + 7).map(e => e.u)); return Math.round(s.size / reg * 100); });
  const by = deps.map((x, i) => { const all = people.filter(p => p.di === i).length, p = [...set].filter(u => people[u].di === i).length; return { name: x, reg: all, parts: p, rate: all ? p / all : 0 }; }).filter(x => x.reg >= MIN_GROUP);
  return { parts: set.size, reg, weeks, by };
}
