/* =========================================================
   Tableros de la PC: «Tu publicidad» (comercio) y «Estadísticas» (administrador).
   Usan las mismas piezas y animaciones que el resto de la app (head, sec, dcard, r(i)…).
   Los números salen de datos.js. Se carga después de datos.js y antes de roles.js.
   ========================================================= */

/* lo que cada persona elige en su tablero: no se comparte ni se guarda */
const UI = { range: 28, metric: 'imp', per: 365, stat: 'parts', rel: 'r', mx: 'sdep', f: {} };
let drawAgain = false;                     /* al cambiar de métrica o de filtro, los gráficos vuelven a animarse */

/* ========================= PIEZAS ========================= */
const dlt = (txt, up) => `<span class="dlt ${up > 0 ? 'up' : up < 0 ? 'down' : ''}">${up ? (up > 0 ? '▲ ' : '▼ ') : ''}${txt}</span>`;
const change = (cur, prev) => { if (!prev) return dlt('Sin datos', 0); const d = Math.round((cur - prev) / prev * 100); return dlt(Math.abs(d) + '%', d); };
/* crecimiento entre dos meses; a partir de 4 veces más, se lee mejor como multiplicación */
function growth(a, b, points) {
  if (a === null || b === null || (!points && !a)) return dlt('Sin base', 0);
  const d = points ? Math.round((b - a) * 100) : Math.round((b - a) / a * 100);
  return dlt(points ? `${Math.abs(d)} ${Math.abs(d) === 1 ? 'punto' : 'puntos'}` : d >= 300 ? '×' + (b / a).toLocaleString('es-AR', { maximumFractionDigits: 1 }) : Math.abs(d) + '%', d);
}
const dseg = (key, opts, cur) => `<div class="dseg" role="group">${opts.map(([k, l]) => `<button type="button" class="${String(k) === String(cur) ? 'on' : ''}" aria-pressed="${String(k) === String(cur)}" data-ui="${key}|${k}">${l}</button>`).join('')}</div>`;
const csvLink = id => `<button type="button" class="link" data-csv="${id}">Descargar</button>`;
/* tarjeta de gráfico: etiqueta, dato principal en Gloock y una aclaración */
const dcard = (i, label, big, note, body, { cls = '', act = '' } = {}) => `<section class="dcard ${cls}" ${r(i)}><div class="dcard-h"><div><span class="mono">${label}</span><b>${big}</b></div>${act || (note ? `<small>${note}</small>` : '')}</div>${act && note ? `<p class="dnote">${note}</p>` : ''}${body}</section>`;
/* indicador que además elige qué muestra el gráfico principal */
const metricCard = (key, k, on, label, val, badge, title) => `<button type="button" class="kx km${on ? ' on' : ''}" aria-pressed="${on}" data-ui="${key}|${k}" title="${title}"><span class="kx-l">${label}</span><b>${val}</b>${badge}</button>`;
const hbars = (rows, unit) => { const mx = Math.max(1, ...rows.map(x => x[1])), tot = sumOf(rows.map(x => x[1])); return `<div class="hb">${rows.map(([l, v], i) => `<div class="hb-row" data-tip="${l}\n${num(v)} ${unit} · ${pct(v, tot, 0)}"><span>${l}</span><i><em style="width:${v / mx * 100}%;--i:${i}"></em></i><b>${num(v)}</b></div>`).join('')}</div>`; };
/* mapa de calor por día y franja */
function weekHeat(grid, unit, slots) {
  const all = grid.flatMap(x => x[1]), mx = Math.max(...all), mn = Math.min(...all);
  return `<div class="hm" style="--hc:${slots.length}"><span></span>${slots.map(h => `<span class="hm-x">${h.split(' ')[0]}</span>`).join('')}${grid.map(([w, row]) => `<span class="hm-y">${DOWL[w].slice(0, 3)}</span>${row.map((v, j) => `<i style="--a:${Math.round(8 + (v - mn) / (mx - mn || 1) * 92)}%" data-tip="${DOWL[w]} de ${slots[j]} h\n${num(v)} ${unit}"></i>`).join('')}`).join('')}</div>
    <div class="hm-legend"><span>${num(mn)}</span><i></i><span>${num(mx)} ${unit}</span></div>`;
}
const spark = (a, tip) => { const mx = Math.max(1, ...a), W = 92, H = 28, p = a.map((v, i) => `${i ? 'L' : 'M'}${(i * W / (a.length - 1)).toFixed(1)} ${(H - 3 - v / mx * (H - 6)).toFixed(1)}`).join(''); return `<svg class="sk" width="${W}" height="${H}" viewBox="-4 0 ${W + 8} ${H}" aria-hidden="true" data-tip="${tip}"><path pathLength="1" d="${p}"/><circle cx="${W}" cy="${(H - 3 - a[a.length - 1] / mx * (H - 6)).toFixed(1)}" r="4"/></svg>`; };

