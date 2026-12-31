// Los cuatro proyectos. Cada escena enseña lo que hace la app, según su propio código y README.
import { C, ancho, caja, circulo, degradado, fichas, g, lienzo, mover, parrafo, resplandor, tapa, cssTapa, trazo, txt, porTurnos } from './base.mjs';

const ciclo = (nombre, tramos) => `@keyframes ${nombre}{${tramos.map(([p, v]) => `${p}{${v}}`).join('')}}`;

/** AirAlign: la cabeza se inclina, el ángulo cambia y el iPhone vibra. Escena de 360 × 320. */
function airalign(t) {
  let s = circulo(180, 160, 170, 'url(#e)');
  // Arco del medidor: verde, ámbar y rojo según la inclinación.
  const arco = 'M58 214A132 132 0 1 1 302 214';
  s += trazo(arco, C.linea, 12);
  s += trazo(arco, C.menta, 12, 'class="f0"') + trazo(arco, C.ambar, 12, 'class="f1" opacity="0"') + trazo(arco, C.rojo, 12, 'class="f2" opacity="0"');
  s += `<path d="M108 292c6-42 36-58 70-58s66 16 74 58z" fill="#20352c"/>`;
  const cabeza = caja(-18, -62, 36, 72, 16, '#e7f5ee') + circulo(6, -98, 50, '#e7f5ee') +
    `<path d="M52 -112q22 18 2 26z" fill="#e7f5ee"/>` + circulo(32, -106, 4.5, '#123') +
    circulo(-6, -92, 12, '#fff', 'stroke="#9fb8ad" stroke-width="2"') + caja(-10, -86, 8, 32, 4, '#fff', 'stroke="#9fb8ad" stroke-width="2"');
  s += mover(172, 236, `<g class="cabeza">${cabeza}</g>`);
  [['0°', C.menta, t.derecho], ['-18°', C.ambar, t.cuidado], ['-30°', C.rojo, t.vibra]].forEach(([grados, color, texto], i) => {
    s += `<g class="f${i}" ${i ? 'opacity="0"' : ''}>${txt(8, 280, grados, { f: 'titulo', s: 40, c: color })}${txt(8, 304, texto, { f: 'fuerte', s: 14, c: color })}</g>`;
  });
  s += g(mover(304, 250, caja(-20, -38, 40, 76, 10, C.ficha, `stroke="${C.tinta}" stroke-width="2.5"`) + caja(-7, -33, 14, 4, 2, C.tinta)) +
    g([0, 1].map((i) => trazo(`M${274 - i * 10} ${232 - i * 6}q${-8 - i * 4} ${18 + i * 6} 0 ${36 + i * 12}M${334 + i * 10} ${232 - i * 6}q${8 + i * 4} ${18 + i * 6} 0 ${36 + i * 12}`, C.rojo, 2.6)).join(''), 'class="f2" opacity="0"'), 'class="zumbido"');
  return {
    svg: s,
    css: '.cabeza{animation:cabeza 8s ease-in-out infinite}' + ciclo('cabeza', [['0%,22%', 'transform:rotate(0deg)'], ['36%,46%', 'transform:rotate(12deg)'], ['58%,80%', 'transform:rotate(30deg)'], ['94%,100%', 'transform:rotate(0deg)']]) +
      '.f0{animation:f0 8s infinite}.f1{animation:f1 8s infinite}.f2{animation:f2 8s infinite}' +
      ciclo('f0', [['0%,28%', 'opacity:1'], ['32%,86%', 'opacity:0'], ['90%,100%', 'opacity:1']]) +
      ciclo('f1', [['0%,28%', 'opacity:0'], ['32%,50%', 'opacity:1'], ['54%,100%', 'opacity:0']]) +
      ciclo('f2', [['0%,50%', 'opacity:0'], ['54%,86%', 'opacity:1'], ['90%,100%', 'opacity:0']]) +
      '.zumbido{animation:zumbido 8s linear infinite}' + ciclo('zumbido', [['0%,54%', 'transform:translate(0,0)'], ['56%', 'transform:translate(-4px,0)'], ['58%', 'transform:translate(4px,0)'], ['60%', 'transform:translate(-4px,0)'], ['62%', 'transform:translate(4px,0)'], ['64%', 'transform:translate(-3px,0)'], ['66%,100%', 'transform:translate(0,0)']]),
    defs: '',
  };
}

