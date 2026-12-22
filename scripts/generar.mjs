#!/usr/bin/env node
/* Genera los gráficos del perfil de GitHub de heindall92 en tema claro y oscuro.
 *
 * Lenguaje común de las herramientas del autor: fondo casi negro frío o gris perla, un único acento (azul eléctrico),
 * Geist y Geist Mono, iconos Lucide (ISC, en lucide-icons.json) y movimiento sin rebote que se apaga con
 * prefers-reduced-motion. Sin servicios externos: todo sale de este script.
 *
 * Cada gráfico sale en español (assets/) e inglés (assets/en/). La cabecera, las cifras y las herramientas tienen
 * además una versión para móvil (-movil), porque a 1200 px de ancho su texto no se lee en un teléfono.
 *
 * Uso: node scripts/generar.mjs */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'assets');
const ICONS = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/lucide-icons.json'), 'utf8'));
const font = (f) => fs.readFileSync(path.join(OUT, 'fonts', f)).toString('base64');
const GEIST = font('geist-latin.woff2');
const GEIST_MONO = font('geist-mono-latin.woff2');

/* Tokens (los mismos que Rosetta y CTEM-Nexus) */
const THEMES = {
  dark: { bg: '#08090b', s1: '#111317', s2: '#171a1f', s3: '#1e2228', line: 'rgba(255,255,255,.08)', line2: 'rgba(255,255,255,.13)',
    ink: '#eef1f3', ink2: '#a3aab2', ink3: '#8f97a0', ink4: '#646c75', acc: '#6b9bff', accS: '#9dbdff', accT: 'rgba(107,155,255,.14)', ok: '#4cd08a', warn: '#ff9f43', crit: '#ff5d5d' },
  light: { bg: '#f3f5f7', s1: '#ffffff', s2: '#eef1f4', s3: '#e2e6eb', line: 'rgba(16,20,24,.08)', line2: 'rgba(16,20,24,.14)',
    ink: '#101418', ink2: '#2c3440', ink3: '#5c6773', ink4: '#9aa3ad', acc: '#1a4fe0', accS: '#123db8', accT: 'rgba(26,79,224,.10)', ok: '#16794a', warn: '#9c3d08', crit: '#a8234a' },
};
const SANS = "'Geist', -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI Variable Text', 'Segoe UI', system-ui, sans-serif";
const MONO = "'Geist Mono', ui-monospace, 'SF Mono', 'Cascadia Mono', Menlo, Consolas, monospace";
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/* Icono Lucide en (x, y) con tamaño s */
function icon(name, x, y, s, color, sw = 2) {
  const node = ICONS[name];
  if (!node) throw new Error(`Falta el icono ${name}`);
  const body = node.map(([tag, a]) => `<${tag} ${Object.entries(a).map(([k, v]) => `${k}="${v}"`).join(' ')}/>`).join('');
  return `<g transform="translate(${x} ${y}) scale(${s / 24})" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${body}</g>`;
}

/* Hoja de estilo común: fuentes incrustadas solo donde hacen falta, entrada con muelle sin rebote y movimiento reducido */
function style(t, { fonts = false, extra = '' } = {}) {
  return `<style>
${fonts ? `@font-face{font-family:'Geist';src:url(data:font/woff2;base64,${GEIST}) format('woff2');font-weight:100 900}
@font-face{font-family:'Geist Mono';src:url(data:font/woff2;base64,${GEIST_MONO}) format('woff2');font-weight:100 900}` : ''}
/* El color base se hereda de svg: puesto en text ganaría al atributo fill de cada rótulo */
svg{fill:${t.ink}}
text{font-family:${SANS}}
.mono{font-family:${MONO}}
/* Visible por defecto: si el visor no anima el SVG, el contenido se ve igual */
.in{animation:in .9s cubic-bezier(.32,.72,0,1) both}
@keyframes in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.d1{animation-delay:.08s}.d2{animation-delay:.16s}.d3{animation-delay:.24s}.d4{animation-delay:.32s}.d5{animation-delay:.4s}.d6{animation-delay:.48s}.d7{animation-delay:.56s}
.flow{stroke-dasharray:4 7;animation:flow 1.6s linear infinite}
@keyframes flow{to{stroke-dashoffset:-22}}
${extra}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}
</style>`;
}
const svg = (w, h, label, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}"><title>${esc(label)}</title>${body}</svg>\n`;
let lang = 'es';
const dir = () => (lang === 'es' ? OUT : path.join(OUT, lang));
const write = (name, theme, content) => fs.writeFileSync(path.join(dir(), `${name}-${theme}.svg`), content);

