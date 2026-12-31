// «Who I am» como una página de revista: un solo párrafo grande, con lo importante subrayado a mano.
import { C, ancho, bandera, caja, circulo, lienzo, resplandor, trazo, txt } from './base.mjs';

const TONOS = [C.naranja, C.rosa, C.violeta, C.cian, C.menta];

/** Parte el texto en palabras. Lo que va entre [corchetes] es un dato: no se corta y se resalta. */
function piezas(texto) {
  return [...texto.matchAll(/\[([^\]]+)\]([.,:;]?)|(\S+)/g)].map((m) => (m[1] ? { t: m[1], dato: true, cola: m[2] } : { t: m[3], cola: '', italia: m[3] === '{IT}' }));
}

export const sinMarcas = (texto) => texto.replace(/ \{IT\}/g, '').replace(/[[\]]/g, '');

export function quien(t, m) {
  const w = m ? 420 : 880;
  const s = m ? 25 : 32, margen = m ? 26 : 56, max = w - margen * 2;
  const alto = s * 1.72, espacio = s * 0.27;
  const normal = { f: 'medio', s }, fuerte = { f: 'titulo', s };
  let x = 0, y = margen + s, n = 0, texto = '', rayas = '';
  for (const p of piezas(t.presentacion)) {
    const o = p.dato ? fuerte : normal;
    const wt = p.italia ? s * 1.15 : ancho(p.t, o), wc = p.cola ? ancho(p.cola, normal) : 0;
    if (x && x + wt + wc > max) { x = 0; y += alto; }
    const px = margen + x;
    if (p.dato) {
      const color = TONOS[n % TONOS.length];
      texto += txt(px, y, p.t, { ...o, c: color });
      // Raya a pulso: sube y baja un poco, como marcada con plumón.
      const yr = y + s * 0.3;
      rayas += trazo(`M${px} ${yr + 2}C${px + wt * 0.3} ${yr - 3} ${px + wt * 0.62} ${yr + 4} ${px + wt} ${yr - 2}`, color, m ? 4 : 5,
        `class="raya" pathLength="100" stroke-dasharray="100 100" style="animation-delay:${(n * 0.45).toFixed(2)}s" opacity=".55"`);
      n++;
    } else if (p.italia) texto += bandera(px, y - s * 0.72, wt);
    else texto += txt(px, y, p.t, { ...o, c: '#c3c8dc' });
    if (p.cola) texto += txt(px + wt, y, p.cola, { ...normal, c: '#c3c8dc' });
    x += wt + wc + espacio;
  }
  const h = Math.round(y + s * 0.5 + margen);
  const fondo = caja(0, 0, w, h, 28, C.panel) + circulo(w, 0, m ? 240 : 380, 'url(#luz)') + circulo(0, h, m ? 200 : 300, 'url(#luz2)');
  return lienzo(w, h, fondo + rayas + texto, {
    fondo: 'none', r: 28,
    defs: resplandor('luz', C.violeta, 0.22) + resplandor('luz2', C.naranja, 0.14),
    css: '.raya{animation:raya 1.1s ease-out backwards}@keyframes raya{from{stroke-dashoffset:100}to{stroke-dashoffset:0}}',
    titulo: sinMarcas(t.presentacion),
  });
}
