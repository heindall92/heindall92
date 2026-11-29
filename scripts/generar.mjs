#!/usr/bin/env node
/* Genera los gráficos del perfil de GitHub de heindall92 en tema claro y oscuro.
 *
 * Lenguaje común de las herramientas del autor: fondo casi negro frío o gris perla, un único acento (azul eléctrico),
 * Geist y Geist Mono, iconos Lucide (ISC, en lucide-icons.json) y movimiento sin rebote que se apaga con
 * prefers-reduced-motion. Sin servicios externos: todo sale de este script.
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
text{font-family:${SANS};fill:${t.ink}}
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
const write = (name, theme, content) => fs.writeFileSync(path.join(OUT, `${name}-${theme}.svg`), content);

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
<g class="in"><text x="64" y="86" class="mono" font-size="14" letter-spacing=".08em" fill="${t.ink3}">HEINDALL92 · HUELVA, ESPAÑA</text></g>
<g class="in d1"><text x="62" y="160" font-size="58" font-weight="650" letter-spacing="-.03em">Yoandy Ramírez</text>
<text x="62" y="222" font-size="58" font-weight="650" letter-spacing="-.03em">Delgado</text></g>
<g class="in d2"><text x="64" y="268" font-size="18" font-weight="600" fill="${t.ink}">Pentester junior · eJPTv2 · AI Security</text>
<text x="64" y="294" font-size="15" font-weight="500" fill="${t.ink2}">Active Directory · Web · DFIR · SOC · ENS · NIS2 · ISO 27001 · ISO 42001</text></g>
<g class="in d3"><text x="64" y="340" font-size="16.5" fill="${t.ink3}">Rompo sistemas con permiso y construyo, en abierto y en español,</text>
<text x="64" y="364" font-size="16.5" fill="${t.ink3}">las herramientas GRC que convierten lo encontrado en cumplimiento.</text></g>
<g class="in d4">${icon('map-pin', 64, 390, 16, t.acc)}<text x="88" y="403" font-size="14" fill="${t.ink3}">Remoto · presencial en Huelva · Sevilla presencial o híbrido</text></g>
<line x1="${lx - 128}" y1="56" x2="${lx - 128}" y2="${H - 56}" stroke="${t.line}"/>
<text x="${lx - 92}" y="56" class="mono" font-size="11" letter-spacing=".08em" fill="${t.ink3}">OFENSIVO</text>
<text x="${rx + 92}" y="56" class="mono" font-size="11" letter-spacing=".08em" fill="${t.ink3}" text-anchor="end">GRC</text>
${links.map((d) => `<path d="${d}" fill="none" stroke="${t.line2}" stroke-width="1.5"/><path d="${d}" fill="none" stroke="${t.acc}" stroke-width="1.5" class="flow" opacity=".75"/>`).join('')}
${off.map(([l, y], i) => chip(lx, y, l, 'end', `d${i + 2}`)).join('')}
${grc.map(([l, y], i) => chip(rx, y, l, 'start', `d${i + 2}`)).join('')}
<g class="in d3"><circle cx="${cx}" cy="${cy}" r="44" fill="${t.accT}" stroke="${t.acc}" stroke-width="1.5"/>${icon('arrow-left-right', cx - 14, cy - 14, 28, t.acc)}</g>
<g class="in d5"><text x="${cx}" y="${cy + 74}" font-size="13" font-weight="600" text-anchor="middle" fill="${t.ink}">El puente</text>
<text x="${cx}" y="${cy + 94}" font-size="12.5" text-anchor="middle" fill="${t.ink3}">del hallazgo técnico al control</text></g>
<g class="in d6"><rect x="${lx - 92}" y="${H - 84}" width="${rx - lx + 184}" height="40" rx="12" fill="${t.s1}" stroke="${t.line}"/>
${icon('blocks', lx - 76, H - 74, 20, t.acc)}<text x="${lx - 48}" y="${H - 59}" font-size="13.5" fill="${t.ink2}"><tspan font-weight="600" fill="${t.ink}">8 herramientas, un formato:</tspan> yrd-ecosistema</text></g>`;
  return svg(W, H, 'Yoandy Ramírez Delgado · Pentester junior · eJPTv2 · AI Security · Active Directory · Web · DFIR · SOC · ENS · NIS2 · ISO 27001 · ISO 42001. Puente entre lo ofensivo y el GRC.', body);
}

/* ───────── Cifras ───────── */
function stats(th) {
  const t = THEMES[th];
  const W = 1200, H = 150;
  const items = [['10', 'años administrando sistemas'], ['94', 'máquinas en Hack The Box'], ['0,31 %', 'top global en HTB Sherlocks'], ['16', 'normas y leyes en Rosetta'], ['0', 'peticiones a terceros']];
  const cw = W / items.length;
  const body = `${style(t, { fonts: true })}
<rect width="${W}" height="${H}" rx="24" fill="${t.s1}" stroke="${t.line}"/>
${items.map(([n, l], i) => `<g class="in d${i + 1}">${i ? `<line x1="${i * cw}" y1="36" x2="${i * cw}" y2="${H - 36}" stroke="${t.line}"/>` : ''}
<text x="${i * cw + cw / 2}" y="80" font-size="46" font-weight="650" letter-spacing="-.03em" text-anchor="middle" style="font-variant-numeric:tabular-nums">${n}</text>
<text x="${i * cw + cw / 2}" y="110" font-size="14" text-anchor="middle" fill="${t.ink3}">${l}</text></g>`).join('')}`;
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
    { id: 'rosetta', name: 'Rosetta', sub: '15 normas y leyes', ic: 'languages', x: 1030, y: 120, edge: 'hallazgos →', back: '← controles' },
    { id: 'norvik', name: 'Norvik', sub: 'Gobernanza', ic: 'landmark', x: 1030, y: 290, edge: 'indicadores →', back: '← responsables' },
    { id: 'argos', name: 'ARGOS', sub: 'Laboratorio', ic: 'eye', x: 1030, y: 460, edge: 'práctica →' },
  ];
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
<text x="48" y="52" class="mono" font-size="12" letter-spacing=".08em" fill="${t.ink3}">SOBRE COMÚN «YRD-ECOSISTEMA» · JSON · VERSIÓN 1</text>
<text x="${W - 48}" y="52" font-size="13" text-anchor="end" fill="${t.ink3}">El usuario mueve el fichero: ninguna herramienta llama a otra por red.</text>
${nodes.map(edge).join('')}
${nodes.map(node).join('')}
<g class="in d1"><rect x="${cx - 100}" y="${cy - 70}" width="200" height="140" rx="24" fill="${t.s1}" stroke="${t.acc}" stroke-width="1.5"/>
<rect x="${cx - 26}" y="${cy - 50}" width="52" height="52" rx="14" fill="${t.accT}"/>${icon('waypoints', cx - 14, cy - 38, 28, t.acc)}
<text x="${cx}" y="${cy + 30}" font-size="18" font-weight="650" text-anchor="middle" letter-spacing="-.01em">CTEM-Nexus</text>
<text x="${cx}" y="${cy + 51}" font-size="13" text-anchor="middle" fill="${t.ink3}">Exposición y rutas de ataque</text></g>`;
  return svg(W, H, 'Ecosistema: KAIROS envía el BIA y recibe el riesgo de interrupción; Compliance Studio envía la SoA; ENS AD Auditor y MCP-Shield envían hallazgos; CTEM-Nexus envía evidencia a Rosetta y recibe el estado de los controles; envía indicadores a Norvik y recibe responsables; enlaza cada hallazgo con su máquina de ARGOS.', body);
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
  const w = Math.round(b.label.length * 7.9 + 54), H = 36;
  const bg = b.main ? t.acc : t.s1, ink = b.main ? (th === 'dark' ? t.bg : '#ffffff') : t.ink, ic = b.main ? ink : t.acc;
  return svg(w, H, b.label, `${style(t)}<rect x=".5" y=".5" width="${w - 1}" height="${H - 1}" rx="18" fill="${bg}" stroke="${b.main ? bg : t.line2}"/>${icon(b.ic, 15, 10, 16, ic)}<text x="39" y="23" font-size="14" font-weight="600" fill="${ink}">${esc(b.label)}</text>`);
}

/* ───────── Botones de contacto ───────── */
const LINKS = [
  { id: 'portfolio', label: 'Portfolio', ic: 'globe' },
  { id: 'linkedin', label: 'LinkedIn', ic: 'briefcase' },
  { id: 'htb', label: 'Hack The Box', ic: 'target' },
  { id: 'thm', label: 'TryHackMe', ic: 'flag' },
  { id: 'email', label: 'Correo', ic: 'mail' },
];
function pill(th, l) {
  const t = THEMES[th];
  const w = Math.round(l.label.length * 8.4 + 62), H = 44;
  return svg(w, H, l.label, `${style(t)}<rect x=".5" y=".5" width="${w - 1}" height="${H - 1}" rx="22" fill="${t.s1}" stroke="${t.line2}"/>${icon(l.ic, 18, 13, 18, t.acc)}<text x="44" y="27.5" font-size="14.5" font-weight="550">${esc(l.label)}</text>`);
}

/* ───────── Stack ───────── */
function stack(th) {
  const t = THEMES[th];
  const W = 1200;
  const groups = [
    ['crosshair', 'Auditoría técnica', ['Nmap', 'Burp Suite', 'BloodHound', 'PingCastle', 'Nessus', 'OpenVAS', 'Nuclei', 'OWASP ZAP']],
    ['radar', 'Defensa y DFIR', ['Wazuh', 'Sysmon', 'Event Logs', 'Wireshark', 'Cowrie', 'NTFS / $MFT', 'MITRE ATT&CK']],
    ['scale', 'GRC', ['ENS (RD 311/2022)', 'ISO/IEC 27001', 'ISO 22301', 'ISO/IEC 42001', 'NIS2', 'DORA', 'NIST CSF 2.0', 'MAGERIT', 'CCN-STIC']],
    ['code-xml', 'Desarrollo', ['Python', 'FastAPI', 'TypeScript', 'React', 'Vite', 'Tailwind', 'Playwright', 'axe-core', 'Docker', 'Ollama']],
  ];
  let y = 40; let out = '';
  groups.forEach(([ic, title, items], gi) => {
    out += `<g class="in d${gi + 1}">${icon(ic, 40, y, 20, t.acc)}<text x="70" y="${y + 15}" font-size="15" font-weight="600">${esc(title)}</text>`;
    let x = 40, yy = y + 34;
    for (const it of items) {
      const w = it.length * 7.2 + 24;
      if (x + w > W - 40) { x = 40; yy += 38; }
      out += `<rect x="${x}" y="${yy}" width="${w}" height="30" rx="15" fill="${t.s2}" stroke="${t.line}"/><text x="${x + w / 2}" y="${yy + 19.5}" font-size="13" text-anchor="middle" fill="${t.ink2}">${esc(it)}</text>`;
      x += w + 8;
    }
    out += '</g>';
    y = yy + 62;
  });
  const H = y - 10;
  return svg(W, H, groups.map(([, g, i]) => `${g}: ${i.join(', ')}`).join('. '), `${style(t)}<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="24" fill="${t.s1}" stroke="${t.line}"/>${out}`);
}

/* ───────── Salida ───────── */
fs.mkdirSync(path.join(OUT, 'botones'), { recursive: true });
fs.mkdirSync(path.join(OUT, 'links'), { recursive: true });
for (const th of Object.keys(THEMES)) {
  write('hero', th, hero(th));
  write('stats', th, stats(th));
  write('ecosistema', th, ecosistema(th));
  write('stack', th, stack(th));
  for (const b of BOTONES) fs.writeFileSync(path.join(OUT, 'botones', `${b.id}-${th}.svg`), boton(th, b));
  for (const l of LINKS) fs.writeFileSync(path.join(OUT, 'links', `${l.id}-${th}.svg`), pill(th, l));
}
console.log(`OK: ${2 * (4 + BOTONES.length + LINKS.length)} SVG en assets/`);