/* Inglés: cada texto visible en español y su traducción. Si falta una, el script falla. */
const EN = {
  'HEINDALL92 · HUELVA, ESPAÑA': 'HEINDALL92 · HUELVA, SPAIN',
  'Pentester junior · eJPTv2 · AI Security': 'Junior pentester · eJPTv2 · AI Security',
  'Rompo sistemas con permiso y construyo, en abierto y en español,': 'I break systems with permission and build, in the open,',
  'las herramientas GRC que convierten lo encontrado en cumplimiento.': 'the GRC tools that turn what I find into compliance.',
  'Rompo sistemas con permiso y construyo, en abierto,': 'I break systems with permission and build, in the',
  'las herramientas GRC que convierten lo': 'open, the GRC tools that turn what I find',
  'encontrado en cumplimiento.': 'into compliance.',
  'Remoto · presencial en Huelva · Sevilla presencial o híbrido': 'Remote · on-site in Huelva · Seville on-site or hybrid',
  OFENSIVO: 'OFFENSIVE', 'El puente': 'The bridge', 'del hallazgo técnico al control': 'from technical finding to control',
  '8 herramientas, un formato:': '8 tools, one format:',
  'años administrando sistemas': 'years running systems', 'usuarios de dominio a mi cargo': 'domain users in my charge',
  'máquinas en Hack The Box': 'machines on Hack The Box', 'write-ups de HTB publicados': 'HTB write-ups published', 'normas y leyes en Rosetta': 'standards and laws in Rosetta',
  Continuidad: 'Continuity', 'Directorio activo': 'Active Directory', 'Asistentes de IA': 'AI assistants', '16 normas y leyes': '16 standards and laws', Gobernanza: 'Governance', Laboratorio: 'Practice lab',
  '← activos': '← assets', 'hallazgos →': 'findings →', '← controles': '← controls', 'indicadores →': 'indicators →', '← responsables': '← owners', 'práctica →': 'practice →',
  'SOBRE COMÚN «YRD-ECOSISTEMA» · JSON · VERSIÓN 1': 'SHARED ENVELOPE “YRD-ECOSISTEMA” · JSON · VERSION 1',
  'El usuario mueve el fichero: ninguna herramienta llama a otra por red.': 'You move the file: no tool calls another over the network.',
  'Exposición y rutas de ataque': 'Exposure and attack paths',
  'Auditoría técnica': 'Technical auditing', 'Defensa y DFIR': 'Defence and DFIR', Desarrollo: 'Development',
  'Probar la demo': 'Try the demo', 'Código': 'Code', Ficha: 'Details', 'Ver la grabación': 'Watch the talk',
  Correo: 'Email', 'Read in English': 'Leer en español',
};
const tr = (s) => { if (lang === 'es') return s; if (!(s in EN)) throw new Error(`Falta la traducción de «${s}»`); return EN[s]; };
/* Con la letra del sistema el ancho cambia de un equipo a otro: textLength fija el del rótulo para que nunca se corte */
const medida = (s, f) => Math.round([...s].reduce((n, c) => n + ('iljtfr.,·| '.includes(c) ? 0.62 : 'mwMW'.includes(c) ? 1.5 : /[A-Z]/.test(c) ? 1.2 : 1), 0) * f);

