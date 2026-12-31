// Genera las imágenes y los dos README. Uso: node docs/kit/armar.mjs
// Para cambiar un dato basta con editar los textos de abajo y volver a generar. El README principal es el de inglés.
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { C, hastaCompletar } from './base.mjs';
import { boton, cierre, hero } from './portada.mjs';
import { quien, sinMarcas } from './quien.mjs';
import { etapa } from './camino.mjs';
import { PROYECTOS, proyecto } from './proyectos.mjs';
import { certificado, cinta, premios } from './extras.mjs';
import { RECIENTES, reciente } from './recientes.mjs';
import { flujo, principios } from './ia.mjs';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '../..');
const WEB = 'https://raw.githubusercontent.com/Uriel-Cast/Uriel-Cast/main/docs/img';

// PROVISIONAL: cambiar por la dirección real del PDF antes de publicar.
const CV = 'https://example.com/uriel-castillo-resume.pdf';
const BOTONES = ['linkedin', 'email', 'github', 'resume'];
const CONTACTO = {
  resume: CV,
  linkedin: 'https://linkedin.com/in/uriel-castillo-g',
  email: 'mailto:uriel.cast.g@gmail.com',
  github: 'https://github.com/Uriel-Cast',
};
const CERTIFICADOS = [
  ['scrum-fundamentals', 'Scrum Fundamentals', 'SCRUMstudy SFC', C.cian, 'https://www.scrumstudy.com/certification/verify?type=SFC&number=972546'],
  ['scrum-developer', 'Scrum Developer', 'SCRUMstudy SDC', C.menta, 'https://www.scrumstudy.com/certification/verify?type=SDC&number=825614'],
  ['anthropic-subagents', 'Subagents', 'Anthropic', C.naranja, 'https://verify.skilljar.com/c/zvhrfp35riw5'],
  ['anthropic-agents', 'Agents', 'Anthropic', C.rosa, 'https://verify.skilljar.com/c/2mon5rtwik4h'],
  ['anthropic-mcp', 'MCP Advanced', 'Anthropic', C.violeta, 'https://verify.skilljar.com/c/98thovg5swy9'],
];

