// Cómo se trabaja con modelos: quién decide, quién orquesta, quién construye y qué se revisa.
import { C, ancho, caja, circulo, degradado, g, lienzo, mover, parrafo, resplandor, trazo, txt } from './base.mjs';
import { defsRetrato, retrato } from './portada.mjs';

// El recorrido avanza en cinco pasos de 2 s: solo se ilumina lo que está pasando.
const PASOS = 5, SEG = 2;

/** Conexión quieta que solo se enciende (guiones y punto de luz) en su paso. */
function cable(d, color, paso) {
  return trazo(d, C.linea, 3) + trazo(d, color, 3, `class="corre en${paso}" stroke-dasharray="4 12"`) +
    `<circle class="viaja en${paso}" r="6" fill="${color}"><animateMotion dur="${SEG}s" repeatCount="indefinite" path="${d}"/></circle>`;
}

/** Caja de una etapa; fuera de sus pasos queda atenuada. */
function nodo(x, y, w, h, color, pasos, lineas, { s = 18 } = {}) {
  const [titulo, ...resto] = lineas;
  const k = pasos.join('');
  let out = caja(x, y, w, h, 18, C.ficha, `stroke="${C.linea}" stroke-width="1.5"`) +
    caja(x, y, w, h, 18, 'none', `class="en${k}" stroke="${color}" stroke-width="3"`);
  const alto = 19, total = s + resto.length * alto;
  let yy = y + (h - total) / 2 + s * 0.82;
  out += txt(x + w / 2, yy, titulo, { f: 'titulo', s, a: 'middle' });
  resto.forEach((r, i) => { yy += alto + (i ? 0 : 3); out += txt(x + w / 2, yy, r, { s: 13, c: i ? color : C.gris, f: i ? 'fuerte' : 'texto', a: 'middle' }); });
  return out;
}
const sombra = (x, y, w, h, pasos) => caja(x, y, w, h, 18, C.fondo, `class="no${pasos.join('')}" opacity="0"`);

/** Visible solo durante `pasos` (`en…`) o, al revés, oculto durante ellos (`no…`). */
function ventanas(listas) {
  const total = PASOS * SEG;
  const cuadros = (on) => Array.from({ length: PASOS }, (_, k) => `${k * (100 / PASOS) + 2}%,${(k + 1) * (100 / PASOS) - 2}%{opacity:${on(k)}}`).join('');
  return listas.map((pasos) => {
    const k = pasos.join('');
    return `.en${k}{animation:en${k} ${total}s linear infinite}@keyframes en${k}{${cuadros((i) => (pasos.includes(i) ? 1 : 0))}}` +
      `.no${k}{animation:no${k} ${total}s linear infinite}@keyframes no${k}{${cuadros((i) => (pasos.includes(i) ? 0 : 0.4))}}`;
  }).join('');
}

const css = '.corre{animation-name:none}.viaja{opacity:1}' +
  ventanas([[0], [1], [2], [3], [4], [0, 4]]) +
  '@media (prefers-reduced-motion:reduce){.viaja{display:none}}';

