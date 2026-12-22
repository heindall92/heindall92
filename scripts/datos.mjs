/* Datos de los proyectos del perfil, en español y en inglés. De aquí salen las tarjetas (tarjetas.mjs) y los
 * dos README (readme.mjs), así que una cifra se cambia en un solo sitio. */

/* id: nombre del fichero · shot: [claro, oscuro] · chips: [texto, tono] con tono acc | warn | neutro
 * slug: línea mono bajo el título · desc: lo que hace (fiel al README del proyecto) · dato: cifras del README
 * demo y ficha: enlaces de los botones · en: los mismos textos en inglés */
export const TARJETAS = [
  /* Proyectos destacados */
  { id: 'rosetta', name: 'Rosetta Multinorma', shot: ['rosetta-inicio-claro.webp', 'rosetta-panel-oscuro.webp'], chips: [['GRC', 'acc']], slug: 'heindall92/rosetta_multinorma',
    desc: 'Mapa de cumplimiento multinorma en español. Cada requisito apunta al control unificado que lo cubre, mide el cumplimiento por norma y ordena lo que falta por implantar.',
    dato: ['layers', '594 requisitos de 16 normas y leyes sobre 152 controles'],
    demo: 'https://heindall92.github.io/rosetta_multinorma/', ficha: 'https://yoandyramirez.com/proyectos/rosetta-multinorma/',
    en: { name: "Rosetta Multinorma", chips: ["GRC"], desc: "A multi-framework compliance map in Spanish. Each requirement points to the unified control that covers it; it measures compliance per standard and orders what is left to implement.", dato: "594 requirements from 16 standards on 152 controls" } },
  { id: 'ctem', name: 'CTEM-Nexus', shot: ['ctem-rutas-claro.webp', 'ctem-rutas-oscuro.webp'], chips: [['Exposición', 'acc']], slug: 'heindall92/ctem-nexus',
    desc: 'Gestión continua de la exposición. Prioriza vulnerabilidades por explotación real (EPSS, CISA KEV), dibuja las rutas de ataque hasta los activos críticos y genera el plan de remediación.',
    dato: ['waypoints', '11 importadores · 50.000 hallazgos fluidos en el navegador'],
    demo: 'https://heindall92.github.io/ctem-nexus/', ficha: 'https://yoandyramirez.com/proyectos/ctem-nexus/',
    en: { name: "CTEM-Nexus", chips: ["Exposure"], desc: "Continuous threat exposure management. It prioritises vulnerabilities by real exploitation (EPSS, CISA KEV), draws the attack paths to critical assets and builds the remediation plan.", dato: "11 importers · 50,000 findings in the browser" } },
  { id: 'valhalla', name: 'Valhalla SOC', shot: ['valhalla-overview.png', 'valhalla-overview.png'], chips: [['SOC', 'acc']], slug: 'heindall92/Proyecto-Master-Ciberseguridad-Evolve-Yoandy',
    desc: 'Centro de operaciones de seguridad de laboratorio: honeypot Cowrie, SIEM Wazuh y una interfaz propia de triaje con IA 100 % local (Ollama). Lo hicimos cinco personas; mía es la arquitectura, el desarrollo y la integración.',
    dato: ['graduation-cap', 'Proyecto de grupo del Máster · Matrícula de Honor'],
    ficha: 'https://yoandyramirez.com/proyectos/valhalla-soc/',
    en: { name: "Valhalla SOC", chips: ["SOC"], desc: "A lab security operations centre: Cowrie honeypot, Wazuh SIEM and a custom triage interface with 100% local AI (Ollama). Built by five people; I did the architecture, development and integration.", dato: "Master's group project · highest distinction" } },
  { id: 'argos', name: 'ARGOS', shot: ['argos-hoy-claro.webp', 'argos-hoy-oscuro.webp'], chips: [['GRC', 'acc']], slug: 'heindall92/argos-grc',
    desc: 'Laboratorio de práctica GRC al estilo de una máquina de hacking: casos con evidencias, flags, simulacros con reloj y repaso espaciado, con la fuente citada en cada corrección.',
    dato: ['eye', '190 preguntas · 15 máquinas · 13 simulacros'],
    demo: 'https://heindall92.github.io/argos-grc/', ficha: 'https://yoandyramirez.com/proyectos/argos/',
    en: { name: "ARGOS", chips: ["GRC"], desc: "A GRC practice lab built like a hacking box: cases with evidence, flags, timed exams and spaced repetition, with the source cited in every answer.", dato: "190 questions · 15 machines · 13 timed exams" } },
  { id: 'darkspear', name: 'dark_spear', shot: ['dark-spear-inicio-claro.webp', 'dark-spear-inicio-oscuro.webp'], chips: [['Ofensiva', 'acc'], ['En desarrollo', 'warn']], slug: 'heindall92/dark_spear',
    desc: 'Plataforma de auditoría autorizada por fases PTES, con el alcance bloqueado en el servidor, aprobación humana en las acciones peligrosas e informes con evidencia hasheada.',
    dato: ['crosshair', 'CVSS · CWE · MITRE ATT&CK'],
    demo: 'https://heindall92.github.io/dark_spear/', ficha: 'https://yoandyramirez.com/proyectos/dark-spear/',
    en: { name: "dark_spear", chips: ["Offensive", "In development"], desc: "An authorised audit platform following PTES phases, with scope locked on the server, human approval for dangerous actions and reports with hashed evidence.", dato: "CVSS · CWE · MITRE ATT&CK" } },
  { id: 'atlas', name: 'Atlas GRC', shot: ['atlas-inicio-claro.webp', 'atlas-inicio-oscuro.webp'], chips: [['GRC', 'acc'], ['Beta', 'warn']], slug: 'heindall92/atlas-grc',
    desc: 'Aprende la ISO/IEC 27001 desde cero con lecciones cortas, jefes por bloque y la empresa ficticia Albatrel, cuyo SGSI construyes paso a paso.',
    dato: ['book-open', '29 unidades · 93 controles · 281 preguntas'],
    demo: 'https://heindall92.github.io/atlas-grc/app/', ficha: 'https://yoandyramirez.com/proyectos/atlas-grc/',
    en: { name: "Atlas GRC", chips: ["GRC", "Beta"], desc: "Learn ISO/IEC 27001 from scratch with short lessons, a boss per block and Albatrel, a fictional company whose ISMS you build step by step.", dato: "29 units · 93 controls · 281 questions" } },
  /* Laboratorios prácticos (Megalodon va aparte, como proyecto estrella) */
  { id: 'bluejr', name: 'Blue-Jr', shot: ['bluejr-inicio-claro.webp', 'bluejr-inicio-oscuro.webp'], chips: [['SOC', 'acc']], slug: 'heindall92/Blue-Jr',
    desc: 'Una semana de turnos de nivel 1 en el SOC de una empresa ficticia: alertas con registros de Windows, cortafuegos, proxy o EDR mezclados con ruido, corrección al cerrar cada ticket e historial exportable.',
    dato: ['radar', '40 alertas · 5 turnos · MITRE ATT&CK'],
    demo: 'https://heindall92.github.io/Blue-Jr/',
    en: { name: "Blue-Jr", chips: ["SOC"], desc: "A week of tier-1 shifts in a fictional company's SOC: alerts with Windows, firewall, proxy and EDR logs mixed with noise, feedback when you close each ticket and an exportable record.", dato: "40 alerts · 5 shifts · MITRE ATT&CK" } },
  { id: 'riskmanager', name: 'RiskManager-Jr', shot: ['riskmanager-jr-inicio-claro.webp', 'riskmanager-jr-inicio-oscuro.webp'], chips: [['Auditoría de IA', 'acc']], slug: 'heindall92/RiskManager-Jr',
    desc: 'Auditas a Brisa, el asistente de IA de una agencia de viajes ficticia, y el CRM en la nube al que se conecta: alcance, pruebas de inyección y fugas, evidencias selladas, hallazgos, reprueba e informe.',
    dato: ['bot', '14 ejercicios · OWASP LLM · RIA · ISO/IEC 42001'],
    demo: 'https://riskmanager-jr.vercel.app/',
    en: { name: "RiskManager-Jr", chips: ["AI audit"], desc: "You audit Brisa, the AI assistant of a fictional travel agency, and the cloud CRM it connects to: scope, injection and leakage tests, sealed evidence, findings, retest and report.", dato: "14 exercises · OWASP LLM · AI Act · ISO/IEC 42001" } },
  { id: 'whitefox', name: 'WhiteFox', shot: ['whitefox-inicio-claro.webp', 'whitefox-inicio-oscuro.webp'], chips: [['Vulnerabilidades', 'acc']], slug: 'heindall92/WhiteFox',
    desc: 'Consola al estilo de Nessus sobre una red ficticia con fallos conocidos (MS17-010, Zerologon, Log4Shell): escanear con y sin credenciales, priorizar con CVSS, VPR, EPSS y KEV e informar a dirección. Sin afiliación con Tenable.',
    dato: ['target', '9 equipos · 32 ejercicios · manual de 12 capítulos'],
    demo: 'https://heindall92.github.io/WhiteFox/',
    en: { name: "WhiteFox", chips: ["Vulnerabilities"], desc: "A Nessus-style console over a fictional network with known flaws (MS17-010, Zerologon, Log4Shell): scan with and without credentials, prioritise with CVSS, VPR, EPSS and KEV and report to management. Not affiliated with Tenable.", dato: "9 hosts · 32 exercises · 12-chapter manual" } },
  { id: 'cbom', name: 'CBOM & PQC Lab', shot: ['cbom-pqc-inicio-claro.webp', 'cbom-pqc-inicio-oscuro.webp'], chips: [['Criptografía', 'acc'], ['Beta', 'warn']], slug: 'heindall92/cbom-pqc-lab',
    desc: 'Inventaria la criptografía de una entidad financiera a partir de certificados y configuraciones, mide su exposición post-cuántica con el teorema de Mosca y planifica la migración a los estándares NIST PQC.',
    dato: ['lock', 'FIPS 203/204/205 · DORA · CBOM CycloneDX 1.6'],
    demo: 'https://cbom-pqc-lab.vercel.app/',
    en: { name: "CBOM & PQC Lab", chips: ["Cryptography", "Beta"], desc: "Inventories a financial entity's cryptography from certificates and configs, measures its post-quantum exposure with Mosca's theorem and plans the move to NIST PQC standards.", dato: "FIPS 203/204/205 · DORA · CBOM CycloneDX 1.6" } },
  { id: 'astrolabio', name: 'Astrolabio', shot: ['astrolabio-inicio-claro.webp', 'astrolabio-inicio-oscuro.webp'], chips: [['Entrevistas', 'acc']], slug: 'heindall92/astrolabio',
    desc: 'Prepara la entrevista con el método STAR: escribes tus historias, el analizador las puntúa de 0 a 100 mientras escribes y luego las defiendes ante recruiters simulados que repreguntan.',
    dato: ['orbit', '13 rutas por rol, de Red Team a GRC · ES/EN'],
    demo: 'https://heindall92.github.io/astrolabio/',
    en: { name: "Astrolabio", chips: ["Interviews"], desc: "Interview prep with the STAR method: you write your stories, the analyser scores them from 0 to 100 as you type and then you defend them against simulated recruiters who ask follow-ups.", dato: "13 role paths, from Red Team to GRC · ES/EN" } },
  { id: 'ens', name: 'ENS Compliance Studio', shot: ['ens-studio-inicio-claro.webp', 'ens-studio-inicio-oscuro.webp'], chips: [['Cumplimiento ENS', 'acc']], slug: 'heindall92/grc_ens_compliance_studio',
    desc: 'Concilia la categorización del ENS, el análisis de riesgos MAGERIT y la Declaración de Aplicabilidad con los hallazgos de un pentest, y señala lo que no cuadra antes de la auditoría de certificación.',
    dato: ['shield-check', '73 medidas del Anexo II · 27 reglas de preauditoría'],
    demo: 'https://heindall92.github.io/grc_ens_compliance_studio/',
    en: { name: "ENS Compliance Studio", chips: ["ENS compliance"], desc: "Reconciles the ENS categorisation, the MAGERIT risk analysis and the Statement of Applicability with pentest findings, and flags what does not match before the certification audit.", dato: "73 Annex II measures · 27 pre-audit rules" } },
  { id: 'zap', name: 'ZAP Lab', shot: ['zap-lab-inicio-claro.webp', 'zap-lab-inicio-oscuro.webp'], chips: [['Pentesting web', 'acc']], slug: 'heindall92/zap-lab',
    desc: 'Aprende a auditar aplicaciones web con ZAP, de la instalación al Automation Framework en CI: teoría, documentación oficial, prácticas enlazadas con la OWASP WSTG y un laboratorio Docker que solo escucha en tu equipo.',
    dato: ['target', '12 sesiones · 68 pasos · 101 recursos · WSTG v4.2'],
    demo: 'https://zap-lab-heindall92.vercel.app/',
    en: { name: "ZAP Lab", chips: ["Web pentesting"], desc: "Learn to audit web applications with ZAP, from installation to the Automation Framework in CI: theory, official docs, practice tied to the OWASP WSTG and a Docker lab that only listens on your machine.", dato: "12 sessions · 68 steps · 101 resources · WSTG v4.2" } },
  { id: 'curl', name: 'Lab curl', shot: ['curl-lab-inicio-claro.webp', 'curl-lab-inicio-oscuro.webp'], chips: [['Pentesting web', 'acc']], slug: 'heindall92/curl-lab',
    desc: 'Aprende curl tecleándolo: escribes el comando, ves la petición que sale y a qué línea va cada pieza. Incluye retos para tu curl real y auditorías sobre el OWASP Top 10.',
    dato: ['terminal', '98 ejercicios · 16 retos · 100 tareas de auditoría'],
    demo: 'https://curl-lab-heindall92.vercel.app/',
    en: { name: "Lab curl", chips: ["Web pentesting"], desc: "Learn curl by typing it: you write the command, see the request it sends and which line each piece goes to. Includes challenges for your real curl and audits over the OWASP Top 10.", dato: "98 exercises · 16 challenges · 100 audit tasks" } },
  { id: 'xss', name: 'XSS Lab', shot: ['xss-lab-inicio-claro.webp', 'xss-lab-inicio-oscuro.webp'], chips: [['Pentesting web', 'acc']], slug: 'heindall92/xss-lab',
    desc: 'Aprende Cross-Site Scripting por contextos, como lo pide el eWPT: escribes el payload, un asistente te dice qué falta y qué estorba, y cada reto trae su defensa y su prueba de la OWASP WSTG. Todo simulado en una caja de arena sin red.',
    dato: ['bug', '10 sesiones · 70 ejercicios · 38 retos · 3 auditorías'],
    demo: 'https://xss-lab-heindall92.vercel.app/',
    en: { name: "XSS Lab", chips: ["Web pentesting"], desc: "Learn Cross-Site Scripting by context, as the eWPT expects: you write the payload, an assistant shows what is missing or in the way, and each challenge brings its fix and OWASP WSTG test. All simulated in an offline sandbox.", dato: "10 sessions · 70 exercises · 38 challenges · 3 audits" } },
  /* Comunidad */
  { id: 'nexus', name: 'Nexus GRC Lion', shot: ['nexus-lion-panel-claro.webp', 'nexus-lion-panel-oscuro.webp'], chips: [['GRC', 'acc'], ['Colaboración', 'neutro']], slug: 'Himardlg/lion-grc-nexus',
    desc: 'Evalúa varias normas a la vez (ENS, ISO/IEC 27001, NIS2, ISO/IEC 42001 y DORA). Lo dirige y desarrolla Himar De León González; yo colaboro en el diseño, la arquitectura y el catálogo de controles.',
    dato: ['users', 'Código abierto · GPL v2 · catálogo derivado de Rosetta'],
    en: { name: "Nexus GRC Lion", chips: ["GRC", "Collaboration"], desc: "Assesses several frameworks at once (ENS, ISO/IEC 27001, NIS2, ISO/IEC 42001 and DORA). Led and developed by Himar De León González; I contribute design, architecture and the control catalogue.", dato: "Open source · GPL v2 · catalogue from Rosetta" } },
  { id: 'charla', name: 'ARGOS en NicaHackFest 2026', shot: ['certificado-nicahackfest-2026.webp', 'certificado-nicahackfest-2026.webp'], fit: 'contain', chips: [['Charla', 'acc']], slug: 'NicaHackFest 2026 · comunidad NicaSecurity',
    desc: 'El 22 de noviembre de 2026 presenté ARGOS, practicar GRC como se practica el hacking, en el espacio NicaBuilds de la primera edición. La organización me entregó un certificado de reconocimiento.',
    dato: ['play', 'Grabación en YouTube · mi charla empieza en el minuto 7:22'],
    en: { name: "ARGOS at NicaHackFest 2026", chips: ["Talk"], desc: "On 22 November 2026 I presented ARGOS, practising GRC the way you practise hacking, in the NicaBuilds track of the first edition. The organisers gave me a certificate of recognition (talk in Spanish).", dato: "Recording on YouTube · my talk starts at 7:22" } },
];

