/* =========================================================
   Avisos: lo que conecta a Estudiante, Administrador y Comercio.
   · Cada acción deja un aviso para el rol que corresponde (S.notes, en el estado compartido).
   · Si ese rol está abierto en la otra pantalla, le aparece al instante (push).
   · Todos quedan guardados en la campanita, y en el panel del administrador como movimientos.
   Se carga después de app.js y antes de roles.js.
   ========================================================= */
const MAX_NOTES = 60;
const myRole = () => S.role || 'student';
const notesOf = role => S.notes.filter(n => n.to === role);
const unread = role => notesOf(role).filter(n => !n.read).length;

/* to: 'student' | 'admin' | 'shop' · target: [pantalla, parámetro, pestaña] a la que lleva.
   title y text van como HTML: lo que escribe una persona ya llega escapado. No guarda: lo hace quien llama. */
let noteSeq = 0;
function notify(to, icon, title, text, target) {
  S.notes = [{ id: 'n' + Date.now().toString(36) + (noteSeq++) + Math.random().toString(36).slice(2, 5), to, icon, title, text, target, at: Date.now(), read: false }, ...S.notes].slice(0, MAX_NOTES);
}
function noteAgo(n) {
  if (!n.at) return n.ago || 'hoy';
  const m = Math.floor((Date.now() - n.at) / 6e4);
  return m < 1 ? 'ahora' : m < 60 ? `hace ${m} min` : m < 1440 ? `hace ${Math.floor(m / 60)} h` : `hace ${Math.floor(m / 1440)} d`;
}

/* ---------- campanita ---------- */
const noteRow = n => `<button class="note${n.read ? '' : ' new'}" data-note="${n.id}">
    <span class="note-ic">${ic(n.icon)}</span><span><b>${n.title}</b><small>${n.text}</small></span><em class="mono">${noteAgo(n)}</em></button>`;
function notesSheet() {
  const list = notesOf(myRole());
  openSheet(`<h2>Avisos</h2>
    <p class="sub">${{ student: 'Novedades de tus actividades, propuestas y beneficios.', admin: 'Lo que hacen estudiantes y comercios.', shop: 'Canjes, propuestas y actividades que apoyás.' }[myRole()]}</p>
    <div class="note-list">${list.length ? list.map(noteRow).join('') : '<div class="empty">Todavía no hay avisos.</div>'}</div>`);
  if (list.some(n => !n.read)) { list.forEach(n => { n.read = true; }); save(); paintBadges(); document.querySelectorAll('.bell i').forEach(i => i.remove()); }
}
function openNote(id) {
  const n = S.notes.find(x => x.id === id); if (!n) return;
  n.read = true;
  const [name, param, tab] = n.target || [];
  if (tab) S[name === 's_acts' ? 'shTab' : 'admTab'] = tab;
  save(); closeSheet(); paintBadges();
  if (name) go(name, param ?? null);
}

/* ---------- pendientes en la barra de navegación (solo lo que espera una acción) ---------- */
function paintBadges() {
  const todo = {
    a_acts: S.proposals.filter(p => p.status === 'pending').length,
    a_shops: S.suggested.length + Object.keys(SPONSORS).filter(n => S.shopStatus[n] === 'pending').length,
    s_redeem: S.role === 'shop' ? waiting().length : 0,
  };
  appTabs().forEach(b => { const n = todo[b.dataset.tab]; if (n) b.dataset.n = n; else delete b.dataset.n; });
  document.querySelectorAll('.pc-bell').forEach(b => { const n = unread(myRole()); if (n) b.dataset.n = n; else delete b.dataset.n; });
}

/* ---------- avisos que llegan desde la otra pantalla ---------- */
const seenNotes = new Set(S.notes.map(n => n.id));
function announce() {
  const fresh = S.notes.filter(n => !seenNotes.has(n.id));
  fresh.forEach(n => seenNotes.add(n.id));
  const mine = fresh.find(n => n.to === myRole() && !n.read);
  if (mine && current.name && current.name !== 'welcome' && current.name !== 'pause') showPush(mine);
}

/* ---------- comercios que suma el administrador desde Solicitudes ---------- */
const SP0 = Object.keys(SPONSORS), PK0 = PERKS.length;
function applyShops() {
  Object.keys(SPONSORS).forEach(n => { if (!SP0.includes(n)) delete SPONSORS[n]; });
  PERKS.length = PK0;
  (S.newShops || []).forEach(s => {
    const cat = s.cat || 'Comercio del barrio', where = s.where || 'Cerca del campus';   /* los guardados con una versión anterior no tienen rubro */
    SPONSORS[s.n] = { cat, ic: 'shop', c: 'var(--clay)', where, hrs: s.hrs, ig: s.ig };
    PERKS.push({ id: s.id, n: s.n, cat, ic: 'shop', c: 'var(--clay)', where, what: s.what, cost: s.cost, isNew: true });
  });
}
applyShops();
function addShopSheet(id) {
  const g = S.suggested.find(x => x.id === id); if (!g) return;
  openSheet(`<h2>Sumar a ${g.name}</h2>
    <p class="sub">Cargá los datos que van a ver los estudiantes en Beneficios.</p>
    <div class="form"><label><span class="mono">Rubro *</span><input id="ns-cat" maxlength="30" placeholder="Ej: Kiosco"></label>
    <label><span class="mono">Dirección *</span><input id="ns-where" maxlength="80" value="${esc(unesc(g.where))}" placeholder="Ej: Rosas 3050, San Justo"></label>
    <div class="two"><label><span class="mono">Horario *</span><input id="ns-hrs" maxlength="50" placeholder="Ej: Lun a Vie · 8 a 20 hs"></label><label><span class="mono">Instagram</span><input id="ns-ig" maxlength="31" placeholder="@comercio"></label></div>
    <label><span class="mono">Qué entrega *</span><input id="ns-what" maxlength="60" placeholder="Ej: 10% en tu compra"></label>
    <label><span class="mono">Puntos que cuesta</span><input id="ns-cost" type="number" min="20" step="10" value="80"></label></div>
    <div style="height:18px"></div><button class="btn" data-ra="addshop" data-rid="${g.id}">Publicar en Beneficios</button>`);
}

document.addEventListener('click', e => {
  const el = e.target.closest('[data-note]');
  if (el) openNote(el.dataset.note);
});