/* ---------- gráficos dibujados al ancho real: el texto nunca se deforma ---------- */
const CHARTS = {};
const chartBox = (id, spec, h = 200) => { CHARTS[id] = spec; return `<div class="lc" data-chart="${id}" style="height:${h}px"></div>`; };
function scaleOf(mx, whole) {
  const pow = 10 ** Math.floor(Math.log10(mx / 3)), step = [1, 2, 2.5, 5, 10].map(k => k * pow).find(k => k >= mx / 3 && (whole ? Number.isInteger(k) : Number.isInteger(Math.round(k * 1e4) / 100))) || (whole ? 1 : .1);
  return [step, Math.ceil(mx / step - 1e-9) * step];
}
function drawCharts(animate) {
  view.querySelectorAll('[data-chart]').forEach(el => {
    const s = CHARTS[el.dataset.chart], W = el.clientWidth, H = el.clientHeight; if (!s || W < 80) return;
    el.classList.toggle('grow', !!animate);
    el.innerHTML = T(s.kind === 'cols' ? colsSvg(s, W, H) : lineSvg(s, W, H));
  });
}
const gridLines = (step, top, y, pl, W, f) => { let g = ''; for (let q = 0; q <= Math.round(top / step); q++) g += `<line x1="${pl}" x2="${W - 6}" y1="${y(q * step)}" y2="${y(q * step)}" class="${q ? 'gl' : 'base'}"/><text x="${pl - 10}" y="${y(q * step) + 5}" text-anchor="end" class="ax">${f(q * step)}</text>`; return g; };
/* línea: período actual en el color del tablero, período anterior en gris */
function lineSvg(s, W, H) {
  const n = s.cur.length, [step, top] = scaleOf(Math.max(4, ...s.cur, ...s.prev), true), pl = num(top).length * 7 + 16, pr = 14, pt = 24, pb = 26;
  const x = i => pl + i * (W - pl - pr) / (n - 1), y = v => pt + (1 - v / top) * (H - pt - pb), path = a => a.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join('');
  const every = Math.max(1, Math.ceil(n / Math.max(3, Math.floor((W - pl) / 74)))), pk = s.cur.indexOf(Math.max(...s.cur)), cw = (W - pl - pr) / (n - 1), ax = i => x(i) < pl + 28 ? 'start' : x(i) > W - 46 ? 'end' : 'middle';
  return `<svg width="${W}" height="${H}" role="img" aria-label="${s.label}: ${s.days.map((d, i) => `${d} ${num(s.cur[i])}`).join(', ')}">${gridLines(step, top, y, pl, W, num)}
    ${s.days.map((d, i) => (n - 1 - i) % every ? '' : `<text x="${x(i)}" y="${H - 8}" text-anchor="${ax(i)}" class="ax">${n > 7 ? d.split(' ').pop() : d}</text>`).join('')}
    <path d="${path(s.cur)}L${x(n - 1)} ${y(0)}L${x(0)} ${y(0)}Z" class="fa"/><path d="${path(s.prev)}" class="lp"/><path pathLength="1" d="${path(s.cur)}" class="ln"/>
    <g class="pkg"><circle cx="${x(pk)}" cy="${y(s.cur[pk])}" r="5"/><text x="${x(pk)}" y="${y(s.cur[pk]) - 12}" text-anchor="${ax(pk)}" class="pk">${num(s.cur[pk])}</text></g>
    ${s.days.map((d, i) => `<g class="hit" data-tip="${d}\n${num(s.cur[i])} ${s.unit}\nPeríodo anterior: ${num(s.prev[i])}"><rect x="${Math.max(pl, x(i) - cw / 2)}" y="0" width="${cw}" height="${H - pb}" fill="transparent"/><line x1="${x(i)}" x2="${x(i)}" y1="${pt}" y2="${H - pb}" class="cross"/><circle cx="${x(i)}" cy="${y(s.cur[i])}" r="5" class="hdot"/></g>`).join('')}</svg>`;
}
/* columnas por mes: el último mes completo se destaca, como en «Mi facu»; el mes en curso va punteado */
function colsSvg(s, W, H) {
  const n = s.vals.length, [step, top] = scaleOf(Math.max(s.ratio ? .1 : 4, ...s.vals.map(v => v ?? 0)), !s.ratio), pl = Math.max(String(s.fmt(top)).length * 7 + 14, 36), pt = 30, pb = 26, slot = (W - pl - 6) / n, bw = Math.min(44, slot * .64);
  const x = i => pl + slot * (i + .5), y = v => pt + (1 - v / top) * (H - pt - pb), first = s.vals.findIndex(v => v !== null), all = slot > 36;
  return `<svg width="${W}" height="${H}" role="img" aria-label="${s.label}: ${s.vals.map((v, i) => `${s.longs[i]} ${v === null ? 'sin dato' : s.fmt(v)}`).join(', ')}">${gridLines(step, top, y, pl, W, s.fmt)}${s.vals.map((v, i) => {
    const t = y(v ?? 0), b = y(0), q = Math.max(0, Math.min(8, b - t)), L = x(i) - bw / 2, R = x(i) + bw / 2;
    return `<g class="cb${i === s.last ? ' now' : ''}${s.done[i] ? '' : ' cur'}" data-tip="${s.longs[i]}${s.done[i] ? '' : ' (en curso)'}\n${v === null ? 'Sin mes anterior para comparar' : `${s.label}: ${s.fmt(v)}`}"><rect x="${x(i) - slot / 2}" y="0" width="${slot}" height="${H - pb}" fill="transparent"/>${v ? `<path style="--i:${i};transform-origin:0 ${b}px" d="M${L} ${b}V${t + q}Q${L} ${t} ${L + q} ${t}H${R - q}Q${R} ${t} ${R} ${t + q}V${b}Z"/>` : ''}</g>${v !== null && (all || i === first || i === s.last) ? `<text style="--i:${i}" x="${x(i)}" y="${t - 10}" text-anchor="middle" class="pk${i === s.last ? ' big' : ''}">${s.fmt(v)}</text>` : ''}<text x="${x(i)}" y="${H - 8}" text-anchor="middle" class="ax">${s.names[i]}</text>`;
  }).join('')}</svg>`;
}
{ const base = afterRender; afterRender = function (name) {
  base(name);
  const still = view.classList.contains('still');
  if (!still) trackSeen(name);
  if (view.querySelector('[data-chart]')) drawCharts(!still || drawAgain);
  drawAgain = false;
}; }
{ let w = 0; new ResizeObserver(() => { if (view.clientWidth !== w) { w = view.clientWidth; drawCharts(false); } }).observe(view); }

