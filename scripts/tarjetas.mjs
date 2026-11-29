#!/usr/bin/env node
/* Tarjetas con captura de los proyectos del perfil, en tema claro y oscuro.
 *
 * GitHub no admite CSS en un README, así que cada tarjeta se maqueta aquí en HTML con los mismos tokens que
 * generar.mjs y la tipografía Geist, se fotografía con Playwright a 2x y se guarda en WebP con las esquinas
 * transparentes, para que encaje sobre el fondo claro, oscuro o atenuado de GitHub.
 * Las capturas salen de scripts/capturas/, copiadas del portfolio (yoandyramirez.com).
 * Si un texto no cabe en la tarjeta, el script falla en vez de cortarlo.
 *
 * Uso: node scripts/tarjetas.mjs   (requiere el paquete playwright con Chromium) */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

/* require respeta NODE_PATH, así sirve también un playwright instalado de forma global */
const { chromium } = createRequire(import.meta.url)('playwright');

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'scripts/capturas');
const OUT = path.join(ROOT, 'assets/tarjetas');
const ICONS = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/lucide-icons.json'), 'utf8'));
const b64 = (p) => fs.readFileSync(p).toString('base64');
const GEIST = b64(path.join(ROOT, 'assets/fonts/geist-latin.woff2'));
const GEIST_MONO = b64(path.join(ROOT, 'assets/fonts/geist-mono-latin.woff2'));

