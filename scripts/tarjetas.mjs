#!/usr/bin/env node
/* Tarjetas con captura de los proyectos del perfil, en tema claro y oscuro.
 *
 * GitHub no admite CSS en un README, así que cada tarjeta se maqueta aquí en HTML con los mismos tokens que
 * generar.mjs y la tipografía Geist, se fotografía con Playwright a 2x y se guarda en WebP con las esquinas
 * transparentes, para que encaje sobre el fondo claro, oscuro o atenuado de GitHub.
 * Las capturas salen de scripts/capturas/ y los textos, en español e inglés, de datos.mjs.
 * Si un texto no cabe en la tarjeta, el script falla en vez de cortarlo.
 *
 * Uso: node scripts/tarjetas.mjs   (requiere el paquete playwright con Chromium;
 * CHROMIUM=/ruta usa un navegador ya instalado) */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

/* require respeta NODE_PATH, así sirve también un playwright instalado de forma global */
const { chromium } = createRequire(import.meta.url)('playwright');

import { TARJETAS, DESTACADO, enIdioma, tarjetaMovil } from './datos.mjs';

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

/* A ancho completo el README mide unos 880 px, así que la tarjeta se maqueta a 1240 px: a esa escala el texto
 * se lee como el de las tarjetas de media columna. */