/* ---------- descarga en CSV (se abre con Excel) ---------- */
const SHEETS = {};
function downloadCsv(id) {
  const s = SHEETS[id]; if (!s) return;
  /* las planillas ejecutan lo que empieza con = + - @: se antepone un apóstrofo */
  const cell = v => { let t = unesc(T(String(v ?? ''))); if (typeof v !== 'number' && /^[=+\-@]/.test(t)) t = "'" + t; return `"${t.replace(/"/g, '""')}"`; };
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['﻿' + [s.head, ...s.rows].map(x => x.map(cell).join(';')).join('\r\n')], { type: 'text/csv;charset=utf-8' }));
  a.download = `desafio-bienestar-${s.file}.csv`;
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  toast(`${ic('check')} Descargaste los datos`);
}

/* ========================= COMERCIO · TU PUBLICIDAD ========================= */
VIEWS.s_home = function () {
  const sp = SPONSORS[SHOP], st = S.shopStatus[SHOP] || 'active', n = UI.range, d = shopData(), m = UI.metric;
  const yr = isYear(n), B = shopBuckets(n), z = lastDone(B), cur = k => period(d, k, 0, win(n)), vals = k => seriesOf(d, k, B);
  const trend = k => { if (!yr) return change(cur(k), period(d, k, n, n)); const v = vals(k); return growth(v[0], v[z]); };
  const places = placements(d, win(n)).sort((x, y) => y.imp - x.imp), pm = places[0].imp, heat = heatOf(d, win(n)), [bd, bh] = heat.best, reach = cur('reach');
  const deps = U().deps.filter(x => x !== 'Otra'), cut = share(reach, [32, 23, 19, 14, 12].slice(0, deps.length));
  const f28 = period(d, 'ficha', 0, 28), c28 = period(d, 'canjes', 0, 28), mine = d.mineNow.length, cost = 5 + mine;
  const steps = [['Te vieron en la app', cur('imp')], ['Abrieron tu ficha', cur('ficha')], ['Canjearon', cur('canjes')]];
  const bench = [['Abren tu ficha', cur('ficha') / cur('imp'), .162], ['Hacen una acción', cur('acts') / cur('ficha'), .191], ['Canjean', cur('canjes') / cur('ficha'), .024]];
  const free = CH.find(c => !c.sponsor && !S.proposals.some(p => p.kind === 'support' && p.target === c.id && p.status === 'pending'));
  const fromActs = sumOf(places.filter(x => x.id).map(x => x.imp)), keys = Object.keys(METRICS);
  SHEETS.shop = { file: 'visibilidad', head: [yr ? 'Mes' : 'Día', ...keys.map(k => METRICS[k][0])], rows: B.map((b, i) => [b.long, ...keys.map(k => vals(k)[i])]) };
  /* cuánta gente ve el local cuando ya cerró, según el horario que cargó el comercio */
  const shut = +(/a (\d{1,2})/.exec(unesc(sp.hrs).split('·').pop()) || [])[1] || 0, late = sumOf(heat.g.flatMap(x => x[1].filter((_, j) => parseInt(VIEW_HOURS[j]) >= shut)));
  const V = vals(m), topDep = deps[cut.indexOf(Math.max(...cut))];
  return `${head('Panel del comercio', 'Tu publicidad')}
    <div class="duo-w top-w"><div class="sec pad" ${r(3)}><div class="me-card admin"><span class="photo">${ic(sp.ic)}</span><span><b>${SHOP}</b><small>Comercio aliado${sp.ig ? ` · @${sp.ig}` : ''}</small><small>Hoy llevás ${num(d.imp[0])} vistas y ${num(d.ficha[0])} visitas a tu ficha</small></span><button class="mono me-go" data-ra="editshop">Editar ${ic('arrow')}</button></div></div>
    ${trio([[sumOf(d.mineNow.map(goingOf)), `estudiantes en ${mine === 1 ? 'la actividad' : `las ${mine} actividades`} que apoyás`], [validatedToday(), validatedToday() === 1 ? 'validado hoy' : 'validados hoy'], [waiting().length, 'por validar']], 4)}</div>
    ${st !== 'active' ? `<div class="sec pad"><div class="prop-sp">${ic('bell')}<span><b>Tu comercio está pausado.</b> No aparece en Beneficios ni como sponsor hasta que Bienestar lo reactive.</span></div></div>` : ''}
    <div class="sec pad dbar" ${r(4)}>${dseg('range', RANGES, n)}${csvLink('shop')}</div>
    <div class="sec pad kx-grid seven" role="group" aria-label="Elegí qué muestra el gráfico" ${r(4)}>${keys.map(k => metricCard('metric', k, k === m, METRICS[k][0], num(cur(k)), trend(k), METRICS[k][1])).join('')}</div>
    <div class="sec pad dgrid">
      ${yr ? dcard(5, `${METRICS[m][0]} por mes`, V[z] > V[0] ? `De ${num(V[0])} a ${num(V[z])}` : num(cur(m)), `${METRICS[m][0]} por mes, de ${B[0].name} a ${B[z].name}`, chartBox('shop', { kind: 'cols', vals: V, names: B.map(b => b.name), longs: B.map(b => cap1(b.long)), done: B.map(b => b.done), last: z, fmt: num, label: METRICS[m][0] }, 210), { cls: 'w8' })
        : dcard(5, `${METRICS[m][0]} por día`, num(cur(m)), METRICS[m][1], chartBox('shop', { kind: 'line', cur: V, prev: seriesOf(d, m, B, n), days: B.map(b => b.name), unit: METRICS[m][2], label: METRICS[m][0] }) + `<div class="lgd"><span><i></i>Este período</span><span><i class="pv"></i>${prevName(n)}</span></div>`, { cls: 'w8' })}
      <section class="dcard sun w4" ${r(6)}><span class="mono">Tu inversión por mes</span><b class="hero">US$ ${cost}</b><dl class="inv"><div><dt>Cuota</dt><dd>US$ 5</dd></div><div><dt>${mine} ${mine === 1 ? 'patrocinio' : 'patrocinios'}</dt><dd>US$ ${mine}</dd></div><div><dt>Visitas a tu ficha este mes</dt><dd>${num(f28)}</dd></div><div><dt>Canjes este mes</dt><dd>${num(c28)}</dd></div></dl>
        <div class="duo2"><div><b>${f28 ? usd(cost / f28, 3) : 'Sin datos'}</b><span>por visita a tu ficha</span></div><div><b>${c28 ? usd(cost / c28) : 'Sin datos'}</b><span>por canje</span></div></div></section>
      ${dcard(6, 'De la vista al canje', pct(cur('canjes'), cur('ficha')), 'de las visitas terminan en canje', `<div class="fn">${steps.map(([l, v], i) => `<div class="fn-row" data-tip="${l}\n${num(v)}${i ? ` · ${pct(v, steps[i - 1][1])} del paso anterior` : ''}"><span class="fn-l">${l}</span><div class="fn-bar"><i style="width:${Math.max(1.5, v / steps[0][1] * 100)}%;--i:${i}"></i></div><b>${num(v)}</b><em>${i ? pct(v, steps[i - 1][1], 0) : ''}</em></div>`).join('')}</div>
        <div class="duo2"><div><b>${num(cur('maps'))}</b>${trend('maps')}<span>tocaron «Cómo llegar»</span></div><div><b>${num(cur('ig'))}</b>${trend('ig')}<span>fueron a tu Instagram</span></div></div>`, { cls: 'w6' })}
      ${dcard(7, 'Dónde te ven', places[0].name.split(':')[0], `te da el ${pct(pm, cur('imp'), 0)} de tus vistas`, `<div class="hb">${places.map((x, i) => `<div class="hb-row" data-tip="${x.name}\n${num(x.imp)} vistas, ${pct(x.imp, cur('imp'), 0)} del total\n${num(x.ficha)} visitas a tu ficha"><span>${x.name.split(':')[0]}</span><i><em style="width:${x.imp / pm * 100}%;--i:${i}"></em></i><b>${num(x.imp)}</b></div>`).join('')}</div>`, { cls: 'w6' })}
      ${dcard(8, 'Cuándo te ven', `${DOWL[bd].slice(0, 3)} ${VIEW_HOURS[bh]} h`, shut && late ? `El ${pct(late, cur('imp'), 0)} te ve después de las ${shut} h, cuando cerraste` : 'El momento en que más te ven', weekHeat(heat.g, 'vistas', VIEW_HOURS), { cls: 'full' })}
      ${dcard(8, 'Quiénes te ven', topDep, `es el departamento que más te ve, con el ${pct(Math.max(...cut), reach, 0)}`, hbars(deps.map((x, i) => [x, cut[i]]), 'estudiantes'), { cls: 'w5' })}
      ${dcard(9, 'Frente a otros comercios', pct(bench[0][1], 1), `abre tu ficha. El promedio es ${pct(bench[0][2], 1)}`, `<div class="bn">${bench.map(([l, v, av], i) => { const top = Math.max(v, av) * 1.25; return `<div data-tip="${l}\nVos: ${pct(v, 1)}\nPromedio: ${pct(av, 1)}"><span>${l}</span><i><em style="width:${v / top * 100}%;--i:${i}"></em><u style="left:${av / top * 100}%"></u></i><b>${pct(v, 1)}</b></div>`; }).join('')}</div><div class="lgd"><span><i class="bx"></i>Tu comercio</span><span><i class="tk"></i>Promedio</span></div>`, { cls: 'w7' })}
      <div class="tips2 full" ${r(9)}>${free ? `<button class="propose" data-go="detail" data-p="${free.id}">${ic('plus')}<span><b>Apoyá «${free.title}»</b><small>${fromActs ? `Las actividades te dan el ${pct(fromActs, cur('imp'), 0)} de tus vistas.` : 'Tu comercio aparece en cada actividad que apoyás.'}</small></span></button>` : ''}
        <button class="propose" data-ra="newprop">${ic('cal')}<span><b>Proponé algo un ${DOWL[bd].toLowerCase()}, de ${VIEW_HOURS[bh]} h</b><small>Es cuando más estudiantes te ven.</small></span></button></div>
    </div>`;
};

