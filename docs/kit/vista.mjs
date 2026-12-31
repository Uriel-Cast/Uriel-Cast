// Vista previa local, parecida a GitHub, en un solo archivo (vista-previa.html, no se publica).
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '../..');
const WEB = /https:\/\/raw\.githubusercontent\.com\/Uriel-Cast\/Uriel-Cast\/main\/(docs\/img\/[^"]+)/g;
const tipo = (r) => (r.endsWith('.svg') ? 'image/svg+xml' : 'image/jpeg');
const cuerpo = (archivo) => readFileSync(join(RAIZ, archivo), 'utf8')
  .replace(/^## (.*)$/gm, '<h2>$1</h2>')
  .replace(WEB, (_, r) => `data:${tipo(r)};base64,${readFileSync(join(RAIZ, r)).toString('base64')}`)
  .replace('https://github.com/Uriel-Cast/Uriel-Cast/blob/main/README.es.md', '#es')
  .replace('<a href="https://github.com/Uriel-Cast">English</a>', '<a href="#en">English</a>');

writeFileSync(join(RAIZ, 'vista-previa.html'), `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Profile preview</title>
<style>
:root{color-scheme:light dark;--f:#fff;--t:#1f2328;--b:#d1d9e0;--l:#0969da;--g:#59636e}
@media (prefers-color-scheme:dark){:root{--f:#0d1117;--t:#f0f6fc;--b:#3d444d;--l:#4493f8;--g:#9198a1}}
body{margin:0;background:var(--f);color:var(--t);font:16px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
article{max-width:846px;margin:24px auto;border:1px solid var(--b);border-radius:6px;padding:24px;box-sizing:content-box}
@media (max-width:899px){article{margin:12px;padding:16px}}
h1{font-size:2em}h1,h2{border-bottom:1px solid var(--b);padding-bottom:.3em}h2{font-size:1.5em;margin-top:24px}
img{max-width:100%}a{color:var(--l)}blockquote{margin:0 0 16px;padding:0 1em;color:var(--g);border-left:.25em solid var(--b)}
summary{cursor:pointer}article[hidden]{display:none}
</style>
<article id="en">${cuerpo('README.md')}</article>
<article id="es" hidden>${cuerpo('README.md')}</article>
<script>
const ver = () => { const es = location.hash === '#es'; document.getElementById('es').hidden = !es; document.getElementById('en').hidden = es; scrollTo(0, 0); };
addEventListener('hashchange', ver); if (location.hash) ver();
</script></html>`);
console.log('vista-previa.html lista.');
