// La versión web del perfil: lo que está enfrente al bajar toma el protagonismo.
// Genera docs/index.html (para publicar) y pagina-previa.html (un solo archivo, para verla aquí).
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '../..');
const RAW = /https:\/\/raw\.githubusercontent\.com\/Uriel-Cast\/Uriel-Cast\/main\/docs\//g;
const leer = (f) => readFileSync(join(RAIZ, f), 'utf8');
const cuerpo = (archivo) => leer(archivo)
  .replace(/^## (.*)$/gm, '<h2>$1</h2>')
  .replace(/<p align="center"><a href="https:\/\/uriel-cast\.github\.io[^\n]*\n/, '')
  .replace(RAW, '')
  .replace('https://github.com/Uriel-Cast/Uriel-Cast/blob/main/README.es.md', '#es')
  .replace('<a href="https://github.com/Uriel-Cast">English</a>', '<a href="#en">English</a>');
const TEXTOS = { en: cuerpo('README.md'), es: cuerpo('README.es.md') };

const CSS = `
:root{color-scheme:dark}
body{margin:0;background:#0d1117;color:#f0f6fc;font:16px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
main{max-width:846px;margin:0 auto;padding:24px 16px 30vh}
h2{font-size:1.5em;margin:40px 0 16px;border-bottom:1px solid #3d444d;padding-bottom:.3em}
a{color:#4493f8}summary{cursor:pointer}img{max-width:100%}
.pieza{display:inline-block;max-width:100%;vertical-align:middle;margin-block:3px;
  transition:filter var(--suave,.8s),opacity var(--suave,.8s),transform var(--suave,.8s)}
.pieza.apagada{filter:grayscale(1) brightness(var(--brillo,.635));opacity:var(--opacidad,.5);transform:scale(.97)}
a:focus-visible .pieza.apagada{filter:none;opacity:1}
@media (prefers-reduced-motion:reduce){.pieza{transition:none}.pieza.apagada{transform:none}}`;

// Dentro de cada dibujo: sin turnos por tiempo, y quieto mientras no esté en escena.
const DENTRO = `svg{width:100%;height:auto;display:block}
.quieta{display:none!important}.viva{animation:none!important;opacity:1!important}
svg:not(.en-escena) *{animation:none!important}svg:not(.en-escena) .viaja{display:none}`;

/** Corre en el navegador. */
function pagina(TEXTOS, DIBUJOS, DENTRO) {
  const angosto = matchMedia('(max-width: 899px)');
  const sinMovimiento = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const main = document.querySelector('main');
  // Cuánto se apaga (0-100), a qué altura de la pantalla cambia (%) y cuánto tarda (centésimas de s).
  const ajustes = window.AJUSTES ?? { oscuro: 50, foco: 50, suave: 80 };
  let piezas = [], vuelta = 0, pendiente = false;

  async function dibujo(ruta) {
    return DIBUJOS[ruta] ?? (await fetch(ruta)).text();
  }

  function encender(p, si) {
    if (p.encendida === si) return;
    p.encendida = si;
    p.caja.classList.toggle('apagada', !si);
    p.svg.classList.toggle('en-escena', si && !sinMovimiento);
    p.svg.setCurrentTime(0); // cada escena arranca desde el principio al entrar
    if (si && !sinMovimiento) p.svg.unpauseAnimations(); else p.svg.pauseAnimations();
  }

  /** La pieza que cruza la línea de foco, y las que comparten su renglón. */
  function enfocar() {
    pendiente = false;
    const recorrido = document.documentElement.scrollHeight - innerHeight;
    const avance = recorrido > 0 ? Math.min(1, Math.max(0, scrollY / recorrido)) : 0;
    const linea = innerHeight * (ajustes.foco / 100 + 0.44 * (avance - 0.5));
    let elegida = null, menor = Infinity;
    const cajas = piezas.map((p) => ({ p, r: p.caja.getBoundingClientRect() })).filter((c) => c.r.height);
    for (const c of cajas) {
      const d = Math.max(c.r.top - linea, linea - c.r.bottom, 0) * 1000 + Math.abs((c.r.top + c.r.bottom) / 2 - linea);
      if (d < menor) { menor = d; elegida = c; }
    }
    if (!elegida) return;
    const medio = (elegida.r.top + elegida.r.bottom) / 2;
    for (const c of cajas) encender(c.p, c.r.top <= medio && c.r.bottom >= medio);
  }
  const pedir = () => { if (!pendiente) { pendiente = true; requestAnimationFrame(enfocar); } };

  function aplicar() {
    const estilo = document.documentElement.style;
    estilo.setProperty('--opacidad', 1 - ajustes.oscuro / 100);
    estilo.setProperty('--brillo', 1 - ajustes.oscuro * 0.0073);
    estilo.setProperty('--suave', `${ajustes.suave / 100}s`);
    pedir();
  }
  addEventListener('ajuste', aplicar);
  aplicar();

  async function pintar() {
    const esta = ++vuelta;
    const idioma = location.hash === '#es' ? 'es' : 'en';
    document.documentElement.lang = idioma;
    main.innerHTML = TEXTOS[idioma];
    const nuevas = [];
    // Casi todo es <picture> (tiene versión para celular); las certificaciones son <img> sueltas.
    await Promise.all([...main.querySelectorAll('picture, :not(picture) > img[src^="img/"]')].map(async (nodo) => {
      const img = nodo.matches('img') ? nodo : nodo.querySelector('img');
      const fuente = nodo.querySelector('source');
      const ruta = angosto.matches && fuente ? fuente.getAttribute('srcset') : img.getAttribute('src');
      const texto = await dibujo(ruta);
      const caja = document.createElement('span');
      caja.className = 'pieza';
      const raiz = caja.attachShadow({ mode: 'open' });
      raiz.innerHTML = `${texto}<style>${DENTRO}</style>`;
      const svg = raiz.querySelector('svg');
      caja.style.width = img.getAttribute('width') || `${svg.getAttribute('width') || svg.viewBox.baseVal.width}px`;
      nodo.replaceWith(caja);
      // Los botones de contacto nunca se apagan: tienen que encontrarse rápido.
      if (ruta.includes('/boton-')) return;
      svg.pauseAnimations();
      nuevas.push({ caja, svg });
    }));
    if (esta !== vuelta) return;
    piezas = nuevas;
    for (const p of piezas) p.caja.classList.add('apagada');
    enfocar();
  }

  addEventListener('scroll', pedir, { passive: true });
  addEventListener('resize', pedir);
  addEventListener('hashchange', () => { scrollTo(0, 0); pintar(); });
  angosto.addEventListener('change', pintar);
  main.addEventListener('toggle', pedir, true);
  pintar();
}

/** Panel para afinar el efecto. Corre en el navegador y no va en la página publicada. */
function controles() {
  window.AJUSTES = { oscuro: 50, foco: 50, suave: 80 };
  const panel = document.createElement('details');
  panel.open = innerWidth >= 900;
  panel.style.cssText = 'position:fixed;right:12px;bottom:12px;z-index:9;width:230px;padding:10px 14px;border-radius:14px;background:#171b28f2;border:1px solid #3d444d;font-size:13px;box-shadow:0 8px 30px #000a';
  panel.innerHTML = '<summary><b>Afinar el efecto</b></summary>' + [
    ['oscuro', 'Cuánto se apaga', 20, 85],
    ['foco', 'Dónde cambia (arriba ↔ abajo)', 30, 70],
    ['suave', 'Suavidad del cambio', 0, 120],
  ].map(([clave, nombre, min, max]) => `<label style="display:block;margin-top:8px">${nombre}: <b>${window.AJUSTES[clave]}</b><input type="range" data-clave="${clave}" min="${min}" max="${max}" value="${window.AJUSTES[clave]}" style="width:100%"></label>`).join('') +
    '<p style="margin:8px 0 0;color:#9198a1">Cuando te guste, dime los tres números.</p>';
  panel.addEventListener('input', (e) => {
    window.AJUSTES[e.target.dataset.clave] = Number(e.target.value);
    e.target.parentElement.querySelector('b').textContent = e.target.value;
    dispatchEvent(new Event('ajuste'));
  });
  document.body.append(panel);
}

const datos = (x) => JSON.stringify(x).replace(/</g, '\\u003c');
const html = (dibujos, conControles = false) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Uriel Castillo García · Senior iOS &amp; Mobile Engineer</title>
<style>${CSS}
</style></head><body><main></main>
${conControles ? `<script>(${controles})();</script>\n` : ''}<script>(${pagina})(${datos(TEXTOS)}, ${datos(dibujos)}, ${datos(DENTRO)});</script>
</body></html>
`;

const rutas = new Set(Object.values(TEXTOS).flatMap((t) => [...t.matchAll(/(?:src|srcset)="(img\/[^"]+\.svg)"/g)].map((m) => m[1])));
writeFileSync(join(RAIZ, 'docs/index.html'), html({}));
writeFileSync(join(RAIZ, 'pagina-previa.html'), html(Object.fromEntries([...rutas].map((r) => [r, leer(join('docs', r))])), true));
console.log(`docs/index.html y pagina-previa.html listas (${rutas.size} dibujos).`);