/* resumen del administrador: asistencias de las últimas 4 semanas contra las 4 anteriores */
function attCard() {
  const at = attendance(), cur = at.slice(0, 28), prev = at.slice(28, 56), a = sumOf(cur), b = sumOf(prev);
  return dcard(6, 'Asistencias por día', `${num(a)} ${change(a, b)}`, `En el último mes. Hoy van ${num(at[0])}.`, chartBox('att', { kind: 'line', cur: [...cur].reverse(), prev: [...prev].reverse(), days: dayBuckets(28).map(b => b.name), unit: 'asistencias', label: 'Asistencias por día' }, 190) + '<div class="lgd"><span><i></i>Este período</span><span><i class="pv"></i>Mes anterior</span></div>', { act: '<button type="button" class="link" data-tab="a_stats">Ver estadísticas</button>' });
}

/* ========================= ADMINISTRADOR · ESTADÍSTICAS ========================= */
VIEWS.a_stats = function () {
  const n = UI.per, yr = isYear(n), w = win(n), sl = slice(), B = statBuckets(n), z = lastDone(B), vals = byBuckets(sl, B), m = UI.stat, fm = STAT[m][2];
  const [old, now] = yr ? [vals[0], vals[z]] : byBuckets(sl, [{ from: w * 2 - 1, to: w }, { from: w - 1, to: 0 }]), t = byBuckets(sl, [{ from: w - 1, to: 0 }])[0], ev = sl.events.filter(e => e.k < w);
  const trend = k => k === 'rate' || k === 'ret' ? growth(old[k], now[k], true) : yr ? growth(old[k], now[k]) : change(now[k], old[k]);
  const on = Object.keys(DIMS).filter(x => picked(x) >= 0);
  const ALL = { sdep: 'Departamento', sage: 'Edad', stur: 'Turno', styp: 'Actividad' };
  const top = `${head('Administración', 'Estadísticas')}
    <div class="sec pad dbar" ${r(3)}>${dseg('per', RANGES, n)}${t.parts >= MIN_GROUP ? csvLink('stats') : ''}</div>
    <div class="sec pad fsel" role="group" aria-label="Filtros" ${r(3)}>${Object.entries(DIMS).map(([k, x]) => `<select id="f-${k}" data-f="${k}" aria-label="${x.name}" class="${picked(k) >= 0 ? 'on' : ''}"><option value="" data-menu="${k === 'sage' || k === 'styp' ? 'Todas' : 'Todos'}">${ALL[k]}</option>${x.list().map((l, i) => `<option value="${i}"${picked(k) === i ? ' selected' : ''}>${l}${k === 'sage' ? ' años' : ''}</option>`).join('')}</select>`).join('')}${on.length ? '<button type="button" class="link" data-sf="clear">Quitar filtros</button>' : ''}</div>`;
  delete SHEETS.stats; delete SHEETS.deps;
  const msg = x => top + `<div class="sec pad" ${r(4)}><div class="privacy">${ic('people')}<p>${x}</p></div></div>`;
  if (t.reg < MIN_GROUP || (t.parts > 0 && t.parts < MIN_GROUP)) return msg(`<b>Hay menos de ${MIN_GROUP} estudiantes con esos filtros.</b> No mostramos el detalle para cuidar su identidad.`);
  if (!t.parts) return msg('<b>Nadie participó con esos filtros en este período.</b> Probá con un período más largo o quitá un filtro.');

  SHEETS.stats = { file: 'participacion', head: ['Período', ...Object.values(STAT).map(x => x[0])], rows: B.map((b, i) => [cap1(b.long), ...Object.keys(STAT).map(k => vals[i][k] === null ? '' : k === 'rate' || k === 'ret' ? pct(vals[i][k], 1) : vals[i][k])]) };
  const dep = groups('sdep', n).filter(g => g.reg), age = groups('sage', n), tur = groups('stur', n), typ = groups('styp', n), seen = x => x.filter(g => !g.hide && g.reg);
  SHEETS.deps = { file: 'participacion-por-departamento', head: ['Departamento', 'Registrados', 'Participantes', 'Participación', 'Asistencias'], rows: dep.map(g => g.hide ? [g.label, 'Menos de 5', '', '', ''] : [g.label, g.reg, g.parts, pct(g.rate, 1), g.att]) };
  const tops = x => seen(x).sort((p, q) => q.rate - p.rate), D = tops(dep), A = tops(age), TU = tops(tur), low = TU[TU.length - 1], evening = CH.filter(c => c.time >= '18:00').length;
  const grew = seen(typ).filter(g => g.a > 0).sort((x, y) => y.b / y.a - x.b / x.a)[0], fav = seen(typ).sort((x, y) => y.att - x.att)[0], attAll = sumOf(typ.map(g => g.att)), tm = Math.max(...typ.map(g => g.hide ? 0 : g.att));
  const isOn = (k, g) => picked(k) === g.i ? ' on' : picked(k) >= 0 ? ' dim' : '';
  const few = `<em class="few">Menos de ${MIN_GROUP} personas</em>`;
  const rel = UI.rel !== 'n', val = g => rel ? g.rate : g.parts;
  const bars = (k, rows) => { const mx = Math.max(.001, ...seen(rows).map(val)); return `<div class="lr pk2">${rows.map((g, i) => g.hide ? `<div class="lr-row off"><span class="nm">${g.label}</span>${few}</div>` : `<button type="button" class="lr-row${isOn(k, g)}" aria-pressed="${picked(k) === g.i}" data-sf="${k}|${g.i}" data-tip="${g.label}\n${num(g.parts)} de ${num(g.reg)} registrados participaron\n${num(g.att)} asistencias"><span class="nm">${g.label}</span><i><em style="width:${val(g) / mx * 100}%;--i:${i}"></em></i><b>${rel ? pct(g.rate, 1, 0) : num(g.parts)}</b></button>`).join('')}</div>`; };

  /* qué elige cada grupo: asistencias cada 100 registrados */
  const mk = UI.mx === 'sage' ? 'sage' : 'sdep', cols = (mk === 'sage' ? age : dep).filter(g => g.reg >= MIN_GROUP && !g.hide), ms = slice(mk), at = Object.fromEntries(cols.map((g, i) => [g.i, i]));
  const grid = TYPE_KEYS.map(() => cols.map(() => 0));
  ms.events.forEach(e => { if (e.k < w) { const c = at[DIMS[mk].of(ms.people[e.u])]; if (c !== undefined) grid[e.t][c]++; } });
  const rowsT = TYPE_KEYS.map((_, i) => i).filter(i => picked('styp') < 0 || i === picked('styp')), cell = (i, c) => grid[i][c] / cols[c].reg * 100, big = Math.max(1, ...rowsT.flatMap(i => cols.map((_, c) => cell(i, c))));
  /* frecuencia y momento de la semana */
  const per = {}; ev.forEach(e => { per[e.u] = (per[e.u] || 0) + 1; });
  const cnt = Object.values(per), freq = [['1 vez', x => x === 1], ['2 a 3 veces', x => x > 1 && x < 4], ['4 a 6 veces', x => x > 3 && x < 7], ['7 o más', x => x > 6]].map(([l, f]) => [l, cnt.filter(f).length]), often = freq[2][1] + freq[3][1];
  const hg = [1, 2, 3, 4, 5, 6, 0].map(w => [w, HOURS.map(() => 0)]), wd = {};
  ev.forEach(e => { const x = wd[e.k] ??= agoDate(e.k).getDay(); hg[(x + 6) % 7][1][e.h]++; });
  let best = [1, 0, -1]; hg.forEach(([w, row]) => row.forEach((v, j) => { if (v > best[2]) best = [w, j, v]; }));
  const V = vals.map(x => x[m]), up = yr && V[0] !== null && V[z] > V[0];

  return top + `
    <div class="sec pad kx-grid five" role="group" aria-label="Elegí qué muestra el gráfico" ${r(4)}>${Object.entries(STAT).map(([k, v]) => metricCard('stat', k, k === m, v[0], v[2](t[k]), trend(k), v[1])).join('')}</div>
    <div class="sec pad dgrid">
      ${dcard(5, `${STAT[m][0]} ${yr ? 'por mes' : n > 7 ? 'por semana' : 'por día'}`, up ? `De ${fm(V[0])} a ${fm(V[z])}` : fm(t[m]), up ? `${STAT[m][0]} por mes, de ${B[0].name} a ${B[z].name}` : STAT[m][1], chartBox('stats', { kind: 'cols', vals: V, names: B.map(b => b.name), longs: B.map(b => cap1(b.long)), done: B.map(b => b.done), last: z, fmt: fm, ratio: m === 'rate' || m === 'ret', label: STAT[m][0] }, 220), { cls: 'w8' })}
      ${A.length ? dcard(7, 'Por edad', `${A[0].label} años`, `es el grupo que más participa${A.length > 1 ? `. El que menos, ${A[A.length - 1].label}` : ''}`, bars('sage', age), { cls: 'w4', act: dseg('rel', [['r', '%'], ['n', 'Cantidad']], UI.rel) }) : ''}
      ${D.length ? dcard(6, 'Por departamento', `${D[0].label}, ${pct(D[0].rate, 1, 0)}`, 'Participantes sobre registrados. Tocá uno para filtrar.', `<div class="lr dp">${[...dep].sort((x, y) => (x.hide ? -1 : x.rate) < (y.hide ? -1 : y.rate) ? 1 : -1).map((g, i) => g.hide ? `<div class="lr-row off"><span class="nm">${g.label}</span>${few}</div>` : `<button type="button" class="lr-row${isOn('sdep', g)}" aria-pressed="${picked('sdep') === g.i}" data-sf="sdep|${g.i}" data-tip="${g.label}\n${num(g.parts)} de ${num(g.reg)} registrados\n${num(g.att)} asistencias, ${g.per.toLocaleString('es-AR', { maximumFractionDigits: 1 })} por persona"><span class="nm">${g.label}</span><i><em style="width:${g.rate * 100}%;--i:${i}"></em></i><b>${pct(g.rate, 1, 0)}</b>${spark(g.spark, `${g.label}: asistencias\nDe ${num(g.a)} a ${num(g.b)}`)}${growth(g.a, g.b)}</button>`).join('')}</div>`, { cls: 'w7', act: csvLink('deps') }) : ''}
      ${low ? dcard(7, 'Por turno', low.label, `es el turno que menos participa${low.label === 'Noche' ? `. Hay ${evening} de ${CH.length} actividades desde las 18 h` : ''}`, bars('stur', tur), { cls: 'w5', act: '<button type="button" class="link" data-newact>Crear actividad</button>' }) : ''}
      ${fav ? dcard(8, 'Por tipo de actividad', fav.label, !grew || grew.b <= grew.a ? 'La más elegida' : grew.i === fav.i ? 'La más elegida y la que más creció' : `La más elegida. La que más creció: ${grew.label}`, `<div class="lr ty2">${[...typ].sort((x, y) => y.att - x.att).map((g, i) => `<button type="button" class="lr-row${isOn('styp', g)}" style="--c:${TYPES[TYPE_KEYS[g.i]].c}" aria-pressed="${picked('styp') === g.i}" data-sf="styp|${g.i}" data-tip="${g.label}${g.hide ? '\nPocos datos' : `\n${num(g.att)} asistencias\n${num(Math.round(g.per100))} cada 100 registrados`}"><span class="tyi">${ic(TYPE_KEYS[g.i])}</span><span class="nm">${g.label}</span>${g.hide ? '<em class="few">Pocos datos</em>' : `<i><em style="width:${g.att / tm * 100}%;--i:${i}"></em></i><b>${pct(g.att, attAll, 0)}</b>${growth(g.a, g.b)}`}</button>`).join('')}</div>`, { cls: 'w6' }) : ''}
      ${dcard(10, 'Cuándo participan', `${DOWL[best[0]].slice(0, 3)} ${HOURS[best[1]]} h`, 'es el momento con más asistencias', weekHeat(hg, 'asistencias', HOURS), { cls: 'w6' })}
      ${cols.length ? dcard(9, 'Qué elige cada grupo', 'Cada 100 estudiantes', 'Asistencias de cada grupo, en proporción a sus registrados', `<div class="mxw"><div class="mx" style="--n:${cols.length}"><span></span>${cols.map(g => `<span class="hm-x">${g.label}</span>`).join('')}${rowsT.map(i => `<span>${TYPES[TYPE_KEYS[i]].label}</span>${cols.map((g, c) => { const v = cell(i, c), p = v / big; return `<i class="${p > .6 ? 'deep' : ''}" style="--a:${Math.round(6 + p * 94)}%" data-tip="${TYPES[TYPE_KEYS[i]].label} · ${g.label}\n${v.toLocaleString('es-AR', { maximumFractionDigits: 1 })} cada 100 registrados">${v.toLocaleString('es-AR', { maximumFractionDigits: v < 10 ? 1 : 0 })}</i>`; }).join('')}`).join('')}</div></div>`, { cls: 'w8', act: dseg('mx', [['sdep', 'Departamento'], ['sage', 'Edad']], mk) }) : ''}
      ${dcard(10, 'Cuántas veces participan', pct(often, t.parts, 0), 'de los participantes ya fue 4 veces o más', freq.some(x => x[1] > 0 && x[1] < MIN_GROUP) ? `<p class="dnote">Hay muy pocas personas para mostrar este detalle.</p>` : hbars(freq, 'estudiantes'), { cls: 'w4' })}
    </div>`;
};

/* ========================= INTERACCIONES ========================= */
function repaint(sel) {
  drawAgain = true; refresh();
  document.querySelector(sel)?.focus({ preventScroll: true });
}
document.addEventListener('click', e => {
  const el = e.target.closest('[data-ui],[data-sf],[data-csv]'); if (!el) return;
  const d = el.dataset;
  if (d.csv) return downloadCsv(d.csv);
  if (d.ui) { const [k, v] = d.ui.split('|'); UI[k] = k === 'range' || k === 'per' ? +v : v; return repaint(`[data-ui="${d.ui}"]`); }
  if (d.sf === 'clear') { UI.f = {}; return repaint('#f-sdep-b'); }
  const [k, i] = d.sf.split('|'); UI.f[k] = UI.f[k] === i ? '' : i;
  repaint(`[data-sf="${d.sf}"]`);
});
document.addEventListener('change', e => { const k = e.target.dataset.f; if (!k) return; UI.f[k] = e.target.value; repaint(`#f-${k}-b`); });