/* ───────── Cabecera ───────── */
function hero(th) {
  const t = THEMES[th];
  const W = 1200, H = 440;
  const off = [['Nmap', 92], ['BloodHound', 160], ['Burp Suite', 228], ['PingCastle', 296]];
  const grc = [['ENS', 92], ['ISO/IEC 27001', 160], ['NIS2 · DORA', 228], ['LATAM', 296]];
  const lx = 742, rx = 1048, cx = 895, cy = 194;
  const chip = (x, y, label, anchor, d) => {
    const w = label.length * 7.6 + 26; const x0 = anchor === 'end' ? x - w : x;
    return `<g class="in ${d}"><rect x="${x0}" y="${y - 15}" width="${w}" height="30" rx="15" fill="${t.s2}" stroke="${t.line2}"/><text x="${x0 + w / 2}" y="${y + 5}" font-size="13" font-weight="500" text-anchor="middle" fill="${t.ink2}">${esc(label)}</text></g>`;
  };
  const links = [...off.map(([, y]) => `M${lx + 4} ${y} C ${lx + 70} ${y}, ${cx - 80} ${cy}, ${cx - 44} ${cy}`), ...grc.map(([, y]) => `M${cx + 44} ${cy} C ${cx + 80} ${cy}, ${rx - 70} ${y}, ${rx - 4} ${y}`)];
  const body = `${style(t, { fonts: true })}
<rect width="${W}" height="${H}" rx="28" fill="${t.bg}"/>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="27.5" fill="none" stroke="${t.line}"/>
<g class="in"><text x="64" y="86" class="mono" font-size="14" letter-spacing=".08em" fill="${t.ink3}">${tr('HEINDALL92 · HUELVA, ESPAÑA')}</text></g>
<g class="in d1"><text x="62" y="160" font-size="58" font-weight="650" letter-spacing="-.03em">Yoandy Ramírez</text>
<text x="62" y="222" font-size="58" font-weight="650" letter-spacing="-.03em">Delgado</text></g>
<g class="in d2"><text x="64" y="268" font-size="18" font-weight="600" fill="${t.ink}">${tr('Pentester junior · eJPTv2 · AI Security')}</text>
<text x="64" y="294" font-size="15" font-weight="500" fill="${t.ink2}">Active Directory · Web · DFIR · SOC · ENS · NIS2 · ISO 27001 · ISO 42001</text></g>
<g class="in d3"><text x="64" y="340" font-size="16.5" fill="${t.ink3}">${tr('Rompo sistemas con permiso y construyo, en abierto y en español,')}</text>
<text x="64" y="364" font-size="16.5" fill="${t.ink3}">${tr('las herramientas GRC que convierten lo encontrado en cumplimiento.')}</text></g>
<g class="in d4">${icon('map-pin', 64, 390, 16, t.acc)}<text x="88" y="403" font-size="14" fill="${t.ink3}">${tr('Remoto · presencial en Huelva · Sevilla presencial o híbrido')}</text></g>
<line x1="${lx - 128}" y1="56" x2="${lx - 128}" y2="${H - 56}" stroke="${t.line}"/>
<text x="${lx - 92}" y="56" class="mono" font-size="11" letter-spacing=".08em" fill="${t.ink3}">${tr('OFENSIVO')}</text>
<text x="${rx + 92}" y="56" class="mono" font-size="11" letter-spacing=".08em" fill="${t.ink3}" text-anchor="end">GRC</text>
${links.map((d) => `<path d="${d}" fill="none" stroke="${t.line2}" stroke-width="1.5"/><path d="${d}" fill="none" stroke="${t.acc}" stroke-width="1.5" class="flow" opacity=".75"/>`).join('')}
${off.map(([l, y], i) => chip(lx, y, l, 'end', `d${i + 2}`)).join('')}
${grc.map(([l, y], i) => chip(rx, y, l, 'start', `d${i + 2}`)).join('')}
<g class="in d3"><circle cx="${cx}" cy="${cy}" r="44" fill="${t.accT}" stroke="${t.acc}" stroke-width="1.5"/>${icon('arrow-left-right', cx - 14, cy - 14, 28, t.acc)}</g>
<g class="in d5"><text x="${cx}" y="${cy + 74}" font-size="13" font-weight="600" text-anchor="middle" fill="${t.ink}">${tr('El puente')}</text>
<text x="${cx}" y="${cy + 94}" font-size="12.5" text-anchor="middle" fill="${t.ink3}">${tr('del hallazgo técnico al control')}</text></g>
<g class="in d6"><rect x="${lx - 92}" y="${H - 84}" width="${rx - lx + 184}" height="40" rx="12" fill="${t.s1}" stroke="${t.line}"/>
${icon('blocks', lx - 76, H - 74, 20, t.acc)}<text x="${lx - 48}" y="${H - 59}" font-size="13.5" fill="${t.ink2}"><tspan font-weight="600" fill="${t.ink}">${tr('8 herramientas, un formato:')}</tspan> yrd-ecosistema</text></g>`;
  return svg(W, H, `Yoandy Ramírez Delgado. ${tr('Pentester junior · eJPTv2 · AI Security')}`, body);
}

