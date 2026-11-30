/* =========================================================
   DESAFÍO BIENESTAR — MVP mockeado (sin backend). Todo vive en memoria
   + localStorage para que la demo recuerde tu progreso.

   Triple impacto (Modelo Sistema B):
   · Social    → vínculos entre estudiantes, bienestar, pertenencia
   · Ambiental → forestación, huertas, reciclaje, espacios verdes
   · Económico → alianzas UNLaM (B2B) + Municipio (B2G) + empresas
   ========================================================= */

/* ---------- íconos (trazo, 24x24) ---------- */
const P = {
  fore:  'M12 21v-9m0 0c-4.2 0-6.5-2.8-6.5-7.5C9.7 4.5 12 7.3 12 12Zm0 3c3.3 0 5.5-2.2 5.5-5.8-3.3 0-5.5 2.2-5.5 5.8Z',
  huerta:'M3.5 20.5h17M12 20.5v-6.5m0 0c-3.3 0-5.3-2-5.3-5.5 3.3 0 5.3 2 5.3 5.5Zm0-2c0-3.3 2-5.5 5.3-5.5 0 3.3-2 5.5-5.3 5.5ZM6 20.5l1-2.5m10 2.5-1-2.5',
  cam:   'M8.2 3.5c1.6 0 2.6 2 2.6 4.3S9.7 12 8.2 12 5.6 10.1 5.6 7.8s1-4.3 2.6-4.3ZM7 15h2.4M15.8 8.5c1.6 0 2.6 2 2.6 4.3S17.3 17 15.8 17s-2.6-1.9-2.6-4.2 1-4.3 2.6-4.3ZM14.6 20h2.4',
  rec:   'M19.5 12a7.5 7.5 0 0 1-12.8 5.3M4.5 12a7.5 7.5 0 0 1 12.8-5.3M17.6 3v3.8h-3.8M6.4 21v-3.8h3.8',
  desc:  'M8 3h8a1.2 1.2 0 0 1 1.2 1.2v15.6A1.2 1.2 0 0 1 16 21H8a1.2 1.2 0 0 1-1.2-1.2V4.2A1.2 1.2 0 0 1 8 3ZM3.5 3.5l17 17M11 18h2',
  pin:   'M12 21s-6-5.4-6-10.5a6 6 0 0 1 12 0C18 15.6 12 21 12 21Zm0-8.2a2.3 2.3 0 1 0 0-4.6 2.3 2.3 0 0 0 0 4.6Z',
  back:  'M15 5 8 12l7 7',
  arrow: 'M5 12h14m-5-5 5 5-5 5',
  seal:  'M9 3h6v5l3 3v3H6v-3l3-3zM5 18h14M7 21h10',
  check: 'M5 12.5 10 17 19 7',
  bell:  'M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15ZM10 21h4',
  people:'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM2.5 20c.6-3.5 3.2-5.5 6.5-5.5s5.9 2 6.5 5.5M16 4.2a3.4 3.4 0 0 1 0 6.6M18 14.8c2 .6 3.2 2.4 3.5 5.2',
  heart: 'M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z',
  hug:   'M7 7.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM17 7.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM3 21v-6a4 4 0 0 1 4-4h1.5L12 14l3.5-3H17a4 4 0 0 1 4 4v6',
  chat:  'M4 5h16v11H9l-5 4Z',
  share: 'M12 15V3m0 0L7.5 7.5M12 3l4.5 4.5M5 12v8h14v-8',
  plus:  'M12 5v14M5 12h14',
  ear:   'M7 9a5 5 0 0 1 10 0c0 3-3 4-3 7a3 3 0 0 1-5.5 1.6M10 9.5a2 2 0 0 1 4 0',
  build: 'M3 21h18M5 21V8l7-4 7 4v13M9 21v-5h6v5M9 11h.01M15 11h.01',
  coin:  'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM14.5 9.5c-.4-1-1.4-1.5-2.5-1.5-1.5 0-2.5.8-2.5 2s1 1.6 2.5 2 2.5.9 2.5 2-1 2-2.5 2c-1.2 0-2.2-.6-2.6-1.6M12 6.5V8m0 8v1.5',
  swap:  'M4 8h13l-3.5-3.5M20 16H7l3.5 3.5',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13.5V12l3 2',
  search:'M10.5 18a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15ZM16 16l5 5',
  gift:  'M4 10h16v10H4ZM3 7h18v3H3ZM12 7v13M12 7c-1.5-3-5-3.5-5-1.2C7 7 9.5 7 12 7Zm0 0c1.5-3 5-3.5 5-1.2C17 7 14.5 7 12 7Z',
  shop:  'M4 9 5.5 4h13L20 9M4 9v11h16V9M4 9h16M9 20v-6h6v6',
  soli:  'M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10ZM9 12h6M12 9v6',
  cup:   'M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5ZM16 10.5h1.5a2.5 2.5 0 0 1 0 5H16M8.5 3.5v2.5M12.5 3.5v2.5',
  gym:   'M6.5 8v8M17.5 8v8M3.5 10v4M20.5 10v4M6.5 12h11',
  seed:  'M12 20c-3.5 0-6-2.6-6-6.2C6 9.6 9 6 12 4c3 2 6 5.6 6 9.8 0 3.6-2.5 6.2-6 6.2ZM12 20v-7',
  root:  'M12 3v9m0 0c-2 2-3.5 4.5-4 8m4-8c2 2 3.5 4.5 4 8m-4-8v8M6 8c2 0 4 1 6 4m6-4c-2 0-4 1-6 4',
  cal:   'M4 6h16v14H4ZM4 10h16M8 3.5V7M16 3.5V7M8 14h2M14 14h2M8 17h2',
  user:  'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4.5 20.5c.8-4 3.8-6 7.5-6s6.7 2 7.5 6',
  comp:  'M5 9h14l-1.4 11.2a1 1 0 0 1-1 .8H7.4a1 1 0 0 1-1-.8ZM4 6h16v3H4ZM9.5 3.5h5V6h-5ZM12 18v-3.5m0 0c-2.2 0-3.3-1.2-3.3-3.2 2.2 0 3.3 1.2 3.3 3.2Zm0 0c0-2 1.1-3.2 3.3-3.2 0 2-1.1 3.2-3.3 3.2Z',
  pares: 'M3.5 5.5c3-1.2 5.8-1 8.5 1 2.7-2 5.5-2.2 8.5-1v13c-3-1.2-5.8-1-8.5 1-2.7-2-5.5-2.2-8.5-1ZM12 6.5v13',
};
const LOGO = (cls = '') => `<svg class="logo3 ${cls}" viewBox="0 0 64 64" aria-hidden="true">
  <g class="lf l1"><path d="M0-1C.55-1 .62-.3 .42.35 .27.8 .1 1 0 1-.15 1-.45.75-.5.2-.55-.5-.45-1 0-1Z" fill="#78C092" transform="translate(15.5 32) rotate(-28) scale(14.5 15.2)"/></g>
  <g class="lf l2"><path d="M0-1C.55-1 .62-.3 .42.35 .27.8 .1 1 0 1-.15 1-.45.75-.5.2-.55-.5-.45-1 0-1Z" fill="#55A774" transform="translate(37.9 15.5) rotate(24) scale(12 13.5)"/></g>
  <g class="lf l3"><path d="M0-1C.55-1 .62-.3 .42.35 .27.8 .1 1 0 1-.15 1-.45.75-.5.2-.55-.5-.45-1 0-1Z" fill="#88D39C" transform="translate(43.5 44) rotate(39) scale(19 20)"/></g>
</svg>`;
const ic = (k, cls = 'ic') => `<svg class="${cls}" viewBox="0 0 24 24"><path d="${P[k]}"/></svg>`;

/* ---------- datos mock ---------- */
const TYPES = {
  fore:   { label: 'Forestación',  c: 'var(--moss)'   },
  huerta: { label: 'Huerta',       c: 'var(--soil)'   },
  cam:    { label: 'Caminata',     c: 'var(--river)'  },
  rec:    { label: 'Reciclaje',    c: 'var(--teal)'   },
  desc:   { label: 'Desconexión',  c: 'var(--tomato)' },
  soli:   { label: 'Solidaria',    c: 'var(--clay)'   },
  comp:   { label: 'Compost',      c: '#8B5E34' },
  pares:  { label: 'Entre pares',  c: 'var(--indigo)' },
};

/* ---------- fechas: la demo siempre transcurre hoy ----------
   Cada día se guarda como un número relativo (17 = hoy, 18 = mañana, 16 = ayer…)
   y se muestra con la fecha real del día en que se abre la demo. */
const TODAY = 17;
/* ?hoy=AAAA-MM-DD en la URL simula otra fecha (solo para probar) */
const NOW = (() => { const q = new URLSearchParams(location.search).get('hoy'); const d = q && !isNaN(new Date(q + 'T12:00')) ? new Date(q + 'T12:00') : new Date(); d.setHours(12, 0, 0, 0); return d; })();
const dateOf = n => new Date(NOW.getTime() + (n - TODAY) * 864e5);
const DOW3 = ['DOM', 'LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB'];
const DOWL = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const MESL = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const dnum = n => dateOf(n).getDate();                                                              /* 21 */
const dm = n => { const d = dateOf(n); return d.getDate() + '/' + (d.getMonth() + 1); };           /* 21/11 */
const dmon = n => { const d = dateOf(n); return String(d.getDate()).padStart(2, '0') + ' ' + MES[d.getMonth()].toUpperCase(); };   /* 06 NOV */
const dowOf = n => n === TODAY ? 'Hoy' : n === TODAY + 1 ? 'Mañana' : DOWL[dateOf(n).getDay()];
/* semana del cuatrimestre (el 2C2026 arranca el lunes 17 de agosto) */
const SEMANA = Math.min(18, Math.max(1, Math.floor((NOW - new Date(2026, 7, 17)) / (7 * 864e5)) + 1));
const todayLbl = () => { const d = dateOf(TODAY); return `${DOWL[d.getDay()].slice(0, 3)} ${d.getDate()} ${MES[d.getMonth()]} · Semana ${SEMANA}`; };
/* la tira de la agenda: de ayer a 5 días adelante */
const WEEK = [16, 17, 18, 19, 20, 21, 22].map(n => ({ d: DOW3[dateOf(n).getDay()], n }));
const rangeLbl = (a, b, short) => { const A = dateOf(a), B = dateOf(b), M = short ? MES : MESL;
  return A.getMonth() === B.getMonth() ? `${A.getDate()}${short ? '–' : ' al '}${B.getDate()} ${short ? '' : 'de '}${M[B.getMonth()]}`
    : `${A.getDate()} ${short ? '' : 'de '}${M[A.getMonth()]}${short ? ' – ' : ' al '}${B.getDate()} ${short ? '' : 'de '}${M[B.getMonth()]}`; };

const CH = [
  { id: 'desc', type: 'desc', day: 17, dow: 'Hoy', time: '18:00', mins: 20, pts: 35, ronda: 1, featured: true,
    title: 'Mate sin pantallas antes de parciales', place: 'Pulmón verde, frente a la Biblioteca',
    org: 'Centro de Estudiantes', going: 11, cap: 20, sponsor: 'Café de la Puerta 1', sponsorTxt: 'Pone el agua caliente y las facturas de la ronda.',
    text: 'Veinte minutos en ronda, celulares en una canasta en el medio. Se charla de lo que surja: la cursada, la vida, el último parcial. Nadie te obliga a hablar.',
    bring: ['Tu mate (o no, siempre hay uno girando)', 'El celu en la mochila'],
    yieldN: '20′', yieldT: 'sin pantalla, en grupo, a la luz del día.' },
  { id: 'huerta', type: 'huerta', day: 18, dow: 'Mañana', time: '13:00', mins: 15, pts: 40, ronda: 0,
    title: 'Siembra de primavera en la huerta', place: 'Huerta del Dto. de Ingeniería',
    org: 'Bienestar Estudiantil UNLaM', going: 8, cap: 12, sponsor: 'Vivero Las Talas', sponsorTxt: 'Dona los plantines y presta las herramientas de la jornada.',
    text: 'Pasamos lechuga, albahaca y tomate de los almácigos a los bancales. Lo que se coseche va al comedor universitario. Llegás, te damos guantes, te vas con tierra en las manos.',
    bring: ['Ropa que se pueda ensuciar', 'Botella de agua'],
    yieldN: '12', yieldT: 'plantines nuevos en la huerta comunitaria.' },
  { id: 'cam', type: 'cam', day: 19, dow: 'Jueves', time: '12:30', mins: 15, pts: 25, ronda: 4,
    title: 'Vuelta al campus entre parciales', place: 'Salida Puerta 2 · Florencio Varela 1903',
    org: 'Bienestar Estudiantil UNLaM', going: 23, cap: 40, sponsor: 'Gimnasio Barrio Activo', sponsorTxt: 'Pone la hidratación en la llegada.',
    text: 'Una vuelta tranquila al campus, sin cronómetro ni ranking. Ideal para despejar la cabeza antes o después de rendir. Volvemos a tiempo para la próxima clase.',
    bring: ['Calzado cómodo'],
    yieldN: '1,2', yieldT: 'km caminados entre árboles, no entre pestañas.' },
  { id: 'rec', type: 'rec', day: 20, dow: 'Viernes', time: '17:00', mins: 10, pts: 30, ronda: 0,
    title: 'Punto limpio: tapitas y PET', place: 'Hall del Edificio de Ingeniería',
    org: 'Municipio de La Matanza · Ambiente', going: 6, cap: 15, sponsor: 'Verde Envases', sponsorTxt: 'Aporta contenedores y bolsas: el insumo no lo pagás vos ni la facultad.',
    text: 'Clasificamos lo que juntó la facultad durante la semana. Las tapitas van a una campaña solidaria y el PET a una cooperativa de reciclado de la zona.',
    bring: ['Tapitas y botellas limpias, si tenés'],
    yieldN: '≈1,5', yieldT: 'kg de residuos recuperados por persona.' },
  { id: 'fore', type: 'fore', day: 21, dow: 'Sábado', time: '10:00', mins: 150, pts: 120, ronda: 4, long: true,
    title: 'Jornada de forestación: 200 nativos en el campus', place: 'Parque detrás del Polideportivo',
    org: 'Municipio de La Matanza · Ambiente', going: 86, cap: 150, sponsor: 'Vivero Las Talas', sponsorTxt: 'Dona plantines nativos y asesora la plantación.',
    text: 'La jornada grande del cuatri. Estudiantes de todos los departamentos, en equipos mezclados, plantamos 200 ceibos, talas y jacarandás con el Vivero Las Talas. Hay mate, música y almuerzo a la canasta al final. Podés venir un rato o quedarte toda la mañana.',
    bring: ['Gorra y protector solar', 'Guantes, si tenés', 'Algo para compartir'],
    yieldN: '200', yieldT: 'árboles nativos plantados entre estudiantes de toda la facu.' },
  { id: 'estudio', type: 'pares', day: 18, dow: 'Mañana', time: '18:00', mins: 45, pts: 45, ronda: 2,
    title: 'Ronda de estudio antes del parcial de Análisis II', place: 'Biblioteca · Sala grupal 2',
    org: 'Tutorías DIIT', going: 17, cap: 24, sponsor: 'Fotocopiadora del CEI', sponsorTxt: 'Imprime las guías de ejercicios sin cargo.',
    text: 'Estudiantes que ya aprobaron la materia acompañan a los que rinden la semana que viene. Se repasan ejercicios en grupos chicos, sin vergüenza de preguntar. Nadie rinde solo.',
    bring: ['Apuntes y guía de ejercicios', 'Ganas de preguntar'],
    yieldN: '3', yieldT: 'tutores pares acompañan a los 24 estudiantes, en grupos de 8.' },
  { id: 'viandas', type: 'soli', day: 19, dow: 'Jueves', time: '17:00', mins: 60, pts: 55, ronda: 0,
    title: 'Cocina solidaria: viandas para el comedor', place: 'Cocina del comedor universitario',
    org: 'Bienestar Estudiantil UNLaM', going: 21, cap: 25, sponsor: 'Panadería La Espiga', sponsorTxt: 'Dona el pan para las viandas.',
    text: 'Cocinamos en equipo con verduras de la huerta del campus. Las viandas van al comedor para estudiantes que cursan todo el día y no llegan a almorzar.',
    bring: ['Pelo atado', 'Delantal, si tenés'],
    yieldN: '120', yieldT: 'viandas para compañeros que cursan todo el día.' },
  { id: 'apoyo', type: 'soli', day: 21, dow: 'Sábado', time: '14:00', mins: 120, pts: 100, ronda: 1, long: true,
    title: 'Apoyo escolar en el barrio', place: 'Centro comunitario de San Justo',
    org: 'UNLaM · Extensión Universitaria', going: 38, cap: 60, sponsor: 'Librería Illia', sponsorTxt: 'Dona cuadernos y útiles para los chicos.',
    text: 'Una tarde con chicos y chicas de primaria y secundaria del barrio: tareas, lectura y juegos de matemática. Vas en pareja con alguien de otra carrera. La facu sale al territorio.',
    bring: ['Lápices y algún libro que ya no uses', 'Paciencia y buena onda'],
    yieldN: '45', yieldT: 'chicos acompañados por estudiantes universitarios.' },
  { id: 'maraton', type: 'cam', day: 22, dow: 'Domingo', time: '09:00', mins: 90, pts: 110, ronda: 3, long: true,
    sponsor: 'Andén Deportes', sponsorTxt: 'Pone remeras, hidratación y cronometraje. Por cada kilómetro corrido dona útiles al apoyo escolar del barrio.',
    title: 'Maratón solidaria 5K UNLaM', place: 'Largada: Puerta 1 · vuelta por el campus y el barrio',
    org: 'Andén Deportes + Bienestar Estudiantil', going: 214, cap: 400,
    text: 'Corrés, trotás o caminás: lo importante es llegar. 5 km por el campus y el barrio, con postas de hidratación y música en la llegada. Cada kilómetro que suman los estudiantes se convierte en útiles para el apoyo escolar.',
    bring: ['Zapatillas cómodas', 'Ganas de aguantar hasta el final'],
    yieldN: '1.070', yieldT: 'km corridos entre todos = útiles para 45 chicos del barrio.' },
  { id: 'compost', type: 'comp', day: 20, dow: 'Viernes', time: '13:00', mins: 15, pts: 30, ronda: 0,
    title: 'Compost del comedor: de residuo a abono', place: 'Patio detrás del comedor universitario',
    org: 'Bienestar Estudiantil UNLaM', going: 9, cap: 16, sponsor: 'Vivero Las Talas', sponsorTxt: 'Aporta tierra y corteza para las composteras.',
    text: 'Separamos los orgánicos del comedor, los mezclamos con hojas secas y damos vuelta las composteras. En unas semanas ese abono vuelve a la huerta del campus. Te enseñamos todo en el momento.',
    bring: ['Guantes, si tenés', 'Ropa que se pueda ensuciar'],
    yieldN: '≈2', yieldT: 'kg de orgánicos por persona que vuelven a la huerta como abono.' },
  { id: 'picnic', type: 'desc', day: 22, dow: 'Domingo', time: '16:00', mins: 180, pts: 90, ronda: 3, long: true,
    title: 'Tarde sin pantallas: picnic de fin de cuatri', place: 'Pulmón verde central del campus',
    org: 'Centro de Estudiantes', going: 132, cap: 250, sponsor: 'Panadería La Espiga', sponsorTxt: 'Pone el pan casero y las facturas para compartir.',
    text: 'Una tarde larga para cerrar el cuatrimestre: juegos de mesa, ronda de guitarras, feria de huerta y una canasta para los celulares. Venís con quien quieras y te vas conociendo gente de otras carreras.',
    bring: ['Mantel o lona', 'Juego de mesa, si tenés', 'Algo rico para compartir'],
    yieldN: '3 h', yieldT: 'sin pantalla, con gente de todas las carreras.' },
  { id: 'lectura', type: 'desc', day: 18, dow: 'Mañana', time: '15:30', mins: 20, pts: 30, ronda: 0,
    title: 'Ronda de lectura al sol', place: 'Patio del Dto. de Humanidades',
    org: 'Centro de Estudiantes', going: 5, cap: 15,
    text: 'Veinte minutos de lectura en silencio, en ronda y al aire libre. Traés lo que estés leyendo, apuntes o una novela: lo importante es frenar un rato y estar con otros.',
    bring: ['Algo para leer', 'Una manta o un buzo'],
    yieldN: '20′', yieldT: 'de lectura sin pantalla, al aire libre.' },
];
const byId = id => CH.find(c => c.id === id);
const dur = m => m < 60 ? `${m}<small>min</small>` : `${Math.floor(m / 60)}<small>h</small>${m % 60 ? (m % 60) + '<small>min</small>' : ''}`;
const durTxt = m => m < 60 ? m + ' min' : Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + (m % 60) + ' min' : '');