export function flujo(t, m) {
  const f = t.ia;
  const w = m ? 420 : 880, h = m ? 868 : 500;
  let s = circulo(w / 2, m ? 280 : 210, m ? 300 : 420, 'url(#luz)');
  // En celular el título va en dos renglones y el diagrama baja para dejarle sitio.
  if (m) s += parrafo(w / 2, 38, f.cabeza, 320, { s: 23, f: 'titulo', c: C.tinta, alto: 1.2, a: 'middle' }).svg + '<g transform="translate(0 28)">';
  else s += txt(w / 2, 52, f.cabeza, { f: 'titulo', s: 30, a: 'middle', ls: -0.4 });
  const yo = (cx, cy, r) => retrato(cx, cy, r, 'yo');

  if (!m) {
    // Ida: yo → orquestador → tres agentes → revisión.
    s += cable('M204 220H262', C.violeta, 0);
    s += cable('M450 200C490 200 480 128 522 128', C.cian, 2) + cable('M450 220H522', C.cian, 2) + cable('M450 240C490 240 480 312 522 312', C.cian, 2);
    s += cable('M706 128C740 128 728 200 756 200', C.menta, 3) + cable('M706 220H756', C.menta, 3) + cable('M706 312C740 312 728 240 756 240', C.menta, 3);
    s += cable('M356 290V344', C.ambar, 1);
    // Vuelta: nada se publica sin mi aprobación.
    s += cable('M808 288V414H114V300', C.rosa, 4);
    s += nodo(24, 144, 180, 156, C.violeta, [0, 4], ['', '']) + yo(114, 196, 34) + txt(114, 262, f.yo, { f: 'titulo', s: 17, a: 'middle' }) + txt(114, 284, f.yoDetalle, { s: 13, c: C.gris, a: 'middle' }) + sombra(24, 144, 180, 156, [0, 4]);
    s += nodo(262, 150, 188, 140, C.cian, [1], f.orquestador, { s: 21 }) + sombra(262, 150, 188, 140, [1]);
    f.agentes.forEach((a, i) => { s += nodo(522, 92 + i * 92, 184, 72, C.menta, [2], a, { s: 17 }) + sombra(522, 92 + i * 92, 184, 72, [2]); });
    s += nodo(756, 152, 104, 136, C.ambar, [3], f.control, { s: 17 }) + sombra(756, 152, 104, 136, [3]);
    s += nodo(238, 344, 236, 52, C.ambar, [1], [f.mcp], { s: 15 }) + sombra(238, 344, 236, 52, [1]);
    const wa = ancho(f.apruebo, { f: 'fuerte', s: 14 }) + 36;
    s += caja(620 - wa / 2, 398, wa, 32, 16, C.rosa) + txt(620, 419, f.apruebo, { f: 'fuerte', s: 14, c: '#2a0614', a: 'middle' }) + sombra(620 - wa / 2, 398, wa, 32, [4]);
    s += txt(w / 2, 472, f.modelos, { f: 'fuerte', s: 15, c: C.gris, a: 'middle', ls: 0.4 });
  } else {
    s += cable('M210 214V246', C.violeta, 0);
    s += cable('M210 346C210 376 80 366 80 396', C.cian, 2) + cable('M210 346V396', C.cian, 2) + cable('M210 346C210 376 340 366 340 396', C.cian, 2);
    s += cable('M80 486C80 520 210 506 210 540', C.menta, 3) + cable('M210 486V540', C.menta, 3) + cable('M340 486C340 520 210 506 210 540', C.menta, 3);
    s += cable('M210 612V650', C.rosa, 4);
    s += nodo(90, 66, 240, 148, C.violeta, [0, 4], ['', '']) + yo(210, 112, 30) + txt(210, 176, f.yo, { f: 'titulo', s: 18, a: 'middle' }) + txt(210, 198, f.yoDetalle, { s: 13.5, c: C.gris, a: 'middle' }) + sombra(90, 66, 240, 148, [0, 4]);
    s += nodo(74, 246, 272, 100, C.cian, [1], f.orquestador, { s: 21 }) + sombra(74, 246, 272, 100, [1]);
    f.agentes.forEach((a, i) => { s += nodo(20 + i * 130, 396, 120, 90, C.menta, [2], a, { s: 14 }) + sombra(20 + i * 130, 396, 120, 90, [2]); });
    s += nodo(74, 540, 272, 72, C.ambar, [3], [f.control.join(' ')], { s: 17 }) + sombra(74, 540, 272, 72, [3]);
    const wa = ancho(f.apruebo, { f: 'fuerte', s: 15 }) + 44;
    s += caja(210 - wa / 2, 650, wa, 40, 20, C.rosa) + txt(210, 676, f.apruebo, { f: 'fuerte', s: 15, c: '#2a0614', a: 'middle' }) + sombra(210 - wa / 2, 650, wa, 40, [4]);
    s += nodo(74, 718, 272, 50, C.ambar, [1], [f.mcp], { s: 15 }) + sombra(74, 718, 272, 50, [1]);
    const p = parrafo(210, 800, f.modelos, 380, { s: 14, f: 'fuerte', c: C.gris, a: 'middle' });
    s += p.svg + '</g>';
  }
  return lienzo(w, h, s, {
    defs: defsRetrato + resplandor('luz', C.violeta, 0.16), css,
    titulo: `${f.cabeza}. ${f.yo}: ${f.yoDetalle}. ${f.orquestador.join(', ')}. ${f.agentes.map((a) => a.join(' ')).join(', ')}. ${f.control.join(' ')}. ${f.mcp}. ${f.apruebo}.`,
  });
}

const ICONOS = [
  (x, y, c) => trazo(`M${x - 9} ${y - 12}h13l6 6v18h-19zM${x - 4} ${y}h9M${x - 4} ${y + 6}h9`, c, 2.4),
  (x, y, c) => trazo(`M${x} ${y - 13}l3.5 8.5 9.5 1-7 6.500 2 9.500-8-5-8 5 2-9.500-7-6.500 9.500-1z`, c, 2.4),
  (x, y, c) => trazo(`M${x - 11} ${y - 11}v22M${x} ${y - 11}v22M${x + 11} ${y - 11}v22`, c, 2.4) + circulo(x - 11, y - 3, 3.5, c) + circulo(x, y + 5, 3.5, c) + circulo(x + 11, y - 6, 3.5, c),
  (x, y, c) => trazo(`M${x} ${y - 13}l11 4v8c0 7-5 12-11 14-6-2-11-7-11-14v-8zM${x - 5} ${y}l4 4 7-8`, c, 2.4),
];
const TONOS = [C.violeta, C.ambar, C.cian, C.menta];

export function principios(t, m) {
  const w = m ? 420 : 880;
  const cw = m ? 420 : 213, ch = m ? 118 : 208, paso = m ? 0 : 222.33;
  let s = '';
  t.ia.principios.forEach(([titulo, texto], i) => {
    const x = m ? 0 : i * paso, y = m ? i * (ch + 8) : 0, c = TONOS[i];
    s += caja(x + 0.75, y + 0.75, cw - 1.5, ch - 1.5, 20, C.panel, `stroke="${C.linea}" stroke-width="1.5"`);
    s += mover(x + 36, y + 36, `${circulo(0, 0, 21, C.ficha)}${ICONOS[i](0, 0, c)}`);
    if (m) s += txt(x + 68, y + 43, titulo, { f: 'titulo', s: 19 }) + parrafo(x + 18, y + 80, texto, cw - 34, { s: 15.5 }).svg;
    else {
      const tit = parrafo(x + 16, y + 88, titulo, cw - 28, { s: 18, f: 'titulo', c: C.tinta, alto: 1.2 });
      s += tit.svg + parrafo(x + 16, tit.fin + 26, texto, cw - 28, { s: 14.5 }).svg;
    }
  });
  return lienzo(w, m ? 4 * ch + 24 : ch, s, {
    fondo: 'none', r: 0,
    titulo: t.ia.principios.map((p) => p.join(': ')).join(' '),
  });
}