/* Mismos tokens que generar.mjs, más un tono de aviso suave para Beta y En desarrollo */
const THEMES = {
  dark: { s1: '#111317', s2: '#1a1d23', line: 'rgba(255,255,255,.08)', line2: 'rgba(255,255,255,.14)', ink: '#eef1f3', ink2: '#b4bac1', ink3: '#8f97a0', acc: '#6b9bff', accT: 'rgba(107,155,255,.15)', warn: '#ffb066', warnT: 'rgba(255,159,67,.14)' },
  light: { s1: '#ffffff', s2: '#eef1f4', line: 'rgba(16,20,24,.08)', line2: 'rgba(16,20,24,.14)', ink: '#101418', ink2: '#2c3440', ink3: '#5c6773', acc: '#1a4fe0', accT: 'rgba(26,79,224,.09)', warn: '#9c3d08', warnT: 'rgba(156,61,8,.09)' },
};
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const icon = (name, size = 14) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[name].map(([tag, a]) => `<${tag} ${Object.entries(a).map(([k, v]) => `${k}="${v}"`).join(' ')}/>`).join('')}</svg>`;

/* id: nombre del fichero · shot: [claro, oscuro] · chips: [texto, tono] con tono acc | warn | neutro
 * slug: línea mono bajo el título · desc: lo que hace (fiel al README del proyecto) · dato: cifras del README */
export const TARJETAS = [
  /* Proyectos destacados */
  { id: 'rosetta', name: 'Rosetta Multinorma', shot: ['rosetta-inicio-claro.webp', 'rosetta-panel-oscuro.webp'], chips: [['GRC', 'acc']], slug: 'heindall92/rosetta_multinorma',
    desc: 'Mapa de cumplimiento multinorma en español. Cada requisito apunta al control unificado que lo cubre, mide el cumplimiento por norma y ordena lo que falta por implantar.',
    dato: ['layers', '594 requisitos de 16 normas y leyes sobre 152 controles'] },
  { id: 'ctem', name: 'CTEM-Nexus', shot: ['ctem-rutas-claro.webp', 'ctem-rutas-oscuro.webp'], chips: [['Exposición', 'acc']], slug: 'heindall92/ctem-nexus',
    desc: 'Gestión continua de la exposición. Prioriza vulnerabilidades por explotación real (EPSS, CISA KEV), dibuja las rutas de ataque hasta los activos críticos y genera el plan de remediación.',
    dato: ['waypoints', '11 importadores · 50.000 hallazgos fluidos en el navegador'] },
  { id: 'valhalla', name: 'Valhalla SOC', shot: ['valhalla-overview.png', 'valhalla-overview.png'], chips: [['SOC', 'acc']], slug: 'heindall92/Proyecto-Master-Ciberseguridad-Evolve-Yoandy',
    desc: 'Centro de operaciones de seguridad de laboratorio: honeypot Cowrie, SIEM Wazuh y una interfaz propia de triaje con IA 100 % local (Ollama) y runbooks alineados con NIST.',
    dato: ['graduation-cap', 'Proyecto final del Máster · Matrícula de Honor'] },
  { id: 'argos', name: 'ARGOS', shot: ['argos-hoy-claro.webp', 'argos-hoy-oscuro.webp'], chips: [['GRC', 'acc']], slug: 'heindall92/argos-grc',
    desc: 'Laboratorio de práctica GRC al estilo de una máquina de hacking: casos con evidencias, flags, simulacros con reloj y repaso espaciado, con la fuente citada en cada corrección.',
    dato: ['eye', '190 preguntas · 15 máquinas · 13 simulacros'] },
  { id: 'darkspear', name: 'dark_spear', shot: ['dark-cover.jpg', 'dark-cover.jpg'], chips: [['Ofensiva', 'acc'], ['En desarrollo', 'warn']], slug: 'heindall92/dark_spear',
    desc: 'Plataforma de auditoría autorizada por fases PTES, con el alcance bloqueado en el servidor, aprobación humana en las acciones peligrosas e informes con evidencia hasheada.',
    dato: ['crosshair', 'CVSS · CWE · MITRE ATT&CK'] },
  { id: 'atlas', name: 'Atlas GRC', shot: ['atlas-inicio-claro.webp', 'atlas-inicio-oscuro.webp'], chips: [['GRC', 'acc'], ['Beta', 'warn']], slug: 'heindall92/atlas-grc',
    desc: 'Aprende la ISO/IEC 27001 desde cero con lecciones cortas, jefes por bloque y la empresa ficticia Albatrel, cuyo SGSI construyes paso a paso.',
    dato: ['book-open', '29 unidades · 93 controles · 280 preguntas'] },
  /* Laboratorios prácticos, en el orden del portfolio */
  { id: 'megalodon', name: 'Megalodon', shot: ['megalodon-inicio-claro.webp', 'megalodon-inicio-oscuro.webp'], chips: [['Redes', 'acc']], slug: 'heindall92/megalodon',
    desc: 'Laboratorio de Wireshark en el navegador: capturas sintéticas de un pentest de laboratorio, filtros que se validan mientras escribes y retos desde el saludo TCP hasta la inyección SQL, Kerberos y la caza en el SOC.',
    dato: ['network', '8 módulos · 58 retos · 578 paquetes exportables a .pcapng'] },
  { id: 'bluejr', name: 'Blue-Jr', shot: ['bluejr-inicio-claro.webp', 'bluejr-inicio-oscuro.webp'], chips: [['SOC', 'acc']], slug: 'heindall92/Blue-Jr',
    desc: 'Una semana de turnos de nivel 1 en el SOC de una empresa ficticia: alertas con registros de Windows, cortafuegos, proxy o EDR mezclados con ruido, corrección al cerrar cada ticket e historial exportable.',
    dato: ['radar', '40 alertas · 5 turnos · MITRE ATT&CK'] },
  { id: 'riskmanager', name: 'RiskManager-Jr', shot: ['riskmanager-jr-inicio-claro.webp', 'riskmanager-jr-inicio-oscuro.webp'], chips: [['Auditoría de IA', 'acc']], slug: 'riskmanager-jr.vercel.app · código privado',
    desc: 'Auditas a Brisa, el asistente de IA de una agencia de viajes ficticia, y el CRM en la nube al que se conecta: alcance, pruebas de inyección y fugas, evidencias selladas, hallazgos, reprueba e informe.',
    dato: ['bot', '14 ejercicios · OWASP LLM · RIA · ISO/IEC 42001'] },
  { id: 'whitefox', name: 'WhiteFox', shot: ['whitefox-inicio-claro.webp', 'whitefox-inicio-oscuro.webp'], chips: [['Vulnerabilidades', 'acc']], slug: 'heindall92/WhiteFox',
    desc: 'Consola al estilo de Nessus sobre una red ficticia con fallos conocidos (MS17-010, Zerologon, Log4Shell): escanear con y sin credenciales, priorizar con CVSS, VPR, EPSS y KEV e informar a dirección. Sin afiliación con Tenable.',
    dato: ['target', '9 equipos · 32 ejercicios · manual de 12 capítulos'] },
  { id: 'cbom', name: 'CBOM & PQC Lab', shot: ['cbom-pqc-inicio-claro.webp', 'cbom-pqc-inicio-oscuro.webp'], chips: [['Criptografía', 'acc'], ['Beta', 'warn']], slug: 'heindall92/cbom-pqc-lab',
    desc: 'Inventaria la criptografía de una entidad financiera a partir de certificados y configuraciones, mide su exposición post-cuántica con el teorema de Mosca y planifica la migración a los estándares NIST PQC.',
    dato: ['lock', 'FIPS 203/204/205 · DORA · CBOM CycloneDX 1.6'] },
  { id: 'astrolabio', name: 'Astrolabio', shot: ['astrolabio-inicio-claro.webp', 'astrolabio-inicio-oscuro.webp'], chips: [['Entrevistas', 'acc']], slug: 'heindall92/astrolabio',
    desc: 'Prepara la entrevista con el método STAR: escribes tus historias, el analizador las puntúa de 0 a 100 mientras escribes y luego las defiendes ante recruiters simulados que repreguntan.',
    dato: ['orbit', '13 rutas por rol, de Red Team a GRC · ES/EN'] },
  { id: 'ens', name: 'ENS Compliance Studio', shot: ['ens-studio-inicio-claro.webp', 'ens-studio-inicio-oscuro.webp'], chips: [['Cumplimiento ENS', 'acc']], slug: 'heindall92/grc_ens_compliance_studio',
    desc: 'Concilia la categorización del ENS, el análisis de riesgos MAGERIT y la Declaración de Aplicabilidad con los hallazgos de un pentest, y señala lo que no cuadra antes de la auditoría de certificación.',
    dato: ['shield-check', '73 medidas del Anexo II · 27 reglas de preauditoría'] },
  /* Comunidad */
  { id: 'nexus', name: 'Nexus GRC Lion', shot: ['nexus-lion-panel-claro.webp', 'nexus-lion-panel-oscuro.webp'], chips: [['GRC', 'acc'], ['Colaboración', 'neutro']], slug: 'Himardlg/lion-grc-nexus',
    desc: 'Evalúa varias normas a la vez (ENS, ISO/IEC 27001, NIS2, ISO/IEC 42001 y DORA). Lo dirige y desarrolla Himar De León González; yo colaboro en el diseño, la arquitectura y el catálogo de controles.',
    dato: ['users', 'Código abierto · GPL v2 · catálogo derivado de Rosetta'] },
  { id: 'charla', name: 'ARGOS en NicaHackFest 2026', shot: ['certificado-nicahackfest-2026.webp', 'certificado-nicahackfest-2026.webp'], fit: 'contain', chips: [['Charla', 'acc']], slug: 'NicaHackFest 2026 · comunidad NicaSecurity',
    desc: 'El 22 de noviembre de 2026 presenté ARGOS, practicar GRC como se practica el hacking, en el espacio NicaBuilds de la primera edición. La organización me entregó un certificado de reconocimiento.',
    dato: ['play', 'Grabación en YouTube · mi charla empieza en el minuto 7:22'] },
];

/* En el README cada tarjeta ocupa media columna (unos 420 px), así que el texto va grande: a esa escala
 * la descripción se lee a unos 13 px, como el texto de GitHub. */
const W = 600;
function html(th, c, H) {
  const t = THEMES[th];
  const shot = c.shot[th === 'light' ? 0 : 1];
  const mime = shot.endsWith('.png') ? 'image/png' : shot.endsWith('.jpg') ? 'image/jpeg' : 'image/webp';
  const chip = ([txt, tono]) => `<span class="chip ${tono}">${esc(txt)}</span>`;
  return `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:'Geist';src:url(data:font/woff2;base64,${GEIST}) format('woff2');font-weight:100 900}