const HISTORY = [
  { type: 'desc',   t: 'Almuerzo sin celulares',    date: dmon(TODAY - 1) },
  { type: 'rec',    t: 'Separación de residuos',    date: dmon(TODAY - 4) },
  { type: 'cam',    t: 'Caminata al lago',          date: dmon(TODAY - 11) },
  { type: 'fore',   t: 'Jornada de forestación',    date: dmon(TODAY - 16) },
  { type: 'huerta', t: 'Armado de bancales',        date: '29 OCT' },
  { type: 'fore',   t: 'Plantación de ceibos',      date: '18 OCT' },
];

const MOODS = [
  { k: 1, l: 'Agotado' }, { k: 2, l: 'Cargado' }, { k: 3, l: 'Normal' }, { k: 4, l: 'Bien' }, { k: 5, l: 'Con pila' },
];

const PERKS = [
  { id: 'vivero', n: 'Vivero Las Talas',        cat: 'Vivero',      ic: 'fore',  c: 'var(--moss)',   where: 'San Justo · a 4 cuadras',   what: '15% en plantines y macetas', cost: 150 },
  { id: 'cafe',   n: 'Café de la Puerta 1',     cat: 'Cafetería',   ic: 'cup',   c: 'var(--soil)',   where: 'Frente al campus',          what: 'Café con medialuna',          cost: 80 },
  { id: 'libro',  n: 'Librería Illia',          cat: 'Librería', lvl: 1,    ic: 'pares', c: 'var(--indigo)', where: 'Av. Illia · San Justo',     what: '10% en libros y útiles',      cost: 120 },
  { id: 'gym',    n: 'Gimnasio Barrio Activo',  cat: 'Gimnasio', lvl: 2,    ic: 'gym',   c: 'var(--river)',  where: 'San Justo centro',          what: 'Una semana libre',            cost: 300 },
  { id: 'fotoc',  n: 'Fotocopiadora del CEI',   cat: 'Campus',      ic: 'shop',  c: 'var(--teal)',   where: 'Planta baja · Ingeniería',  what: '50 copias sin cargo',         cost: 120 },
  { id: 'bici',   n: 'Bicicletería La Rueda',   cat: 'Movilidad', lvl: 2,   ic: 'cam',   c: 'var(--clay)',   where: 'Av. Illia · San Justo',     what: 'Service de bici a mitad de precio', cost: 300 },
];
/* posición de cada desafío en el mapita del campus (% x, % y) */
const PINS = { lectura: [58, 62], compost: [30, 56], huerta: [20, 30], desc: [52, 46], estudio: [64, 22], cam: [40, 76], rec: [74, 74], fore: [88, 40] };
/* filtros del listado, como en el wireframe */
const GROUPS = { nat: ['fore', 'huerta', 'rec', 'comp'], bien: ['desc', 'cam'], social: ['soli', 'pares'] };

const FACES = [['MB', '#F3C13A'], ['AG', '#E3EADC'], ['FS', '#F1C9B9'], ['IA', '#B9DCC2'], ['PV', '#C9DDE6']];
const faces = n => FACES.slice(0, n).map(([t, b]) => `<span style="background:${b}">${t}</span>`).join('');

