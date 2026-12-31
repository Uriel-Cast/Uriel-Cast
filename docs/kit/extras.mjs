// Cinta de herramientas, premios y certificaciones.
import { C, ancho, caja, circulo, lienzo, parrafo, trazo, txt, foto } from './base.mjs';

const FILAS = [
  [['Swift', C.naranja], ['SwiftUI', C.cian], ['Kotlin', C.violeta], ['Java', C.ambar], ['Angular', C.rojo], ['TypeScript', C.cian], ['React', C.cian], ['React Native', C.violeta], ['Cloudflare', C.naranja], ['Supabase', C.menta], ['Stripe', C.violeta], ['Firebase', C.ambar], ['Figma', C.rosa], ['Git', C.naranja], ['GitHub Actions', C.cian]],
  [['Claude AI', C.naranja], ['Claude Code', C.naranja], ['Codex', C.menta], ['OpenSpec', C.ambar], ['Cursor IDE', C.tinta], ['MCP', C.violeta], ['Agentic AI', C.rosa], ['CoreMotion', C.menta], ['Core Haptics', C.violeta], ['AirPods Motion', C.cian], ['MVVM', C.ambar], ['HIG', C.menta]],
];

/** Las herramientas en dos grupos, quietas: se leen de un vistazo sin competir con nada. */
export function cinta(m) {
  const w = m ? 420 : 880, s = m ? 15 : 16, alto = s * 2.3;
  let svg = '', y = 0;
  for (const fila of FILAS) {
    // Primero se reparten en renglones y luego se centra cada uno.
    const renglones = [{ piezas: [], ancho: 0 }];
    for (const [nombre, color] of fila) {
      const wf = ancho(nombre, { f: 'medio', s }) + s * 2.9;
      let r = renglones.at(-1);
      if (r.piezas.length && r.ancho + wf > w) renglones.push(r = { piezas: [], ancho: 0 });
      r.piezas.push({ nombre, color, wf });
      r.ancho += wf + 10;
    }
    for (const r of renglones) {
      let x = (w - (r.ancho - 10)) / 2;
      for (const { nombre, color, wf } of r.piezas) {
        svg += caja(x, y, wf, alto, alto / 2, C.panel, `stroke="${C.linea}" stroke-width="1.5"`) +
          circulo(x + s * 1.15, y + alto / 2, s * 0.24, color, 'opacity=".7"') + txt(x + s * 1.9, y + alto / 2 + s * 0.35, nombre, { f: 'medio', s, c: '#c3c8dc' });
        x += wf + 10;
      }
      y += alto + 10;
    }
    y += 10;
  }
  return lienzo(w, Math.round(y - 20), svg, { fondo: 'none', r: 0, titulo: FILAS.flat().map((x) => x[0]).join(', ') });
}

/** El premio principal (imagen oficial de Apple, sin tocar) junto a las dos medallas. */
export function premios(t, m) {
  const w = m ? 420 : 880;
  const iw = m ? 420 : 492, ih = Math.round(iw * 9 / 16 * 100) / 100;
  const cx0 = m ? 0 : iw + 12, cw = w - cx0, ch = m ? 130 : (ih - 10) / 2;
  const h = m ? Math.round(ih + 12 + ch * 2 + 10) : ih;
  let s = `<image href="${foto('pantallas/ssc26.jpg')}" x="0" y="0" width="${iw}" height="${ih}"/>`;
  const metales = [['#e9eef7', '#8d98ad', '2'], ['#ffe08a', '#d99411', '1']];
  t.premios.forEach(([nombre, donde, lugar], i) => {
    const x = cx0, y = (m ? ih + 12 : 0) + i * (ch + 10);
    const [claro, oscuro, num] = metales[i];
    s += `<clipPath id="k${i}">${caja(x, y, cw, ch, 20, '#000')}</clipPath>` + caja(x + 0.75, y + 0.75, cw - 1.5, ch - 1.5, 20, C.panel, `stroke="${C.linea}" stroke-width="1.5"`);
    const mx = x + 54, my = y + ch / 2 + 16;
    s += `<g clip-path="url(#k${i})"><path d="M${mx - 26} ${y}h20l16 ${my - y - 22}h-20zM${mx + 26} ${y}h-20l-16 ${my - y - 22}h20z" fill="${i ? C.rosa : C.violeta}" opacity=".85"/></g>` +
      circulo(mx, my, 33, oscuro) + circulo(mx, my, 25, claro) + txt(mx, my + 11, num, { f: 'titulo', s: 32, c: oscuro, a: 'middle' });
    const tx = x + 104, base = y + ch / 2 - 18;
    s += txt(tx, base, nombre, { f: 'titulo', s: 21 }) + txt(tx, base + 25, donde, { s: 15, c: C.gris }) + txt(tx, base + 49, lugar, { f: 'fuerte', s: 15, c: claro });
  });
  return lienzo(w, h, s, {
    fondo: 'none', r: 0,
    titulo: `Swift Student Challenge 2026 Winner. ${t.premios.map((p) => p.join(', ')).join('. ')}`,
  });
}

export function certificado(nombre, emisor, color, verificar) {
  let sello = '';
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    sello += circulo((58 + Math.cos(a) * 24).toFixed(1), (56 + Math.sin(a) * 24).toFixed(1), 9, color);
  }
  sello += circulo(58, 56, 26, color) + trazo('M47 57l8 8 15-17', C.fondo, 5);
  return lienzo(540, 112,
    caja(2, 2, 536, 108, 30, C.panel, `stroke="${C.linea}" stroke-width="2.5"`) + sello +
    txt(108, 48, nombre, { f: 'titulo', s: 30 }) + txt(108, 85, `${emisor} · ${verificar}`, { s: 23, c: C.gris }) +
    trazo(`M${116 + ancho(`${emisor} · ${verificar}`, { s: 23 })} 84l12-12m-10 0h10v10`, color, 3),
    { fondo: 'none', r: 0, titulo: `${nombre}, ${emisor}. ${verificar}` });
}