const TEXTOS = {
  en: {
    archivo: 'README.md',
    ancla: '',
    verWeb: 'View the interactive version ↗',
    otroIdioma: '<b>English</b> · <a href="https://github.com/Uriel-Cast/Uriel-Cast/blob/main/README.es.md">Español</a>',
    puesto: 'Senior iOS & Mobile Engineer',
    lema: ['I build apps you can', 'feel.'],
    enfoque: 'Focus: iOS Core APIs and AI agents',
    isla: [['Swift Student Challenge 2026', 'Winner', C.ambar], ['Orchestrating LLM agents', '', C.violeta], ['5+ years · 20M+ users', '', C.cian], ['Available for remote contracting', '', C.menta]],
    contacto: ['LinkedIn', 'Email', 'GitHub', 'Resume PDF'],
    contactoCorto: ['LinkedIn', 'Email', 'GitHub', 'CV · PDF'],
    quien: 'Who I am',
    presentacion: 'For [5+ years] I’ve built mobile products for banks and digital wallets, contributing to regulatory features that reached [20M+ users]. I was [1 of ~350] people accepted worldwide into the Apple Developer Academy in Italy {IT} and I won the [Swift Student Challenge]. Today I ship by [directing LLM agents].',
    camino: 'My path',
    comoIA: 'How I build with AI',
    ia: {
      cabeza: 'I direct LLMs like an engineering team',
      yo: 'I decide', yoDetalle: 'Specs and rules',
      orquestador: ['Orchestrator', 'Splits and delegates', 'Claude Code · Codex'],
      agentes: [['Design', 'agent'], ['Build', 'agent'], ['Review', 'agent']],
      control: ['Tests', '& CI'],
      mcp: 'Tools and data via MCP',
      apruebo: 'I review and approve',
      modelos: 'Claude Opus and Sonnet · Codex · Cursor · OpenSpec · MCP',
      principios: [
        ['Spec first', 'Changes are proposed and agreed before any code is written.'],
        ['Skills and rules', 'Agents learn each project through instructions, custom skills and limits.'],
        ['Parallel agents', 'One session starts others, and they work on separate pieces side by side.'],
        ['I stay in charge', 'Money, business rules and releases are decided by me.'],
      ],
    },
    recientesTitulo: 'Latest work',
    reciente: 'LATEST WORK',
    recientes: [
      ['Tonight, you play.', 'A game of cards and dares for a group: pick a mode and go through the night on a single phone. Played in Mexican Spanish.', 'Play at shotea.app'],
      ['Build today the person you want to become tomorrow.', 'Talk to yourself from two chairs, pick one habit and walk 90 days. Your own words come back when you need them.', 'For iPhone and Android'],
    ],
    llamada: 'Video call',
    aprobado: 'Paid',
    etapas: [
      { fechas: 'Feb 2023 – Dec 2024', empresa: ['BBVA México'], puesto: 'Expert Android Developer', puntos: ['Helped build the first banking video call in Mexican Sign Language.', 'Led technical work with MVVM across several banking codebases.'] },
      { fechas: 'Jan 2025 – Oct 2025', empresa: ['Walmart Cashi'], puesto: 'Senior Software Mobile Engineer', puntos: ['Walmart México’s digital wallet, with over 20M active users.', 'Contributed to the CoDi regulatory discovery that enabled its market launch.'] },
      { fechas: 'Oct 2025 – Jun 2026', pais: 'Italy', empresa: ['Apple Developer', 'Academy'], puesto: 'iOS Developer', puntos: ['A competitive 9-month program: 1 of ~350 accepted globally.', 'Built in Swift and SwiftUI from the first idea to delivery.'] },
    ],
    hecho: 'Open source',
    toca: 'Tap a card to see its code.',
    codigo: 'See the code',
    derecho: 'Upright', cuidado: 'Slouching', vibra: 'Buzz!',
    proyectos: [
      ['Your AirPods notice when you slouch.', 'They read the tilt of your head and, if bad posture holds, your iPhone taps you.'],
      ['An app you feel in your fingers.', 'Draw constellations, ripple a zen garden and press shapes that answer back, with animation and haptics.'],
      ['Remember the person behind every number.', 'Organize contacts into spaces, keep private notes and tag the energy each person brings.'],
      ['One command and the next challenge is ready.', 'A terminal tool that fetches a coding problem, creates the Swift template and keeps your progress list up to date.'],
    ],
    herramientas: 'Toolbox',
    reconocimientos: 'Recognitions',
    ssc: 'Swift Student Challenge 2026 Winner',
    sscTexto: 'Apple’s global annual award for the best Swift Playgrounds apps.',
    premios: [['Apple Hackathon', 'Tec de Monterrey · 2023', '2nd place · Best Design'], ['Apple Intern Challenge', 'UNAM · 2023', '1st place · Best Solution']],
    certificaciones: 'Certifications',
    certTexto: 'Tap any of them to verify it.',
    verificar: 'Verify',
    cierre: ['Have an app in mind?', 'Let’s build it.'],
    disponible: 'Available for remote contracting.',
    escribeme: 'Email me',
    pie: 'B.Sc. in Computer Science (UNAM) · Spanish (Native) · English (Professional) · Italian (Basic)',
    firma: '© 2026 Uriel Castillo García',
    detalle: {
      resumen: 'For those hiring or programming',
      pro: 'Pro Summary',
      proTexto: '<b>Senior iOS engineer</b> with 5+ years delivering secure, scalable mobile products in high-compliance fintech environments (<b>BBVA México</b>, <b>Walmart Cashi</b>). Contributed to regulatory features reaching <b>20M+ users</b> and was part of the team that built Mexico\'s first accessible banking feature for the hearing-impaired community. <b>Swift/SwiftUI specialist</b> with strong product thinking, distributed-team experience, and a hands-on workflow integrating AI tooling (Claude, Cursor, MCP). <b>2026 Apple Swift Student Challenge Winner.</b>',
      experiencia: 'Professional experience',
      trabajos: [
        ['iOS Developer | Apple Developer Academy, Italy', 'Oct 2025 - Jun 2026', 'Apple\'s specialized educational ecosystem for global top-tier iOS development talent. (Competitive 9-month program, 1 of ~350 accepted globally)', [
          'Built products in <b>Swift/SwiftUI</b> from discovery to delivery, focusing on interaction design and HIG accessibility.',
          'Shipped projects exploring <b>System-level APIs</b> (CoreMotion, Core Haptics, AirPods Motion), including <b>AirAlign</b>.',
          '<b>2026 Swift Student Challenge Winner:</b> Won Apple\'s global annual award for the best Swift Playgrounds app.']],
        ['Senior Software Mobile Engineer | Walmart México (Cashi)', 'Jan 2025 - Oct 2025', 'Walmart\'s official digital wallet and fintech ecosystem serving the Mexican market (+20M active users).', [
          '<b>Contributed to regulatory technical discovery (CoDi)</b>, a mandatory step that enabled Walmart\'s market launch.',
          '<b>Architectural alignment</b> and implementation coordination with distributed teams across Mexico and India.',
          'Utilized <b>MVVM architecture</b> to support a high-compliance scale serving millions.']],
        ['Expert Android Developer | BBVA México', 'Feb 2023 - Dec 2024', 'The largest financial institution and digital banking platform in Mexico.', [
          '<b>LSM Video Call:</b> Contributed to the first banking video call feature with Mexican Sign Language (LSM).',
          '<b>Versatile Squad Support:</b> Led technical initiatives using MVVM across multiple complex banking codebases.',
          '<b>Performance:</b> Optimized APK generation and CI workflows; contributed to testing strategy and code reviews.']],
      ],
      stack: 'Core tech stack and ecosystem',
      proyectos: 'Projects',
      lineas: [
        'Motion-aware posture detection using AirPods sensors and real-time haptic feedback.',
        'High-fidelity animations and tactile feedback patterns focusing on sensory UX.',
        'Social utility app focused on emotional intelligence and meaningful human connections.',
        'Developer Experience toolkit to automate algorithmic problem fetching and syncing.',
      ],
    },
  },
  es: {
    archivo: 'README.es.md',
    ancla: '#es',
    verWeb: 'Ver la versión interactiva ↗',
    otroIdioma: '<a href="https://github.com/Uriel-Cast">English</a> · <b>Español</b>',
    puesto: 'Senior iOS & Mobile Engineer',
    lema: ['Hago apps que se', 'sienten.'],
    enfoque: 'Enfoque: APIs nativas de iOS y agentes de IA',
    isla: [['Swift Student Challenge 2026', 'Winner', C.ambar], ['Orquestando agentes de LLM', '', C.violeta], ['5+ años · 20M+ de usuarios', '', C.cian], ['Disponible para contratación remota', '', C.menta]],
    contacto: ['LinkedIn', 'Correo', 'GitHub', 'CV en PDF'],
    contactoCorto: ['LinkedIn', 'Correo', 'GitHub', 'CV · PDF'],
    quien: 'Quién soy',
    presentacion: 'Llevo [más de 5 años] creando productos móviles para bancos y billeteras digitales, y aporté a funciones regulatorias que llegan a [20M+ de usuarios]. Fui [1 de ~350] personas aceptadas en el mundo en la Apple Developer Academy de Italia {IT} y gané el [Swift Student Challenge]. Hoy construyo [dirigiendo agentes de LLM].',
    camino: 'Mi camino',
    comoIA: 'Cómo construyo con IA',
    ia: {
      cabeza: 'Dirijo LLMs como un equipo de ingeniería',
      yo: 'Yo decido', yoDetalle: 'Specs y reglas',
      orquestador: ['Orquestador', 'Reparte y delega', 'Claude Code · Codex'],
      agentes: [['Diseño', 'agente'], ['Código', 'agente'], ['Revisión', 'agente']],
      control: ['Pruebas', 'y CI'],
      mcp: 'Herramientas y datos por MCP',
      apruebo: 'Reviso y apruebo',
      modelos: 'Claude Opus y Sonnet · Codex · Cursor · OpenSpec · MCP',
      principios: [
        ['Primero la especificación', 'Cada cambio se propone y se acuerda antes de escribir código.'],
        ['Skills y reglas', 'Los agentes aprenden cada proyecto con instrucciones, skills propias y límites.'],
        ['Agentes en paralelo', 'Una sesión abre otras y trabajan piezas distintas al mismo tiempo.'],
        ['Yo mando', 'El dinero, las reglas de negocio y las publicaciones las decido yo.'],
      ],
    },
    recientesTitulo: 'Lo más reciente',
    reciente: 'LO MÁS RECIENTE',
    recientes: [
      ['La noche se juega.', 'Un juego de cartas y retos para el grupo: eligen un modo y recorren la noche en un solo teléfono.', 'Juega en shotea.app'],
      ['Construye hoy la persona que quieres ser mañana.', 'Habla contigo desde dos sillas, elige un hábito y camina 90 días. Tus propias palabras regresan cuando las necesitas.', 'Para iPhone y Android'],
    ],
    llamada: 'Videollamada',
    aprobado: 'Pagado',
    etapas: [
      { fechas: 'Feb 2023 – Dic 2024', empresa: ['BBVA México'], puesto: 'Expert Android Developer', puntos: ['Participé en la primera videollamada bancaria en Lengua de Señas Mexicana.', 'Lideré trabajo técnico con MVVM en varios proyectos del banco.'] },
      { fechas: 'Ene 2025 – Oct 2025', empresa: ['Walmart Cashi'], puesto: 'Senior Software Mobile Engineer', puntos: ['La billetera digital de Walmart México, con más de 20M de usuarios activos.', 'Aporté al análisis regulatorio de CoDi que permitió su salida al mercado.'] },
      { fechas: 'Oct 2025 – Jun 2026', pais: 'Italia', empresa: ['Apple Developer', 'Academy'], puesto: 'iOS Developer', puntos: ['Programa selectivo de 9 meses: 1 de ~350 personas aceptadas en el mundo.', 'Construí en Swift y SwiftUI desde la primera idea hasta la entrega.'] },
    ],
    hecho: 'Código abierto',
    toca: 'Toca una tarjeta para ver su código.',
    codigo: 'Ver el código',
    derecho: 'Postura recta', cuidado: 'Encorvándote', vibra: '¡Vibra!',
    proyectos: [
      ['Tus AirPods notan cuando te encorvas.', 'Miden la inclinación de tu cabeza y, si mantienes una mala postura, el iPhone te avisa con una vibración.'],
      ['Una app que se siente en los dedos.', 'Dibujas constelaciones, haces ondas en un jardín zen y presionas figuras que responden, con animación y vibración.'],
      ['Recuerda a la persona detrás de cada número.', 'Ordena tus contactos por espacios, guarda notas privadas y marca la energía que te deja cada persona.'],
      ['Un comando y el siguiente reto queda listo.', 'Una herramienta de terminal que descarga un problema de programación, crea la plantilla en Swift y actualiza tu lista de avance.'],
    ],
    herramientas: 'Con qué trabajo',
    reconocimientos: 'Reconocimientos',
    ssc: 'Swift Student Challenge 2026 Winner',
    sscTexto: 'El premio anual que Apple otorga en todo el mundo a las mejores apps de Swift Playgrounds.',
    premios: [['Apple Hackathon', 'Tec de Monterrey · 2023', '2.º lugar · Best Design'], ['Apple Intern Challenge', 'UNAM · 2023', '1.er lugar · Best Solution']],
    certificaciones: 'Certificaciones',
    certTexto: 'Toca cualquiera para verificarla.',
    verificar: 'Verificar',
    cierre: ['¿Tienes una app en mente?', 'Hagámosla.'],
    disponible: 'Disponible para contratación remota.',
    escribeme: 'Escríbeme',
    pie: 'Licenciatura en Ciencias de la Computación (UNAM) · Español (nativo) · Inglés (profesional) · Italiano (básico)',
    firma: '© 2026 Uriel Castillo García',
    detalle: {
      resumen: 'Para quien contrata o programa',
      pro: 'Resumen profesional',
      proTexto: '<b>Senior iOS Engineer</b> con más de 5 años entregando productos móviles seguros y escalables en entornos fintech muy regulados (<b>BBVA México</b>, <b>Walmart Cashi</b>). Aporté a funciones regulatorias que llegan a <b>más de 20M de usuarios</b> y formé parte del equipo que creó la primera función bancaria accesible de México para la comunidad con discapacidad auditiva. <b>Especialidad en Swift/SwiftUI</b>, con criterio de producto, experiencia en equipos distribuidos y un flujo de trabajo que integra herramientas de IA (Claude, Cursor, MCP). <b>Apple Swift Student Challenge 2026 Winner.</b>',
      experiencia: 'Experiencia profesional',
      trabajos: [
        ['iOS Developer | Apple Developer Academy, Italia', 'Oct 2025 - Jun 2026', 'El programa educativo de Apple para talento de desarrollo iOS de todo el mundo. (Programa selectivo de 9 meses, 1 de ~350 personas aceptadas en el mundo)', [
          'Construí productos en <b>Swift/SwiftUI</b> desde la exploración hasta la entrega, con foco en diseño de interacción y accesibilidad según las HIG.',
          'Publiqué proyectos que exploran <b>APIs del sistema</b> (CoreMotion, Core Haptics, AirPods Motion), entre ellos <b>AirAlign</b>.',
          '<b>Swift Student Challenge 2026 Winner:</b> premio anual mundial de Apple a la mejor app de Swift Playgrounds.']],
        ['Senior Software Mobile Engineer | Walmart México (Cashi)', 'Ene 2025 - Oct 2025', 'La billetera digital y ecosistema fintech oficial de Walmart para el mercado mexicano (más de 20M de usuarios activos).', [
          '<b>Aporté al análisis técnico regulatorio (CoDi)</b>, un paso obligatorio que permitió la salida de Walmart al mercado.',
          '<b>Alineación de arquitectura</b> y coordinación de la implementación con equipos distribuidos en México e India.',
          'Usé <b>arquitectura MVVM</b> para sostener una escala muy regulada que atiende a millones.']],
        ['Expert Android Developer | BBVA México', 'Feb 2023 - Dic 2024', 'La institución financiera y plataforma de banca digital más grande de México.', [
          '<b>Videollamada en LSM:</b> participé en la primera videollamada bancaria con Lengua de Señas Mexicana.',
          '<b>Apoyo a varias células:</b> lideré iniciativas técnicas con MVVM en varios proyectos bancarios complejos.',
          '<b>Rendimiento:</b> optimicé la generación de APK y los flujos de CI; aporté a la estrategia de pruebas y a las revisiones de código.']],
      ],
      stack: 'Tecnologías',
      proyectos: 'Proyectos',
      lineas: [
        'Detección de postura por movimiento con los sensores de los AirPods y respuesta háptica en tiempo real.',
        'Animaciones de alta fidelidad y patrones de respuesta táctil, con foco en la experiencia sensorial.',
        'App social enfocada en la inteligencia emocional y en conexiones humanas con sentido.',
        'Herramientas para desarrollo que automatizan la descarga y sincronización de problemas de algoritmos.',
      ],
    },
  },
};