/* ---------- comercios que apoyan actividades (datos de ejemplo) ---------- */
const SPONSORS = {
  'Café de la Puerta 1':    { cat: 'Cafetería',     ic: 'cup',   c: 'var(--soil)',   where: 'Av. Illia 3400 · frente a la Puerta 1, San Justo', hrs: 'Lun a Sáb · 7 a 21 hs',  ig: 'cafedelapuerta1' },
  'Vivero Las Talas':       { cat: 'Vivero local',  ic: 'fore',  c: 'var(--moss)',   where: 'Las Talas 1250 · San Justo, La Matanza',          hrs: 'Lun a Sáb · 8 a 18 hs',  ig: 'viverolastalas' },
  'Gimnasio Barrio Activo': { cat: 'Gimnasio',      ic: 'gym',   c: 'var(--river)',  where: 'Arieta 2850 · San Justo centro',                  hrs: 'Lun a Vie · 7 a 22 hs',  ig: 'barrioactivo.gym' },
  'Verde Envases':          { cat: 'Insumos y reciclado', ic: 'rec', c: 'var(--teal)', where: 'Parque Industrial · La Matanza',                  hrs: 'Lun a Vie · 8 a 17 hs',  ig: 'verdeenvases' },
  'Fotocopiadora del CEI':  { cat: 'Campus',        ic: 'shop',  c: 'var(--teal)',   where: 'Planta baja · Dto. de Ingeniería, UNLaM',         hrs: 'Lun a Vie · 8 a 20 hs',  ig: 'cei.unlam' },
  'Panadería La Espiga':    { cat: 'Panadería',     ic: 'cup',   c: 'var(--soil)',   where: 'Rosas 3120 · San Justo',                          hrs: 'Todos los días · 6 a 21 hs', ig: 'panaderialaespiga' },
  'Librería Illia':         { cat: 'Librería',      ic: 'pares', c: 'var(--indigo)', where: 'Av. Illia 3510 · San Justo',                      hrs: 'Lun a Sáb · 9 a 20 hs',  ig: 'libreriaillia' },
  'Bicicletería La Rueda':  { cat: 'Movilidad',     ic: 'cam',   c: 'var(--clay)',   where: 'Av. Illia 3600 · San Justo',                      hrs: 'Lun a Sáb · 9 a 19 hs',  ig: 'bicicleterialarueda' },
  'Andén Deportes':         { cat: 'Indumentaria deportiva', ic: 'cam', c: 'var(--river)', where: 'Almafuerte 2290 · San Justo',               hrs: 'Lun a Sáb · 10 a 20 hs', ig: 'andendeportes' },
};
PERKS.forEach(p => { const sp = SPONSORS[p.n]; if (sp) p.where = sp.where; });   /* una sola dirección por comercio, en toda la app */
const IG_SVG = '<svg class="ic" viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.3 6.7h.01"/></svg>';
function sponsorCard(c, i) {
  const sp = SPONSORS[c.sponsor] || {};
  const where = c.sponsorWhere || sp.where, ig = String(c.sponsorIg || sp.ig || '').replace(/^@/, '');
  const map = where ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.sponsor + ' ' + where)}` : '';
  return `<div class="sponsor" style="--sc:${sp.c || 'var(--soil)'}" ${r(i)}>
    <span class="mono">Comercio aliado · apoya esta actividad</span>
    <div class="sp-main"><span class="sp-ic">${ic(sp.ic || 'shop')}</span><div><b>${c.sponsor}</b>${sp.cat ? `<em>${sp.cat}</em>` : ''}</div></div>
    ${c.sponsorTxt ? `<p class="sp-what">${c.sponsorTxt}</p>` : ''}
    ${where ? `<div class="sp-row">${ic('pin')}<span>${where}</span></div>` : ''}
    ${sp.hrs ? `<div class="sp-row">${ic('clock')}<span>${sp.hrs}</span></div>` : ''}
    ${where || ig ? `<div class="sp-links">${where ? `<a class="sp-chip" data-track="${c.sponsor}|maps" href="${map}" target="_blank" rel="noopener">${ic('pin')}Cómo llegar</a>` : ''}${ig ? `<a class="sp-chip" data-track="${c.sponsor}|ig" href="https://instagram.com/${encodeURIComponent(ig)}" target="_blank" rel="noopener">${IG_SVG}@${ig}</a>` : ''}</div>` : ''}
  </div>`;
}

/* ---------- estado ---------- */
const DEFAULT = { uni: 'unlam', earned: 340, agDay: null, onboarded: false, name: 'Lu', pauseMin: 5, interests: ['fore', 'desc'], carrera: 'Ingeniería', turno: 'Tarde', points: 340,
                  joined: ['desc', 'huerta'], done: [], pauses: 0, filter: 'all', mood: null, after: [],
                  met: 0, perks: [], q: '', impTab: 'yo', codes: {},
                  role: 'student', validated: [], suggested: [{ id: 'g1', name: 'Kiosco Don Pepe', where: 'Rosas 3050 · San Justo', by: 'Pilar V. · Derecho', status: 'new' }], deleted: [], shopStatus: { 'Bicicletería La Rueda': 'pending' }, userState: {}, track: {}, perkOver: {}, admTab: 'pend', shTab: 'mine',
                  proposals: [
                    { id: 'p1', uid: 'u1', from: 'student', by: 'Mica B. · Humanidades', title: 'Torneo de ajedrez en el hall', type: 'pares', day: 21, time: '16:00', place: 'Hall del Edificio de Ingeniería', text: 'Partidas rápidas de 10 minutos, abiertas a todas las carreras. Se arman parejas al llegar.', status: 'pending' },
                    { id: 'p2', from: 'shop', by: 'Café de la Puerta 1', title: 'Desayuno saludable antes del parcial', type: 'desc', day: 20, time: '08:30', place: 'Frente a la Puerta 1', text: 'Un desayuno corto y sin pantallas antes de rendir. Cada estudiante trae su taza.', sponsorTxt: 'Pone el café y las frutas.', status: 'pending' },
                    { id: 'p3', uid: 'u2', from: 'student', by: 'Tomás R. · Informática', title: 'Caminata de laboratorio a laboratorio', type: 'cam', day: 19, time: '17:30', place: 'Salida Puerta 2', text: 'Quince minutos caminando entre clases de la tarde. Ideal para despejarse.', status: 'pending' },
                  ], adminName: 'Caro Benítez', adminOrg: 'Bienestar Estudiantil UNLaM', created: [], newShops: [],
                  notes: [
                    { id: 'n0', to: 'student', icon: 'huerta', title: 'Mañana 13:00 · Huerta del Dto. Ingeniería', text: 'Quedan 4 lugares y va Sofi, de Nutrición. Son 15 minutos.', target: ['detail', 'huerta'], ago: 'hoy', read: false },
                    { id: 'n1', to: 'admin', icon: 'pares', title: 'Nueva propuesta de estudiante', text: 'Mica B. · Torneo de ajedrez en el hall', target: ['a_acts', null, 'pend'], ago: 'hace 20 min', read: true },
                    { id: 'n2', to: 'admin', icon: 'shop', title: 'Nueva propuesta de comercio', text: 'Café de la Puerta 1 · Desayuno saludable antes del parcial', target: ['a_acts', null, 'pend'], ago: 'hace 1 h', read: true },
                    { id: 'n3', to: 'admin', icon: 'shop', title: 'Comercio sugerido', text: 'Kiosco Don Pepe · lo sugirió Pilar V.', target: ['a_shops'], ago: 'ayer', read: true },
                  ] };
/* la demo corre en dos pantallas (celu = estudiante, PC = admin / comercio): el rol llega por ?role= */
const EMBED_ROLE = new URLSearchParams(location.search).get('role');
let S = load();
function load() { let s; try { s = { ...DEFAULT, ...JSON.parse(localStorage.getItem('desafio-bienestar') || '{}') }; } catch { s = structuredClone(DEFAULT); } if (EMBED_ROLE) s.role = EMBED_ROLE; return s; }
function save() { try { localStorage.setItem('desafio-bienestar', JSON.stringify(S)); } catch {} }
const isJoined = id => S.joined.includes(id);
const isDone = id => S.done.includes(id);
const esc = t => String(t ?? '').replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
const isAdmin = () => S.role === 'admin';
const initials = n => String(n || '').trim().split(/\s+/).map(w => w[0] || '').join('').slice(0, 2).toUpperCase() || '··';
/* actividades creadas por el administrador: se suman al listado de todos */
const CH0 = CH.map(c => ({ ...c }));
function applyCreated() {
  CH.length = 0; CH0.forEach(c => CH.push({ ...c }));
  (S.created || []).forEach(c => { const i = CH.findIndex(x => x.id === c.id); if (i >= 0) CH[i] = c; else CH.push(c); });
  (S.deleted || []).forEach(id => { const i = CH.findIndex(x => x.id === id); if (i >= 0) CH.splice(i, 1); });
  CH.forEach(c => { c.dow = dowOf(c.day); });   /* «Hoy», «Mañana», «Jueves»… según la fecha real */
}
applyCreated();

const LEVELS = [['Semilla', 0], ['Raíz', 250], ['Plantín', 500], ['Árbol', 1000]];
/* el nivel se calcula con los puntos GANADOS: canjear no te baja de nivel */
const LV_IC = ['seed', 'root', 'huerta', 'fore'];
const LV_TXT = ['Arrancás acá. Ya podés canjear café, vivero y fotocopias.', 'Se suma la librería del barrio.', 'Se suman gimnasio y bicicletería.', 'Tu nombre en la placa de un árbol del campus y prioridad en las jornadas grandes.'];
function level() {
  const e = S.earned ?? S.points;
  let i = LEVELS.findLastIndex(([, p]) => e >= p);
  const next = LEVELS[i + 1];
  return { name: LEVELS[i][0], i, next, pct: next ? (e - LEVELS[i][1]) / (next[1] - LEVELS[i][1]) : 1 };
}
function impact() {
  const d = t => S.done.filter(id => byId(id).type === t).length;
  return {
    trees: 2 + d('fore'),
    kg: (6.5 + d('rec') * 1.5).toFixed(1).replace('.', ','),
    compost: (8 + d('comp') * 2).toFixed(1).replace('.', ','),
    offline: 140 + d('desc') * 20 + S.pauses * 10,
    people: 9 + S.met,
    encounters: HISTORY.length + S.done.length,
    plants: 18 + d('huerta') * 12,
    hours: ((HISTORY.length + S.done.length) * 0.5).toFixed(1).replace('.', ','),
  };
}

/* ---------- universidades: la misma app, configurada para cada una ----------
   El contenido se escribe una vez (base UNLaM) y cada universidad
   reemplaza nombres, lugares, mail y color. Sumar otra = sumar un bloque acá. */
const UNIS = {
  unlam: { label: 'UNLa&#77;', sub: 'La Matanza', color: '#00873E', short: 'UNLaM', full: 'Universidad Nacional de La Matanza', campus: 'San Justo', mail: '@alumno.unlam.edu.ar',
           deps: ['Ingeniería', 'Económicas', 'Humanidades', 'Derecho', 'Salud', 'Otra'], rep: [] },
  fiuba: { label: 'UBA', sub: 'Ingeniería', color: '#1F5FA8', short: 'FIUBA', full: 'Facultad de Ingeniería · UBA', campus: 'Paseo Colón', mail: '@fi.uba.ar',
           deps: ['Informática', 'Civil', 'Industrial', 'Química', 'Electrónica', 'Otra'],
           rep: [
             ['@alumno.unlam.edu.ar', '@fi.uba.ar'],
             ['Municipio de La Matanza', 'Ciudad de Buenos Aires'],
             ['Salida Puerta 2 · Florencio Varela 1903', 'Salida principal · Av. Paseo Colón 850'],
             ['Pulmón verde, frente a la Biblioteca', 'Parque Lezama, a 4 cuadras'],
             ['Pulmón verde central del campus', 'Parque Lezama'],
             ['Huerta del Dto. de Ingeniería', 'Terraza verde de Paseo Colón'],
             ['Huerta del Dto. Ingeniería', 'Terraza verde de Paseo Colón'],
             ['Parque detrás del Polideportivo', 'Reserva Ecológica Costanera Sur'],
             ['Hall del Edificio de Ingeniería', 'Hall central de Paseo Colón'],
             ['Centro comunitario de San Justo', 'Centro comunitario de La Boca'],
             ['Largada: Puerta 1', 'Largada: Paseo Colón 850'],
             ['Café de la Puerta 1', 'Café Paseo Colón'],
             ['Fotocopiadora del CEI', 'Fotocopiadora del CEIT'],
             ['Planta baja · Ingeniería', 'Subsuelo · Paseo Colón'],
             ['Vivero Las Talas', 'Vivero Lezama'],
             ['Librería Illia', 'Librería San Juan'],
             ['Av. Illia', 'Av. San Juan'],
             ['DIIT', 'FIUBA'],
             ['Lic. en Nutrición', 'Ing. Química'],
             ['de Nutrición', 'de Química'],
             ['Comunicación Social', 'Ing. Civil'],
             ['San Justo', 'San Telmo'],
             ['UNLaM', 'FIUBA'], ['UNLAM', 'FIUBA'],
           ] },
  utn:   { label: 'UTN', sub: 'Buenos Aires', color: '#C8102E', short: 'UTN', full: 'UTN · Facultad Regional Buenos Aires', campus: 'Medrano', mail: '@frba.utn.edu.ar',
           deps: ['Sistemas', 'Electrónica', 'Civil', 'Industrial', 'Química', 'Otra'],
           rep: [
             ['@alumno.unlam.edu.ar', '@frba.utn.edu.ar'],
             ['Municipio de La Matanza', 'Ciudad de Buenos Aires'],
             ['Salida Puerta 2 · Florencio Varela 1903', 'Salida principal · Medrano 951'],
             ['Pulmón verde, frente a la Biblioteca', 'Plaza Almagro, a 6 cuadras'],
             ['Pulmón verde central del campus', 'Parque Centenario'],
             ['Huerta del Dto. de Ingeniería', 'Huerta en la terraza de Medrano'],
             ['Huerta del Dto. Ingeniería', 'Huerta en la terraza de Medrano'],
             ['Parque detrás del Polideportivo', 'Parque Centenario'],
             ['Hall del Edificio de Ingeniería', 'Hall de la sede Medrano'],
             ['Centro comunitario de San Justo', 'Centro comunitario de Almagro'],
             ['Patio detrás del comedor universitario', 'Patio del buffet de Medrano'],
             ['Largada: Puerta 1', 'Largada: Parque Centenario'],
             ['Café de la Puerta 1', 'Café Medrano'],
             ['Fotocopiadora del CEI', 'Fotocopiadora del CEIT'],
             ['Planta baja · Ingeniería', 'Planta baja · Medrano'],
             ['Vivero Las Talas', 'Vivero Almagro'],
             ['Librería Illia', 'Librería Corrientes'],
             ['Av. Illia', 'Av. Corrientes'],
             ['DIIT', 'UTN'],
             ['Lic. en Nutrición', 'Ing. Química'],
             ['de Nutrición', 'de Química'],
             ['Comunicación Social', 'Ing. Civil'],
             ['Ing. en Informática', 'Ing. en Sistemas'],
             ['San Justo', 'Almagro'],
             ['UNLaM', 'UTN'], ['UNLAM', 'UTN'],
           ] },
};
const U = () => UNIS[S.uni] || UNIS.unlam;
const T = html => U().rep.reduce((h, [a, b]) => h.split(a).join(b), html);
function applyUni() {
  $('#screen').dataset.uni = S.uni || 'unlam';
  renderPush();
  document.querySelectorAll('[data-setuni]').forEach(b => b.classList.toggle('on', b.dataset.setuni === (S.uni || 'unlam')));
}

/* ---------- router ---------- */
const $ = s => document.querySelector(s);
const view = $('#view');
const tabbar = $('#tabbar');
const appTabs = () => [...tabbar.querySelectorAll('[data-tab]')];
const DEST = ['home', 'list', 'agenda', 'impact'];   /* pantallas con barra inferior (cada rol suma las suyas) */
const ROLE_HOME = { student: 'home', admin: 'a_home', shop: 's_home' };
let current = { name: null, param: null };
const trail = [];
const SUB = ['detail', 'passport', 'perks', 'pause'];   // pantallas con "volver"

function go(name, param = null, { back = false, still = false } = {}) {
  syncRole();
  if (!back && !still && current.name && current.name !== 'welcome' && (current.name !== name || current.param !== param)) { trail.push([current.name, current.param]); if (trail.length > 40) trail.shift(); }
  const render = () => {
    const active = document.activeElement;
    const hideNav = ['welcome', 'pause', 'detail'].includes(name);
    const moveFocus = !still && (view.contains(active) || (hideNav && tabbar.contains(active)));
    view.className = 'view' + (back ? ' enter-back' : '') + (name === 'detail' ? ' detail' : '') + (name === 'welcome' ? ' full' : '') + (hideNav ? ' without-nav' : '') + (still ? ' still' : '');
    view.innerHTML = T(VIEWS[name](param));
    if (!still) { view.scrollTop = 0; $('#screen').classList.remove('scrolled'); }
    current = { name, param };
    const isDestination = screen => DEST.includes(screen);
    const parent = isDestination(name) ? name : trail.findLast(([screen]) => isDestination(screen))?.[0];
    appTabs().forEach(b => {
      const selected = !hideNav && b.dataset.tab === parent;
      b.classList.toggle('on', selected);
      if (selected) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    });
    $('#screen').classList.toggle('dark', name === 'welcome');
    tabbar.classList.toggle('hide', hideNav);
    tabbar.inert = hideNav;
    if (moveFocus) view.focus({ preventScroll: true });
    document.querySelectorAll('[data-jump]').forEach(b => b.classList.toggle('on', b.dataset.jump === name));
    afterRender(name);
    syncBack();
  };
  if (current.name && !still) {
    view.classList.add('leaving'); if (back) view.classList.add('from-back');
    setTimeout(render, 200);
  } else render();
}
const refresh = () => { const top = view.scrollTop; go(current.name, current.param, { still: true }); view.scrollTop = top; };
const sheetOpen = () => $('#sheet').classList.contains('on');
const canBack = () => sheetOpen() || (current.name === 'welcome' && S.step === 1) || trail.length > 0 || (S.onboarded && current.name !== ROLE_HOME[S.role || 'student'] && current.name !== 'welcome');
function goBack() {
  if (sheetOpen()) { closeSheet(); return syncBack(); }
  if (current.name === 'welcome') { if (S.step === 1) { S.step = -1; save(); go('welcome', null, { back: true }); } return; }
  const prev = trail.pop();
  if (prev) return go(prev[0], prev[1], { back: true });
  if (current.name !== ROLE_HOME[S.role || 'student']) go(ROLE_HOME[S.role || 'student'], null, { back: true });
}
function syncBack() { const b = document.getElementById('backBtn'); if (b) b.disabled = !canBack(); }

/* ---------- componentes ---------- */
const r = (i) => `data-r style="--i:${i}"`;
const backBtn = (light) => `<button class="back${light ? '' : ' on-paper'}" data-back aria-label="Volver">${ic('back')}</button>`;

function tag(c, i) {
  const t = TYPES[c.type];
  const fits = !c.long && S.interests.includes(c.type);
  const st = isDone(c.id) ? ' done' : isJoined(c.id) ? ' joined' : '';
  const badge = isDone(c.id) ? '<span class="state done">Sellado</span>' : isJoined(c.id) ? '<span class="state">Anotado</span>' : goingOf(c) >= c.cap ? '<span class="state full">Completo</span>' : c.isNew ? '<span class="state new">Nueva</span>' : '';
  const ronda = '';
  return `<button class="tag${st}" style="--c:${t.c}" data-go="detail" data-p="${c.id}" ${r(i)}>
    <div class="spine">${ic(c.type)}</div>
    <div class="body">
      <div class="t-top"><span class="t-type">${t.label}${c.long ? ' · jornada' : ''}</span><span class="t-dur">${durTxt(c.mins)}</span></div>
      <h4>${c.title}</h4>
      <div class="t-when">${c.dow} ${c.time} · ${c.place.split(' · ')[0].split(',')[0]}</div>
      <div class="t-foot">${ronda || (fits ? '<span class="t-fit">Te puede gustar</span>' : c.long ? `<span class="t-fit">${goingOf(c)} van</span>` : '<span></span>')}<span class="t-right">${badge}<span class="pts">+${c.pts}</span></span></div>
      ${c.sponsor && sponsorLive(c) ? `<div class="spons mono">con el apoyo de ${c.sponsor}</div>` : ''}
    </div>
  </button>`;
}

/* tarjeta horizontal para jornadas colectivas */
function jcard(c, i) {
  const t = TYPES[c.type];
  return `<button class="jcard" style="--c:${t.c}" data-go="detail" data-p="${c.id}" ${r(i)}>
    <div class="j-top"><span class="j-ic">${ic(c.type)}</span><span class="j-dur">${durTxt(c.mins)}</span><div class="ht halftone"></div></div>
    <div class="j-body"><span class="mono">${c.dow} · ${c.time}</span><b>${c.title}</b>
      <span class="j-foot"><span class="faces sm">${faces(Math.min(3, goingOf(c)))}</span>${goingOf(c)} van</span></div>
  </button>`;
}

function stampSVG(type, label) {
  const id = 'sp' + Math.random().toString(36).slice(2, 8);
  return `<svg viewBox="0 0 100 100"><defs><path id="${id}" d="M50 50m-37 0a37 37 0 1 1 74 0a37 37 0 1 1-74 0"/></defs>
    <circle cx="50" cy="50" r="47" fill="none" stroke="currentColor" stroke-width="2.6"/>
    <circle cx="50" cy="50" r="43.5" fill="none" stroke="currentColor" stroke-width=".8"/>
    <circle cx="50" cy="50" r="28" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="2 2.6"/>
    <text font-family="IBM Plex Mono, monospace" font-size="7.4" letter-spacing="1.5" fill="currentColor"><textPath href="#${id}">${label}</textPath></text>
    <g transform="translate(35.6 35.6) scale(1.2)" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${P[type]}"/></g></svg>`;
}

/* nivel de energía: círculo que se llena (sin caritas ni emojis) */
const moodGlyph = k => `<svg viewBox="0 0 30 30" class="mg"><defs><clipPath id="mg${k}"><circle cx="15" cy="15" r="11"/></clipPath></defs>
  <circle cx="15" cy="15" r="13.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect class="lvl" x="0" y="${27 - k * 4.6}" width="30" height="30" fill="currentColor" clip-path="url(#mg${k})"/></svg>`;

function moodScale(attr, sel) {
  return `<div class="moods">${MOODS.map(m => `<button class="mood${sel === m.k ? ' on' : ''}" data-${attr}="${m.k}">${moodGlyph(m.k)}<span>${m.l}</span></button>`).join('')}</div>`;
}

const ODS = {
  3:  ['Salud y bienestar', '#4C9F38'], 4: ['Educación de calidad', '#C5192D'], 11: ['Ciudades sostenibles', '#FD9D24'],
  12: ['Consumo responsable', '#BF8B2E'], 13: ['Acción por el clima', '#3F7E44'], 15: ['Vida de ecosistemas terrestres', '#56C02B'],
  17: ['Alianzas para los objetivos', '#19486A'],
};
const odsChip = n => `<span class="ods" style="--oc:${ODS[n][1]}"><b>${n}</b>${ODS[n][0]}</span>`;