/* Cabecera para móvil: lo mismo sin el diagrama, con letra que se lee a 340 px de ancho */
function heroMovil(th) {
  const t = THEMES[th];
  const W = 640, H = 500;
  const chips = [['Active Directory', 'Web', 'DFIR', 'SOC'], ['ENS', 'NIS2', 'ISO 27001', 'ISO 42001']];
  const fila = (items, y, d) => { let x = 40; return `<g class="in ${d}">${items.map((c) => {
    const w = medida(c, 11.5) + 32; const g = `<rect x="${x}" y="${y}" width="${w}" height="42" rx="21" fill="${t.s2}" stroke="${t.line2}"/><text x="${x + w / 2}" y="${y + 27.5}" font-size="20" font-weight="500" text-anchor="middle" fill="${t.ink2}">${esc(c)}</text>`;
    x += w + 10; return g; }).join('')}</g>`; };
  const body = `${style(t, { fonts: true })}
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="35.5" fill="${t.bg}" stroke="${t.line}"/>
<g class="in"><text x="40" y="66" class="mono" font-size="19" letter-spacing=".06em" fill="${t.ink3}">${tr('HEINDALL92 · HUELVA, ESPAÑA')}</text></g>
<g class="in d1"><text x="37" y="142" font-size="66" font-weight="650" letter-spacing="-.03em">Yoandy Ramírez</text>
<text x="37" y="210" font-size="66" font-weight="650" letter-spacing="-.03em">Delgado</text></g>
<g class="in d2"><text x="40" y="262" font-size="27" font-weight="600" fill="${t.acc}">${tr('Pentester junior · eJPTv2 · AI Security')}</text></g>
<g class="in d3">${['Rompo sistemas con permiso y construyo, en abierto,', 'las herramientas GRC que convierten lo', 'encontrado en cumplimiento.'].map((l, i) => `<text x="40" y="${304 + i * 31}" font-size="23" fill="${t.ink2}">${tr(l)}</text>`).join('')}</g>
${fila(chips[0], 392, 'd4')}${fila(chips[1], 442, 'd5')}`;
  return svg(W, H + 10, `Yoandy Ramírez Delgado. ${tr('Pentester junior · eJPTv2 · AI Security')}`, body.replace(`height="${H - 1}"`, `height="${H + 9}"`));
}

/* ───────── Cifras ───────── */
const cifras = () => {
  const mil = lang === 'es' ? '3.000+' : '3,000+';
  return [['10+', 'años administrando sistemas'], [mil, 'usuarios de dominio a mi cargo'], ['94', 'máquinas en Hack The Box'], ['32', 'write-ups de HTB publicados'], ['16', 'normas y leyes en Rosetta']].map(([n, l]) => [n, tr(l)]);
};
/* En móvil, una lista: cifra a la izquierda y lo que mide a la derecha */
function statsMovil(th) {
  const t = THEMES[th];
  const items = cifras(); const W = 640, fh = 84, H = items.length * fh + 24;
  const body = `${style(t, { fonts: true })}<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="35.5" fill="${t.s1}" stroke="${t.line}"/>
${items.map(([n, l], i) => `<g class="in d${i + 1}">${i ? `<line x1="40" y1="${12 + i * fh}" x2="${W - 40}" y2="${12 + i * fh}" stroke="${t.line}"/>` : ''}<text x="40" y="${12 + i * fh + 57}" font-size="44" font-weight="650" letter-spacing="-.03em">${n}</text><text x="214" y="${12 + i * fh + 51}" font-size="22" fill="${t.ink2}">${l}</text></g>`).join('')}`;
  return svg(W, H, items.map(([n, l]) => `${n} ${l}`).join(' · '), body);
}
function stats(th) {
  const t = THEMES[th];
  const W = 1200, H = 150;
  const items = cifras();
  const cw = W / items.length;
  const body = `${style(t, { fonts: true })}
<rect width="${W}" height="${H}" rx="24" fill="${t.s1}" stroke="${t.line}"/>
${items.map(([n, l], i) => `<g class="in d${i + 1}">${i ? `<line x1="${i * cw}" y1="36" x2="${i * cw}" y2="${H - 36}" stroke="${t.line}"/>` : ''}
<text x="${i * cw + cw / 2}" y="80" font-size="46" font-weight="650" letter-spacing="-.03em" text-anchor="middle" style="font-variant-numeric:tabular-nums">${n}</text>
<text x="${i * cw + cw / 2}" y="110" font-size="13" text-anchor="middle" fill="${t.ink3}">${l}</text></g>`).join('')}`;
  return svg(W, H, items.map(([n, l]) => `${n} ${l}`).join(' · '), body);
}