// ---------- Imágenes ----------
const imagenes = hastaCompletar(() => {
  const lista = [];
  for (const [id, t] of Object.entries(TEXTOS)) {
    for (const m of [false, true]) {
      const n = (nombre) => `${id}/${nombre}${m ? '-m' : ''}.svg`;
      lista.push([n('portada'), hero(t, m)], [n('quien'), quien(t, m)], [n('cierre'), cierre(t, m)]);
      t.etapas.forEach((_, i) => lista.push([n(`etapa${i + 1}`), etapa(t, i, m)]));
      PROYECTOS.forEach((p, i) => lista.push([n(p.id), proyecto(t, i, m)]));
      lista.push([n('premios'), premios(t, m)], [n('flujo'), flujo(t, m)], [n('principios'), principios(t, m)]);
      RECIENTES.forEach((p, i) => lista.push([n(p.id), reciente(t, i, m, id)]));
      BOTONES.forEach((tipo, i) => lista.push([n(`boton-${tipo}`), boton(tipo, (m ? t.contactoCorto : t.contacto)[i], m)]));
    }
    CERTIFICADOS.forEach(([archivo, nombre, emisor, color]) => lista.push([`${id}/cert-${archivo}.svg`, certificado(nombre, emisor, color, t.verificar)]));
  }
  lista.push(['cinta.svg', cinta(false)], ['cinta-m.svg', cinta(true)]);
  return lista;
});