/* ---------- vistas ---------- */
const VIEWS = {

  welcome() {
    const step = S.step === 1 ? 1 : -1;
    if (step === -1) {
      return `<div class="splash4">
        <div class="ht halftone"></div>
        <i class="s4-ring r1"></i><i class="s4-ring r2"></i>
        <div class="s4-center">
          <div class="s4-stack">
            <div class="s4-tag t1" style="--c:var(--river)">${ic('cam')}<b>Caminata</b></div>
            <div class="s4-tag t2" style="--c:var(--soil)">${ic('huerta')}<b>Huerta</b></div>
            <div class="s4-ticket">
              <i class="s4-shine"></i>
              <div class="s4-row mono"><span>Pase de bienestar</span><span>N° 0001</span></div>
              <div class="s4-logo">${LOGO('oi-mark')}</div>
              <b class="s4-name">Desafío<br>Bienestar</b>
              <div class="s4-perf"></div>
              <div class="s4-row mono"><span>${U().short}</span><span>2C2026</span></div>
            </div>
            <div class="s4-stamp">${stampSVG('fore', 'POCO TIEMPO · MUCHO IMPACTO · ')}</div>
            <div class="s4-burst">${Array.from({ length: 9 }, (_, k) => `<i style="--a:${k * 40}deg;--d:${70 + (k % 3) * 18}px"></i>`).join('')}</div>
          </div>
          <p class="s4-tagline">Poco tiempo, <em>mucho</em> impacto.</p>
        </div>
        <div class="s4-foot">
          <button class="btn s4-btn" data-start>Comenzar <span class="arrow">${ic('arrow')}</span></button>
          <span class="mono">${U().short} · Entrás con tu mail institucional</span>
        </div>
      </div>`;
    }
    const chip = (attr, val, on, label = val) => `<button class="chip${on ? ' on' : ''}" data-${attr}="${val}">${label}</button>`;
    return `<div class="welcome ob">
      <div class="ob-top">${backBtn(false).replace('data-back', 'data-step="-1"')}<span class="mono ob-k">Opcional · 20 segundos</span></div>
      <div class="ob-body">
        <h2 class="ob-h" ${r(1)}>Contanos un poco de vos</h2>
        <p class="ob-p" ${r(2)}>Lo usamos para mostrarte primero lo que te puede gustar. Podés cambiarlo cuando quieras.</p>
        <div class="q" ${r(3)}><div class="mono">¿Qué estudiás?</div><div class="chips">${U().deps.map(c => chip('carrera', c, S.carrera === c)).join('')}</div></div>
        <div class="q" ${r(4)}><div class="mono">¿Qué te tienta? · elegí los que quieras</div><div class="chips">${Object.entries(TYPES).map(([k, v]) => chip('int', k, S.interests.includes(k), ic(k) + v.label)).join('')}</div></div>
      </div>
      <div class="ob-foot">
        <button class="btn" data-start>Listo, ver desafíos <span class="arrow">${ic('arrow')}</span></button>
        <button class="link ob-skip" data-start>Saltar por ahora</button>
      </div>
    </div>`;
  },

  home() {
    const f = CH.find(c => c.featured) || CH[0];   /* si el administrador borra la destacada, se muestra otra */
    const done = Math.min(5, 2 + S.done.length);
    const im = impact();
    const upcoming = CH.filter(c => c !== f && !c.long && c.day >= TODAY).sort((x, y) => !!y.isNew - !!x.isNew || x.day - y.day).slice(0, 3);
    const jornadas = CH.filter(c => c.long);
    /* comercios aliados activos: uno principal y hasta tres más (primero los recién sumados y los que ya podés canjear) */
    const [ally, ...rest] = PERKS.filter(shopLive);
    const allies = rest.sort((x, y) => !!y.isNew - !!x.isNew || (x.lvl || 0) - (y.lvl || 0)).slice(0, 3);
    const pins = CH.filter(c => PINS[c.id]).map(c => `<button class="pin${c.featured ? ' hot' : ''}" style="--c:${TYPES[c.type].c};left:${PINS[c.id][0]}%;top:${PINS[c.id][1]}%" data-go="detail" data-p="${c.id}" title="${c.title}">${ic(c.type)}</button>`).join('');
    return `
      <div class="top" ${r(0)}><span class="mono" style="color:var(--ink-3)">${todayLbl()}</span>
        <span class="top-r"><button class="bell" data-bell aria-label="Avisos">${ic('bell')}${unread('student') ? '<i></i>' : ''}</button>${isAdmin() ? `<button class="adm-pill mono" data-tab="impact">${ic('build')}Admin</button>` : S.role === 'shop' ? `<button class="adm-pill mono" data-tab="impact">${ic('shop')}Comercio</button>` : ''}<button class="avatar" data-go="passport">${S.name.slice(0, 2)}</button></span></div>
      <div class="greet pad" ${r(1)}>
        <h1 class="h-display">¡Hola, ${S.name}!</h1>
        <p>Mirá qué pasa esta semana en tu facu.</p>
      </div>

      ${f ? `<div class="ticket-wrap" ${r(2)}>
        <button class="ticket" style="--c:var(--unlam)" data-go="detail" data-p="${f.id}">
          <div class="ht halftone"></div>
          <div class="row1"><span class="mono">Desafío de la semana</span><span class="badge mono">+${f.pts} pts</span></div>
          <h3>${f.title}</h3>
          <div class="t-facts"><span>${ic('clock')}${durTxt(f.mins)}</span><span>${ic('bell')}${f.dow} · ${f.time} hs</span><span>${ic('pin')}${f.place.split(',')[0]}</span></div>
          <div class="perf"></div>
          <div class="meta"><span class="faces">${faces(Math.min(4, goingOf(f)))}</span><span class="t-go">Ver desafío ${ic('arrow')}</span></div>
        </button>
      </div>` : ''}

      ${(() => { const n = CH.find(c => isJoined(c.id) && !isDone(c.id) && !c.featured); if (!n) return '';
        const today = n.dow === 'Hoy';
        return `<div class="sec pad" ${r(3)}><div class="next-card" style="--c:${TYPES[n.type].c}">
          <span class="nx-ic">${ic(n.type)}</span>
          <button class="nx-b" data-go="detail" data-p="${n.id}"><span class="mono">Tu próxima actividad · ${n.dow} ${n.time}</span><b>${n.title}</b><small>${ic('pin')}${n.place.split(',')[0]}</small></button>
          ${today ? `<button class="nx-go seal" data-seal="${n.id}">${ic('seal')}Sellar</button>` : `<button class="nx-go" data-cal="${n.id}">${ic('bell')}Recordar</button>`}
        </div><button class="link nx-all" data-tab="agenda">Ver mi agenda</button></div>`; })()}
      <div class="sec pad duo" ${r(3)}>
        <button class="pts-card" data-go="perks">
          <span class="mono">Tus puntos</span>
          <b data-count="${S.points}">0</b>
          <small>Canjealos en comercios de la zona ${ic('arrow')}</small>
        </button>
        <div class="prog-card">
          <div class="wc-ring"><svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="25" class="bg"/><circle cx="30" cy="30" r="25" class="fg" style="--g:${done / 5}"/></svg><span>${done}<small>/5</small></span></div>
          <span class="mono">Progreso semanal</span>
          <small>${done >= 5 ? '¡Meta cumplida!' : 'Te faltan ' + (5 - done) + ' para tu meta'}</small>
          <span class="streak">${ic('fore')}Racha de 4 semanas</span>
        </div>
      </div>

      <div class="sec pad" ${r(4)}>
        <div class="nearby">
          <div class="nb-h"><span class="mono">Cerca tuyo · Campus San Justo</span><button class="link" data-tab="list">Ver lista</button></div>
          <div class="map campus">
            <svg viewBox="0 0 330 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <rect width="330" height="150" fill="#E3EADC"/>
              <path d="M0 98 C80 86 120 120 200 100 S300 74 330 84" stroke="#F3F1E6" stroke-width="12" fill="none"/>
              <path d="M118 0 L134 150 M252 0 L238 150" stroke="#F3F1E6" stroke-width="8"/>
              <rect x="146" y="20" width="78" height="44" rx="7" fill="#C9D8C4"/><rect x="26" y="18" width="70" height="36" rx="7" fill="#C9D8C4"/>
              <rect x="262" y="112" width="56" height="30" rx="7" fill="#C9D8C4"/><rect x="150" y="112" width="60" height="28" rx="7" fill="#C9D8C4"/>
              <circle cx="282" cy="34" r="22" fill="#B9DCC2"/><circle cx="58" cy="122" r="18" fill="#B9DCC2"/><circle cx="300" cy="62" r="12" fill="#B9DCC2"/>
            </svg>
            ${pins}
            <span class="map-l mono">UNLaM · San Justo</span>
          </div>
        </div>
      </div>

      ${ally ? `<div class="sec">
        <div class="sec-h pad" ${r(5)}><h2>Comercios aliados</h2><button class="link" data-go="perks">Ver todos</button></div>
        <div class="allies pad" ${r(5)}>
          <button class="ally-main" data-go="perks" data-p="${ally.id}" style="--c:${ally.c}">
            <span class="ht halftone"></span>
            <span class="mono">Destacado · ${ally.cat}</span>
            <b>${ally.n}</b>
            <span class="am-what">${ally.what}</span>
            <small>${ic('pin')}${ally.where}</small>
            <span class="am-pts">${ally.cost}<em>pts</em></span>
          </button>
          ${allies.length ? `<div class="ally-row" style="--n:${allies.length}">${allies.map(p => `<button class="ally-mini" data-go="perks" data-p="${p.id}" style="--c:${p.c}">
            <span class="am-ic">${ic(p.ic)}</span><b>${p.n}</b><small>${p.what}</small><em>${p.isNew ? 'Nuevo · ' : ''}${p.cost} pts</em></button>`).join('')}</div>` : ''}
        </div>
      </div>` : ''}

      <div class="sec">
        <div class="sec-h pad" ${r(6)}><h2>Esta semana</h2><button class="link" data-tab="list">Ver todos</button></div>
        <div class="tags">${upcoming.map((c, i) => tag(c, 7 + i)).join('')}</div>
      </div>

      <div class="sec">
        <div class="sec-h pad" ${r(10)}><h2>Jornadas colectivas</h2><button class="link" data-filter="long" data-tab="list">Ver</button></div>
        <p class="sec-sub pad" ${r(10)}>Más largas y con gente de toda la facu.</p>
        <div class="jrow" ${r(11)}>${jornadas.map((c, i) => jcard(c, 11 + i)).join('')}</div>
      </div>

      <div class="sec">
        <div class="sec-h pad" ${r(12)}><h2>Tu impacto esta semana</h2><button class="link" data-tab="impact">Ver más</button></div>
        <div class="mini-impact" ${r(13)}>
          <div><b data-count="${done}">0</b><span>actividades<br>hechas</span></div>
          <div><b data-count="${im.people}">0</b><span>personas<br>conectadas</span></div>
          <div><b data-count="${im.trees}">0</b><span>árboles<br>plantados</span></div>
        </div>
      </div>

      <div class="sec pad" ${r(14)}>
        <button class="pz-card" data-go="pause">${ic('desc')}<span><b>¿Tenés 5 minutos?</b><small>Una pausa sin pantalla, a tu ritmo</small></span>${ic('arrow')}</button>
      </div>`;
  },

  list() {
    const opts = [['all', 'Todos', ''], ['nat', 'Naturaleza', 'fore'], ['bien', 'Bienestar', 'desc'], ['social', 'Social', 'soli'], ['long', 'Jornadas', 'people']];
    const chips = opts.map(([k, l, i]) => `<button class="chip${S.filter === k ? ' on' : ''}" data-filter="${k}">${i ? ic(i) : ''}${l}</button>`).join('');
    const norm = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const q = norm(S.q || '');
    const items = CH.filter(c => S.filter === 'long' ? c.long : GROUPS[S.filter] ? GROUPS[S.filter].includes(c.type) : true)
      .filter(c => !q || norm(c.title + ' ' + c.place + ' ' + TYPES[c.type].label + ' ' + c.org).includes(q))
      .sort((x, y) => !!y.isNew - !!x.isNew);   /* lo recién publicado, primero */
    return `
      <div class="page-h">
        <div class="eyebrow mono" ${r(0)}>Semana del ${rangeLbl(16, 22)}</div>
        <h1 class="h-display" ${r(1)}>Desafíos</h1>
        <p ${r(2)}>Todos en un solo lugar, con día, hora y lugar. Actividades cortas y jornadas largas para hacer con gente de toda la facu.</p>
      </div>
      <label class="search pad" ${r(3)}>${ic('search')}<input id="q" type="search" placeholder="Buscar: estudio, huerta, maratón…" value="${esc(S.q)}" autocomplete="off"></label>
      <div class="filters" ${r(3)}>${chips}</div>
      <div class="tags">${items.length ? items.map((c, i) => tag(c, 4 + i)).join('') : `<div class="empty">${S.q ? 'No encontramos desafíos con esa búsqueda.' : 'Nada por acá esta semana.'}</div>`}</div>
      <div class="sec pad" ${r(10)}>${isAdmin()
        ? `<button class="propose" data-newact>${ic('plus')}<span><b>Crear actividad</b><small>Modo administrador: se publica al instante para todos.</small></span></button>`
        : `<button class="propose" data-propose>${ic('plus')}<span><b>Proponé un desafío</b><small>Tu idea pasa por Bienestar y, si suma, se publica para todos.</small></span></button>`}</div>`;
  },

  detail(id) {
    const c = byId(id);
    if (!c) return `<div class="page-h with-back">${backBtn(false)}<h1 class="h-display">Ya no está disponible</h1><p>Bienestar dio de baja esta actividad. Mirá las otras de la semana.</p></div>
      <div class="sec pad"><button class="btn" data-tab="${S.role === 'admin' ? 'a_acts' : S.role === 'shop' ? 's_acts' : 'list'}">Ver actividades <span class="arrow">${ic('arrow')}</span></button></div>`;
    const t = TYPES[c.type], n = goingOf(c);
    const joined = isJoined(id), done = isDone(id);
    const cta = S.role === 'admin'
      ? `<button class="btn" data-editact="${id}">Editar actividad <span class="arrow">${ic('arrow')}</span></button>`
      : S.role === 'shop'
      ? shopCta(c)
      : done
      ? `<button class="btn ghost" disabled>${ic('check')} Sellado · +${c.pts} pts</button>`
      : joined
        ? `<button class="btn tomato" data-seal="${id}">${ic('seal')} Sellar asistencia</button>`
        : n >= c.cap
        ? `<button class="btn ghost" disabled>Cupo completo · ${c.cap} lugares</button>`
        : `<button class="btn" data-join="${id}">Sumarme <span class="arrow">${ic('arrow')}</span></button>`;
    return `
      <div class="detail-hero" style="--c:${t.c}">
        ${backBtn(true)}
        <div class="ht halftone"></div>
        <div class="giant">${ic(c.type)}</div>
        <span class="pill type" ${r(0)}>${ic(c.type)} ${t.label}</span>
        <h1 class="h-display" ${r(1)}>${c.title}</h1>
        <div class="mins" ${r(2)}>${dur(c.mins)}</div>
        ${c.long ? `<span class="pill long" ${r(2)}>${ic('people')} Jornada colectiva</span>` : ''}
      </div>
      <div class="facts" ${r(3)}>
        <div class="fact"><span class="mono">Cuándo</span><b>${c.dow} ${dm(c.day)}<br>${c.time} hs</b></div>
        <div class="fact"><span class="mono">Dónde</span><b>${c.place}</b></div>
        <div class="fact"><span class="mono">Suma</span><b>+${c.pts} puntos</b></div>
        <div class="fact"><span class="mono">Organiza</span><b>${c.org}</b></div>
      </div>
      <div class="minimap pad" ${r(3)}>
        <div class="map">
          <svg viewBox="0 0 330 110" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="330" height="110" fill="#E3EADC"/>
            <path d="M0 70 C80 60 120 90 200 72 S300 50 330 60" stroke="#F3F1E6" stroke-width="10" fill="none"/>
            <path d="M120 0 L135 110 M250 0 L238 110" stroke="#F3F1E6" stroke-width="7"/>
            <rect x="150" y="18" width="70" height="38" rx="6" fill="#C9D8C4"/>
            <rect x="30" y="18" width="60" height="30" rx="6" fill="#C9D8C4"/>
            <circle cx="270" cy="30" r="16" fill="#B9DCC2"/><circle cx="60" cy="88" r="12" fill="#B9DCC2"/>
          </svg>
          <span class="map-pin" style="--c:${t.c}">${ic('pin')}</span>
          <span class="map-l mono">UNLaM · San Justo</span>
        </div>
      </div>
      <div class="detail-body">
        ${c.sponsor && sponsorLive(c) ? sponsorCard(c, 4) : ''}
        <div class="going" ${r(4)}>${c.going ? `<span class="faces">${faces(Math.min(4, n))}${n > 4 ? `<span class="more">+${n - 4}</span>` : ''}</span>` : ''}
          <p><b>Participantes (${n})</b> de ${c.cap} lugares.<br>${!n ? 'Todavía no se anotó nadie. ¡Podés arrancar vos!' : n === 1 && joined ? 'Sos la primera persona anotada.' : c.id === 'estudio' ? '3 cursan con vos Análisis II.' : 'Hay gente de ' + S.carrera + ' y de otras carreras.'}</p></div>

        ${joined && !done ? `<div class="joined-row" ${r(5)}><button class="cal-btn" data-cal="${id}">${ic('bell')}Agregar a mi calendario</button><button class="link" data-unjoin="${id}">Ya no puedo ir</button></div>` : ''}
        <div class="sec" ${r(6)}><p>${c.text}</p></div>
        <div class="sec" ${r(7)}><div class="eyebrow mono">Qué llevar</div><ul class="bring">${c.bring.map(b => `<li>${b}</li>`).join('')}</ul></div>
        <div class="triple" ${r(8)}>
          <div class="eyebrow mono">Lo que genera este desafío</div>
          <div class="tri"><span class="tri-k">Social</span><p>Conocés a ${Math.max(2, Math.round(c.going / 4))} personas nuevas en promedio ${c.long ? 'y trabajás en equipo con gente de otras carreras.' : 'y cortás ' + c.mins + '′ la rutina.'}</p></div>
          <div class="tri"><span class="tri-k">${['soli', 'pares', 'desc'].includes(c.type) ? 'Comunidad' : 'Ambiental'}</span><p><b>${c.yieldN}</b> ${c.yieldT}</p></div>
          <div class="tri"><span class="tri-k">Lo hacen posible</span><p>Insumos y logística: ${c.org.includes('Municipio') ? 'Municipio de La Matanza' : 'UNLaM · fondos de extensión'}.</p></div>
        </div>
      </div>
      <div class="cta-bar" ${r(9)}>${cta}</div>`;
  },

  impact() {
    const im = impact(), lv = level(), tab = S.impTab === 'inst' ? 'inst' : 'yo';
    const seg = `<div class="seg pad" ${r(2)}><div><button class="${tab === 'yo' ? 'on' : ''}" data-imp="yo">Yo</button><button class="${tab === 'inst' ? 'on' : ''}" data-imp="inst">Mi facu</button></div></div>`;
    if (tab === 'inst') {
      const weeks = [22, 27, 31, 26, 34, 37, 41], max = 50;
      const depts = U().deps.filter(d => d !== 'Otra').slice(0, 5);
      const vals = [412, 356, 228, 174, 114];
      const mine = depts.indexOf(S.carrera);
      return `
      <div class="page-h">
        <div class="eyebrow mono" ${r(0)}>${U().short} · segundo cuatrimestre</div>
        <h1 class="h-display" ${r(1)}>Mi facu</h1>
      </div>
      ${seg}
      <p class="inst-sub pad" ${r(3)}>Así viene participando toda la facu. Cada actividad que sellás suma acá.</p>
      <div class="sec pad facu-hero" ${r(3)}>
        <div><b data-count="1284">0</b><span>estudiantes participaron este cuatri</span></div>
        <div class="fh-row"><span><b>41%</b>de quienes tienen la app</span><span><b>26/30</b>actividades realizadas</span></div>
      </div>
      <div class="sec pad" ${r(4)}>
        <div class="panel">
          <span class="mono">Participación semanal (%)</span>
          <div class="wbars">${weeks.map((v, i) => `<div class="wb${i === weeks.length - 1 ? ' now' : ''}"><i style="--h:${(v / max) * 100}%"></i><span>${v}</span><small>S${8 + i}</small></div>`).join('')}</div>
        </div>
      </div>
      <div class="sec pad" ${r(5)}>
        <div class="goal">
          <div class="g-h"><span class="mono">Meta colectiva</span><b>312 <small>/ 400 árboles</small></b></div>
          <div class="track paper"><i data-pct="${312 / 400}"></i></div>
          <p>Si llegamos a 400, se suma un corredor de árboles nativos en el campus.</p>
        </div>
      </div>
      <div class="sec pad" ${r(6)}>
        <div class="panel">
          <span class="mono">Participación por carrera</span>
          <div class="bars">${depts.map((n, i) => `<div class="bar${i === mine ? ' me' : ''}"><span>${n}${i === mine ? ' · vos' : ''}</span><span class="t"><i data-pct="${vals[i] / 412}"></i></span><span class="v">${vals[i]}</span></div>`).join('')}</div>
        </div>
      </div>
      <div class="sec stats">
        <div class="stat" style="--c:var(--moss)" ${r(7)}>${ic('fore')}<b>312</b><span>árboles plantados entre todos</span></div>
        <div class="stat" style="--c:var(--teal)" ${r(8)}>${ic('rec')}<b>486<small> kg</small></b><span>de residuos recuperados</span></div>
        <div class="stat" style="--c:#8B5E34" ${r(9)}>${ic('comp')}<b>210<small> kg</small></b><span>de orgánicos compostados</span></div>
        <div class="stat" style="--c:var(--sun)" ${r(10)}>${ic('gift')}<b>214</b><span>canjes en comercios del barrio</span></div>
      </div>
      <div class="sec pad" ${r(11)}>
        <div class="privacy">${ic('check')}<p><b>Datos agregados y anónimos.</b> Bienestar Estudiantil ve esta misma información para planificar actividades: nunca nombres ni cómo se siente cada estudiante.</p></div>
      </div>`;
    }
    const completed = HISTORY.length + S.done.length;
    const pct = Math.round(lv.pct * 100);
    const unlocks = PERKS.filter(p => (p.lvl || 0) === lv.i + 1).map(p => p.cat.toLowerCase());
    return `
      <div class="page-h">
        <div class="eyebrow mono" ${r(0)}>Segundo cuatrimestre 2026</div>
        <h1 class="h-display" ${r(1)}>Tu perfil</h1>
      </div>
      ${seg}
      <div class="sec pad" ${r(3)}>
        <div class="me-card">
          <span class="photo">${esc(initials(S.name))}</span>
          <span><b>${esc(S.name)}</b><small>${U().short} · ${S.carrera} · Turno ${S.turno.toLowerCase()}</small></span>
          <button class="mono me-go" data-editprof>Editar ${ic('arrow')}</button>
        </div>
      </div>

      <div class="sec pad" ${r(4)}>
        <div class="journey">
          <div class="jy-h"><span class="mono">Tu nivel</span><button class="link" data-howlv>¿Cómo funciona?</button></div>
          <div class="jy-main">
            <div class="pb-ring"><svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="33" class="bg"/><circle cx="40" cy="40" r="33" class="fg" style="--g:${lv.pct}"/></svg><span class="lv-ic">${ic(LV_IC[lv.i])}</span></div>
            <div><b>${lv.name}</b><small>${lv.next ? `${lv.next[1] - S.earned} pts más para <b>${lv.next[0]}</b>${unlocks.length ? ' · desbloquea ' + unlocks.join(' y ') : ''}` : 'Llegaste al nivel más alto'}</small></div>
          </div>
          <div class="jy-track">${LEVELS.map(([n, p], i) => `<span class="${i < lv.i ? 'past' : i === lv.i ? 'now' : ''}"><i>${ic(LV_IC[i])}</i>${n}<small>${p}</small></span>`).join('')}</div>
        </div>
      </div>

      <div class="sec pad hub" ${r(5)}>
        <button class="hub-t gold" data-go="perks"><span class="mono">Beneficios</span><b>${S.points}<small> pts</small></b><small>para canjear en el barrio</small>${ic('arrow')}</button>
        <button class="hub-t" data-go="passport"><span class="mono">Pasaporte</span><b>${completed}<small> sellos</small></b><small>de tus actividades</small>${ic('arrow')}</button>
      </div>

      <div class="sec pad trio" ${r(6)}>
        <div><b data-count="${completed}">0</b><span>desafíos completados</span></div>
        <div><b data-count="${im.people}">0</b><span>personas conectadas</span></div>
        <div><b data-count="${S.earned}">0</b><span>puntos ganados</span></div>
      </div>

      <div class="sec">
        <div class="sec-h pad" ${r(7)}><h2>Tus momentos compartidos</h2></div>
        <div class="constel mom-wrap" ${r(8)}>${moments(im.people, im.encounters)}</div>
      </div>

      <div class="sec">
        <div class="sec-h pad" ${r(9)}><h2>Impacto ambiental</h2><button class="link" data-calc>¿Cómo lo calculamos?</button></div>
        <div class="garden" ${r(10)}>${garden()}</div>
        <div class="sec stats">
          <div class="stat" style="--c:var(--moss)" ${r(11)}>${ic('fore')}<b data-count="${im.trees}">0</b><span>árboles nativos plantados</span></div>
          <div class="stat" style="--c:var(--teal)" ${r(12)}>${ic('rec')}<b>${im.kg}<small> kg</small></b><span>de residuos recuperados</span></div>
          <div class="stat" style="--c:var(--soil)" ${r(13)}>${ic('huerta')}<b data-count="${im.plants}">0</b><span>plantines en la huerta</span></div>
          <div class="stat" style="--c:#8B5E34" ${r(14)}>${ic('comp')}<b>${im.compost}<small> kg</small></b><span>de orgánicos compostados</span></div>
        </div>
      </div>

      <div class="sec pad menu" ${r(15)}>
        <button data-help>${ic('ear')} Espacio de escucha</button>
        <button data-copy>${ic('share')} Invitar a alguien · LU-BIEN-26</button>
      </div>`;
  },

  agenda() {
    const up = CH.filter(c => isJoined(c.id) && !isDone(c.id)).sort((a, b) => a.day - b.day);
    const day = S.agDay || null;
    const list = day ? up.filter(c => c.day === day) : up;
    const strip = WEEK.map(w => {
      const has = up.filter(c => c.day === w.n);
      return `<button class="ag-day${w.n === TODAY ? ' today' : ''}${day === w.n ? ' on' : ''}${w.n < TODAY ? ' past' : ''}" data-agday="${w.n}"><span>${w.d}</span><b>${dnum(w.n)}</b><i>${has.map(c => `<em style="background:${TYPES[c.type].c}"></em>`).join('')}</i></button>`;
    }).join('');
    const row = (c, i) => {
      const today = c.dow === 'Hoy';
      return `<div class="ag-item" style="--c:${TYPES[c.type].c}" ${r(4 + i)}>
        <div class="ag-when"><b>${c.time}</b><span>${c.dow}</span></div>
        <button class="ag-body" data-go="detail" data-p="${c.id}"><span class="mono">${TYPES[c.type].label} · ${durTxt(c.mins)}</span><b>${c.title}</b><small>${ic('pin')}${c.place.split(',')[0]}</small></button>
        ${today ? `<button class="ag-act seal" data-seal="${c.id}" aria-label="Sellar">${ic('seal')}</button>` : `<button class="ag-act" data-cal="${c.id}" aria-label="Recordar">${ic('bell')}</button>`}
      </div>`;
    };
    const doneList = [...S.done.map(id => ({ type: byId(id).type, t: byId(id).title, date: dmon(byId(id).day), pts: byId(id).pts })), ...HISTORY];
    return `
      <div class="page-h">
        <div class="eyebrow mono" ${r(0)}>Semana del ${rangeLbl(16, 22)}</div>
        <h1 class="h-display" ${r(1)}>Mi agenda</h1>
      </div>
      <div class="ag-strip pad" ${r(2)}>${strip}</div>
      <div class="sec">
        <div class="sec-h pad" ${r(3)}><h2>${day ? 'Ese día' : 'Próximas'}</h2>${day ? '<button class="link" data-agday="0">Ver todas</button>' : `<span class="mono" style="color:var(--ink-3)">${up.length} anotadas</span>`}</div>
        <div class="ag-list pad">${list.length ? list.map(row).join('') : `<div class="ag-empty" ${r(4)}><p>${day ? 'No tenés nada ese día.' : 'Todavía no te anotaste a ninguna actividad.'}</p><button class="btn sm" data-tab="list">Buscar desafíos ${ic('arrow')}</button></div>`}</div>
      </div>
      <div class="sec">
        <div class="sec-h pad" ${r(10)}><h2>Hechas</h2><button class="link" data-go="passport">Ver pasaporte</button></div>
        <div class="ag-done pad">${doneList.map((h, i) => `<div class="agd" style="--c:${TYPES[h.type].c}" ${r(11 + Math.min(i, 6))}><span class="agd-ic">${ic(h.type)}</span><span><b>${h.t}</b><small>${h.date}</small></span><span class="agd-pts">${h.pts ? '+' + h.pts : ic('check')}</span></div>`).join('')}</div>
      </div>`;
  },

  passport() {
    const done = S.done.map(id => ({ type: byId(id).type, t: byId(id).title, date: dmon(byId(id).day), isNew: true }));
    const all = [...done, ...HISTORY];
    const pending = CH.filter(c => !isDone(c.id) && c.day >= TODAY).slice(0, 3);
    const rot = i => ((i * 37) % 17) - 8;
    const cell = (s, i, locked) => `<div class="st${locked ? ' locked' : ''}${s.isNew ? ' new' : ''}" ${r(3 + i)}>
        <div class="disc" style="--c:${TYPES[s.type].c};--rot:${locked ? 0 : rot(i)}deg">${stampSVG(s.type, `${TYPES[s.type].label.toUpperCase()} · UNLAM · ${s.date || 'PRONTO'} · `)}</div>
        <span>${s.t}</span></div>`;
    return `
      <div class="page-h with-back">${backBtn(false)}
        <div class="eyebrow mono" ${r(0)}>Tu perfil</div>
        <h1 class="h-display" ${r(1)}>Pasaporte Bienestar</h1>
      </div>
      <div class="passport" ${r(2)}>
        <div class="ht halftone"></div>
        <div class="r">
          <div class="photo">${S.name.slice(0, 2)}</div>
          <dl><dt>Titular</dt><dd>${S.name}</dd><dt>Carrera</dt><dd>${S.carrera === 'Ingeniería' ? 'Ing. en Informática' : S.carrera}</dd><dt>Nivel</dt><dd>${level().name} · ${S.points} pts</dd></dl>
        </div>
        <div class="mrz">DBU&lt;UNLAM&lt;&lt;${S.name.toUpperCase()}&lt;&lt;&lt;&lt;2C2026&lt;&lt;${String(S.points).padStart(5, '0')}&lt;&lt;&lt;</div>
      </div>
      <div class="sec"><div class="sec-h pad"><h2>Sellos</h2><span class="mono" style="color:var(--ink-3)">${all.length} de ${all.length + pending.length}</span></div>
        <div class="stamps">${all.map((s, i) => cell(s, i)).join('')}${pending.map((c, i) => cell({ type: c.type, t: c.title }, all.length + i, true)).join('')}</div>
      </div>
      <div class="sec pad menu" ${r(20)}>
        <button data-go="perks">${ic('gift')} Beneficios · ${S.points} pts</button>
        <button data-editprof>${ic('user')} Universidad y carrera</button>
        <button data-help>${ic('ear')} Espacio de escucha</button>
        <button data-copy>${ic('share')} Invitar a alguien · LU-BIEN-26</button>
      </div>`;
  },

  perks() {
    const card = (p, i) => {
      const sp = SPONSORS[p.n] || {}, got = S.perks.includes(p.id), locked = (p.lvl || 0) > level().i, can = S.points >= p.cost && !locked;
      const act = locked
        ? `<span class="pt-lock">${ic(LV_IC[p.lvl])}Se desbloquea en nivel ${LEVELS[p.lvl][0]}</span>`
        : `<button class="btn pk-btn${got ? ' ghost' : ''}" data-perk="${p.id}" ${!can && !got ? 'disabled' : ''}>${got ? 'Ver código' : 'Canjear por ' + p.cost + ' pts'}</button>`;
      return `<div class="pk${locked ? ' locked' : ''}" id="pk-${p.id}" style="--c:${p.c}" ${r(4 + i)}>
        <div class="pk-shop">
          <span class="pk-ic">${ic(p.ic)}</span>
          <div><span class="mono">${p.cat} · local aliado</span><b>${p.n}</b>
            <small>${ic('pin')}${p.where}</small>${sp.hrs ? `<small>${ic('clock')}${sp.hrs}</small>` : ''}</div>
        </div>
        <div class="pk-reward"><span class="pk-gift">${ic('gift')}</span><div><span class="mono">Tu recompensa</span><b>${p.what}</b></div><span class="pk-cost">${p.cost}<small>pts</small></span></div>
        <div class="pk-act">${act}${sp.ig ? `<a class="sp-chip" data-track="${p.n}|ig" href="https://instagram.com/${sp.ig}" target="_blank" rel="noopener">${IG_SVG}@${sp.ig}</a>` : ''}</div>
      </div>`;
    };
    return `
      <div class="page-h with-back">${backBtn(false)}
        <div class="eyebrow mono" ${r(0)}>Tus puntos se transforman</div>
        <h1 class="h-display" ${r(1)}>Beneficios</h1>
        <p ${r(2)}>Comercios y espacios cerca de la UNLaM que se suman como aliados.</p>
      </div>
      <div class="sec pad" ${r(3)}>
        <div class="balance">
          <div><span class="mono">Tenés</span><b data-count="${S.points}">0</b><span class="mono">puntos</span></div>
          <p>Sumás al sellar tu asistencia (de 25 a 120 por desafío). Canjear no te baja de nivel. <button class="link" data-howlv>¿Cómo funciona?</button></p>
        </div>
      </div>
      <div class="sec pad perk-list">${PERKS.filter(shopLive).map(card).join('')}</div>
      <p class="fine pad" ${r(12)}>Un canje por comercio cada 15 días · el código vence a los 10 minutos · lo valida el comercio desde su panel.</p>
      <div class="sec pad" ${r(13)}>
        <button class="propose" data-joinbiz>${ic('shop')}<span><b>¿Tenés un comercio cerca de la UNLaM?</b><small>Sumate como aliado: más estudiantes en tu local y una acción de responsabilidad social medible.</small></span></button>
      </div>`;
  },

  pause() {
    const m = S.pauseMin || 5;
    const leafs = Array.from({ length: 12 }, (_, i) =>
      `<span style="left:${(i * 83) % 100}%;--dx:${(i % 2 ? 1 : -1) * (20 + i * 4)}px;animation-duration:${9 + (i % 5) * 2}s;animation-delay:-${i * 1.3}s"></span>`).join('');
    return `<div class="pause">
      <div class="leafs">${leafs}</div>
      <div class="pz-top">${backBtn(true)}<span class="mono">Pausa sin pantalla</span></div>
      <div class="pz-len" ${r(0)}>${[3, 5, 10].map(n => `<button class="${n === m ? 'on' : ''}" data-pmin="${n}">${n} min</button>`).join('')}</div>
      <div class="breath" ${r(1)}>
        <svg class="pz-ring" viewBox="0 0 220 220"><circle cx="110" cy="110" r="104" class="bg"/><circle cx="110" cy="110" r="104" class="fg" id="pzRing"/></svg>
        <div class="b-halo"></div><div class="b-core"></div>
        <span class="clock" id="clock">${String(m).padStart(2, '0')}:00</span>
      </div>
      <div class="pz-txt" ${r(2)}>
        <h2 id="breathTxt">Inhalá</h2>
        <p class="hint">Seguí el círculo: crece cuando tomás aire y se achica cuando lo soltás. Dejá el celu boca abajo y mirá algo verde.</p>
      </div>
      <button class="btn pz-end" data-endpause ${r(3)}>Terminar pausa</button>
    </div>`;
  },

};

