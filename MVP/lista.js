/* =========================================================
   Lista desplegable con el estilo de la app.
   Reemplaza a cada <select>, que queda oculto y guarda el valor: quien lo lee o escucha
   su evento change no cambia nada. Se usa con mouse, dedo o teclado.
   Se carga después de app.js.
   ========================================================= */
let openList = null;                       /* la única lista abierta */

function closeList(focus) {
  if (!openList) return;
  const { box, btn } = openList; openList = null;
  box.classList.remove('open', 'up'); btn.setAttribute('aria-expanded', 'false'); btn.removeAttribute('aria-activedescendant');
  if (focus) btn.focus({ preventScroll: true });
}

function dressSelect(sel) {
  if (sel.dataset.list) return;
  sel.dataset.list = '1';
  const box = document.createElement('span'), btn = document.createElement('button'), menu = document.createElement('span'), id = sel.id || 'sel' + Math.random().toString(36).slice(2, 7);
  const name = sel.getAttribute('aria-label') || sel.closest('label')?.querySelector('span')?.textContent.replace(' *', '') || '';
  box.className = 'ls' + (sel.classList.contains('on') ? ' on' : '');
  btn.type = 'button'; btn.id = id + '-b'; btn.className = 'ls-b';
  btn.setAttribute('role', 'combobox'); btn.setAttribute('aria-haspopup', 'listbox'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', id + '-m');
  menu.className = 'ls-m'; menu.id = id + '-m'; menu.setAttribute('role', 'listbox'); if (name) menu.setAttribute('aria-label', name);
  const opts = [...sel.options].map((o, i) => {
    const el = document.createElement('span');
    el.id = `${id}-o${i}`; el.className = 'ls-o'; el.setAttribute('role', 'option');
    el.innerHTML = `<span></span>${ic('check')}`; el.firstChild.textContent = o.dataset.menu || o.textContent;
    el.addEventListener('pointerenter', () => mark(i));
    el.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); choose(i); });
    menu.append(el); return el;
  });
  let at = sel.selectedIndex;
  const paint = () => {
    const o = sel.options[sel.selectedIndex];
    btn.innerHTML = '<span></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
    btn.firstChild.textContent = o ? o.textContent : '';
    if (name) btn.setAttribute('aria-label', `${name}: ${o ? o.dataset.menu || o.textContent : ''}`);
    opts.forEach((x, i) => x.setAttribute('aria-selected', i === sel.selectedIndex));
  };
  function mark(i, scroll) {
    at = Math.max(0, Math.min(opts.length - 1, i));
    opts.forEach((x, j) => x.classList.toggle('at', j === at));
    btn.setAttribute('aria-activedescendant', opts[at].id);
    if (scroll) scrollInside(opts[at].parentElement, opts[at]);
  }
  function open() {
    closeList();
    openList = { box, btn }; box.classList.add('open'); btn.setAttribute('aria-expanded', 'true');
    /* si abajo no entra y arriba sí, se abre hacia arriba */
    const area = (box.closest('.sheet') || document.getElementById('screen')).getBoundingClientRect(), b = btn.getBoundingClientRect(), h = menu.offsetHeight + 12;
    box.classList.toggle('up', area.bottom - b.bottom < h && b.top - area.top > h);
    mark(Math.max(0, sel.selectedIndex), true);
  }
  function choose(i) {
    const changed = sel.selectedIndex !== i;
    sel.selectedIndex = i; paint(); closeList(true);
    if (changed) sel.dispatchEvent(new Event('change', { bubbles: true }));
  }
  btn.addEventListener('click', e => { e.preventDefault(); box.classList.contains('open') ? closeList() : open(); });
  btn.addEventListener('keydown', e => {
    const on = box.classList.contains('open'), k = e.key;
    if (!on) { if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(k)) { e.preventDefault(); open(); } return; }
    if (k === 'Tab') return closeList();
    const to = { ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: opts.length - 1 }[k];
    if (to !== undefined) { e.preventDefault(); return mark(to, true); }
    if (k === 'Enter' || k === ' ') { e.preventDefault(); return choose(at); }
    if (k === 'Escape') { e.preventDefault(); e.stopPropagation(); return closeList(true); }
    if (k.length === 1) { const n = opts.length, hit = [...Array(n).keys()].map(j => (at + 1 + j) % n).find(j => opts[j].textContent.toLowerCase().startsWith(k.toLowerCase())); if (hit !== undefined) mark(hit, true); }
  });
  sel.addEventListener('change', paint);
  sel.tabIndex = -1; sel.setAttribute('aria-hidden', 'true'); sel.classList.add('ls-n');
  sel.before(box); box.append(btn, menu, sel);      /* el botón va primero: así el texto de la etiqueta lo activa a él */
  paint();
}
const dressSelects = root => root?.querySelectorAll('select').forEach(dressSelect);

document.addEventListener('pointerdown', e => { if (openList && !openList.box.contains(e.target)) closeList(); });
{ const base = afterRender; afterRender = function (name) { closeList(); base(name); dressSelects(view); }; }
{ const base = openSheet; openSheet = function (html) { closeList(); const x = base(html); dressSelects(document.getElementById('sheet')); return x; }; }