for (const carpeta of Object.keys(TEXTOS)) rmSync(join(RAIZ, 'docs/img', carpeta), { recursive: true, force: true });
for (const [ruta, svg] of imagenes) {
  mkdirSync(dirname(join(RAIZ, 'docs/img', ruta)), { recursive: true });
  writeFileSync(join(RAIZ, 'docs/img', ruta), svg);
}

// ---------- README ----------
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const adaptable = (ruta, alt, ancho = 'width="100%"') =>
  `<picture><source media="(max-width: 899px)" srcset="${WEB}/${ruta}-m.svg"><img src="${WEB}/${ruta}.svg" ${ancho} alt="${esc(alt)}"></picture>`;
const insignias = (lista) => lista.map(([url]) => `<img src="${url}" alt="${esc(decodeURIComponent(url.split('/badge/')[1].split('?')[0].replace(/\.svg$/, '').split('-').slice(0, -1).join(' ').replace(/_/g, ' ')))}">`).join('\n');
const SH = 'https://img.shields.io/badge/';
const STACK = [
  ['Swift-F05138?style=flat-square&logo=swift&logoColor=white', 'SwiftUI-007ACC?style=flat-square&logo=apple&logoColor=white', 'Kotlin-7F52FF?style=flat-square&logo=kotlin&logoColor=white', 'Java-ED8B00?style=flat-square&logo=openjdk&logoColor=white', 'Angular-DD0031?style=flat-square&logo=angular&logoColor=white'],
  ['Claude_AI-D97757?style=flat-square&logo=anthropic&logoColor=white', 'Cursor_IDE-000000?style=flat-square&logo=visual-studio-code&logoColor=white', 'MCP-4B32C3?style=flat-square&logo=anchor&logoColor=white', 'Agentic_AI-FF6B6B?style=flat-square&logo=openai&logoColor=white'],
  ['Git-F05032?style=flat-square&logo=git&logoColor=white', 'GitHub_Actions-2088FF?style=flat-square&logo=github-actions&logoColor=white', 'Figma-F24E1E?style=flat-square&logo=figma&logoColor=white', 'Firebase-FFCA28?style=flat-square&logo=firebase&logoColor=black'],
].map((fila) => fila.map((u) => [SH + u]));

