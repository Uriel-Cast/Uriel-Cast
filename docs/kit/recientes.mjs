// Los dos proyectos más recientes, con capturas reales dentro de teléfonos.
import { ancho, C, caja, degradado, fichas, foto, lienzo, mover, parrafo, resplandor, trazo, txt } from './base.mjs';

export const RECIENTES = [
  { id: 'shotea', nombre: 'Shotea', tono: '#ff9166', otro: '#b9a4f5', url: 'https://shotea.app', fichas: ['React', 'TypeScript', 'Cloudflare', 'Supabase', 'Stripe'], pantallas: () => ['inicio', 'modos', 'carta'].map((n) => `pantallas/shotea-${n}.jpg`) },
  { id: 'truestme', nombre: 'TruestMe', tono: '#ffb764', otro: '#ff7a45', url: null, fichas: ['React Native', 'TypeScript', 'Expo', 'iOS', 'Android'], pantallas: (idioma) => ['futuro', 'puerta', 'camino'].map((n) => `pantallas/truestme-${idioma}-${n}.jpg`) },
];

/** Un teléfono de ancho `w` centrado en (0, 0), con la captura sin deformar. */
function telefono(ruta, w, id) {
  const h = Math.round(w * 2.1733), x = -w / 2, y = -h / 2;
  return caja(x - 5, y - 5, w + 10, h + 10, w * 0.17 + 4, '#05060a', 'stroke="#4a5070" stroke-width="2"') +
    `<clipPath id="${id}">${caja(x, y, w, h, w * 0.17, '#000')}</clipPath><image href="${foto(ruta)}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>`;
}

/** Tres teléfonos en abanico; el del centro va al frente. */
function abanico(rutas, cx, cy) {
  const lado = (i, dx, giro, ruta) => mover(cx + dx, cy + 18, telefono(ruta, 128, `t${i}`), `rotate(${giro})`);
  return lado(0, -122, -7, rutas[0]) + lado(2, 122, 7, rutas[2]) + mover(cx, cy, telefono(rutas[1], 152, 't1'));
}

export function reciente(t, i, m, idioma) {
  const p = RECIENTES[i], [lema, desc, pie] = t.recientes[i];
  const w = m ? 420 : 880;
  const alterno = !m && i % 2 === 1;
  const x = m ? 26 : alterno ? 444 : 40, max = m ? 368 : 396;
  let y = m ? 46 : 66;
  let s = `<circle cx="${m ? 210 : alterno ? 220 : 660}" cy="${m ? 660 : 230}" r="${m ? 300 : 360}" fill="url(#luz)"/>` +
    `<circle cx="${m ? 0 : alterno ? w : 0}" cy="0" r="260" fill="url(#luz2)"/>`;
  const w0 = ancho(t.reciente, { f: 'fuerte', s: 12, ls: 1.6 });
  s += caja(x, y - 22, w0 + 26, 28, 14, p.tono) + txt(x + 13, y - 3, t.reciente, { f: 'fuerte', s: 12, c: '#160d08', ls: 1.6 });
  y += 60;
  s += txt(x, y, p.nombre, { f: 'titulo', s: m ? 46 : 54, c: 'url(#nombre)', ls: -1.2 });
  const titular = parrafo(x, y + 44, lema, max, { s: m ? 22 : 25, f: 'titulo', c: C.tinta, alto: 1.2 });
  const cuerpo = parrafo(x, titular.fin + 34, desc, max, { s: m ? 16.5 : 17, c: C.gris });
  const chips = fichas(x, cuerpo.fin + 20, p.fichas, { s: 13, color: C.tinta, borde: p.tono, max });
  s += titular.svg + cuerpo.svg + chips.svg;
  const enlace = (yl) => txt(x, yl, pie, { f: 'fuerte', s: 17, c: p.tono }) + (p.url ? trazo(`M${x + ancho(pie, { f: 'fuerte', s: 17 }) + 8} ${yl}l10-10m-8 0h8v8`, p.tono, 2) : '');
  const rutas = p.pantallas(idioma);
  let h;
  if (m) {
    s += enlace(chips.fin + 38) + abanico(rutas, 210, chips.fin + 250);
    h = Math.round(chips.fin + 446);
  } else {
    h = 440;
    s += enlace(h - 36) + abanico(rutas, alterno ? 224 : 660, 216);
  }
  return lienzo(w, h, s, {
    defs: degradado('nombre', [p.tono, p.otro]) + resplandor('luz', p.tono, 0.24) + resplandor('luz2', p.otro, 0.16),
    titulo: `${p.nombre}. ${lema} ${desc} ${pie}`,
  });
}