/** Haptica: constelaciones, el jardín zen y la figura que cambia de forma. */
function haptica() {
  let s = circulo(180, 160, 170, 'url(#e)');
  let tel = caja(96, 6, 168, 308, 34, '#05040c', `stroke="${C.tinta}" stroke-width="3"`) + caja(152, 16, 56, 16, 8, '#000', `stroke="${C.linea}"`);
  const estrellas = [[132, 76], [178, 52], [228, 80], [214, 136], [164, 122], [132, 76]];
  const camino = `M${estrellas.map((p) => p.join(' ')).join('L')}Z`;
  tel += `<path class="relleno" d="${camino}" fill="${C.violeta}" opacity=".22"/>` + trazo(camino, C.violeta, 2.6, 'class="une" pathLength="100" stroke-dasharray="100"');
  tel += estrellas.slice(0, -1).map(([x, y], i) => circulo(x, y, 5.5, C.tinta, `class="o titila" style="animation-delay:${i * 0.3}s"`)).join('');
  for (const [x, y, color, d] of [[140, 182, C.cian, 0], [224, 196, C.rosa, 1.1]]) {
    tel += [0, 0.5, 1].map((k) => `<circle class="o onda" style="animation-delay:${d + k}s" cx="${x}" cy="${y}" r="30" fill="none" stroke="${color}" stroke-width="2.6" opacity="0"/>`).join('');
  }
  // Figura que pasa de círculo a cuadrado y a rombo.
  tel += mover(180, 252, `<g class="gira"><rect x="-30" y="-30" width="60" height="60" rx="30" fill="url(#forma)"><animate attributeName="rx" dur="8s" repeatCount="indefinite" values="30;30;8;8;8;8;30" keyTimes="0;.2;.33;.53;.66;.86;1"/></rect></g>`);
  s += g(tel, 'class="tiembla"');
  for (let i = 0; i < 2; i++) {
    s += trazo(`M${74 - i * 18} ${118 - i * 12}q${-12 - i * 4} ${42 + i * 10} 0 ${84 + i * 24}`, C.violeta, 3.5, `class="eco" style="animation-delay:${i * 0.12}s"`);
    s += trazo(`M${286 + i * 18} ${118 - i * 12}q${12 + i * 4} ${42 + i * 10} 0 ${84 + i * 24}`, C.violeta, 3.5, `class="eco" style="animation-delay:${i * 0.12}s"`);
  }
  return {
    svg: s,
    defs: degradado('forma', [C.violeta, C.rosa], 'x1="0" y1="0" x2="1" y2="1"'),
    css: '.une{animation:une 8s ease-in-out infinite}' + ciclo('une', [['0%', 'stroke-dashoffset:100'], ['45%,92%', 'stroke-dashoffset:0'], ['100%', 'stroke-dashoffset:100']]) +
      '.relleno{animation:respira 8s ease-in-out infinite}' + ciclo('respira', [['0%,44%', 'opacity:0'], ['58%', 'opacity:.45'], ['72%', 'opacity:.14'], ['86%', 'opacity:.42'], ['100%', 'opacity:0']]) +
      '.titila{animation:titila 2s ease-in-out infinite}' + ciclo('titila', [['50%', 'transform:scale(1.5)']]) +
      '.onda{animation:ondazen 2.4s ease-out infinite}' + ciclo('ondazen', [['0%', 'transform:scale(.15);opacity:1'], ['75%,100%', 'transform:scale(1.35);opacity:0']]) +
      '.gira{animation:giro 8s ease-in-out infinite}' + ciclo('giro', [['0%,20%', 'transform:rotate(0)'], ['33%,53%', 'transform:rotate(90deg)'], ['66%,86%', 'transform:rotate(135deg)'], ['100%', 'transform:rotate(360deg)']]) +
      '.tiembla{animation:tiembla 4s linear infinite}' + ciclo('tiembla', [['0%,80%', 'transform:translate(0,0)'], ['83%', 'transform:translate(-3px,1px)'], ['86%', 'transform:translate(3px,-1px)'], ['89%', 'transform:translate(-3px,0)'], ['92%', 'transform:translate(2px,0)'], ['95%,100%', 'transform:translate(0,0)']]) +
      '.eco{animation:eco 4s ease-in-out infinite}' + ciclo('eco', [['0%,74%,100%', 'opacity:.12'], ['86%', 'opacity:1']]),
  };
}