/* ---------- momentos compartidos ---------- */
function moments(n, acts) {
  const names = U().deps.filter(d => d !== 'Otra').slice(0, 4), w = [.4, .27, .21, .12];
  const cnt = w.map(x => Math.round(n * x)); cnt[0] += n - cnt.reduce((p, c) => p + c, 0);
  const cols = ['#00873E', '#F3C13A', '#0F7A6A', '#DF4F36'];
  const person = c => `<svg viewBox="0 0 24 24"><circle cx="12" cy="7.5" r="4.2" fill="${c}"/><path d="M3.5 22c.7-5 4-7.6 8.5-7.6s7.8 2.6 8.5 7.6Z" fill="${c}"/></svg>`;
  let k = 0; const people = cnt.map((c, i) => Array.from({ length: c }, () => `<span style="--d:${(k++) * .05}s">${person(cols[i])}</span>`).join('')).join('');
  const bar = cnt.map((c, i) => `<i style="flex:${c};background:${cols[i]}"></i>`).join('');
  const leg = names.map((nm, i) => `<span><em style="background:${cols[i]}"></em>${nm} <b>${cnt[i]}</b></span>`).join('');
  return `
    <div class="mom">
      <div class="mom-big"><b data-count="${n}">0</b><span>personas con quienes compartiste un momento</span></div>
      <div class="mom-people">${people}</div>
      <div class="mom-bar">${bar}</div>
      <div class="mom-leg">${leg}</div>
    </div>`;
}

