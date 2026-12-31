# Cómo se arma este perfil

Las imágenes de `docs/img/` y los dos README salen de este generador. Los textos, cifras y enlaces están al inicio de `armar.mjs`, en inglés y en español.

```sh
node docs/kit/armar.mjs   # imágenes, README.md y README.es.md
node docs/kit/vista.mjs   # vista previa local en vista-previa.html
```

Necesita macOS (Swift convierte los textos en trazos) y Node 22. No instala dependencias.

| Archivo | Qué dibuja |
| --- | --- |
| `portada.mjs` | Portada, botones y cierre |
| `quien.mjs` | La presentación |
| `camino.mjs` | Las tres etapas |
| `recientes.mjs` | Shotea y TruestMe, con capturas reales |
| `ia.mjs` | Cómo se trabaja con modelos y agentes |
| `proyectos.mjs` | Las cuatro tarjetas de código abierto |
| `extras.mjs` | Herramientas, premios y certificaciones |

`pantallas/ssc26.jpg` es la imagen del kit para ganadores de Apple, solo reducida de tamaño: sus reglas piden no alterarla.
`foto.jpg` es la foto pública del perfil de GitHub.
Las tipografías (Space Grotesk y DM Sans) tienen licencia SIL OFL, incluida en `fonts/`.

## Movimiento

En el README no se puede saber dónde está mirando la persona, así que en `My path` y `Open source` todo se ve
a color y solo una tarjeta se mueve a la vez (`porTurnos`, en `base.mjs`, turnos de 8 s). Las animaciones de
una escena deben durar 8 s o menos.

`web.mjs` genera `docs/index.html`, la versión web: ahí lo que está enfrente al hacer scroll se enciende y lo
demás se apaga y se detiene. Se corre después de `armar.mjs`.

La página se publica con GitHub Pages desde `main`, carpeta `/docs`: https://uriel-cast.github.io/Uriel-Cast/
`docs/.nojekyll` hace que los archivos se sirvan tal cual.