const WD = 1240;
function htmlDestacado(th, c) {
  const t = THEMES[th];
  const shot = c.shot[th === 'light' ? 0 : 1];
  const chip = ([txt, tono]) => `<span class="chip ${tono}">${esc(txt)}</span>`;
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><style>
@font-face{font-family:'Geist';src:url(data:font/woff2;base64,${GEIST}) format('woff2');font-weight:100 900}
@font-face{font-family:'Geist Mono';src:url(data:font/woff2;base64,${GEIST_MONO}) format('woff2');font-weight:100 900}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:transparent}
body{font-family:'Geist',system-ui,sans-serif;color:${t.ink};-webkit-font-smoothing:antialiased}
.card{width:${WD}px;background:${t.s1};border:1px solid ${t.line2};border-radius:26px;padding:18px;display:flex;flex-direction:column;gap:18px;position:relative;overflow:hidden}
.row{display:flex;gap:30px}
.shot{width:672px;height:420px;border-radius:15px;overflow:hidden;border:1px solid ${t.line};background:${t.s2};flex:none}
/* Encuadre de la portada sin la barra lateral ni las tarjetas de progreso: x 300-1258 e y 0-599 de la captura de 1280 x 800 */
.shot img{width:898px;height:561px;display:block;margin-left:-210px;max-width:none}
.txt{flex:1;min-width:0;height:420px;display:flex;flex-direction:column;padding:2px 8px 0 0;overflow:hidden}
.chips{display:flex;gap:8px;flex-wrap:nowrap}
.chip{font-size:16px;font-weight:550;line-height:1;padding:8px 13px;border-radius:999px;background:${t.s2};color:${t.ink2};white-space:nowrap}
.chip.acc{background:${t.accT};color:${t.acc}}
h2{font-size:48px;font-weight:700;letter-spacing:-.03em;line-height:1.05;margin-top:12px;white-space:nowrap}
.slug{font-family:'Geist Mono',monospace;font-size:16px;color:${t.ink3};margin-top:8px;white-space:nowrap}
.desc{font-size:20.5px;line-height:1.42;color:${t.ink2};margin-top:12px;letter-spacing:-.005em}
ul{list-style:none;margin-top:14px;display:flex;flex-direction:column;gap:8px}
li{display:flex;align-items:center;gap:11px;font-size:18.5px;line-height:1.3;color:${t.ink};white-space:nowrap}
li svg{color:${t.acc};flex:none}
.cifras{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
.cifra{background:${t.s2};border-radius:14px;padding:14px 18px;display:flex;align-items:baseline;gap:10px;white-space:nowrap;overflow:hidden}
.cifra b{font-size:32px;font-weight:700;letter-spacing:-.02em;color:${t.ink}}
.cifra b.mono{font-family:'Geist Mono',monospace;font-size:26px;font-weight:600;color:${t.acc}}
.cifra span{font-size:17px;color:${t.ink3}}
.dato{display:flex;align-items:center;gap:9px;padding:2px 6px 2px;font-family:'Geist Mono',monospace;font-size:16px;color:${t.ink3};white-space:nowrap}
.dato svg{color:${t.acc};flex:none}
</style></head><body><div class="card">
<div class="row"><div class="shot"><img src="data:image/webp;base64,${b64(path.join(SRC, shot))}" alt=""></div>
<div class="txt"><div class="chips">${c.chips.map(chip).join('')}</div>
<h2>${esc(c.name)}</h2><div class="slug">${esc(c.slug)}</div>
<p class="desc">${esc(c.desc)}</p>
<ul>${c.puntos.map(([i, txt]) => `<li>${icon(i, 20)}<span>${esc(txt)}</span></li>`).join('')}</ul></div></div>
<div class="cifras">${c.cifras.map(([n, l]) => `<div class="cifra"><b${/^\d/.test(n) ? '' : ' class="mono"'}>${esc(n)}</b><span>${esc(l)}</span></div>`).join('')}</div>
<div class="dato">${icon(c.dato[0], 18)}<span>${esc(c.dato[1]).replace(/ ·/g, ' ·')}</span></div>
</div></body></html>`;
}

/* En el README cada tarjeta ocupa media columna (unos 420 px), así que el texto va grande: a esa escala
 * la descripción se lee a unos 13 px, como el texto de GitHub. */
const W = 600;
function html(th, c, H) {
  const t = THEMES[th];
  const shot = c.shot[th === 'light' ? 0 : 1];
  const mime = shot.endsWith('.png') ? 'image/png' : shot.endsWith('.jpg') ? 'image/jpeg' : 'image/webp';
  const chip = ([txt, tono]) => `<span class="chip ${tono}">${esc(txt)}</span>`;
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><style>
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

/* WebP con transparencia desde el propio Chromium: sin dependencias extra */
async function guardar(page, fichero) {
  const png = await page.locator('.card').screenshot({ omitBackground: true });
  const webp = await page.evaluate(async (data) => {
    const img = new Image(); img.src = `data:image/png;base64,${data}`; await img.decode();
    const cv = document.createElement('canvas'); cv.width = img.width; cv.height = img.height;
    cv.getContext('2d').drawImage(img, 0, 0);
    return cv.toDataURL('image/webp', 0.9).split(',')[1];
  }, png.toString('base64'));
  fs.writeFileSync(fichero, Buffer.from(webp, 'base64'));
}
async function pintar(page, contenido) {
  await page.setContent(contenido, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
}

const browser = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
const page = await browser.newPage({ viewport: { width: W + 40, height: 1200 }, deviceScaleFactor: 2 });
const temas = Object.keys(THEMES);
const errores = [];
let total = 0;
for (const lang of ['es', 'en']) {
  const out = lang === 'es' ? OUT : path.join(OUT, 'en');
  fs.mkdirSync(out, { recursive: true });
  const estrella = enIdioma(DESTACADO, lang);
  const lista = [...TARJETAS.map((c) => enIdioma(c, lang)), tarjetaMovil(estrella)];
  await page.setViewportSize({ width: W + 40, height: 1200 });
  /* Primera pasada: altura natural de cada tarjeta. Todas se dibujan a la de la más alta, para que las filas
   * del README queden alineadas sin huecos grandes. */
  let H = 0;
  for (const c of lista) {
    await pintar(page, html('light', c, 0).replace('.dato{margin-top:auto;', '.dato{margin-top:22px;'));
    H = Math.max(H, await page.evaluate(() => Math.ceil(document.querySelector('.card').getBoundingClientRect().height)));
  }
  console.log(`Altura común (${lang}): ${H} px`);
  for (const c of lista) for (const th of temas) {
    await pintar(page, html(th, c, H));
    /* Nada puede desbordar: ni la cabecera, ni el slug, ni la descripción sobre la línea de datos */
    const fallo = await page.evaluate(() => {
      const q = (s) => document.querySelector(s);
      const r = (s) => q(s).getBoundingClientRect();
      const f = [];
      if (q('.top').scrollWidth > q('.top').clientWidth + 1) f.push('cabecera demasiado ancha');
      if (q('.slug').scrollWidth > q('.slug').clientWidth + 1) f.push('slug cortado');
      if (q('.dato').scrollWidth > q('.dato').clientWidth + 1) f.push('dato demasiado largo');
      if (r('.desc').bottom > r('.dato').top - 8) f.push('descripción demasiado larga');
      return f;
    });
    if (fallo.length) errores.push(`${lang}/${c.id} (${th}): ${fallo.join(', ')}`);
    await guardar(page, path.join(out, `${c.id}-${th}.webp`)); total++;
  }
  /* Tarjeta del proyecto estrella, con las mismas comprobaciones de desbordamiento */
  await page.setViewportSize({ width: WD + 40, height: 1200 });
  for (const th of temas) {
    await pintar(page, htmlDestacado(th, estrella));
    const fallo = await page.evaluate(() => {
      const f = [];
      const over = (el) => el.scrollWidth > el.clientWidth + 1;
      const txt = document.querySelector('.txt');
      if (txt.scrollHeight > txt.clientHeight + 1) f.push(`columna de texto demasiado alta (${txt.scrollHeight} de ${txt.clientHeight} px)`);
      if (txt.scrollWidth > txt.clientWidth + 1) f.push('columna de texto demasiado ancha');
      for (const s of ['.chips', '.slug', '.dato', 'h2']) if (over(document.querySelector(s))) f.push(`${s} demasiado ancho`);
      document.querySelectorAll('li, .cifra').forEach((el) => { if (over(el)) f.push(`no cabe: ${el.textContent}`); });
      return f;
    });
    if (fallo.length) errores.push(`${lang}/${estrella.id} (${th}): ${fallo.join(', ')}`);
    await guardar(page, path.join(out, `${estrella.id}-${th}.webp`)); total++;
  }
}
await browser.close();
if (errores.length) { console.error(`Textos que no caben:\n  ${errores.join('\n  ')}`); process.exit(1); }
console.log(`OK: ${total} tarjetas WebP en assets/tarjetas/`);
