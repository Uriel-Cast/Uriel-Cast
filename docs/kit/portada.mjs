// Portada, botones de contacto y cierre.
import { C, ancho, caja, circulo, degradado, foto, g, lienzo, resplandor, trazo, txt } from './base.mjs';

const ARCOIRIS = [C.naranja, C.rosa, C.violeta, C.cian];

/** Barras con forma de patrón de vibración. */
function onda(x, y, w, alto, n) {
  let s = '';
  const paso = w / n;
  for (let i = 0; i < n; i++) {
    const h = alto * (0.18 + 0.82 * Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.19)));
    s += `<rect x="${(x + i * paso).toFixed(1)}" y="${(y - h / 2).toFixed(1)}" width="${(paso * 0.46).toFixed(1)}" height="${h.toFixed(1)}" rx="${(paso * 0.23).toFixed(1)}" fill="url(#onda)"/>`;
  }
  return s;
}
const degOnda = (x, w) => degradado('onda', ARCOIRIS, `gradientUnits="userSpaceOnUse" x1="${x}" y1="0" x2="${x + w}" y2="0"`);

function aurora(w, h) {
  return circulo(w * 0.12, h * 0.1, w * 0.42, 'url(#g1)') + circulo(w * 0.92, h * 0.34, w * 0.4, 'url(#g2)') + circulo(w * 0.45, h * 1.05, w * 0.46, 'url(#g3)');
}
const defsAurora = resplandor('g1', C.violeta, 0.34) + resplandor('g2', C.cian, 0.22) + resplandor('g3', C.naranja, 0.24);

/** La foto de perfil, recortada en círculo como la muestra GitHub, con un anillo que gira. */
export function retrato(cx, cy, r, id = 'cara') {
  return `<clipPath id="${id}">${circulo(cx, cy, r, '#000')}</clipPath>` +
    circulo(cx, cy, r, '#fff') + `<image href="${foto('foto.jpg')}" x="${cx - r}" y="${cy - r}" width="${r * 2}" height="${r * 2}" clip-path="url(#${id})"/>` +
    `<circle class="o anillo" cx="${cx}" cy="${cy}" r="${r + 5}" fill="none" stroke="url(#aro)" stroke-width="6"/>`;
}
export const defsRetrato = degradado('aro', [C.naranja, C.rosa, C.violeta, C.cian], 'x1="0" y1="0" x2="1" y2="1"');
export const cssRetrato = '.anillo{animation:vuelta 18s linear infinite}@keyframes vuelta{to{transform:rotate(360deg)}}';

export function hero(t, m) {
  const w = m ? 420 : 880, h = m ? 606 : 404, cx = w / 2;

  // La Isla: «actividades en vivo» que se turnan.
  const s = m ? 13 : 16;
  const icono = [
    (x, y) => circulo(x, y, 15, C.ambar) + trazo(`M${x - 6} ${y - 7}h12v4a6 6 0 0 1-12 0zM${x - 6} ${y - 5}h-3a4 4 0 0 0 4 5M${x + 6} ${y - 5}h3a4 4 0 0 1-4 5M${x} ${y + 3}v4M${x - 5} ${y + 8}h10`, '#201500', 1.8),
    (x, y) => circulo(x, y, 15, C.violeta) + [[0, -6], [-6, 5], [6, 5]].map(([dx, dy]) => circulo(x + dx, y + dy, 2.8, '#160b33')).join('') + trazo(`M${x} ${y - 6}L${x - 6} ${y + 5}H${x + 6}Z`, '#160b33', 1.4),
    (x, y) => circulo(x, y, 15, C.cian) + circulo(x, y - 4, 4.2, '#04141c') + `<path d="M${x - 8} ${y + 9}a8 7.5 0 0 1 16 0z" fill="#04141c"/>`,
    (x, y) => circulo(x, y, 15, '#0f2a1f') + circulo(x, y, 6, C.menta) + `<circle class="o pulso" cx="${x}" cy="${y}" r="6" fill="none" stroke="${C.menta}" stroke-width="2"/>`,
  ];
  let isla = caja(cx - 62, 30, 124, 36, 18, '#000');
  t.isla.forEach(([texto, etiqueta, color], i) => {
    const wt = ancho(texto, { f: 'fuerte', s }), we = etiqueta ? ancho(etiqueta, { f: 'fuerte', s }) + 14 : 0;
    const wi = Math.min(w - 20, wt + we + 74), x = cx - wi / 2;
    isla += `<g class="o isla i${i}">${caja(x, 22, wi, 52, 26, '#000', `stroke="${C.linea}"`)}${icono[i](x + 27, 48)}` +
      txt(x + 52, 48 + s * 0.36, texto, { f: 'fuerte', s }) + (etiqueta ? txt(x + wi - 18, 48 + s * 0.36, etiqueta, { f: 'fuerte', s, c: color, a: 'end' }) : '') + `</g>`;
  });

  // Foto, nombre, puesto y lema.
  const nombre = m ? ['Uriel Castillo', 'García'] : ['Uriel Castillo García'];
  const a = m ? 'middle' : 'start', tx = m ? cx : 308;
  let cuerpo = m ? retrato(cx, 184, 82) : retrato(164, 210, 108);
  const sn = m ? 48 : 54, yn = m ? 326 : 184;
  nombre.forEach((l, i) => { cuerpo += txt(tx, yn + i * sn * 1.04, l, { f: 'titulo', s: sn, a, ls: -1.4 }); });
  const yr = yn + (nombre.length - 1) * sn * 1.04 + 40;
  cuerpo += txt(tx, yr, t.puesto, { f: 'medio', s: m ? 17 : 21, c: C.gris, a, ls: 0.6 });

  const sl = m ? 30 : 36;
  const [antes, sentir] = t.lema;
  const o = { f: 'titulo', s: sl, ls: -0.6 };
  const wa = ancho(antes, o), ws = ancho(sentir, o), sp = sl * 0.27;
  const ya = m ? yr + 50 : yr + 60, ys = m ? ya + sl * 1.16 : ya;
  const xa = m ? cx - wa / 2 : tx, xs = m ? cx - ws / 2 : tx + wa + sp;
  cuerpo += txt(xa, ya, antes, o) + txt(xs, ys, sentir, { ...o, c: 'url(#sentir)' });

  const wo = m ? 372 : 800, yo = m ? 544 : 356;
  cuerpo += onda(cx - wo / 2, yo, wo, m ? 42 : 44, m ? 40 : 82);
  if (m) cuerpo += txt(cx, h - 24, t.enfoque, { f: 'fuerte', s: 14, c: C.gris, a: 'middle', ls: 0.4 });
  else cuerpo += txt(tx, ys + 34, t.enfoque, { f: 'fuerte', s: 15, c: C.gris, ls: 0.3 });

  return lienzo(w, h, aurora(w, h) + isla + cuerpo, {
    defs: defsAurora + defsRetrato + degOnda(cx - wo / 2, wo) + degradado('sentir', [C.naranja, C.rosa, C.violeta]),
    css: cssRetrato +
      '.isla{opacity:0;animation:isla 16s cubic-bezier(.3,1.2,.4,1) infinite}.i0{opacity:1}.i1{animation-delay:4s}.i2{animation-delay:8s}.i3{animation-delay:12s}' +
      '@keyframes isla{0%{opacity:0;transform:scale(.4,.8)}3%{opacity:1;transform:scale(1)}22.5%{opacity:1;transform:scale(1)}25%,100%{opacity:0;transform:scale(.4,.8)}}' +
      '.pulso{animation:pulso 1.6s ease-out infinite}@keyframes pulso{0%{transform:scale(1);opacity:.9}100%{transform:scale(2.3);opacity:0}}',
    titulo: `Uriel Castillo García. ${t.puesto}. ${t.lema.join(' ')}`,
  });
}