/* ---------- jardín generativo ---------- */
function garden() {
  const items = [...HISTORY.map(h => ({ type: h.type })).reverse(), ...S.done.map(id => ({ type: byId(id).type, isNew: true }))];
  const xs = [52, 300, 120, 220, 350, 170, 80, 265, 30, 330, 145, 245];
  const G = 210;
  const plant = (type, x, i, isNew) => {
    const d = isNew ? 0.4 : 0.25 + i * 0.12;
    const sd = -i * 0.7;
    if (type === 'fore') {
      const h = 78 + (i % 3) * 14;
      return `<g class="sway" style="--sd:${sd}s">
        <path class="grow" style="--d:${d}s" d="M${x} ${G} L${x} ${G - h}" stroke="#4A3424" stroke-width="5" stroke-linecap="round"/>
        <g class="pop" style="--d:${d + .45}s">
          <circle cx="${x}" cy="${G - h - 8}" r="30" fill="#00873E"/>
          <circle cx="${x - 20}" cy="${G - h + 8}" r="19" fill="#2FA65A"/>
          <circle cx="${x + 18}" cy="${G - h + 4}" r="16" fill="#005A29"/>
          <circle cx="${x}" cy="${G - h - 8}" r="30" fill="url(#dots)"/>
        </g></g>`;
    }
    if (type === 'huerta') {
      return `<g class="pop" style="--d:${d}s">
        <ellipse cx="${x - 9}" cy="${G - 12}" rx="8" ry="16" transform="rotate(-28 ${x - 9} ${G - 12})" fill="#4E9A3A"/>
        <ellipse cx="${x + 9}" cy="${G - 12}" rx="8" ry="16" transform="rotate(28 ${x + 9} ${G - 12})" fill="#3C7F2E"/>
        <ellipse cx="${x}" cy="${G - 16}" rx="7" ry="18" fill="#7FBF5E"/>
        <circle cx="${x}" cy="${G - 3}" r="8" fill="#C98A2B"/></g>`;
    }
    if (type === 'rec') {
      return `<g class="sway" style="--sd:${sd}s"><g class="grow" style="--d:${d}s" fill="none" stroke="#2FA65A" stroke-width="3" stroke-linecap="round">
        <path d="M${x} ${G} C${x - 2} ${G - 30} ${x - 14} ${G - 46} ${x - 22} ${G - 52}"/>
        <path d="M${x} ${G} C${x} ${G - 34} ${x + 4} ${G - 50} ${x + 2} ${G - 64}"/>
        <path d="M${x} ${G} C${x + 4} ${G - 26} ${x + 16} ${G - 38} ${x + 24} ${G - 42}"/></g></g>`;
    }
    const col = { desc: '#DF4F36', soli: '#B5562F', pares: '#3E4C8A' }[type] || '#0F7A6A';
    const h = 46 + (i % 3) * 10, cy = G - h;
    const petals = [0, 72, 144, 216, 288].map(a => `<ellipse cx="${x}" cy="${cy - 8}" rx="5.5" ry="9" fill="${col}" transform="rotate(${a} ${x} ${cy})"/>`).join('');
    return `<g class="sway" style="--sd:${sd}s">
      <path class="grow" style="--d:${d}s" d="M${x} ${G} C${x - 4} ${G - h / 2} ${x + 4} ${G - h / 2} ${x} ${cy}" stroke="#0D2B1B" stroke-width="2" fill="none"/>
      <path class="pop" style="--d:${d + .3}s;--o:100% 100%" d="M${x} ${G - 16} c-10 0 -15 -6 -16 -14 c9 0 15 5 16 14z" fill="#2FA65A"/>
      <g class="pop" style="--d:${d + .5}s;--o:50% 50%">${petals}<circle cx="${x}" cy="${cy}" r="4.5" fill="#F3C13A"/></g></g>`;
  };
  const plants = items.slice(0, xs.length).map((it, i) => plant(it.type, xs[i], i, it.isNew)).join('');
  return `<svg viewBox="0 0 390 250" preserveAspectRatio="xMidYMax slice">
    <defs><pattern id="dots" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.1" fill="#F3F1E640"/></pattern>
      <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0v6" stroke="#0D2B1B22" stroke-width="2"/></pattern></defs>
    <circle class="g-sun" cx="320" cy="60" r="36" fill="#F3C13A"/>
    <path d="M0 196 C80 160 150 178 210 186 S330 160 390 176 V250 H0Z" fill="#C9D8C4"/>
    ${plants}
    <path d="M0 ${G} C100 204 190 214 280 208 S360 206 390 209 V250 H0Z" fill="#0D2B1B"/>
    <path d="M0 ${G} C100 204 190 214 280 208 S360 206 390 209 V250 H0Z" fill="url(#hatch)"/>
    <text x="22" y="238" font-family="IBM Plex Mono, monospace" font-size="9.5" letter-spacing="1.4" fill="#F3F1E699">${items.length} ACCIONES · CAMPUS SAN JUSTO</text>
  </svg>`;
}

/* ---------- post-render: contadores, barras, push ---------- */
let pushShown = false, pauseTimer = null, introShown = false;
function afterRender(name) {
  view.querySelectorAll('[data-count]').forEach(el => {
    const to = +el.dataset.count, t0 = performance.now(), dur = 1100;
    const fmt = n => n.toLocaleString('es-AR');
    if (view.classList.contains('still')) { el.textContent = fmt(to); return; }
    const step = now => { const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(Math.round(to * e)); if (p < 1) requestAnimationFrame(step); };
    setTimeout(() => requestAnimationFrame(step), 300);
  });
  setTimeout(() => view.querySelectorAll('[data-pct]').forEach(el => el.style.transform = `scaleX(${el.dataset.pct})`), 350);

  clearInterval(pauseTimer);
  if (name === 'pause') startPause();
  if (name === 'home' && !pushShown) { pushShown = true; setTimeout(() => { const n = S.notes.find(x => x.id === 'n0' && !x.read); if (n && byId('huerta') && !$('#push').classList.contains('on')) showPush(n); }, 2600); }
  if (name === 'perks' && current.param && !view.classList.contains('still')) document.getElementById('pk-' + current.param)?.scrollIntoView({ block: 'center' });
}

/* carrusel de bienvenida: puntos, botón y animación de la diapositiva activa */
function bindOnb() {
  const tr = document.getElementById('onbTrack'); if (!tr) return;
  const btn = view.querySelector('[data-onbnext]');
  const sync = () => {
    const k = Math.round(tr.scrollLeft / tr.clientWidth);
    view.querySelectorAll('.onb-dots i').forEach((d, j) => d.classList.toggle('on', j === k));
    view.querySelectorAll('.onb-slide').forEach((sl, j) => sl.classList.toggle('act', j === k));
    btn.innerHTML = k === 2 ? `Empezar <span class="arrow">${ic('arrow')}</span>` : `Siguiente <span class="arrow">${ic('arrow')}</span>`;
    btn.dataset.k = k;
  };
  let t; tr.addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(sync, 60); }, { passive: true });
}

/* muestra un aviso arriba de todo; al tocarlo lleva a la pantalla que corresponde */
let pushNote = null, pushT;
function renderPush() {
  const b = $('#push .push-b'); if (!b || !pushNote) return;
  b.innerHTML = T(`<span class="push-h mono">DESAFÍO BIENESTAR · ahora</span><strong>${pushNote.title}</strong><span>${pushNote.text}</span>`);
}
function showPush(note) {
  const p = $('#push'); if (!p || !note) return;
  pushNote = note; renderPush();
  p.classList.add('on');
  clearTimeout(pushT); pushT = setTimeout(() => p.classList.remove('on'), 6500);
}

function startPause() {
  const total = (S.pauseMin || 5) * 60; let left = total, t = 0;
  const ring = $('#pzRing'), C = 2 * Math.PI * 104;
  if (ring) { ring.style.strokeDasharray = C; ring.style.strokeDashoffset = 0; }
  const phase = k => (k % 12) < 4 ? 'Inhalá' : (k % 12) < 6 ? 'Sostené' : 'Soltá despacio';
  let last = 'Inhalá';
  pauseTimer = setInterval(() => {
    left = Math.max(0, left - 1); t++;
    const c = $('#clock'); if (!c) return clearInterval(pauseTimer);
    c.textContent = `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`;
    if (ring) ring.style.strokeDashoffset = C * (1 - left / total);
    const ph = left ? phase(t) : 'Listo. Volvé despacio.';
    if (ph !== last) { last = ph; const b = $('#breathTxt'); b.style.opacity = 0; setTimeout(() => { b.textContent = ph; b.style.opacity = 1; }, 300); }
    if (!left) clearInterval(pauseTimer);
  }, 1000);
}

/* ---------- toast ---------- */
let toastT;
function toast(html) {
  const t = $('#toast'); t.innerHTML = T(html); t.classList.add('on');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600);
}

/* ---------- hojas inferiores ---------- */
function qr() {
  let s = 7, out = '';
  for (let y = 0; y < 13; y++) for (let x = 0; x < 13; x++) {
    const inF = (a, b) => x >= a && x < a + 4 && y >= b && y < b + 4;
    let on;
    if (inF(0, 0) || inF(9, 0) || inF(0, 9)) {
      const lx = x < 4 ? x : x - 9, ly = y < 4 ? y : y - 9;
      on = lx < 3 && ly < 3;
    } else { s = (s * 9301 + 49297) % 233280; on = s / 233280 > 0.5; }
    out += `<i class="${on ? '' : 'o'}"></i>`;
  }
  return out;
}

let sheetTrigger;
function openSheet(html) {
  const sheet = $('#sheet');
  if (sheet.inert) sheetTrigger = document.activeElement;
  sheet.innerHTML = `<div class="grab"></div><button class="sheet-close" type="button" data-close aria-label="Cerrar">×</button>${T(html)}`;
  sheet.querySelector('h2').id = 'sheetTitle';
  sheet.scrollTop = 0;
  sheet.inert = false;
  $('#scrim').classList.add('on'); sheet.classList.add('on'); sheet.setAttribute('aria-hidden', 'false');
  sheet.querySelector('.sheet-close').focus({ preventScroll: true });
  syncBack();
}
function closeSheet() {
  const sheet = $('#sheet');
  if (sheet.inert) return;
  setTimeout(syncBack, 0);
  if (sheet.contains(document.activeElement)) {
    const target = sheetTrigger?.isConnected && sheetTrigger !== document.body ? sheetTrigger : view;
    target.focus({ preventScroll: true });
  }
  sheetTrigger = null;
  $('#scrim').classList.remove('on'); sheet.classList.remove('on'); sheet.setAttribute('aria-hidden', 'true');
  sheet.inert = true;
}