/* ───────── Ecosistema: quién envía qué a quién ───────── */
function ecosistema(th) {
  const t = THEMES[th];
  const W = 1200, H = 560, cx = 600, cy = 290;
  const nodes = [
    { id: 'kairos', name: 'KAIROS', sub: 'Continuidad', ic: 'hourglass', x: 170, y: 104, edge: 'bia →', back: '← activos' },
    { id: 'studio', name: 'Compliance Studio', sub: 'ENS', ic: 'shield-check', x: 170, y: 222, edge: 'soa →' },
    { id: 'ad', name: 'ENS AD Auditor', sub: 'Directorio activo', ic: 'key-round', x: 170, y: 340, edge: 'hallazgos →' },
    { id: 'mcp', name: 'MCP-Shield', sub: 'Asistentes de IA', ic: 'bot', x: 170, y: 458, edge: 'hallazgos →' },
    { id: 'rosetta', name: 'Rosetta', sub: '16 normas y leyes', ic: 'languages', x: 1030, y: 120, edge: 'hallazgos →', back: '← controles' },
    { id: 'norvik', name: 'Norvik', sub: 'Gobernanza', ic: 'landmark', x: 1030, y: 290, edge: 'indicadores →', back: '← responsables' },
    { id: 'argos', name: 'ARGOS', sub: 'Laboratorio', ic: 'eye', x: 1030, y: 460, edge: 'práctica →' },
  ].map((n) => ({ ...n, sub: n.sub === 'ENS' ? n.sub : tr(n.sub), edge: /bia|soa/.test(n.edge) ? n.edge : tr(n.edge), back: n.back && tr(n.back) }));
  const node = (n, i) => {
    const w = 236, h = 74, x0 = n.x - w / 2, y0 = n.y - h / 2;
    return `<g class="in d${i + 2}"><rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="18" fill="${t.s1}" stroke="${t.line2}"/>
<rect x="${x0 + 14}" y="${y0 + 15}" width="44" height="44" rx="12" fill="${t.s2}"/>${icon(n.ic, x0 + 25, y0 + 26, 22, t.acc)}
<text x="${x0 + 72}" y="${y0 + 33}" font-size="16" font-weight="600">${esc(n.name)}</text><text x="${x0 + 72}" y="${y0 + 54}" font-size="13" fill="${t.ink3}">${esc(n.sub)}</text></g>`;
  };
  const edge = (n) => {
    const left = n.x < cx; const sx = left ? n.x + 118 : cx + 100; const ex = left ? cx - 100 : n.x - 118;
    const sy = left ? n.y : cy + (n.y - cy) * .35; const ey = left ? cy + (n.y - cy) * .35 : n.y;
    const d = `M${sx} ${sy} C ${(sx + ex) / 2} ${sy}, ${(sx + ex) / 2} ${ey}, ${ex} ${ey}`;
    const mx = (sx + ex) / 2, my = (sy + ey) / 2;
    const lab = `${n.edge}${n.back ? ` ${n.back}` : ''}`; const lw = lab.length * 6.6 + 16;
    return `<path d="${d}" fill="none" stroke="${t.line2}" stroke-width="1.5"/><path d="${d}" fill="none" stroke="${t.acc}" stroke-width="1.5" class="flow" opacity=".7"/>
<g class="in d6"><rect x="${mx - lw / 2}" y="${my - 12}" width="${lw}" height="24" rx="12" fill="${t.bg}" stroke="${t.line}"/><text x="${mx}" y="${my + 4.5}" class="mono" font-size="11" text-anchor="middle" fill="${t.ink2}">${esc(lab)}</text></g>`;
  };
  const body = `${style(t, { fonts: true })}
<rect width="${W}" height="${H}" rx="28" fill="${t.bg}" stroke="${t.line}"/>
<text x="48" y="52" class="mono" font-size="12" letter-spacing=".08em" fill="${t.ink3}">${tr('SOBRE COMÚN «YRD-ECOSISTEMA» · JSON · VERSIÓN 1')}</text>
<text x="${W - 48}" y="52" font-size="13" text-anchor="end" fill="${t.ink3}">${tr('El usuario mueve el fichero: ninguna herramienta llama a otra por red.')}</text>
${nodes.map(edge).join('')}
${nodes.map(node).join('')}
<g class="in d1"><rect x="${cx - 100}" y="${cy - 70}" width="200" height="140" rx="24" fill="${t.s1}" stroke="${t.acc}" stroke-width="1.5"/>
<rect x="${cx - 26}" y="${cy - 50}" width="52" height="52" rx="14" fill="${t.accT}"/>${icon('waypoints', cx - 14, cy - 38, 28, t.acc)}
<text x="${cx}" y="${cy + 30}" font-size="18" font-weight="650" text-anchor="middle" letter-spacing="-.01em">CTEM-Nexus</text>
<text x="${cx}" y="${cy + 51}" font-size="13" text-anchor="middle" fill="${t.ink3}">${tr('Exposición y rutas de ataque')}</text></g>`;
  return svg(W, H, `CTEM-Nexus. ${nodes.map((n) => `${n.name}: ${n.edge}${n.back ? ` ${n.back}` : ''}`).join('. ')}`, body);
}

