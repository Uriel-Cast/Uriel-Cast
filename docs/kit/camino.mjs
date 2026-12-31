// Las tres etapas, en orden de tiempo, cada una con una escena en movimiento.
import { C, ancho, caja, circulo, degradado, g, lienzo, mover, parrafo, resplandor, tapa, cssTapa, trazo, txt, porTurnos, bandera } from './base.mjs';

/** Videollamada en Lengua de Señas Mexicana. Escena de 316 × 272. */
function senas(t) {
  let s = caja(0, 0, 316, 272, 22, '#0b1a33') + circulo(150, 90, 150, 'url(#e)');
  s += circulo(112, 108, 38, '#c9d6f5') + `<path d="M46 232c0-52 30-78 66-78s66 26 66 78z" fill="#31549c"/>`;
  // La mano que hace señas.
  let mano = caja(-22, -34, 44, 46, 17, '#ffd9b8');
  [[-22, -68, 40], [-10.5, -78, 50], [1, -76, 48], [12.5, -66, 38]].forEach(([x, y, h]) => { mano += caja(x, y, 9.5, h, 4.75, '#ffd9b8'); });
  mano += mover(-20, -6, caja(-6, -30, 11, 34, 5.5, '#ffd9b8'), 'rotate(-48)') + caja(-15, 8, 30, 28, 8, '#ffd9b8');
  s += mover(214, 156, `<g class="sena">${mano}</g>`);
  s += [0, 1].map((i) => trazo(`M${252 + i * 13} ${88 - i * 6}q${14 + i * 4} ${22 + i * 6} 0 ${44 + i * 12}`, C.cian, 3, `class="eco" style="animation-delay:${i * 0.2}s"`)).join('');
  s += caja(232, 12, 72, 28, 14, C.tinta) + txt(268, 31, 'LSM', { f: 'titulo', s: 15, c: '#0b1a33', a: 'middle' });
  s += circulo(24, 26, 5, C.rojo, 'class="vivo"') + txt(36, 31, t.llamada, { f: 'fuerte', s: 14 });
  s += caja(46, 192, 100, 30, 15, C.tinta) + [0, 1, 2].map((i) => circulo(78 + i * 18, 207, 4, '#31549c', `class="punto" style="animation-delay:${i * 0.18}s"`)).join('');
  s += caja(0, 232, 316, 40, 0, '#00000055') + circulo(128, 252, 13, C.ficha) + circulo(164, 252, 13, C.rojo) + circulo(200, 252, 13, C.ficha);
  return s;
}

/** Pago con CoDi: un código que se escanea. */
function codi(t) {
  let s = caja(0, 0, 316, 272, 22, '#1c0b2e') + circulo(158, 120, 160, 'url(#e)');
  s += caja(74, 18, 168, 168, 18, C.tinta);
  const n = 17, m = 8.4, x0 = 158 - (n * m) / 2, y0 = 102 - (n * m) / 2;
  const ojo = (i, j) => (i < 6 && j < 6) || (i > n - 7 && j < 6) || (i < 6 && j > n - 7);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    if (!ojo(i, j) && ((i * 7 + j * 13 + i * j * 3) % 5) < 2) s += caja((x0 + i * m).toFixed(1), (y0 + j * m).toFixed(1), m - 1.2, m - 1.2, 1.6, '#2a1147');
  }
  for (const [i, j] of [[0, 0], [n - 5, 0], [0, n - 5]]) {
    s += caja(x0 + i * m + 2, y0 + j * m + 2, 5 * m - 4, 5 * m - 4, 8, 'none', 'stroke="#2a1147" stroke-width="6"') + caja(x0 + i * m + 14, y0 + j * m + 14, 5 * m - 28, 5 * m - 28, 3, C.rosa);
  }
  s += g(caja(62, 30, 192, 3, 1.5, C.menta) + caja(62, 33, 192, 26, 0, 'url(#haz)'), 'class="barrido"');
  const et = `CoDi · ${t.aprobado}`, w = ancho(et, { f: 'fuerte', s: 15 }) + 58;
  s += g(caja(158 - w / 2, 206, w, 40, 20, C.menta) + circulo(158 - w / 2 + 22, 226, 11, '#063320') +
    trazo(`M${158 - w / 2 + 17} 226l4 4 7-8`, C.menta, 2.6) + txt(158 - w / 2 + 40, 231.5, et, { f: 'fuerte', s: 15, c: '#063320' }), 'class="o sello"');
  return s;
}

/** AirPods, movimiento y el código que los escucha. */
function academia() {
  let s = caja(0, 0, 316, 272, 22, '#0f1122') + circulo(158, 60, 150, 'url(#e)');
  const audifono = (x, giro) => mover(x, 58, `<g class="flota">${caja(-7, 8, 14, 44, 7, '#e9ecf6')}${circulo(0, 0, 21, '#f7f8fd')}${circulo(5, -4, 8, '#c5cadd')}${caja(-4, 42, 8, 6, 3, '#aab0c6')}</g>`, `rotate(${giro})`);
  s += audifono(128, 8) + audifono(192, -8) ;
  for (let i = 0; i < 3; i++) {
    s += trazo(`M${88 - i * 18} ${36 - i * 4}q${-16 - i * 4} ${26 + i * 4} 0 ${52 + i * 8}`, C.violeta, 3, `class="eco" style="animation-delay:${i * 0.22}s"`);
    s += trazo(`M${228 + i * 18} ${36 - i * 4}q${16 + i * 4} ${26 + i * 4} 0 ${52 + i * 8}`, C.cian, 3, `class="eco" style="animation-delay:${i * 0.22}s"`);
  }
  s += caja(16, 134, 284, 122, 16, '#05060b', `stroke="${C.linea}"`);
  const lineas = [
    [['let ', C.rosa], ['motion =', C.tinta]],
    [['  CMHeadphoneMotionManager', C.cian], ['()', C.tinta]],
    [['motion.', C.tinta], ['startDeviceMotionUpdates', C.violeta], ['(', C.tinta]],
    [['  to: .', C.tinta], ['main', C.cian], [') { data, _ ', C.tinta], ['in', C.rosa]],
    [['  feel', C.menta], ['(data) }', C.tinta]],
  ];
  lineas.forEach((partes, i) => {
    let x = 30, fila = '';
    for (const [texto, color] of partes) {
      fila += txt(x, 156 + i * 22, texto, { f: 'mono', s: 12, c: color });
      x += ancho(texto, { f: 'mono', s: 12 });
    }
    s += fila + tapa(28, 142 + i * 22, 268, 20, '#05060b', `t${i}`);
  });
  return s;
}