/** Memo-Me: la esfera de contactos que gira y las «vibes». */
function memome() {
  let s = circulo(180, 130, 170, 'url(#e)');
  const colores = [C.naranja, C.rosa, C.violeta, C.cian, C.menta, C.ambar];
  const nombres = ['AL', 'BM', 'CR', 'DV', 'EO', 'FS', 'GT', 'HN', 'IL', 'JP', 'KR', 'LM', 'MQ', 'NA', 'OC', 'PV', 'RS', 'TU', 'VZ', 'XO'];
  const N = nombres.length, R = 112, cuadros = 24, cx = 180, cy = 132;
  let css = '';
  s += [1, 0.36].map((k) => `<ellipse cx="${cx}" cy="${cy}" rx="${R}" ry="${R * k}" fill="none" stroke="${C.linea}" stroke-width="1.5"/>`).join('') +
    `<ellipse cx="${cx}" cy="${cy}" rx="${R * 0.42}" ry="${R}" fill="none" stroke="${C.linea}" stroke-width="1.5"/>`;
  nombres.forEach((nombre, i) => {
    const y = 1 - ((i + 0.5) / N) * 2, radio = Math.sqrt(1 - y * y), base = i * 2.39996;
    const en = (f) => {
      const a = base + (f / cuadros) * Math.PI * 2;
      const x = Math.cos(a) * radio, z = Math.sin(a) * radio;
      return { t: `translate(${(cx + x * R).toFixed(1)}px,${(cy + y * R).toFixed(1)}px) scale(${(0.66 + 0.4 * (z + 1) / 2).toFixed(2)})`, o: (0.22 + 0.78 * (z + 1) / 2).toFixed(2) };
    };
    css += `.n${i}{animation:n${i} 16s linear infinite}@keyframes n${i}{${Array.from({ length: cuadros + 1 }, (_, f) => { const q = en(f); return `${(f / cuadros * 100).toFixed(2)}%{transform:${q.t};opacity:${q.o}}`; }).join('')}}`;
    const q = en(0);
    s += `<g class="n${i}" transform="${q.t.replace(/px/g, '')}" opacity="${q.o}">${circulo(0, 0, 19, colores[i % 6])}${txt(0, 5, nombre, { f: 'titulo', s: 14, c: C.fondo, a: 'middle' })}</g>`;
  });
  const vibes = [['Energizing', C.ambar], ['Insightful', C.cian], ['Business', C.violeta], ['Casual', C.naranja]];
  const anchos = vibes.map(([v]) => ancho(v, { f: 'fuerte', s: 13 }) + 34);
  let x = 180 - (anchos.reduce((a, b) => a + b, 0) + 18) / 2;
  vibes.forEach(([v, color], i) => {
    const w = anchos[i];
    s += g(caja(x, 276, w, 30, 15, C.ficha, `stroke="${color}" stroke-width="1.5"`) + circulo(x + 15, 291, 5, color) + txt(x + 26, 295.5, v, { f: 'fuerte', s: 13 }), `class="o vibe" style="animation-delay:${i}s"`);
    x += w + 6;
  });
  return { svg: s, defs: '', css: css + '.vibe{animation:vibe 4s ease-in-out infinite}' + ciclo('vibe', [['0%,25%,100%', 'transform:translateY(0)'], ['8%,18%', 'transform:translateY(-9px) scale(1.06)']]) };
}