/* ───────── Botones bajo cada tarjeta con captura (las tarjetas salen de tarjetas.mjs) ───────── */
const BOTONES = [
  { id: 'demo', label: 'Probar la demo', ic: 'external-link', main: true },
  { id: 'codigo', label: 'Código', ic: 'github' },
  { id: 'ficha', label: 'Ficha', ic: 'file-text' },
  { id: 'video', label: 'Ver la grabación', ic: 'play', main: true },
];
function boton(th, b) {
  const t = THEMES[th];
  const label = tr(b.label); const tw = medida(label, 8.2);
  const w = tw + 57, H = 36;
  const bg = b.main ? t.acc : t.s1, ink = b.main ? (th === 'dark' ? t.bg : '#ffffff') : t.ink, ic = b.main ? ink : t.acc;
  return svg(w, H, label, `${style(t)}<rect x=".5" y=".5" width="${w - 1}" height="${H - 1}" rx="17.5" fill="${bg}" stroke="${b.main ? bg : t.line2}"/>${icon(b.ic, 15, 10, 16, ic)}<text x="39" y="23" font-size="14" font-weight="600" textLength="${tw}" lengthAdjust="spacingAndGlyphs" style="fill:${ink}">${esc(label)}</text>`);
}

/* ───────── Botones de contacto ───────── */
const LINKS = [
  { id: 'portfolio', label: 'Portfolio', ic: 'globe' },
  { id: 'cv', label: 'CV', ic: 'file-text' },
  { id: 'linkedin', label: 'LinkedIn', ic: 'briefcase' },
  { id: 'htb', label: 'Hack The Box', ic: 'target' },
  { id: 'email', label: 'Correo', ic: 'mail' },
  { id: 'idioma', label: 'Read in English', ic: 'languages' },
];
function pill(th, l) {
  const t = THEMES[th];
  const label = ['Correo', 'Read in English'].includes(l.label) ? tr(l.label) : l.label; const tw = medida(label, 8.5);
  const w = tw + 63, H = 44;
  return svg(w, H, label, `${style(t)}<rect x=".5" y=".5" width="${w - 1}" height="${H - 1}" rx="21.5" fill="${t.s1}" stroke="${t.line2}"/>${icon(l.ic, 18, 13, 18, t.acc)}<text x="44" y="27.5" font-size="14.5" font-weight="550" textLength="${tw}" lengthAdjust="spacingAndGlyphs">${esc(label)}</text>`);
}