const PAGINA = 'https://uriel-cast.github.io/Uriel-Cast/';

function readme(id, t) {
  const d = t.detalle;
  const botones = BOTONES.map((tipo, i) =>
    `<a href="${CONTACTO[tipo]}">${adaptable(`${id}/boton-${tipo}`, t.contacto[i], 'width="21%"')}</a>`).join('\n');
  const altEtapa = (e, i) => `${i + 1}. ${e.empresa.join(' ')}${e.pais ? `, ${e.pais}` : ''}, ${e.puesto}, ${e.fechas}. ${e.puntos.join(' ')}`;

  return `<!-- Generado por docs/kit/armar.mjs: los cambios de texto se hacen ahí. -->
<p align="center">${t.otroIdioma}</p>
<p align="center"><a href="${PAGINA}${t.ancla}">${t.verWeb}</a></p>

<p align="center">
${adaptable(`${id}/portada`, `Uriel Castillo García. ${t.puesto}. ${t.lema.join(' ')} Swift Student Challenge 2026 Winner. ${t.disponible} ${t.enfoque}.`)}
</p>

<p align="center">
${botones}
</p>

## ${t.quien}

<p align="center">
${adaptable(`${id}/quien`, sinMarcas(t.presentacion))}
</p>

## ${t.reconocimientos}

<p align="center">
${adaptable(`${id}/premios`, `${t.ssc}. ${t.premios.map((p) => p.join(', ')).join('. ')}`)}
</p>

<p align="center"><b>${t.ssc}</b>: ${t.sscTexto}</p>

## ${t.comoIA}

<p align="center">
${adaptable(`${id}/flujo`, `${t.ia.cabeza}. ${t.ia.yo}: ${t.ia.yoDetalle}. ${t.ia.orquestador.join(', ')}. ${t.ia.agentes.map((a) => a.join(' ')).join(', ')}. ${t.ia.control.join(' ')}. ${t.ia.mcp}. ${t.ia.apruebo}. ${t.ia.modelos}.`)}
</p>

<p align="center">
${adaptable(`${id}/principios`, t.ia.principios.map((p) => p.join(': ')).join(' '))}
</p>

## ${t.recientesTitulo}

${RECIENTES.map((p, i) => {
    const imagen = adaptable(`${id}/${p.id}`, `${p.nombre}. ${t.recientes[i].join(' ')}`);
    return `<p align="center">\n${p.url ? `<a href="${p.url}">${imagen}</a>` : imagen}\n</p>`;
  }).join('\n\n')}

## ${t.camino}

${t.etapas.map((e, i) => `<p align="center">\n${adaptable(`${id}/etapa${i + 1}`, altEtapa(e, i))}\n</p>`).join('\n\n')}

## ${t.hecho}

<p align="center">${t.toca}</p>

${PROYECTOS.map((p, i) => `<p align="center">\n<a href="https://github.com/Uriel-Cast/${p.repo}">${adaptable(`${id}/${p.id}`, `${p.nombre}. ${t.proyectos[i].join(' ')} ${t.codigo}.`)}</a>\n</p>`).join('\n\n')}

## ${t.herramientas}

<p align="center">
<picture><source media="(max-width: 899px)" srcset="${WEB}/cinta-m.svg"><img src="${WEB}/cinta.svg" width="100%" alt="Swift, SwiftUI, Kotlin, Java, Angular, TypeScript, React, React Native, Cloudflare, Supabase, Stripe, Firebase, Figma, Git, GitHub Actions, Claude AI, Claude Code, Codex, OpenSpec, Cursor IDE, MCP, Agentic AI, CoreMotion, Core Haptics, AirPods Motion, MVVM, HIG"></picture>
</p>

## ${t.certificaciones}

<p align="center">${t.certTexto}</p>

<p align="center">
${CERTIFICADOS.map(([archivo, nombre, emisor, , url]) => `<a href="${url.replace(/&/g, '&amp;')}"><img src="${WEB}/${id}/cert-${archivo}.svg" width="400" alt="${nombre}, ${emisor}. ${t.verificar}"></a>`).join('\n')}
</p>

<br>

<details>
<summary><b>${d.resumen}</b></summary>

<br>

<h3>${d.pro}</h3>
<blockquote>${d.proTexto}</blockquote>

<h3>${d.experiencia}</h3>
${d.trabajos.map(([nombre, fechas, contexto, puntos]) => `<p><b>${nombre}</b> (${fechas})</p>
<blockquote><em>${contexto}</em></blockquote>
<ul>
${puntos.map((p) => `<li>${p}</li>`).join('\n')}
</ul>`).join('\n')}

<h3>${d.stack}</h3>
<p>
${STACK.map(insignias).join('\n<br>\n')}
</p>

<h3>${d.proyectos}</h3>
<ul>
${PROYECTOS.map((p, i) => `<li><a href="https://github.com/Uriel-Cast/${p.repo}"><b>${p.nombre}</b></a>: ${d.lineas[i]}</li>`).join('\n')}
</ul>

<p>
<img src="${SH}Status-Available_for_Remote_Contracting-success?style=flat-square" alt="Status: Available for Remote Contracting">
<img src="${SH}Focus-iOS_Core_APIs_%26_AI_Agents-blueviolet?style=flat-square" alt="Focus: iOS Core APIs and AI Agents">
<img src="${SH}AI_Augmented_Workflow-Enabled-8A2BE2?style=flat-square" alt="AI Augmented Workflow: Enabled">
<img src="${SH}License-MIT-yellow.svg?style=flat-square" alt="License: MIT">
</p>

</details>

<p align="center">
<a href="${CONTACTO.email}">${adaptable(`${id}/cierre`, `${t.cierre.join(' ')} ${t.disponible} ${t.escribeme}.`)}</a>
</p>

<p align="center">
${botones}
</p>

<p align="center">
<sub>${t.pie}</sub><br>
<sub><i>${t.firma}</i></sub>
</p>
`;
}

for (const [id, t] of Object.entries(TEXTOS)) writeFileSync(join(RAIZ, t.archivo), readme(id, t));
console.log(`${imagenes.length} imágenes y 2 README listos.`);