function sealSheet(id) {
  const c = id ? byId(id) : null;
  if (!c) {
    return openSheet(`<h2>Nada para sellar</h2>
      <p class="sub">Anotate a un desafío y, cuando estés ahí, sellá tu asistencia desde este botón.</p>
      <div style="height:20px"></div><button class="btn" data-tab="list" data-close>Ver desafíos <span class="arrow">${ic('arrow')}</span></button>`);
  }
  openSheet(`
    <div class="mono" style="color:${TYPES[c.type].c};margin-bottom:8px">${TYPES[c.type].label} · ${c.dow} ${c.time}</div>
    <h2>${c.title}</h2>
    <p class="sub">Escaneá el QR del organizador o mantené apretado el sello cuando estés en ${c.place.split(',')[0]}.</p>
    <div class="viewfinder"><div class="qr">${qr()}</div><i class="corner c1"></i><i class="corner c2"></i><i class="corner c3"></i><i class="corner c4"></i><i class="scan"></i></div>
    <div class="or mono">o</div>
    <div class="hold" id="hold" data-id="${c.id}">
      <div class="fill"></div>
      <div class="ring"><svg viewBox="0 0 46 46"><circle class="bg" cx="23" cy="23" r="20"/><circle class="fg" cx="23" cy="23" r="20"/></svg>${ic('seal')}</div>
      <span>Mantené apretado para sellar<small>Validamos tu ubicación en el campus</small></span>
    </div>`);
  bindHold($('#hold'));
}

let afterState = { id: null, mood: null, met: null };
function afterSheet(id) {
  const c = byId(id);
  afterState = { id, mood: afterState.id === id ? afterState.mood : null, met: afterState.id === id ? afterState.met : null };
  const met = [['0', 'Todavía no'], ['1', 'Sí, a 1'], ['3', 'A 2 o más']]
    .map(([k, l]) => `<button class="chip${afterState.met === k ? ' on' : ''}" data-met="${k}">${l}</button>`).join('');
  openSheet(`
    <div class="mono" style="color:${TYPES[c.type].c};margin-bottom:8px">Sellado · +${c.pts} pts</div>
    <h2>¿Cómo te vas?</h2>
    <p class="sub">Un toque. Es privado: solo lo ves vos, en tu historial.</p>
    <div style="height:14px"></div>${moodScale('after', afterState.mood)}
    <div class="q"><div class="mono">¿Conociste a alguien nuevo?</div><div class="chips">${met}</div></div>
    <div style="height:18px"></div>
    <button class="btn" data-afterdone>Listo</button>`);
}

function helpSheet() {
  openSheet(`
    <h2>Espacio de escucha</h2>
    <p class="sub">Desafío Bienestar no es un servicio de salud: es una excusa para frenar y encontrarte con otros. Si necesitás hablar con alguien, hay gente para eso.</p>
    <div class="help-list">
      <div class="help"><span class="hi">${ic('ear')}</span><div><b>Bienestar Estudiantil UNLaM</b><small>Orientación y espacios de escucha gratuitos para estudiantes.</small></div></div>
      <div class="help"><span class="hi">${ic('people')}</span><div><b>Tutorías de tu departamento</b><small>Si la cursada se complica, te acompañan a reorganizarla.</small></div></div>
      <div class="help urgent"><span class="hi">${ic('bell')}</span><div><b>Si es una urgencia</b><small>Línea 135 (gratuita, CABA y GBA) · Emergencias 107 / 911</small></div></div>
    </div>
    <div style="height:18px"></div>
    <button class="btn" data-turno>Pedir un turno de escucha</button>`);
}


let openRedeem = null;   /* canje abierto: si el comercio lo valida, la hoja se actualiza sola */
function redeemSheet(id) {
  const p = PERKS.find(x => x.id === id), sp = SPONSORS[p.n] || {};
  const code = S.codes[id]; openRedeem = id;
  const head = `<div class="mono" style="color:${p.c};margin-bottom:6px">${p.cat} · local aliado</div>
    <h2>${p.n}</h2>
    <p class="pk-where" style="margin-bottom:2px">${ic('pin')}${p.where}</p>
    ${sp.hrs ? `<p class="pk-where">${ic('clock')}${sp.hrs}</p>` : ''}
    <div class="pk-reward big" style="--c:${p.c}"><span class="pk-gift">${ic('gift')}</span><div><span class="mono">Tu recompensa</span><b>${p.what}</b></div></div>`;
  if (code && S.validated.includes(code)) return openSheet(`${head}
    <p class="sub"><b>Canje validado por el comercio.</b> Ya lo usaste. Podés volver a canjear en este local en 15 días.</p>
    <div style="height:14px"></div><button class="btn ghost" data-close>Listo</button>`);
  if (code) return openSheet(`${head}
    <p class="sub" data-waiting="${id}">Mostrale este código a quien te atiende. Vence en 10 minutos.</p>
    <div class="code4">${[...code].map(d => `<span>${d}</span>`).join('')}</div>
    <p class="mono fine" style="text-align:center">Próximo canje en este comercio: en 15 días</p>
    <div style="height:14px"></div><button class="btn ghost" data-close>Listo</button>`);
  openSheet(`${head}
    <p class="sub">Se descuentan <b>${p.cost} pts</b> de tus ${S.points}. Te damos un código de 4 dígitos para mostrar en el local.</p>
    <div style="height:14px"></div>
    <button class="btn" data-redeem="${id}">Canjear por ${p.cost} pts</button>`);
}