/* ───────── Stack ───────── */
function stack(th, movil = false) {
  const t = THEMES[th];
  const m = movil ? { W: 640, fs: 20, f: 11.4, h: 42, gap: 10, paso: 52, tit: 24, ic: 26 } : { W: 1200, fs: 13, f: 7.4, h: 30, gap: 8, paso: 38, tit: 15, ic: 20 };
  const groups = [
    ['crosshair', 'Auditoría técnica', ['Nmap', 'Burp Suite', 'BloodHound', 'PingCastle', 'Nessus', 'OpenVAS', 'Nuclei', 'OWASP ZAP']],
    ['radar', 'Defensa y DFIR', ['Wazuh', 'Sysmon', 'Event Logs', 'Wireshark', 'Cowrie', 'NTFS / $MFT', 'MITRE ATT&CK']],
    ['scale', 'GRC', ['ENS (RD 311/2022)', 'ISO/IEC 27001', 'ISO 22301', 'ISO/IEC 42001', 'NIS2', 'DORA', 'NIST CSF 2.0', 'MAGERIT', 'CCN-STIC']],
    ['code-xml', 'Desarrollo', ['Python', 'FastAPI', 'TypeScript', 'React', 'Vite', 'Tailwind', 'Playwright', 'axe-core', 'Docker', 'Ollama']],
  ].map(([ic, g, items]) => [ic, g === 'GRC' ? g : tr(g), items]);
  let y = 40; let out = '';
  groups.forEach(([ic, title, items], gi) => {
    out += `<g class="in d${gi + 1}">${icon(ic, 40, y, m.ic, t.acc)}<text x="${50 + m.ic}" y="${y + m.ic * 0.78}" font-size="${m.tit}" font-weight="600">${esc(title)}</text>`;
    let x = 40, yy = y + m.ic + 14;
    for (const it of items) {
      const w = medida(it, m.f) + (movil ? 32 : 24);
      if (x + w > m.W - 40) { x = 40; yy += m.paso; }
      out += `<rect x="${x}" y="${yy}" width="${w}" height="${m.h}" rx="${m.h / 2}" fill="${t.s2}" stroke="${t.line}"/><text x="${x + w / 2}" y="${yy + m.h * 0.65}" font-size="${m.fs}" text-anchor="middle" style="fill:${t.ink2}">${esc(it)}</text>`;
      x += w + m.gap;
    }
    out += '</g>';
    y = yy + m.h + (movil ? 40 : 32);
  });
  const H = y - 4;
  return svg(m.W, H, groups.map(([, g, i]) => `${g}: ${i.join(', ')}`).join('. '), `${style(t, { fonts: true })}<rect x=".5" y=".5" width="${m.W - 1}" height="${H - 1}" rx="${movil ? 35.5 : 23.5}" fill="${t.s1}" stroke="${t.line}"/>${out}`);
}

/* ───────── Salida ───────── */
let n = 0;
for (lang of ['es', 'en']) {
  fs.mkdirSync(path.join(dir(), 'botones'), { recursive: true });
  fs.mkdirSync(path.join(dir(), 'links'), { recursive: true });
  for (const th of Object.keys(THEMES)) {
    const graficos = { hero: hero(th), 'hero-movil': heroMovil(th), stats: stats(th), 'stats-movil': statsMovil(th), ecosistema: ecosistema(th), stack: stack(th), 'stack-movil': stack(th, true) };
    for (const [k, v] of Object.entries(graficos)) { write(k, th, v); n++; }
    for (const b of BOTONES) { write(`botones/${b.id}`, th, boton(th, b)); n++; }
    for (const l of LINKS) { write(`links/${l.id}`, th, pill(th, l)); n++; }
  }
}
console.log(`OK: ${n} SVG en assets/`);