const ESCENAS = [senas, codi, academia];
const TONOS = [[C.cian, C.violeta], [C.rosa, C.violeta], [C.naranja, C.rosa]];

export function etapa(t, i, m) {
  const e = t.etapas[i], [c1, c2] = TONOS[i];
  const w = m ? 420 : 880;
  const max = m ? 372 : 466;
  const x = m ? 24 : 40;
  const num = String(i + 1);
  let s = circulo(m ? 370 : 60, 40, m ? 220 : 340, 'url(#luz)');
  s += txt(m ? w - 14 : 8, m ? 150 : 236, num, { f: 'titulo', s: m ? 190 : 300, c: 'url(#num)', a: m ? 'end' : 'start' });
  const tx = m ? x : 128;
  const tmax = m ? max : 370;
  s += txt(tx, 56, e.fechas.toUpperCase(), { f: 'fuerte', s: 13, c: c1, ls: 1.6 });
  if (e.pais) {
    const bx = tx + ancho(e.fechas.toUpperCase(), { f: 'fuerte', s: 13, ls: 1.6 }) + 14;
    s += bandera(bx, 43, 24) + txt(bx + 32, 56, e.pais.toUpperCase(), { f: 'fuerte', s: 13, ls: 1.6 });
  }
  let y = 96;
  for (const linea of e.empresa) { s += txt(tx, y, linea, { f: 'titulo', s: m ? 30 : 34, ls: -0.6 }); y += m ? 34 : 38; }
  s += txt(tx, y - 4, e.puesto, { f: 'medio', s: 17, c: C.gris });
  y += 36;
  for (const punto of e.puntos) {
    const p = parrafo(tx + 20, y, punto, tmax - 20, { s: m ? 16 : 16.5, c: C.tinta });
    s += circulo(tx + 5, y - 6, 4.5, c1) + p.svg;
    y = p.fin + 36;
  }
  const h = m ? Math.round(y + 310) : 320;
  const escena = ESCENAS[i](t);
  s += m ? mover(24, y - 6, escena, 'scale(1.177)') : mover(540, 24, escena);
  const alto = m ? Math.round(y - 6 + 320 + 24) : h;
  const turno = porTurnos(s, { w, h: alto, i, n: 3 });
  return lienzo(w, alto, turno.svg, {
    defs: degradado('num', [`${c1}`, `${c2}`], 'x1="0" y1="0" x2="0" y2="1"').replace('<stop offset="0"', '<stop stop-opacity=".55" offset="0"').replace('<stop offset="1"', '<stop stop-opacity="0" offset="1"') +
      resplandor('luz', c1, 0.14) + resplandor('e', c2, 0.3) + degradado('haz', [C.menta, C.menta], 'x1="0" y1="0" x2="0" y2="1"').replace('<stop offset="0"', '<stop stop-opacity=".45" offset="0"').replace('<stop offset="1"', '<stop stop-opacity="0" offset="1"'),
    css: turno.css + '.sena{animation:sena 1.5s ease-in-out infinite}@keyframes sena{0%,100%{transform:rotate(-16deg)}50%{transform:rotate(18deg) translate(4px,-6px)}}' +
      '.eco{animation:eco 1.8s ease-in-out infinite}@keyframes eco{0%,100%{opacity:.15}40%{opacity:1}}' +
      '.vivo{animation:eco 1.4s ease-in-out infinite}.punto{animation:salta 1.1s ease-in-out infinite}@keyframes salta{0%,60%,100%{transform:translateY(0)}30%{transform:translateY(-5px)}}' +
      '.barrido{animation:barrido 3s ease-in-out infinite}@keyframes barrido{0%,100%{transform:translateY(0)}50%{transform:translateY(142px)}}' +
      '.sello{animation:sello 3s cubic-bezier(.3,1.6,.5,1) infinite}@keyframes sello{0%,8%{transform:scale(.3);opacity:0}22%,88%{transform:scale(1);opacity:1}100%{transform:scale(.3);opacity:0}}' +
      '.flota{animation:flota 3.2s ease-in-out infinite}@keyframes flota{50%{transform:translateY(-7px)}}' +
      cssTapa + [0, 1, 2, 3, 4].map((n) => `.t${n}{animation:t${n} 8s steps(26) infinite}@keyframes t${n}{0%,${n * 12}%{transform:scaleX(1)}${(n + 1) * 12}%,97%{transform:scaleX(0)}100%{transform:scaleX(1)}}`).join(''),
    titulo: `${num}. ${e.empresa.join(' ')}${e.pais ? `, ${e.pais}` : ''}, ${e.puesto}, ${e.fechas}. ${e.puntos.join(' ')}`,
  });
}