/** LeetCode CLI: los comandos reales del script `leet`. */
function leet() {
  let s = circulo(180, 160, 170, 'url(#e)');
  s += caja(6, 26, 348, 268, 18, '#05060b', `stroke="${C.linea}" stroke-width="1.5"`);
  s += [C.rojo, C.ambar, C.menta].map((c, i) => circulo(30 + i * 20, 50, 6, c)).join('') + txt(180, 55, 'leet', { f: 'mono', s: 13, c: C.tenue, a: 'middle' });
  const filas = [
    [['$ ', C.menta], ['./leet get 9', C.tinta]],
    [['➤ Fetching problem #9...', C.cian]],
    [['✔ Problem fetched successfully!', C.menta]],
    [['➤ Syncing README...', C.cian]],
    [['$ ', C.menta], ['./leet test', C.tinta]],
    [['➤ Running Swift tests...', C.cian]],
  ];
  const marcas = [4, 16, 28, 38, 52, 66];
  let css = '';
  filas.forEach((partes, i) => {
    const y = 94 + i * 30 + (i > 3 ? 14 : 0);
    let x = 24, fila = '';
    for (const [texto, color] of partes) {
      fila += txt(x, y, texto, { f: 'mono', s: 14.5, c: color });
      x += ancho(texto, { f: 'mono', s: 14.5 });
    }
    s += fila + tapa(22, y - 18, 328, 26, '#05060b', `k${i}`);
    css += `.k${i}{animation:k${i} 8s steps(24) infinite}` + ciclo(`k${i}`, [[`0%,${marcas[i]}%`, 'transform:scaleX(1)'], [`${marcas[i] + 9}%,97%`, 'transform:scaleX(0)'], ['100%', 'transform:scaleX(1)']]);
  });
  s += caja(24, 270, 9, 17, 1, C.tinta, 'class="cursor"');
  return { svg: s, defs: '', css: cssTapa + css + '.cursor{animation:cursor 1s steps(1) infinite}' + ciclo('cursor', [['50%', 'opacity:0']]) };
}

export const PROYECTOS = [
  { id: 'airalign', repo: 'AirAlign', nombre: 'AirAlign', tono: C.menta, otro: C.cian, fichas: ['Swift', 'CoreMotion', 'AirPods Motion', 'SwiftData'], escena: airalign },
  { id: 'haptica', repo: 'Haptica', nombre: 'Haptica', tono: C.violeta, otro: C.rosa, fichas: ['SwiftUI', 'Core Haptics', 'Canvas'], escena: haptica },
  { id: 'memome', repo: 'Memo-Me', nombre: 'Memo-Me', tono: C.naranja, otro: C.rosa, fichas: ['SwiftUI', 'UX/UI'], escena: memome },
  { id: 'leetcode', repo: 'LeetCode', nombre: 'LeetCode CLI', tono: C.ambar, otro: C.naranja, fichas: ['Swift', 'CI/CD', 'Python'], escena: leet },
];

export function proyecto(t, i, m) {
  const p = PROYECTOS[i], txtP = t.proyectos[i];
  const w = m ? 420 : 880;
  const alterno = !m && i % 2 === 1;
  const x = m ? 26 : alterno ? 436 : 40, max = m ? 368 : 400;
  const escena = p.escena(t);
  let s = circulo(m ? 40 : alterno ? 840 : 40, 0, m ? 260 : 380, 'url(#luz)');
  let y = m ? 62 : 84;
  s += txt(x, y, p.nombre, { f: 'titulo', s: m ? 40 : 46, c: 'url(#nombre)', ls: -1 });
  y += 42;
  const titular = parrafo(x, y, txtP[0], max, { s: m ? 22 : 24, f: 'titulo', c: C.tinta, alto: 1.22 });
  s += titular.svg;
  y = titular.fin + 34;
  const desc = parrafo(x, y, txtP[1], max, { s: m ? 16.5 : 17, c: C.gris });
  s += desc.svg;
  const f = fichas(x, desc.fin + 20, p.fichas, { s: 13, color: C.tinta, borde: p.tono, max });
  s += f.svg;
  y = f.fin + 30;
  let h;
  if (m) {
    s += mover(30, y, escena.svg);
    y += 340;
    s += txt(x, y, t.codigo, { f: 'fuerte', s: 16, c: p.tono }) + trazo(`M${x + ancho(t.codigo, { f: 'fuerte', s: 16 }) + 8} ${y}l10-10m-8 0h8v8`, p.tono, 2);
    h = Math.round(y + 26);
  } else {
    h = 400;
    s += mover(alterno ? 36 : 484, 40, escena.svg);
    const yl = h - 34;
    s += txt(x, yl, t.codigo, { f: 'fuerte', s: 16, c: p.tono }) + trazo(`M${x + ancho(t.codigo, { f: 'fuerte', s: 16 }) + 8} ${yl}l10-10m-8 0h8v8`, p.tono, 2);
  }
  const turno = porTurnos(s, { w, h, i, n: PROYECTOS.length });
  return lienzo(w, h, turno.svg, {
    defs: degradado('nombre', [p.tono, p.otro]) + resplandor('luz', p.tono, 0.16) + resplandor('e', p.tono, 0.2) + escena.defs,
    css: turno.css + escena.css,
    titulo: `${p.nombre}. ${txtP[0]} ${txtP[1]}`,
  });
}