@font-face{font-family:'Geist Mono';src:url(data:font/woff2;base64,${GEIST_MONO}) format('woff2');font-weight:100 900}
*{box-sizing:border-box;margin:0}
html,body{background:transparent}
body{font-family:'Geist',system-ui,sans-serif;color:${t.ink};-webkit-font-smoothing:antialiased}
.card{width:${W}px;height:${H ? `${H}px` : 'auto'};background:${t.s1};border:1px solid ${t.line2};border-radius:22px;padding:14px;display:flex;flex-direction:column;overflow:hidden}
.shot{height:356px;border-radius:13px;overflow:hidden;border:1px solid ${t.line};background:${t.s2};flex:none}
.shot img{width:100%;height:100%;display:block;object-fit:${c.fit || 'cover'};object-position:top center}
.body{flex:1;display:flex;flex-direction:column;padding:18px 10px 4px;min-height:0}
.top{display:flex;align-items:center;gap:8px;flex-wrap:nowrap}
h3{font-size:30px;font-weight:650;letter-spacing:-.02em;line-height:1.15;white-space:nowrap;margin-right:4px}
.chip{font-size:15.5px;font-weight:550;line-height:1;padding:7px 12px;border-radius:999px;background:${t.s2};color:${t.ink2};white-space:nowrap}
.chip.acc{background:${t.accT};color:${t.acc}}
.chip.warn{background:${t.warnT};color:${t.warn}}
.slug{font-family:'Geist Mono',monospace;font-size:15.5px;color:${t.ink3};margin-top:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.desc{font-size:19.5px;line-height:1.45;color:${t.ink2};margin-top:12px;letter-spacing:-.005em}
.dato{margin-top:auto;display:flex;align-items:center;gap:8px;padding-top:14px;border-top:1px solid ${t.line};font-family:'Geist Mono',monospace;font-size:15px;font-weight:450;color:${t.ink3};white-space:nowrap}
.dato svg{color:${t.acc};flex:none}
</style></head><body><div class="card">
<div class="shot"><img src="data:${mime};base64,${b64(path.join(SRC, shot))}" alt=""></div>
<div class="body"><div class="top"><h3>${esc(c.name)}</h3>${c.chips.map(chip).join('')}</div>
<div class="slug">${esc(c.slug)}</div>
<p class="desc">${esc(c.desc).replace(/ (%|·)/g, '\u00a0$1')}</p>
<div class="dato">${icon(c.dato[0], 18)}<span>${esc(c.dato[1])}</span></div></div></div></body></html>`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: W + 40, height: 1200 }, deviceScaleFactor: 2 });
  /* Primera pasada: altura natural de cada tarjeta. Todas se dibujan a la de la más alta, para que las filas
   * de la tabla del README queden alineadas sin huecos grandes. */
  let H = 0;
  for (const c of TARJETAS) for (const th of Object.keys(THEMES)) {
    await page.setContent(html(th, c, 0).replace('.dato{margin-top:auto;', '.dato{margin-top:22px;'), { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    H = Math.max(H, await page.evaluate(() => Math.ceil(document.querySelector('.card').getBoundingClientRect().height)));
  }
  console.log(`Altura común: ${H} px`);
  const errores = [];
  for (const c of TARJETAS) for (const th of Object.keys(THEMES)) {
    await page.setContent(html(th, c, H), { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    /* Nada puede desbordar: ni la cabecera, ni el slug, ni la descripción sobre la línea de datos */
    const fallo = await page.evaluate(() => {
      const q = (s) => document.querySelector(s);
      const r = (s) => q(s).getBoundingClientRect();
      const out = [];
      if (q('.top').scrollWidth > q('.top').clientWidth + 1) out.push('cabecera demasiado ancha');
      if (q('.slug').scrollWidth > q('.slug').clientWidth + 1) out.push('slug cortado');
      if (q('.dato').scrollWidth > q('.dato').clientWidth + 1) out.push('dato demasiado largo');
      if (r('.desc').bottom > r('.dato').top - 8) out.push('descripción demasiado larga');
      return out;
    });
    if (fallo.length) errores.push(`${c.id} (${th}): ${fallo.join(', ')}`);
    const png = await page.locator('.card').screenshot({ omitBackground: true });
    /* WebP con transparencia desde el propio Chromium: sin dependencias extra */
    const webp = await page.evaluate(async (data) => {
      const img = new Image(); img.src = `data:image/png;base64,${data}`; await img.decode();
      const cv = document.createElement('canvas'); cv.width = img.width; cv.height = img.height;
      cv.getContext('2d').drawImage(img, 0, 0);
      return cv.toDataURL('image/webp', 0.9).split(',')[1];
    }, png.toString('base64'));
    fs.writeFileSync(path.join(OUT, `${c.id}-${th}.webp`), Buffer.from(webp, 'base64'));
  }
  await browser.close();
  if (errores.length) { console.error(`Textos que no caben:\n  ${errores.join('\n  ')}`); process.exit(1); }
  console.log(`OK: ${TARJETAS.length * 2} tarjetas WebP en assets/tarjetas/`);
}