const clean = t => String(t || '').replace(/[<>"&]/g, '').trim();

/* ---------- admin: perfil, alta y edición de actividades ---------- */
/* el selector Estudiante / Admin vive afuera del teléfono (barra de la demo); acá solo se sincroniza su estado */
function syncRole() {
  if (typeof renderTabbar === 'function') { renderTabbar(); paintBadges(); }
  document.querySelectorAll('[data-role]').forEach(b => b.classList.toggle('on', b.dataset.role === (S.role || 'student')));
}


const DOWS = { LUN: 'Lunes', MAR: 'Martes', 'MIÉ': 'Miércoles', JUE: 'Jueves', VIE: 'Viernes', 'SÁB': 'Sábado', DOM: 'Domingo' };
const dowFor = dowOf;
let actType = 'fore';
function activitySheet(id) {
  const c = id ? byId(id) : null;
  const un = t => String(t ?? '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
  const val = t => esc(un(t));
  actType = c ? c.type : 'fore';
  const types = Object.entries(TYPES).map(([k, v]) => `<button type="button" class="chip${k === actType ? ' on' : ''}" data-ptype="${k}">${ic(k)}${v.label}</button>`).join('');
  const days = WEEK.filter(w => w.n >= TODAY).map(w => `<option value="${w.n}"${(c ? c.day : TODAY + 1) === w.n ? ' selected' : ''}>${dowFor(w.n)} ${dm(w.n)}</option>`).join('');
  openSheet(`
    <h2>${c ? 'Editar actividad' : 'Crear actividad'}</h2>
    <p class="sub">${c ? 'Los cambios se ven al instante en Desafíos.' : 'Se publica para todos los estudiantes y se notifica con día, horario y lugar.'}</p>
    <div class="form">
      <label><span class="mono">Título *</span><input id="af-title" maxlength="80" placeholder="Ej: Compost en el comedor" value="${c ? val(c.title) : ''}"></label>
      <div class="q"><div class="mono">Tipo</div><div class="chips">${types}</div></div>
      <div class="two"><label><span class="mono">Día</span><select id="af-day">${days}</select></label><label><span class="mono">Hora</span><input id="af-time" type="time" value="${c ? c.time : '13:00'}"></label></div>
      <label><span class="mono">Lugar *</span><input id="af-place" maxlength="90" placeholder="Ej: Patio del Dto. de Humanidades" value="${c ? val(c.place) : ''}"></label>
      <div class="three"><label><span class="mono">Duración (min)</span><input id="af-mins" type="number" min="5" step="5" value="${c ? c.mins : 30}"></label><label><span class="mono">Cupo</span><input id="af-cap" type="number" min="1" value="${c ? c.cap : 20}"></label><label><span class="mono">Puntos</span><input id="af-pts" type="number" min="5" step="5" value="${c ? c.pts : 30}"></label></div>
      <label><span class="mono">Descripción</span><textarea id="af-text" rows="3" placeholder="Qué se hace, para quién, qué se logra…">${c ? val(c.text) : ''}</textarea></label>
      <label><span class="mono">Qué llevar · separado por comas</span><input id="af-bring" placeholder="Guantes, botella de agua" value="${c ? val(c.bring.join(', ')) : ''}"></label>
      <label><span class="mono">Sponsor · comercio o empresa que apoya (opcional)</span><input id="af-sponsor" maxlength="60" placeholder="Ej: Vivero Las Talas" value="${c ? val(c.sponsor || '') : ''}"></label>
      <label><span class="mono">Qué aporta el sponsor (opcional)</span><input id="af-sponsortxt" maxlength="110" placeholder="Ej: Dona los plantines y 15% de descuento" value="${c ? val(c.sponsorTxt || '') : ''}"></label>
      <label><span class="mono">Dirección del comercio (opcional)</span><input id="af-sponsorwhere" maxlength="80" placeholder="Ej: Las Talas 1250, San Justo" value="${c ? val(c.sponsorWhere || '') : ''}"></label>
      <label><span class="mono">Instagram del comercio (opcional)</span><input id="af-sponsorig" maxlength="40" placeholder="Ej: @viverolastalas" value="${c ? val(c.sponsorIg || '') : ''}"></label>
    </div>
    <div style="height:18px"></div>
    <button class="btn" data-saveact="${c ? c.id : ''}">${c ? 'Guardar cambios' : 'Publicar y notificar'}</button>
    ${c ? `<div style="height:10px"></div><button class="btn ghost danger" data-delact="${c.id}">Eliminar actividad</button>` : ''}`);
}

function saveActivity(id) {
  const v = k => (document.getElementById(k)?.value || '').trim();
  const title = v('af-title'), place = v('af-place');
  const missing = [['af-title', title], ['af-place', place]].filter(([, x]) => !x);
  document.querySelectorAll('#af-title,#af-place').forEach(el => el.classList.remove('err'));
  if (missing.length) { missing.forEach(([k]) => document.getElementById(k).classList.add('err')); document.getElementById(missing[0][0]).focus(); return toast(`${ic('pin')} Completá título y lugar`); }
  const prev = id ? byId(id) : null;
  const day = +v('af-day') || TODAY + 1, mins = Math.max(5, +v('af-mins') || 30), cap = Math.max(1, +v('af-cap') || 20);
  const a = {
    ...(prev || {}),
    id: prev ? prev.id : 'a' + Date.now().toString(36), created: true, type: actType,
    day, dow: dowFor(day), time: v('af-time') || '13:00', mins, pts: Math.max(5, +v('af-pts') || 30), long: mins >= 90,
    title: esc(title), place: esc(place), org: prev ? prev.org : esc(S.adminOrg), going: prev ? Math.min(prev.going, cap) : 0, cap,
    text: esc(v('af-text')) || `Actividad organizada por ${esc(S.adminOrg)}. Llegás, te sumás y te vas con algo hecho.`,
    bring: v('af-bring') ? v('af-bring').split(',').map(x => esc(x.trim())).filter(Boolean) : ['Ganas de participar'],
    yieldN: prev ? prev.yieldN : String(cap), yieldT: prev ? prev.yieldT : 'lugares para estudiantes de toda la facu.',
    sponsor: esc(v('af-sponsor')) || undefined, sponsorTxt: esc(v('af-sponsortxt')) || undefined,
    sponsorWhere: esc(v('af-sponsorwhere')) || undefined, sponsorIg: esc(v('af-sponsorig')).replace(/^@/, '') || undefined,
  };
  if (prev) CH[CH.indexOf(prev)] = a; else { a.isNew = true; CH.push(a); }
  const when = `${a.dow} ${a.time} · ${a.place}`;
  if (!prev) notify('student', a.type, `Nueva actividad: ${a.title}`, when, ['detail', a.id]);
  else if (isJoined(a.id) && !isDone(a.id) && (prev.day !== a.day || prev.time !== a.time || prev.place !== a.place)) notify('student', 'bell', `Cambió una actividad tuya: ${a.title}`, when, ['detail', a.id]);
  S.created = S.created.filter(x => x.id !== a.id).concat(a);
  save(); closeSheet(); refresh();
  toast(prev ? `${ic('check')} Cambios guardados` : `${ic('bell')} Publicada · notificamos a los estudiantes`);
}

function deleteActivity(id) {
  const c = byId(id); if (!c) return;
  if (isJoined(id) && !isDone(id)) notify('student', 'bell', `Se canceló: ${c.title}`, 'Mirá las otras actividades de la semana.', ['list']);
  if (c.sponsor === SHOP) notify('shop', 'bell', 'Se canceló una actividad que apoyás', c.title, ['s_acts', null, 'mine']);
  CH.splice(CH.indexOf(c), 1);
  S.created = S.created.filter(x => x.id !== id); if (!S.deleted.includes(id)) S.deleted.push(id);
  S.joined = S.joined.filter(x => x !== id); S.done = S.done.filter(x => x !== id);
  save(); closeSheet();
  if (current.name === 'detail' && current.param === id) { trail.length = 0; return go(ROLE_HOME[S.role || 'student']); }
  refresh(); toast(`${ic('check')} Actividad eliminada`);
}

function adminSheet() {
  openSheet(`
    <h2>Editar perfil de administrador</h2>
    <p class="sub">Así te ven los estudiantes en las actividades que publicás.</p>
    <div class="form">
      <label><span class="mono">Nombre y apellido</span><input id="ad-name" maxlength="40" value="${esc(S.adminName)}"></label>
      <label><span class="mono">Área u organización</span><input id="ad-org" maxlength="60" value="${esc(S.adminOrg)}"></label>
    </div>
    <div style="height:18px"></div><button class="btn" data-saveadmin>Guardar</button>`);
}

function profileSheet() {
  openSheet(`
    <h2>Editar perfil</h2>
    <p class="sub">La app se adapta a tu universidad: colores, lugares y actividades.</p>
    <div class="prof flat">
      <div class="form" style="margin-top:0"><label><span class="mono">Nombre</span><input id="pf-name" maxlength="24" value="${esc(S.name)}" autocomplete="given-name"></label></div>
      <div class="pf-field"><span class="mono">Turno</span>
        <div class="chips">${['Mañana', 'Tarde', 'Noche'].map(t => `<button class="chip sm${S.turno === t ? ' on' : ''}" data-pturno="${t}">${t}</button>`).join('')}</div>
      </div>
      <div class="pf-field"><span class="mono">Universidad</span>
        <div class="pf-unis">${Object.entries(UNIS).map(([k, u]) => `<button class="pf-u${(S.uni || 'unlam') === k ? ' on' : ''}" data-puni="${k}" style="--uc:${u.color}"><i></i><span><b>${u.label}</b><small>${u.sub}</small></span></button>`).join('')}</div>
      </div>
      <div class="pf-field"><span class="mono">Carrera</span>
        <div class="chips">${U().deps.map(c => `<button class="chip sm${S.carrera === c ? ' on' : ''}" data-pcar="${c}">${c}</button>`).join('')}</div>
      </div>
      <div class="pf-field"><span class="mono">Intereses</span>
        <div class="chips">${Object.entries(TYPES).map(([k, v]) => `<button class="chip sm${S.interests.includes(k) ? ' on' : ''}" data-pint="${k}">${ic(k)}${v.label}</button>`).join('')}</div>
      </div>
    </div>
    <div style="height:16px"></div><button class="btn" data-saveprof>Guardar</button>`);
}

function levelsSheet() {
  const lv = level();
  openSheet(`
    <h2>¿Cómo funciona?</h2>
    <p class="sub">Todo arranca cuando vas a una actividad.</p>
    <ol class="loop">
      <li><i style="--c:var(--tomato)">${ic('seal')}</i><span><b>Sellás tu asistencia</b>con el QR o manteniendo el sello. Ganás un sello en tu pasaporte.</span></li>
      <li><i style="--c:var(--unlam)">${ic('seed')}</i><span><b>Sumás puntos y subís de nivel</b>de 25 a 120 por actividad. Los puntos ganados no se pierden.</span></li>
      <li><i style="--c:#B8860B">${ic('gift')}</i><span><b>Canjeás en el barrio</b>cada nivel desbloquea más beneficios en comercios aliados.</span></li>
    </ol>
    <div class="lv-list">${LEVELS.map(([n, p], i) => `<div class="lv-row${i === lv.i ? ' now' : i < lv.i ? ' past' : ''}"><span class="lv-badge">${ic(LV_IC[i])}</span><span><b>${n}<small>${p} pts</small></b><small>${LV_TXT[i]}</small></span>${i === lv.i ? '<em>Estás acá</em>' : ''}</div>`).join('')}</div>
    <div style="height:14px"></div><button class="btn" data-go="perks" data-close>Ver beneficios</button>`);
}

function calcSheet() {
  openSheet(`
    <h2>¿Cómo lo calculamos?</h2>
    <p class="sub">Contamos solo lo que se puede verificar en cada actividad.</p>
    <div class="calc-list">
      <div><b>Árboles y plantines</b><small>Los registra quien organiza la jornada (por ejemplo, el vivero municipal) y se reparten entre quienes sellaron asistencia.</small></div>
      <div><b>Kg de residuos</b><small>Pesaje del punto limpio al cierre, dividido por la cantidad de asistentes.</small></div>
      <div><b>Kg de compost</b><small>Pesaje de los orgánicos que entran a la compostera en cada jornada, dividido por quienes participaron.</small></div>
      <div><b>Personas conectadas</b><small>Lo que marcás vos al sellar: “¿Conociste a alguien nuevo?”.</small></div>
    </div>
    <div style="height:16px"></div><button class="btn ghost" data-close>Entendido</button>`);
}

function bindHold(el) {
  let raf, t0, p = 0, doneFlag = false; const DUR = 1100;
  const set = v => { p = v; el.style.setProperty('--p', v); };
  const loop = now => { set(Math.min(1, (now - t0) / DUR)); if (p >= 1) { doneFlag = true; el.classList.remove('pressing'); sealed(el.dataset.id); } else raf = requestAnimationFrame(loop); };
  const decay = () => { set(Math.max(0, p - 0.08)); if (p > 0) raf = requestAnimationFrame(decay); };
  el.addEventListener('pointerdown', e => { e.preventDefault(); if (doneFlag) return; try { el.setPointerCapture(e.pointerId); } catch {} el.classList.add('pressing'); t0 = performance.now() - p * DUR; cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); });
  const up = () => { if (doneFlag) return; el.classList.remove('pressing'); cancelAnimationFrame(raf); raf = requestAnimationFrame(decay); };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  el.addEventListener('contextmenu', e => e.preventDefault());
}

function sealed(id) {
  const c = byId(id);
  closeSheet();
  if (!c) { refresh(); return toast(`${ic('bell')} Esa actividad ya no está disponible`); }
  if (!isDone(id)) { notify('admin', 'seal', 'Asistencia sellada', `${c.title} · +${c.pts} pts para el estudiante`, ['detail', id]); S.done.push(id); S.points += c.pts; S.earned = (S.earned ?? 0) + c.pts; save(); }
  try { navigator.vibrate && navigator.vibrate([20, 40, 30]); } catch {}
  const fx = $('#stampFx');
  const seeds = Array.from({ length: 14 }, (_, i) => {
    const a = (i / 14) * Math.PI * 2, d = 120 + (i % 3) * 30;
    const cols = ['#00873E', '#F3C13A', '#2FA65A', '#005A29'];
    return `<i class="seed" style="background:${cols[i % 4]};--x:${Math.cos(a) * d}px;--y:${Math.sin(a) * d}px;--rot:${i * 47}deg"></i>`;
  }).join('');
  fx.innerHTML = `<div class="stamp" style="color:${TYPES[c.type].c}">${stampSVG(c.type, `SELLADO · ${TYPES[c.type].label.toUpperCase()} · UNLAM · `)}</div>${seeds}`;
  setTimeout(() => { $('#screen').classList.add('shake'); setTimeout(() => $('#screen').classList.remove('shake'), 400); }, 330);
  setTimeout(() => fx.querySelector('.stamp')?.classList.add('out'), 1500);
  setTimeout(() => { fx.innerHTML = ''; refresh(); afterSheet(id); }, 1950);
}

/* ---------- eventos (delegación) ---------- */
document.addEventListener('click', e => {
  const el = e.target.closest('button, [data-go]');
  if (!el) return;
  const d = el.dataset;

  if (el.id === 'push') { $('#push').classList.remove('on'); return pushNote && openNote(pushNote.id); }
  if ((d.join || d.seal || d.redeem || d.perk || 'propose' in d || d.tab === 'stamp') && suspended()) return toast(`${ic('bell')} Tu cuenta está suspendida. Escribile a Bienestar Estudiantil.`);
  if (el.id === 'resetBtn') { try { localStorage.setItem('desafio-bienestar', JSON.stringify({ uni: S.uni })); } catch {} return location.reload(); }

  if ('close' in d) closeSheet();

  /* onboarding */
  if (d.int) { S.interests = S.interests.includes(d.int) ? S.interests.filter(x => x !== d.int) : [...S.interests, d.int]; save(); return refresh(); }
  if (d.setuni) { S.uni = d.setuni; if (!U().deps.includes(S.carrera)) S.carrera = U().deps[0]; save(); applyUni(); return current.name ? refresh() : null; }
  if ('adduni' in d) return toast(`${ic('build')} Desafío Bienestar se configura para cada universidad: escribinos`);
  if ('onbnext' in d) {
    const tr = document.getElementById('onbTrack'), k = +(d.k || 0);
    if (k >= 2) { S.step = 1; save(); return go('welcome'); }
    const to = (k + 1) * tr.clientWidth;
    tr.scrollTo({ left: to, behavior: 'smooth' });
    return setTimeout(() => { if (Math.abs(tr.scrollLeft - to) > 4) { tr.scrollLeft = to; tr.dispatchEvent(new Event('scroll')); } }, 650);
  }
  if (d.step !== undefined) { S.step = +d.step; save(); return go('welcome', null, { back: +d.step === 0 }); }
  if (d.carrera) { S.carrera = d.carrera; save(); return refresh(); }
  if (d.turno) { S.turno = d.turno; save(); return refresh(); }
  if ('start' in d) { S.onboarded = true; save(); return go('home'); }

  /* navegación */
  if (d.tab && d.filter) { S.filter = d.filter; save(); trail.length = 0; return go(d.tab); }
  if (d.tab) {
    if (d.tab === 'stamp') { const next = CH.find(c => isJoined(c.id) && !isDone(c.id)); return sealSheet(next?.id); }
    if (d.tab !== current.name) go(d.tab);
    return;
  }
  if (d.jump) return;
  if (d.go) return go(d.go, d.p || null);
  if ('back' in d) return goBack();

  /* desafíos */
  if (d.filter) { S.filter = d.filter; save(); return refresh(); }
  if (d.join) {
    const c = byId(d.join); if (!c || isJoined(c.id)) return refresh();
    if (goingOf(c) >= c.cap) { toast(`${ic('bell')} Ya no quedan lugares`); return refresh(); }
    S.joined.push(c.id);
    notify('admin', 'people', 'Nuevo inscripto', `${c.title} · ${goingOf(c)} de ${c.cap} lugares`, ['detail', c.id]);
    if (c.sponsor === SHOP) notify('shop', 'people', 'Se sumó alguien a una actividad que apoyás', `${c.title} · ${goingOf(c)} de ${c.cap} lugares`, ['detail', c.id]);
    save(); toast(`${ic('bell')} Anotado · te avisamos 1 h antes`); return refresh(); }
  if (d.seal) return sealSheet(d.seal);
  if (d.cal) return toast(`${ic('bell')} Agregado a tu calendario · te avisamos 1 h antes`);
  if (d.unjoin) {
    const c = byId(d.unjoin); S.joined = S.joined.filter(x => x !== d.unjoin);
    if (c) notify('admin', 'people', 'Se liberó un lugar', `${c.title} · ${goingOf(c)} de ${c.cap} lugares`, ['detail', c.id]);
    save(); toast(`${ic('check')} Liberaste tu lugar para otra persona`); return refresh(); }

  /* salud mental */
  if (d.mood !== undefined) { S.mood = +d.mood || null; save(); return refresh(); }
  if ('help' in d) return helpSheet();
  if ('turno' in d) { closeSheet(); return toast(`${ic('check')} Pedido enviado · te escriben al mail`); }

  /* después del sello */
  if (d.after) { afterState.mood = +d.after; return afterSheet(afterState.id); }
  if (d.met) { afterState.met = d.met; return afterSheet(afterState.id); }
  if ('afterdone' in d) {
    const c = byId(afterState.id);
    if (afterState.mood) S.after.push(afterState.mood);
    S.met += +(afterState.met || 0);
    save(); closeSheet(); afterState = { id: null, mood: null, met: null };
    toast(`${ic('check')} Sellado <b>+${c.pts} pts</b> · mirá tus beneficios`);
    return refresh();
  }

  if ('copy' in d) { try { navigator.clipboard?.writeText('LU-BIEN-26')?.catch(() => {}); } catch {} return toast(`${ic('share')} Código copiado · compartilo`); }

  /* campanita y beneficios */
  if ('bell' in d) return notesSheet();
  if (d.perk) return redeemSheet(d.perk);
  if (d.redeem) {
    const p = PERKS.find(x => x.id === d.redeem); if (S.points < p.cost) return;
    S.points -= p.cost; S.perks.push(p.id); S.codes[p.id] = String(1000 + Math.floor(Math.random() * 9000));
    notify('admin', 'gift', 'Beneficio canjeado', `${p.n} · ${p.what}`, ['a_shops']);
    if (p.n === SHOP) notify('shop', 'gift', 'Hay un canje para validar', `${p.what} · pedile el código al estudiante`, ['s_redeem']);
    save();
    if (current.name === 'perks') refresh();
    return redeemSheet(p.id);
  }
  if ('joinbiz' in d) return shopSheet(S.role === 'admin' ? 'admin' : 'student');
  if ('calc' in d) return calcSheet();
  if ('editprof' in d) return profileSheet();
  if ('howlv' in d) return levelsSheet();
  if (d.puni) { S.uni = d.puni; if (!U().deps.includes(S.carrera)) S.carrera = U().deps[0]; save(); applyUni(); refresh(); return profileSheet(); }
  if (d.pcar) { S.carrera = d.pcar; save(); refresh(); return profileSheet(); }
  if (d.pturno) { S.turno = d.pturno; save(); refresh(); return profileSheet(); }
  if (d.pint) { S.interests = S.interests.includes(d.pint) ? S.interests.filter(x => x !== d.pint) : [...S.interests, d.pint]; save(); refresh(); return profileSheet(); }
  if ('saveprof' in d) { if (!S.name) S.name = 'Lu'; save(); closeSheet(); refresh(); return toast(`${ic('check')} Perfil actualizado`); }

  /* admin */
  if (d.role) {
    return setRole(d.role);
  }
  if ('editadmin' in d) return adminSheet();
  if ('saveadmin' in d) {
    S.adminName = clean($('#ad-name')?.value) || S.adminName; S.adminOrg = clean($('#ad-org')?.value) || S.adminOrg;
    save(); closeSheet(); refresh(); return toast(`${ic('check')} Perfil de administrador actualizado`);
  }
  if ('newact' in d) return activitySheet();
  if (d.editact) return activitySheet(d.editact);
  if (d.saveact !== undefined) return saveActivity(d.saveact || null);
  if (d.delact) return deleteActivity(d.delact);
  if (d.agday) { S.agDay = +d.agday && S.agDay !== +d.agday ? +d.agday : null; save(); return refresh(); }
  if (d.pmin) { S.pauseMin = +d.pmin; save(); return go('pause', null, { still: true }); }

  /* impacto */
  if (d.imp) { S.impTab = d.imp; save(); trail.length = 0; return go('impact', null, { still: current.name === 'impact' }); }

  /* propuestas / institución */
  if ('propose' in d) return proposalSheet('student');
  if ('publish' in d) return activitySheet();
  if (d.ptype) { actType = d.ptype; el.parentElement.querySelectorAll('.chip').forEach(x => x.classList.toggle('on', x === el)); return; }

  if ('endpause' in d) {
    S.pauses++; S.points += 10; S.earned = (S.earned ?? 0) + 10; save();
    toast(`${ic('check')} Pausa completa <b>+10 pts</b>`);
    return goBack();
  }
});
$('#scrim').addEventListener('click', () => { closeSheet(); syncBack(); });
document.addEventListener('keydown', e => {
  if (e.target.closest?.('input,textarea,select,[contenteditable]')) return;
  if (e.key === 'Escape' || e.key === 'Backspace' || (e.altKey && e.key === 'ArrowLeft')) { if (canBack()) { e.preventDefault(); goBack(); } }
});
/* barra de estado con fondo cuando el contenido pasa por detrás */
view.addEventListener('scroll', () => $('#screen').classList.toggle('scrolled', view.scrollTop > 6), { passive: true });
/* deslizar desde el borde izquierdo del celu = volver, como en iOS/Android */
(() => {
  const scr = $('#screen'); let x0 = null, y0 = 0;
  scr.addEventListener('pointerdown', e => { const r = scr.getBoundingClientRect(); x0 = (e.clientX - r.left) < 26 * (window.__ps || 1) ? e.clientX : null; y0 = e.clientY; });
  scr.addEventListener('pointerup', e => { if (x0 !== null && e.clientX - x0 > 70 * (window.__ps || 1) && Math.abs(e.clientY - y0) < 80 && canBack()) goBack(); x0 = null; });
})();
$('#sheet').addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet(); });
document.addEventListener('input', e => {
  if (e.target.id === 'pf-name') { S.name = clean(e.target.value); save(); return; }
  if (e.target.id === 'q') {
    S.q = e.target.value; const pos = e.target.selectionStart;
    go('list', null, { still: true });
    const q = document.getElementById('q'); q.focus(); q.setSelectionRange(pos, pos);
    return;
  }
});
/* atajos del panel de presentación (desktop) */
document.querySelectorAll('[data-jump]').forEach(b => b.addEventListener('click', () => {
  const k = b.dataset.jump;
  closeSheet(); trail.length = 0;
  if (k === 'stamp') { const next = CH.find(c => isJoined(c.id) && !isDone(c.id)); return sealSheet(next?.id); }
  if (k === 'welcome') { S.onboarded = false; S.step = -1; save(); return go('welcome'); }
  if (k === 'detail') return go('detail', 'fore');
  go(k);
}));

/* ---------- el teléfono se dibuja a 390px reales y se escala para entrar en pantalla ---------- */
function fitPhone() {
  const ph = document.querySelector(".phone"), fit = document.querySelector(".phone-fit");
  if (!ph || !fit) return;
  if (innerWidth <= 560) { ph.style.transform = ""; ph.style.zoom = ""; fit.style.width = fit.style.height = ""; window.__ps = 1; return; }
  const avail = innerHeight - $('.site-header').offsetHeight - $('.demo-toolbar').offsetHeight - 40;
  const widthScale = innerWidth > 860 && innerWidth <= 1240 ? (innerWidth - 575) / 412 : 1;
  const s = Math.max(.55, Math.min(1, avail / 866, widthScale));
  ph.style.transform = ""; ph.style.zoom = s;   /* zoom vuelve a dibujar el texto: nítido, sin pixelado */
  fit.style.width = (412 * s) + "px"; fit.style.height = (866 * s) + "px";
  window.__ps = s;
}
addEventListener("resize", fitPhone);

/* ---------- arranque ---------- */
applyUni();
fitPhone();