/* Proyecto estrella: Megalodon, el repositorio con más estrellas y forks del perfil. Va primero y a ancho
 * completo, con la portada del laboratorio a la izquierda y lo que se practica a la derecha. Textos y cifras
 * sacados del README de heindall92/megalodon. */
export const DESTACADO = {
  id: 'megalodon-destacado', name: 'Megalodon', shot: ['megalodon-inicio-claro.webp', 'megalodon-inicio-oscuro.webp'],
  chips: [['Proyecto estrella', 'acc'], ['Redes', 'neutro'], ['SOC', 'neutro']], slug: 'heindall92/megalodon',
  desc: 'Laboratorio de Wireshark en el navegador para leer la red como un pentester: capturas sintéticas de un pentest de laboratorio, filtros que se validan mientras escribes y retos que se comprueban contra los paquetes.',
  puntos: [
    ['network', 'El saludo TCP, HTTP, DNS y lo que TLS deja ver'],
    ['bug', 'Escaneo SYN, fuerza bruta, SQLi y XSS en el tráfico'],
    ['key-round', 'Directorio Activo: Kerberos, SMB2 y NTLM'],
    ['radar', 'Caza en el SOC: ARP spoofing, C2 y exfiltración DNS'],
  ],
  cifras: [['8', 'módulos'], ['58', 'retos'], ['578', 'paquetes'], ['.pcapng', 'para tu Wireshark']],
  dato: ['lock', 'Un solo archivo HTML · sin servidor ni cuenta · 0 peticiones a terceros'],
  demo: 'https://heindall92.github.io/megalodon/',
  /* Versión para móvil: la misma maqueta que las demás tarjetas */
  movil: { id: 'megalodon', desc: 'Laboratorio de Wireshark en el navegador para leer la red como un pentester: capturas sintéticas, filtros que se validan mientras escribes y retos que se comprueban contra los paquetes.', dato: ['network', '8 módulos · 58 retos · 578 paquetes .pcapng'] },
  en: {
    name: 'Megalodon', chips: ['Flagship project', 'Networks', 'SOC'],
    desc: 'A Wireshark lab in the browser to read the network like a pentester: synthetic captures from a lab pentest, filters validated as you type and challenges checked against the packets.',
    puntos: ['The TCP handshake, HTTP, DNS and what TLS reveals', 'SYN scans, brute force, SQLi and XSS in the traffic', 'Active Directory: Kerberos, SMB2 and NTLM', 'SOC hunting: ARP spoofing, C2, DNS exfiltration'],
    cifras: ['modules', 'challenges', 'packets', 'for Wireshark'],
    dato: 'A single HTML file · no server or account · 0 third-party requests',
    movil: { desc: 'A Wireshark lab in the browser to read the network like a pentester: synthetic captures, filters validated as you type and challenges checked against the packets.', dato: '8 modules · 58 challenges · 578 .pcapng packets' },
  },
};

/* Textos de una tarjeta en el idioma pedido. El español manda; el inglés vive en `en` junto a cada proyecto. */
export function enIdioma(c, lang) {
  if (lang === 'es') return c;
  const e = c.en;
  const out = { ...c, name: e.name, desc: e.desc, chips: c.chips.map(([, tono], i) => [e.chips[i], tono]), dato: [c.dato[0], e.dato] };
  if (c.puntos) out.puntos = c.puntos.map(([ic], i) => [ic, e.puntos[i]]);
  if (c.cifras) out.cifras = c.cifras.map(([n], i) => [n, e.cifras[i]]);
  if (c.movil) out.movil = { ...c.movil, desc: e.movil.desc, dato: [c.movil.dato[0], e.movil.dato] };
  return out;
}
/* Tarjeta de móvil del proyecto estrella, ya con la forma de las demás */
export const tarjetaMovil = (c) => ({ ...c, id: c.movil.id, chips: c.chips.slice(0, 1), desc: c.movil.desc, dato: c.movil.dato });