/** Botones de contacto, discretos: icono y nombre. En celular, icono arriba. */
export function boton(tipo, etiqueta, m) {
  const relleno = { linkedin: '#0a66c2', email: 'url(#correo)', github: '#2b3137', resume: '#5b45d6' }[tipo];
  const dibujo = {
    linkedin: (x, y) => caja(x - 11, y - 11, 22, 22, 5, '#fff') + txt(x, y + 5.5, 'in', { f: 'titulo', s: 16, c: '#0a66c2', a: 'middle' }),
    email: (x, y) => caja(x - 12, y - 9, 24, 18, 4, 'none', 'stroke="#fff" stroke-width="2.2"') + trazo(`M${x - 10} ${y - 5}L${x} ${y + 3}L${x + 10} ${y - 5}`, '#fff', 2.2),
    github: (x, y) => trazo(`M${x - 5} ${y - 8}L${x - 12} ${y}L${x - 5} ${y + 8}M${x + 5} ${y - 8}L${x + 12} ${y}L${x + 5} ${y + 8}`, '#fff', 2.6),
    resume: (x, y) => trazo(`M${x - 8} ${y - 11}h10l6 6v16h-16zM${x} ${y - 4}v10m-4-4l4 4 4-4`, '#fff', 2.2),
  }[tipo];
  const [w, h] = m ? [88, 66] : [196, 50];
  let s = caja(1, 1, w - 2, h - 2, m ? 18 : 24, relleno, `stroke="${tipo === 'github' ? '#8b949e' : '#ffffff33'}" stroke-width="1.5"`);
  if (m) s += dibujo(w / 2, 24) + txt(w / 2, 55, etiqueta, { f: 'titulo', s: 14, c: '#fff', a: 'middle' });
  else {
    const total = 24 + 10 + ancho(etiqueta, { f: 'titulo', s: 18 }), x = (w - total) / 2;
    s += dibujo(x + 12, 25) + txt(x + 34, 31.5, etiqueta, { f: 'titulo', s: 18, c: '#fff' });
  }
  return lienzo(w, h, s, { defs: degradado('correo', ['#e8590c', '#e0316f']), fondo: 'none', r: 0, titulo: etiqueta });
}

export function cierre(t, m) {
  const w = m ? 420 : 880, h = m ? 290 : 270, cx = w / 2;
  const s = m ? 30 : 40;
  const lineas = m ? t.cierre : [t.cierre.join(' ')];
  let c = aurora(w, h);
  lineas.forEach((l, i) => { c += txt(cx, 70 + i * s * 1.15, l, { f: 'titulo', s, a: 'middle', ls: -0.6 }); });
  const y = 70 + (lineas.length - 1) * s * 1.15;
  c += txt(cx, y + 36, t.disponible, { s: m ? 15 : 17, c: C.gris, a: 'middle' });
  const b = t.escribeme, wb = ancho(b, { f: 'titulo', s: 20 }) + 72;
  c += g(caja(cx - wb / 2, y + 62, wb, 52, 26, 'url(#boton)') + txt(cx - 11, y + 95, b, { f: 'titulo', s: 20, c: C.fondo, a: 'middle' }) +
    trazo(`M${cx + wb / 2 - 36} ${y + 88}h13m-5-5l5 5-5 5`, C.fondo, 2.6));
  const wo = w - 48;
  c += onda(24, h - 28, wo, 30, m ? 44 : 92);
  return lienzo(w, h, c, {
    defs: defsAurora + degOnda(24, wo) + degradado('boton', [C.naranja, C.rosa]),
    titulo: `${t.cierre.join(' ')} ${t.disponible}`,
  });
}
