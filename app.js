import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// ---------- Conteúdo fixo do Perfil e da Experiência Industrial ----------
const PROFILE_DATA = {
  eyebrow: 'PERFIL & SOBRE MIM',
  titulo: 'Arthur <span>Lima</span>',
  imagem: 'assets/arthur-lima.jpg',
  resumo:
    'Estudante de <strong>Análise e Desenvolvimento de Sistemas na FATEC Guarulhos</strong> (2025–2027) e técnico em <strong>Automação Industrial pelo IFSP</strong> (2023–2024). Conecto vivência em processos industriais à tecnologia, análise de dados e melhoria contínua.',
  objetivo:
    'Em busca de estágio ou vaga júnior em TI (exceto help desk), com foco em governança de TI, mapeamento de processos, controles internos, gestão de mudanças e análise de indicadores.',
  tags: ['SQL', 'Excel / VBA', 'Java', 'C#', 'C', 'Git / GitHub', 'Scrum', 'UML', '5S / 5W2H'],
  url: 'https://www.linkedin.com/in/arthur-lima-b64a532a5/',
  labelBotao: 'Vamos conversar ↗'
};

const MACHINE_DATA = {
  eyebrow: 'EXPERIÊNCIA INDUSTRIAL & AUTOMAÇÃO',
  titulo: 'Operador de <span>Montagem Jr.</span>',
  empresa: 'Garrett · Manufatura automotiva (2024 — atual)',
  descricao:
    'Atuação direta em ambiente industrial automotivo com foco rigoroso em padronização de processos, conformidade e controle de qualidade.',
  detalhes: [
    ['Ferramentas', '5S e 5W2H aplicados ao mapeamento de rotinas e eliminação de gargalos'],
    ['Indicadores', 'Acompanhamento de metas, normas internas e KPIs de produção'],
    ['Formação base', 'Técnico em Automação Industrial — IFSP (2023–2024)'],
    ['Gestão Ágil', 'Projeto acadêmico Scrum na FATEC em equipe de 11 integrantes (2025)']
  ],
  tags: ['5S', '5W2H', 'Qualidade', 'Padronização', 'Automação', 'KPIs']
};

const DEFAULT_PROJECTS = {
  web: [
    {
      id: 'site-by-lari',
      titulo: 'Site by Lari',
      descricao:
        'Portfólio web para filmmaker com galerias de fotos e vídeos, coleções públicas e acesso protegido para clientes.',
      imagem: 'assets/lari-facioli.jpg',
      detalhes: [
        ['Linguagens', 'Java 17, HTML, CSS e JavaScript'],
        ['Aplicação', 'Spring Boot, Thymeleaf e Docker'],
        ['Dados', 'MySQL com Spring Data JPA e mídia via Google Drive API']
      ],
      tags: ['Java', 'Spring Boot', 'MySQL', 'Google Drive API'],
      url: 'https://sitebylari.onrender.com/',
      labelBotao: 'Ver site ↗'
    },
    {
      id: 'casamento-arthur-alicia',
      titulo: 'Casamento Arthur & Alícia',
      descricao:
        'Site comemorativo com informações da celebração, lista de presentes e confirmação de presença.',
      imagem: 'assets/casal-arthur-alicia.jpg',
      detalhes: [
        ['Linguagens', 'HTML, CSS e JavaScript'],
        ['Projeto', 'Interface web responsiva com interações no navegador']
      ],
      tags: ['HTML', 'CSS', 'JavaScript'],
      url: 'https://github.com/Arthur-jonathan/casamento_Alicia-Arthur.com',
      labelBotao: 'Ver repositório ↗'
    }
  ],
  mobile: [
    {
      id: 'ecoscan',
      titulo: 'EcoScan',
      descricao:
        'Aplicativo Android com leitura de código de barras e avaliação de impacto ambiental e saúde.',
      imagem: 'assets/mobile/ecoscan.png',
      detalhes: [
        ['Plataforma', 'Android Studio (Java)'],
        ['Banco', 'SQLite local']
      ],
      tags: ['Android', 'Java', 'SQLite'],
      url: 'https://github.com/Arthur-jonathan',
      labelBotao: 'Ver no GitHub ↗'
    }
  ],
  diplomas: [
    {
      id: 'diploma-ifsp-automacao',
      titulo: 'Técnico em Automação Industrial',
      descricao: 'Formação técnica concluída no Instituto Federal de São Paulo (IFSP).',
      imagem: 'assets/diplomas/ifsp-automacao.png',
      detalhes: [
        ['Instituição', 'IFSP'],
        ['Período', '2023 — 2024'],
        ['Situação', 'Concluído']
      ],
      tags: ['IFSP', 'Automação', 'CLP'],
      url: '',
      labelBotao: 'Abrir diploma ↗'
    },
    {
      id: 'diploma-fatec-ads',
      titulo: 'Análise e Desenvolvimento de Sistemas',
      descricao: 'Graduação tecnológica em andamento na FATEC Guarulhos.',
      imagem: 'assets/diplomas/fatec-ads.png',
      detalhes: [
        ['Instituição', 'FATEC Guarulhos'],
        ['Período', '2025 — 2027'],
        ['Situação', 'Em andamento']
      ],
      tags: ['FATEC', 'ADS', 'SQL'],
      url: '',
      labelBotao: 'Abrir comprovante ↗'
    }
  ],
  certificados: [
    {
      id: 'cert-scrum-fatec',
      titulo: 'Gestão Ágil de Projetos (Scrum)',
      descricao: 'Aplicação prática do framework Scrum em equipe multidisciplinar na FATEC.',
      imagem: 'assets/certificados/scrum-fatec.png',
      detalhes: [
        ['Instituição', 'FATEC Guarulhos'],
        ['Ano', '2025']
      ],
      tags: ['Scrum', 'Ágil', 'Processos'],
      url: '',
      labelBotao: 'Ver certificado ↗'
    }
  ]
};

const DESK_TOP_Y = 1.16;
const GALLERY_CATEGORIES = ['web', 'mobile', 'diplomas', 'certificados'];

const STATION_META = {
  perfil: { label: 'Perfil & Sobre mim', anchor: new THREE.Vector3(-3.05, 2.75, -2.35) },
  web: { label: 'Projetos Web', anchor: new THREE.Vector3(-0.35, 3.0, -2.65) },
  mobile: { label: 'Projetos Mobile', anchor: new THREE.Vector3(1.78, 2.6, -2.35) },
  maquina: { label: 'Experiência Industrial', anchor: new THREE.Vector3(2.95, 2.86, 0.58) },
  diplomas: { label: 'Diplomas', anchor: new THREE.Vector3(-4.52, 3.32, -1.45) },
  certificados: { label: 'Certificados', anchor: new THREE.Vector3(3.0, 3.16, -3.5) }
};

const CAMERA_PRESETS = {
  overview: { pos: new THREE.Vector3(1.1, 5.25, 8.8), target: new THREE.Vector3(-0.2, 1.68, -0.85) },
  perfil: { pos: new THREE.Vector3(-1.35, 2.18, 0.15), target: new THREE.Vector3(-3.05, 1.88, -2.35) },
  web: { pos: new THREE.Vector3(-0.35, 2.22, 0.35), target: new THREE.Vector3(-0.35, 1.98, -2.65) },
  mobile: { pos: new THREE.Vector3(0.82, 2.12, -0.25), target: new THREE.Vector3(1.78, 1.82, -2.35) },
  maquina: { pos: new THREE.Vector3(-0.15, 2.72, 1.85), target: new THREE.Vector3(2.95, 1.78, 0.58) },
  diplomas: { pos: new THREE.Vector3(-1.45, 2.48, -1.15), target: new THREE.Vector3(-4.55, 2.48, -1.45) },
  certificados: { pos: new THREE.Vector3(2.75, 2.45, -0.85), target: new THREE.Vector3(3.0, 2.38, -3.54) }
};

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let projectsData = DEFAULT_PROJECTS;
const activeIndex = { web: 0, mobile: 0, diplomas: 0, certificados: 0 };
let activeStation = 'overview';
let hoveredStation = null;
let cameraGoal = null;
let lampOn = true;

// ---------- DOM ----------
const container = document.getElementById('scene-container');
const labelsLayer = document.getElementById('labels-layer');
const drawer = document.getElementById('detail-drawer');
const drawerEyebrow = document.getElementById('drawer-eyebrow');
const drawerBody = document.getElementById('drawer-body');
const drawerClose = document.getElementById('drawer-close');
const btnHome = document.getElementById('btn-home');
const btnLamp = document.getElementById('btn-lamp');
const fallbackBanner = document.getElementById('fallback-banner');
const dockButtons = Array.from(document.querySelectorAll('.dock-btn'));

// ---------- Inicialização Three.js ----------
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
} catch {
  showBanner('WebGL indisponível neste navegador. Atualize o navegador para visualizar a sala 3D.');
  throw new Error('WebGL indisponível');
}

const MAX_ANISOTROPY = renderer.capabilities.getMaxAnisotropy();
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.32;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
container.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color('#1b2438');
scene.fog = new THREE.Fog('#1b2438', 22, 46);

const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 80);
camera.position.copy(getResponsivePreset('overview').pos);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.minDistance = 2.0;
controls.maxDistance = 19.5;
controls.maxPolarAngle = Math.PI * 0.47;
controls.minPolarAngle = Math.PI * 0.12;
controls.target.copy(CAMERA_PRESETS.overview.target);
controls.addEventListener('start', () => {
  cameraGoal = null;
});

// ---------- Iluminação clara e equilibrada da sala de estudo ----------
scene.add(new THREE.AmbientLight(0xdce6ff, 0.55));
scene.add(new THREE.HemisphereLight(0xf2f6ff, 0x3b4760, 1.15));

// Luz principal de teto (suave e clara)
const keyLight = new THREE.DirectionalLight(0xfff9ee, 1.65);
keyLight.position.set(3.8, 10.5, 6.8);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(2048, 2048);
keyLight.shadow.camera.near = 1;
keyLight.shadow.camera.far = 28;
keyLight.shadow.camera.left = -7.5;
keyLight.shadow.camera.right = 7.5;
keyLight.shadow.camera.top = 7.5;
keyLight.shadow.camera.bottom = -7.5;
keyLight.shadow.bias = -0.0004;
scene.add(keyLight);

// Luz natural azulada vinda da janela esquerda
const windowFillLight = new THREE.DirectionalLight(0xc2dcff, 0.9);
windowFillLight.position.set(-7.5, 5.2, 3.2);
scene.add(windowFillLight);

// Ponto de luz central no teto do quarto
const ceilingLight = new THREE.PointLight(0xf6f8ff, 1.9, 17, 1.15);
ceilingLight.position.set(0, 4.35, -0.35);
scene.add(ceilingLight);

// Luminária articulada quente na escrivaninha
const deskLampLight = new THREE.PointLight(0xffd699, 2.7, 9.0, 1.25);
deskLampLight.position.set(-1.95, DESK_TOP_Y + 0.95, -2.55);
deskLampLight.castShadow = true;
deskLampLight.shadow.mapSize.set(512, 512);
scene.add(deskLampLight);

// LED traseiro e iluminação das estações
const ledBackLight = new THREE.PointLight(0xc1f17b, 1.0, 6.5, 1.5);
ledBackLight.position.set(-0.25, DESK_TOP_Y + 0.8, -3.1);
scene.add(ledBackLight);

const benchLight = new THREE.PointLight(0xeef6ff, 1.35, 7.5, 1.35);
benchLight.position.set(2.8, DESK_TOP_Y + 1.6, 0.55);
scene.add(benchLight);

const diplomaSpot = new THREE.PointLight(0xfff4df, 1.35, 5.5, 1.3);
diplomaSpot.position.set(-3.55, 3.25, -1.45);
scene.add(diplomaSpot);

const certSpot = new THREE.PointLight(0xfff4df, 1.35, 5.5, 1.3);
certSpot.position.set(3.0, 3.1, -2.65);
scene.add(certSpot);

// ---------- Texturas procedurais mais claras e nítidas ----------
function configureSharpTexture(tex) {
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = MAX_ANISOTROPY;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

function createWoodTexture({ base = '#8c6547', grain = '#63432b', planks = false, repeatX = 1, repeatY = 1 }) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 150; i++) {
    ctx.strokeStyle = i % 3 === 0 ? 'rgba(255,235,210,0.08)' : grain;
    ctx.globalAlpha = 0.2 + (i % 5) * 0.04;
    ctx.lineWidth = 1 + (i % 3);
    const y = (i * 19) % 512;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(170, y + Math.sin(i) * 7, 340, y - Math.cos(i) * 7, 512, y);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  if (planks) {
    const rows = 8;
    const rowH = 512 / rows;
    ctx.strokeStyle = 'rgba(28, 18, 12, 0.42)';
    ctx.lineWidth = 2.5;
    for (let r = 0; r < rows; r++) {
      const y = r * rowH;
      ctx.fillStyle = r % 2 === 0 ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.035)';
      ctx.fillRect(0, y, 512, rowH);
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();

      const jointX = ((r * 173 + 90) % 420) + 45;
      ctx.beginPath();
      ctx.moveTo(jointX, y);
      ctx.lineTo(jointX, y + rowH);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  return configureSharpTexture(tex);
}

function createRugTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#27354d';
  ctx.fillRect(0, 0, 512, 512);

  ctx.fillStyle = 'rgba(255,255,255,0.04)';
  for (let y = 0; y < 512; y += 6) ctx.fillRect(0, y, 512, 2);
  for (let x = 0; x < 512; x += 8) ctx.fillRect(x, 0, 2, 512);

  ctx.strokeStyle = 'rgba(193, 241, 123, 0.48)';
  ctx.lineWidth = 6;
  ctx.strokeRect(24, 24, 464, 464);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
  ctx.lineWidth = 2;
  ctx.strokeRect(42, 42, 428, 428);

  return configureSharpTexture(new THREE.CanvasTexture(c));
}

function createWindowSkyTexture() {
  const c = document.createElement('canvas');
  c.width = 768;
  c.height = 768;
  const ctx = c.getContext('2d');
  const sky = ctx.createLinearGradient(0, 0, 0, 768);
  sky.addColorStop(0, '#1f3b6e');
  sky.addColorStop(0.55, '#3b619e');
  sky.addColorStop(1, '#7195c9');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 768, 768);

  // Nuvens suaves ao entardecer
  ctx.fillStyle = 'rgba(240, 246, 255, 0.25)';
  [
    [160, 180, 120, 32],
    [520, 240, 145, 36],
    [340, 340, 110, 26]
  ].forEach(([cx, cy, rx, ry]) => {
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  });

  // Silhueta urbana limpa ao fundo
  const buildings = [
    [0, 520, 108, 250], [102, 470, 94, 300], [192, 540, 84, 230],
    [270, 445, 112, 325], [376, 510, 98, 260], [468, 465, 124, 305],
    [585, 525, 92, 245], [670, 485, 105, 285]
  ];
  buildings.forEach(([x, y, w, h], idx) => {
    ctx.fillStyle = idx % 2 === 0 ? '#182742' : '#1e3052';
    ctx.fillRect(x, y, w, h);
    for (let wy = y + 20; wy < 745; wy += 32) {
      for (let wx = x + 14; wx < x + w - 16; wx += 26) {
        if ((wx + wy + idx) % 3 === 0) {
          ctx.fillStyle = (wx + wy) % 2 === 0 ? 'rgba(255, 224, 155, 0.7)' : 'rgba(215, 248, 170, 0.45)';
          ctx.fillRect(wx, wy, 10, 14);
        }
      }
    }
  });

  return configureSharpTexture(new THREE.CanvasTexture(c));
}

function createBadgeTexture(text) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#182133';
  ctx.fillRect(0, 0, 512, 512);
  ctx.strokeStyle = '#c1f17b';
  ctx.lineWidth = 18;
  ctx.strokeRect(14, 14, 484, 484);
  ctx.fillStyle = '#f7f6f2';
  ctx.font = '800 256px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 224, 272);
  ctx.fillStyle = '#c1f17b';
  ctx.beginPath();
  ctx.arc(388, 334, 32, 0, Math.PI * 2);
  ctx.fill();
  return configureSharpTexture(new THREE.CanvasTexture(c));
}

function createBibleSpineTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 160;
  const ctx = c.getContext('2d');
  // Couro escuro discreto
  ctx.fillStyle = '#241c1a';
  ctx.fillRect(0, 0, 512, 160);

  // Frisos dourados sutis nas extremidades
  ctx.fillStyle = 'rgba(212, 178, 106, 0.72)';
  ctx.fillRect(46, 12, 7, 136);
  ctx.fillRect(62, 12, 3, 136);
  ctx.fillRect(458, 12, 7, 136);
  ctx.fillRect(446, 12, 3, 136);

  // Pequena cruz dourada discreta no centro da lombada
  ctx.fillStyle = 'rgba(222, 188, 114, 0.85)';
  ctx.fillRect(210, 76, 62, 7);
  ctx.fillRect(232, 56, 7, 47);

  // Escrita sutil "BÍBLIA"
  ctx.fillStyle = 'rgba(222, 188, 114, 0.78)';
  ctx.font = '600 28px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('BÍBLIA', 292, 81);

  return configureSharpTexture(new THREE.CanvasTexture(c));
}

function createBinderSpineTexture(label) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#202b42';
  ctx.fillRect(0, 0, 256, 512);
  ctx.fillStyle = '#c1f17b';
  ctx.fillRect(0, 56, 256, 18);
  ctx.fillRect(0, 444, 256, 12);

  ctx.save();
  ctx.translate(128, 256);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = '#f5f6fa';
  ctx.font = '700 32px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 0, 0);
  ctx.restore();

  return configureSharpTexture(new THREE.CanvasTexture(c));
}

// ---------- Utilitário de telas dinâmicas de alta nitidez ----------
function createDynamicScreen(canvasW, canvasH) {
  const canvas = document.createElement('canvas');
  canvas.width = canvasW;
  canvas.height = canvasH;
  const ctx = canvas.getContext('2d');
  const texture = configureSharpTexture(new THREE.CanvasTexture(canvas));
  return { canvas, ctx, texture, token: 0 };
}

function wrapCanvasText(ctx, text, maxWidth) {
  const words = String(text || '').split(/\s+/);
  const lines = [];
  let line = '';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawFallbackCard(screen, title, subtitle, tags = [], style = 'dark') {
  const { canvas, ctx, texture } = screen;
  const w = canvas.width;
  const h = canvas.height;
  const isDoc = style === 'diploma' || style === 'certificado';

  if (isDoc) {
    // Visual de documento claro e super nítido para diplomas e certificados
    ctx.fillStyle = style === 'diploma' ? '#f7f4ec' : '#eef3fa';
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = style === 'diploma' ? '#24324d' : '#1f3556';
    ctx.lineWidth = Math.round(w * 0.014);
    ctx.strokeRect(w * 0.045, h * 0.055, w * 0.91, h * 0.89);

    ctx.strokeStyle = style === 'diploma' ? '#b8944a' : '#7cb342';
    ctx.lineWidth = Math.round(w * 0.005);
    ctx.strokeRect(w * 0.068, h * 0.085, w * 0.864, h * 0.83);

    // Selo superior
    ctx.fillStyle = style === 'diploma' ? '#b8944a' : '#2d4770';
    ctx.font = `700 ${Math.round(w * 0.028)}px monospace`;
    ctx.textAlign = 'center';
    ctx.fillText(subtitle.toUpperCase(), w / 2, h * 0.24);

    // Título com quebra de linha nítida
    ctx.fillStyle = '#151e30';
    const titleSize = Math.round(w * 0.056);
    ctx.font = `800 ${titleSize}px Georgia, "Segoe UI", serif`;
    const lines = wrapCanvasText(ctx, title, w * 0.74);
    const startY = h * 0.44 - ((lines.length - 1) * titleSize * 0.55);
    lines.forEach((ln, idx) => {
      ctx.fillText(ln, w / 2, startY + idx * titleSize * 1.2);
    });

    // Nome do titular
    ctx.fillStyle = '#3c4a66';
    ctx.font = `600 ${Math.round(w * 0.032)}px "Segoe UI", Arial, sans-serif`;
    ctx.fillText('Arthur Lima', w / 2, h * 0.69);

    // Selo / Tags na base
    if (tags.length) {
      ctx.fillStyle = '#5a6882';
      ctx.font = `700 ${Math.round(w * 0.024)}px monospace`;
      ctx.fillText(tags.slice(0, 4).join('  ·  '), w / 2, h * 0.8);
    }

    // Selo circular dourado/verde no canto
    ctx.fillStyle = style === 'diploma' ? '#c9a24b' : '#96c951';
    ctx.beginPath();
    ctx.arc(w * 0.84, h * 0.77, w * 0.045, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = Math.round(w * 0.004);
    ctx.beginPath();
    ctx.arc(w * 0.84, h * 0.77, w * 0.034, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#182236';
    ctx.fillRect(0, 0, w, h);

    const grad = ctx.createRadialGradient(w * 0.78, h * 0.2, 20, w * 0.5, h * 0.5, w * 0.85);
    grad.addColorStop(0, 'rgba(193, 241, 123, 0.25)');
    grad.addColorStop(1, 'rgba(24, 34, 54, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(193, 241, 123, 0.5)';
    ctx.lineWidth = Math.max(4, Math.round(w * 0.007));
    ctx.strokeRect(w * 0.05, h * 0.05, w * 0.9, h * 0.9);

    ctx.fillStyle = '#c1f17b';
    ctx.font = `700 ${Math.round(w * 0.042)}px monospace`;
    ctx.textAlign = 'center';
    ctx.fillText(subtitle.toUpperCase(), w / 2, h * 0.34);

    ctx.fillStyle = '#f7f6f2';
    const titleSize = Math.round(w * 0.075);
    ctx.font = `800 ${titleSize}px "Segoe UI", Arial, sans-serif`;
    const lines = wrapCanvasText(ctx, title, w * 0.8);
    lines.forEach((ln, idx) => {
      ctx.fillText(ln, w / 2, h * 0.48 + idx * titleSize * 1.18);
    });

    if (tags.length) {
      ctx.fillStyle = '#cfd6e3';
      ctx.font = `600 ${Math.round(w * 0.034)}px monospace`;
      ctx.fillText(tags.slice(0, 3).join(' · '), w / 2, h * 0.72);
    }
  }

  texture.needsUpdate = true;
}

function loadImageIntoScreen(screen, url, title, subtitle, tags = [], options = {}) {
  const { focusY = 0.5, style = 'dark', fit = 'cover' } = options;
  const currentToken = ++screen.token;
  drawFallbackCard(screen, title, subtitle, tags, style);
  if (!url) return;

  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    if (screen.token !== currentToken) return;
    const { canvas, ctx, texture } = screen;
    const cw = canvas.width;
    const ch = canvas.height;
    const imgRatio = img.width / img.height;
    const canvasRatio = cw / ch;

    ctx.fillStyle = style === 'diploma' ? '#f7f4ec' : '#141c2d';
    ctx.fillRect(0, 0, cw, ch);

    if (fit === 'contain') {
      let dw = cw, dh = ch, dx = 0, dy = 0;
      if (imgRatio > canvasRatio) {
        dh = cw / imgRatio;
        dy = (ch - dh) * 0.5;
      } else {
        dw = ch * imgRatio;
        dx = (cw - dw) * 0.5;
      }
      ctx.drawImage(img, dx, dy, dw, dh);
    } else {
      let sx = 0, sy = 0, sw = img.width, sh = img.height;
      if (imgRatio > canvasRatio) {
        sw = img.height * canvasRatio;
        sx = (img.width - sw) * 0.5;
      } else {
        sh = img.width / canvasRatio;
        sy = (img.height - sh) * focusY;
      }
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, cw, ch);
    }

    // Faixa legível na base
    const barTop = ch * 0.72;
    const overlay = ctx.createLinearGradient(0, barTop, 0, ch);
    overlay.addColorStop(0, 'rgba(12, 18, 30, 0)');
    overlay.addColorStop(0.45, 'rgba(12, 18, 30, 0.78)');
    overlay.addColorStop(1, 'rgba(12, 18, 30, 0.94)');
    ctx.fillStyle = overlay;
    ctx.fillRect(0, barTop, cw, ch - barTop);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#c1f17b';
    ctx.font = `700 ${Math.round(cw * 0.028)}px monospace`;
    ctx.fillText(subtitle.toUpperCase(), cw * 0.05, ch * 0.84);

    ctx.fillStyle = '#ffffff';
    ctx.font = `800 ${Math.round(cw * 0.048)}px "Segoe UI", Arial, sans-serif`;
    ctx.fillText(title, cw * 0.05, ch * 0.93, cw * 0.9);

    texture.needsUpdate = true;
  };
  img.onerror = () => {
    if (screen.token !== currentToken) return;
    drawFallbackCard(screen, title, subtitle, tags, style);
  };
  img.src = url;
}

// ---------- Materiais compartilhados (mais claros e definidos) ----------
const matFloor = new THREE.MeshStandardMaterial({
  map: createWoodTexture({ base: '#7d5d43', grain: '#593e29', planks: true, repeatX: 3, repeatY: 3 }),
  roughness: 0.68,
  metalness: 0.04
});
const matDeskWood = new THREE.MeshStandardMaterial({
  map: createWoodTexture({ base: '#997151', grain: '#6e4d34', planks: false, repeatX: 2, repeatY: 1 }),
  roughness: 0.52,
  metalness: 0.05
});
const matSlatWood = new THREE.MeshStandardMaterial({
  map: createWoodTexture({ base: '#a67b58', grain: '#785438', planks: false, repeatX: 1, repeatY: 2 }),
  roughness: 0.58,
  metalness: 0.04
});
const matWall = new THREE.MeshStandardMaterial({ color: '#2c374e', roughness: 0.85, metalness: 0.04 });
const matWallOuter = new THREE.MeshStandardMaterial({ color: '#1b2438', roughness: 0.78, metalness: 0.1 });
const matTrim = new THREE.MeshStandardMaterial({ color: '#1b2334', roughness: 0.52, metalness: 0.32 });
const matDark = new THREE.MeshStandardMaterial({ color: '#212a3d', roughness: 0.46, metalness: 0.38 });
const matMatteBlack = new THREE.MeshStandardMaterial({ color: '#263044', roughness: 0.66, metalness: 0.22 });
const matMetal = new THREE.MeshStandardMaterial({ color: '#7e8ba3', roughness: 0.32, metalness: 0.72 });
const matSteel = new THREE.MeshStandardMaterial({ color: '#c4cede', roughness: 0.28, metalness: 0.75 });
const matGold = new THREE.MeshStandardMaterial({ color: '#d4af5a', roughness: 0.32, metalness: 0.75 });
const matGlass = new THREE.MeshStandardMaterial({
  color: '#4e6794',
  roughness: 0.12,
  metalness: 0.12,
  transparent: true,
  opacity: 0.38
});
const matPlantLeaf = new THREE.MeshStandardMaterial({ color: '#4f915a', roughness: 0.62 });
const matPlantPot = new THREE.MeshStandardMaterial({ color: '#e5dfd3', roughness: 0.72 });
const matWarmBulb = new THREE.MeshStandardMaterial({
  color: '#fff0cc',
  emissive: '#ffca7a',
  emissiveIntensity: 2.1,
  roughness: 0.2
});
const matLedStrip = new THREE.MeshStandardMaterial({
  color: '#c1f17b',
  emissive: '#c1f17b',
  emissiveIntensity: 1.25,
  roughness: 0.2
});

// ---------- 1. Arquitetura da Sala de Estudo ----------
const roomGroup = new THREE.Group();
scene.add(roomGroup);

// Piso
const floorBase = new THREE.Mesh(new THREE.BoxGeometry(9.8, 0.26, 7.8), [
  matWallOuter, matWallOuter, matFloor, matWallOuter, matWallOuter, matWallOuter
]);
floorBase.position.set(0.05, -0.13, 0);
floorBase.receiveShadow = true;
roomGroup.add(floorBase);

// Parede de fundo (z = -3.72)
const backWall = new THREE.Mesh(new THREE.BoxGeometry(9.8, 4.7, 0.24), [
  matWallOuter, matWallOuter, matWallOuter, matWallOuter, matWall, matWallOuter
]);
backWall.position.set(0.05, 2.35, -3.72);
backWall.receiveShadow = true;
backWall.castShadow = true;
roomGroup.add(backWall);

// Parede esquerda (x = -4.72)
const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.24, 4.7, 7.8), [
  matWall, matWallOuter, matWallOuter, matWallOuter, matWallOuter, matWallOuter
]);
leftWall.position.set(-4.72, 2.35, 0);
leftWall.receiveShadow = true;
leftWall.castShadow = true;
roomGroup.add(leftWall);

// Rodapés
const baseboardBack = new THREE.Mesh(new THREE.BoxGeometry(9.4, 0.16, 0.05), matTrim);
baseboardBack.position.set(0.1, 0.08, -3.575);
roomGroup.add(baseboardBack);

const baseboardLeft = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.16, 7.4), matTrim);
baseboardLeft.position.set(-4.575, 0.08, 0.05);
roomGroup.add(baseboardLeft);

// Tapete
const rug = new THREE.Mesh(
  new THREE.BoxGeometry(4.4, 0.025, 3.2),
  new THREE.MeshStandardMaterial({ map: createRugTexture(), roughness: 0.9 })
);
rug.position.set(-0.35, 0.012, 0.15);
rug.receiveShadow = true;
roomGroup.add(rug);

// Painel ripado atrás do setup
const feltBack = new THREE.Mesh(new THREE.BoxGeometry(3.85, 2.95, 0.03), matTrim);
feltBack.position.set(-0.28, 2.52, -3.58);
roomGroup.add(feltBack);

for (let i = 0; i < 21; i++) {
  const slat = new THREE.Mesh(new THREE.BoxGeometry(0.11, 2.92, 0.05), matSlatWood);
  slat.position.set(-2.08 + i * 0.18, 2.52, -3.55);
  slat.castShadow = true;
  slat.receiveShadow = true;
  roomGroup.add(slat);
}

// Janela clara na parede esquerda (parte frontal, livre do Mural de Diplomas)
{
  const winGroup = new THREE.Group();
  winGroup.position.set(-4.58, 2.55, 1.45);
  winGroup.rotation.y = Math.PI / 2;

  const skyPane = new THREE.Mesh(
    new THREE.PlaneGeometry(2.05, 1.85),
    new THREE.MeshBasicMaterial({ map: createWindowSkyTexture() })
  );
  skyPane.position.z = 0.015;
  winGroup.add(skyPane);

  const frameTop = new THREE.Mesh(new THREE.BoxGeometry(2.25, 0.1, 0.14), matTrim);
  frameTop.position.set(0, 0.95, 0.04);
  winGroup.add(frameTop);

  const frameBot = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.1, 0.24), matDeskWood);
  frameBot.position.set(0, -0.95, 0.08);
  frameBot.castShadow = true;
  winGroup.add(frameBot);

  [-1.07, 1.07].forEach((fx) => {
    const side = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.98, 0.14), matTrim);
    side.position.set(fx, 0, 0.04);
    winGroup.add(side);
  });

  const mullionV = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.86, 0.08), matTrim);
  mullionV.position.set(0, 0, 0.04);
  winGroup.add(mullionV);
  const mullionH = new THREE.Mesh(new THREE.BoxGeometry(2.06, 0.05, 0.08), matTrim);
  mullionH.position.set(0, 0.15, 0.04);
  winGroup.add(mullionH);

  // Suculenta no peitoril
  const miniPot = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.08, 0.16, 12), matPlantPot);
  miniPot.position.set(-0.62, -0.82, 0.12);
  winGroup.add(miniPot);
  for (let i = 0; i < 5; i++) {
    const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.16, 6), matPlantLeaf);
    leaf.position.set(-0.62 + Math.cos(i * 1.25) * 0.04, -0.68, 0.12 + Math.sin(i * 1.25) * 0.04);
    leaf.rotation.z = Math.cos(i * 1.25) * 0.35;
    winGroup.add(leaf);
  }

  roomGroup.add(winGroup);
}

// Prateleiras suspensas na parede de fundo
function addShelf(x, y, width) {
  const shelf = new THREE.Mesh(new THREE.BoxGeometry(width, 0.07, 0.44), matDeskWood);
  shelf.position.set(x, y, -3.38);
  shelf.castShadow = true;
  shelf.receiveShadow = true;
  roomGroup.add(shelf);

  [-width * 0.38, width * 0.38].forEach((bx) => {
    const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.16, 0.32), matTrim);
    bracket.position.set(x + bx, y - 0.11, -3.42);
    roomGroup.add(bracket);
  });
}

// Prateleira central (livros + Bíblia discreta + planta)
addShelf(-0.28, 3.48, 3.3);
// Prateleira superior direita (acima do Expositor de Certificados)
addShelf(3.0, 3.48, 2.2);

// Livros verticais na prateleira central
const bookColors = ['#456791', '#c1f17b', '#334666', '#b8625c', '#537a6f', '#d9aa78', '#3c4a66'];
let bookCursor = -1.72;
for (let i = 0; i < 9; i++) {
  const bw = 0.075 + (i % 3) * 0.018;
  const bh = 0.33 + (i % 4) * 0.05;
  const book = new THREE.Mesh(
    new THREE.BoxGeometry(bw, bh, 0.26),
    new THREE.MeshStandardMaterial({ color: bookColors[i % bookColors.length], roughness: 0.7 })
  );
  book.position.set(bookCursor + bw / 2, 3.515 + bh / 2, -3.38);
  book.castShadow = true;
  roomGroup.add(book);
  bookCursor += bw + 0.016;
}

// Pilha horizontal de livros + BÍBLIA discreta no topo da pilha
{
  const stackX = -0.25;
  const stackZ = -3.36;
  const shelfTopY = 3.515;

  // Livro base 1 da pilha
  const baseBook1 = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.068, 0.3),
    new THREE.MeshStandardMaterial({ color: '#394b6b', roughness: 0.72 })
  );
  baseBook1.position.set(stackX, shelfTopY + 0.034, stackZ);
  baseBook1.rotation.y = 0.04;
  baseBook1.castShadow = true;
  roomGroup.add(baseBook1);

  // Livro base 2 da pilha
  const baseBook2 = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.058, 0.28),
    new THREE.MeshStandardMaterial({ color: '#58756a', roughness: 0.72 })
  );
  baseBook2.position.set(stackX + 0.01, shelfTopY + 0.068 + 0.029, stackZ);
  baseBook2.rotation.y = -0.05;
  baseBook2.castShadow = true;
  roomGroup.add(baseBook2);

  // Bíblia discreta no topo da pilha (couro escuro fosco, páginas creme, lombada com cruz dourada sutil + fitilho)
  const bibleGroup = new THREE.Group();
  bibleGroup.position.set(stackX - 0.01, shelfTopY + 0.068 + 0.058 + 0.045, stackZ + 0.01);
  bibleGroup.rotation.y = 0.03;

  const matLeather = new THREE.MeshStandardMaterial({ color: '#241c1a', roughness: 0.65, metalness: 0.08 });
  const matPages = new THREE.MeshStandardMaterial({ color: '#ece3cd', roughness: 0.82 });
  const matBibleSpine = new THREE.MeshStandardMaterial({ map: createBibleSpineTexture(), roughness: 0.58 });

  // Miolo de folhas
  const pagesBlock = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.072, 0.235), matPages);
  pagesBlock.position.set(0.008, 0, -0.004);
  bibleGroup.add(pagesBlock);

  // Capa superior e inferior
  const topCover = new THREE.Mesh(new THREE.BoxGeometry(0.37, 0.012, 0.255), matLeather);
  topCover.position.y = 0.04;
  topCover.castShadow = true;
  bibleGroup.add(topCover);

  const botCover = new THREE.Mesh(new THREE.BoxGeometry(0.37, 0.012, 0.255), matLeather);
  botCover.position.y = -0.04;
  bibleGroup.add(botCover);

  // Lombada voltada para a frente (com frisos e pequena cruz dourada discreta)
  const spineMesh = new THREE.Mesh(new THREE.BoxGeometry(0.37, 0.092, 0.016), [
    matLeather, matLeather, matLeather, matLeather, matBibleSpine, matLeather
  ]);
  spineMesh.position.z = 0.122;
  spineMesh.castShadow = true;
  bibleGroup.add(spineMesh);

  // Fitilho marcador discreto saindo pela lateral direita
  const ribbonMat = new THREE.MeshStandardMaterial({ color: '#c49b4b', roughness: 0.55 });
  const ribbonHoriz = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.004, 0.016), ribbonMat);
  ribbonHoriz.position.set(0.195, -0.005, 0.05);
  bibleGroup.add(ribbonHoriz);
  const ribbonDrop = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.14, 0.016), ribbonMat);
  ribbonDrop.position.set(0.222, -0.072, 0.05);
  bibleGroup.add(ribbonDrop);

  roomGroup.add(bibleGroup);
}

// Planta na prateleira central
{
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.11, 0.22, 16), matPlantPot);
  pot.position.set(0.95, 3.62, -3.36);
  pot.castShadow = true;
  roomGroup.add(pot);
  for (let i = 0; i < 9; i++) {
    const angle = (i / 9) * Math.PI * 2;
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 8), matPlantLeaf);
    leaf.scale.set(1.2, 0.55, 0.9);
    leaf.position.set(0.95 + Math.cos(angle) * 0.11, 3.77 + (i % 2) * 0.06, -3.36 + Math.sin(angle) * 0.11);
    roomGroup.add(leaf);
  }
}

// Fichários e caixas na prateleira superior direita (acima dos Certificados)
{
  const binderCert = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.42, 0.32), [
    matDark, matDark, matDark, matDark,
    new THREE.MeshStandardMaterial({ map: createBinderSpineTexture('CERTIFICADOS'), roughness: 0.5 }),
    matDark
  ]);
  binderCert.position.set(2.26, 3.725, -3.36);
  binderCert.castShadow = true;
  roomGroup.add(binderCert);

  const binderCursos = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.42, 0.32), [
    matDark, matDark, matDark, matDark,
    new THREE.MeshStandardMaterial({ map: createBinderSpineTexture('CURSOS · TI'), roughness: 0.5 }),
    matDark
  ]);
  binderCursos.position.set(2.44, 3.725, -3.36);
  binderCursos.castShadow = true;
  roomGroup.add(binderCursos);

  [3.08, 3.66].forEach((bx, idx) => {
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.26, 0.3), idx === 0 ? matMetal : matDark);
    box.position.set(bx, 3.645, -3.37);
    box.castShadow = true;
    roomGroup.add(box);
  });
}

// Planta grande de piso no canto esquerdo
{
  const floorPot = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.21, 0.44, 16), matPlantPot);
  floorPot.position.set(-3.95, 0.22, 2.85);
  floorPot.castShadow = true;
  roomGroup.add(floorPot);

  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2;
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.02, 0.72, 6), matPlantLeaf);
    stem.position.set(-3.95 + Math.cos(a) * 0.12, 0.68, 2.85 + Math.sin(a) * 0.12);
    stem.rotation.z = -Math.cos(a) * 0.28;
    stem.rotation.x = Math.sin(a) * 0.28;
    roomGroup.add(stem);

    const frond = new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 8), matPlantLeaf);
    frond.scale.set(1.3, 0.22, 0.9);
    frond.position.set(-3.95 + Math.cos(a) * 0.28, 1.02 + (i % 2) * 0.12, 2.85 + Math.sin(a) * 0.28);
    frond.rotation.y = a;
    frond.castShadow = true;
    roomGroup.add(frond);
  }
}

// ---------- 2. Mesa de Estudo em L + Cadeira + Luminária ----------
const deskGroup = new THREE.Group();
scene.add(deskGroup);

const mainTop = new THREE.Mesh(new THREE.BoxGeometry(7.95, 0.08, 1.9), matDeskWood);
mainTop.position.set(0.08, DESK_TOP_Y - 0.04, -2.55);
mainTop.receiveShadow = true;
mainTop.castShadow = true;
deskGroup.add(mainTop);

const sideTop = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.08, 3.9), matDeskWood);
sideTop.position.set(2.98, DESK_TOP_Y - 0.04, 0.35);
sideTop.receiveShadow = true;
sideTop.castShadow = true;
deskGroup.add(sideTop);

const deskLed = new THREE.Mesh(new THREE.BoxGeometry(7.4, 0.03, 0.03), matLedStrip);
deskLed.position.set(0.05, DESK_TOP_Y - 0.04, -3.51);
deskGroup.add(deskLed);

[
  [-3.78, -3.4], [-3.78, -1.7],
  [3.92, -3.4], [3.92, 2.18],
  [2.02, 2.18], [2.02, -1.7]
].forEach(([lx, lz]) => {
  const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, DESK_TOP_Y - 0.08, 0.08), matTrim);
  leg.position.set(lx, (DESK_TOP_Y - 0.08) / 2, lz);
  leg.castShadow = true;
  deskGroup.add(leg);
});

const drawers = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.96, 1.1), matDark);
drawers.position.set(-3.28, 0.48, -2.45);
drawers.castShadow = true;
drawers.receiveShadow = true;
deskGroup.add(drawers);
[0.24, 0.52, 0.8].forEach((hy) => {
  const handle = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.025, 0.03), matSteel);
  handle.position.set(-3.28, hy, -1.89);
  deskGroup.add(handle);
});

// Luminária articulada
const lampGroup = new THREE.Group();
lampGroup.position.set(-2.08, DESK_TOP_Y, -3.12);
const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.04, 18), matTrim);
lampBase.position.y = 0.02;
lampGroup.add(lampBase);
const lampArm1 = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.62, 10), matTrim);
lampArm1.position.set(0, 0.32, 0.06);
lampArm1.rotation.x = 0.2;
lampGroup.add(lampArm1);
const lampArm2 = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.52, 10), matTrim);
lampArm2.position.set(0.06, 0.78, 0.25);
lampArm2.rotation.x = 0.85;
lampArm2.rotation.z = -0.2;
lampGroup.add(lampArm2);
const lampShadeMat = matDark.clone();
lampShadeMat.side = THREE.DoubleSide;
const lampShade = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.24, 18, 1, true), lampShadeMat);
lampShade.position.set(0.13, 0.92, 0.48);
lampShade.rotation.x = 0.45;
lampGroup.add(lampShade);
const lampBulb = new THREE.Mesh(new THREE.SphereGeometry(0.065, 12, 12), matWarmBulb);
lampBulb.position.set(0.13, 0.88, 0.5);
lampGroup.add(lampBulb);
deskGroup.add(lampGroup);

// Cadeira ergonômica
{
  const chair = new THREE.Group();
  chair.position.set(-0.35, 0, -0.82);
  chair.rotation.y = 0.22;

  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.045, 0.42), matTrim);
    arm.position.set(Math.sin(a) * 0.2, 0.08, Math.cos(a) * 0.2);
    arm.rotation.y = a;
    chair.add(arm);
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.04, 10), matDark);
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(Math.sin(a) * 0.38, 0.035, Math.cos(a) * 0.38);
    chair.add(wheel);
  }
  const piston = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 0.48, 12), matMetal);
  piston.position.y = 0.32;
  chair.add(piston);

  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.1, 0.72), matMatteBlack);
  seat.position.set(0, 0.58, 0);
  seat.castShadow = true;
  chair.add(seat);

  const backrest = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.92, 0.1), matMatteBlack);
  backrest.position.set(0, 1.08, 0.33);
  backrest.rotation.x = 0.1;
  backrest.castShadow = true;
  chair.add(backrest);

  const lumbar = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.05, 0.04), matLedStrip);
  lumbar.position.set(0, 0.95, 0.27);
  chair.add(lumbar);

  const headrest = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.2, 0.09), matMatteBlack);
  headrest.position.set(0, 1.66, 0.38);
  chair.add(headrest);

  [-0.4, 0.4].forEach((ax) => {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.28, 0.05), matTrim);
    post.position.set(ax, 0.72, 0.05);
    chair.add(post);
    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.04, 0.36), matMatteBlack);
    pad.position.set(ax, 0.87, 0.02);
    chair.add(pad);
  });

  scene.add(chair);
}

// ---------- Registro das 6 estações clicáveis ----------
const interactiveGroups = [];
const hoverMats = {};

function createStationGroup(id, x, y, z, rotY = 0) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = rotY;
  g.userData.stationId = id;

  const haloMat = new THREE.MeshStandardMaterial({
    color: '#c1f17b',
    emissive: '#c1f17b',
    emissiveIntensity: 0.42,
    roughness: 0.35
  });
  hoverMats[id] = haloMat;

  scene.add(g);
  interactiveGroups.push(g);
  return { group: g, haloMat };
}

// ---------- Estação 1: Perfil & Foto ----------
const profileStation = createStationGroup('perfil', -3.05, DESK_TOP_Y, -2.35, 0.38);
{
  const { group, haloMat } = profileStation;

  const standBase = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.05, 0.48), matDark);
  standBase.position.y = 0.025;
  standBase.castShadow = true;
  group.add(standBase);

  const accentBar = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.02, 0.03), haloMat);
  accentBar.position.set(0, 0.055, 0.22);
  group.add(accentBar);

  const frame = new THREE.Mesh(new THREE.BoxGeometry(0.96, 1.24, 0.07), matDark);
  frame.position.set(0, 0.67, -0.04);
  frame.rotation.x = -0.08;
  frame.castShadow = true;
  group.add(frame);

  const photoScreen = createDynamicScreen(800, 1000);
  loadImageIntoScreen(
    photoScreen,
    PROFILE_DATA.imagem,
    'Arthur Lima',
    'ADS · IFSP · Garrett',
    ['SQL', 'Java', '5S'],
    { focusY: 0.25 }
  );

  const photoMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.82, 1.04),
    new THREE.MeshBasicMaterial({ map: photoScreen.texture })
  );
  photoMesh.position.set(0, 0.68, 0.002);
  photoMesh.rotation.x = -0.08;
  group.add(photoMesh);

  const photoRim = new THREE.Mesh(new THREE.BoxGeometry(0.87, 1.09, 0.015), haloMat);
  photoRim.position.set(0, 0.68, -0.008);
  photoRim.rotation.x = -0.08;
  group.add(photoRim);

  const badgeTex = createBadgeTexture('AL');
  const badge = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.32, 0.05),
    [matDark, matDark, matDark, matDark, new THREE.MeshBasicMaterial({ map: badgeTex }), matDark]
  );
  badge.position.set(0.64, 1.12, -0.08);
  badge.rotation.y = -0.18;
  badge.castShadow = true;
  group.add(badge);

  const notebook = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.03, 0.56),
    new THREE.MeshStandardMaterial({ color: '#314261', roughness: 0.72 })
  );
  notebook.position.set(0.18, 0.015, 0.52);
  notebook.rotation.y = -0.22;
  group.add(notebook);

  const pen = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.36, 8), haloMat);
  pen.rotation.z = Math.PI / 2;
  pen.rotation.y = 0.4;
  pen.position.set(0.24, 0.04, 0.54);
  group.add(pen);
}

// ---------- Estação 2: PC (Projetos Web) ----------
const webScreen = createDynamicScreen(1600, 900);
const webStation = createStationGroup('web', -0.35, DESK_TOP_Y, -2.65, 0);
const pcFans = [];
{
  const { group, haloMat } = webStation;

  const deskMat = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.012, 1.02), matMatteBlack);
  deskMat.position.set(0.05, 0.006, 0.36);
  deskMat.receiveShadow = true;
  group.add(deskMat);

  const clamp = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.45, 0.12), matTrim);
  clamp.position.set(0, 0.22, -0.45);
  group.add(clamp);

  const bezel = new THREE.Mesh(new THREE.BoxGeometry(2.38, 1.38, 0.09), matDark);
  bezel.position.set(0, 1.06, -0.18);
  bezel.castShadow = true;
  group.add(bezel);

  const screenMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(2.22, 1.24),
    new THREE.MeshBasicMaterial({ map: webScreen.texture })
  );
  screenMesh.position.set(0, 1.06, -0.13);
  group.add(screenMesh);

  const screenGlow = new THREE.Mesh(new THREE.BoxGeometry(2.24, 0.022, 0.025), haloMat);
  screenGlow.position.set(0, 0.39, -0.14);
  group.add(screenGlow);

  const soundbar = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.11, 0.14), matDark);
  soundbar.position.set(0, 0.055, -0.08);
  soundbar.castShadow = true;
  group.add(soundbar);

  const kb = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.055, 0.36), matDark);
  kb.position.set(-0.08, 0.038, 0.44);
  kb.castShadow = true;
  group.add(kb);

  const keyMat = new THREE.MeshStandardMaterial({ color: '#394661', roughness: 0.45 });
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 11; c++) {
      const isAccent = (r === 0 && c === 0) || (r === 2 && c === 10);
      const key = new THREE.Mesh(
        new THREE.BoxGeometry(0.072, 0.026, 0.062),
        isAccent ? haloMat : keyMat
      );
      key.position.set(-0.5 + c * 0.084, 0.076, 0.32 + r * 0.078);
      group.add(key);
    }
  }

  const mouse = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.058, 0.28), matDark);
  mouse.position.set(0.74, 0.04, 0.45);
  mouse.castShadow = true;
  group.add(mouse);
  const wheel = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.022, 0.065), haloMat);
  wheel.position.set(0.74, 0.072, 0.38);
  group.add(wheel);

  const pcBody = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.88, 0.84), matDark);
  pcBody.position.set(-1.5, 0.44, -0.15);
  pcBody.castShadow = true;
  group.add(pcBody);

  const pcGlass = new THREE.Mesh(new THREE.PlaneGeometry(0.74, 0.76), matGlass);
  pcGlass.position.set(-1.276, 0.45, -0.15);
  pcGlass.rotation.y = Math.PI / 2;
  group.add(pcGlass);

  for (let i = 0; i < 3; i++) {
    const fanRing = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.015, 8, 18), haloMat);
    fanRing.position.set(-1.5, 0.22 + i * 0.23, 0.275);
    group.add(fanRing);
    pcFans.push(fanRing);
  }

  const mug = new THREE.Mesh(
    new THREE.CylinderGeometry(0.095, 0.085, 0.2, 16),
    new THREE.MeshStandardMaterial({ color: '#f0ece2', roughness: 0.38 })
  );
  mug.position.set(1.08, 0.1, 0.48);
  mug.castShadow = true;
  group.add(mug);
  const coffee = new THREE.Mesh(
    new THREE.CircleGeometry(0.082, 16),
    new THREE.MeshStandardMaterial({ color: '#382015', roughness: 0.2 })
  );
  coffee.rotation.x = -Math.PI / 2;
  coffee.position.set(1.08, 0.185, 0.48);
  group.add(coffee);
}

// ---------- Estação 3: Celular (Projetos Mobile) ----------
const mobileScreen = createDynamicScreen(720, 1440);
const mobileStation = createStationGroup('mobile', 1.78, DESK_TOP_Y, -2.35, -0.26);
{
  const { group, haloMat } = mobileStation;

  const dockBase = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.055, 0.58), matMetal);
  dockBase.position.y = 0.028;
  dockBase.castShadow = true;
  group.add(dockBase);

  const dockGlow = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.018, 0.025), haloMat);
  dockGlow.position.set(0, 0.06, 0.27);
  group.add(dockGlow);

  const dockSupport = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.52, 0.05), matMetal);
  dockSupport.position.set(0, 0.3, -0.12);
  dockSupport.rotation.x = -0.24;
  group.add(dockSupport);

  const phone = new THREE.Group();
  phone.position.set(0, 0.78, -0.01);
  phone.rotation.x = -0.24;

  const body = new THREE.Mesh(new THREE.BoxGeometry(0.68, 1.34, 0.075), matDark);
  body.castShadow = true;
  phone.add(body);

  const rim = new THREE.Mesh(new THREE.BoxGeometry(0.71, 1.37, 0.05), haloMat);
  rim.position.z = -0.012;
  phone.add(rim);

  const screenMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.61, 1.22),
    new THREE.MeshBasicMaterial({ map: mobileScreen.texture })
  );
  screenMesh.position.z = 0.04;
  phone.add(screenMesh);

  const notch = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.036, 0.015), matDark);
  notch.position.set(0, 0.56, 0.044);
  phone.add(notch);

  group.add(phone);
}

// ---------- Estação 4: Bancada Industrial & Automação ----------
const conveyorBoxes = [];
let armBase, armShoulder, armElbow;
const machineStation = createStationGroup('maquina', 2.95, DESK_TOP_Y, 0.58, -Math.PI / 2);
{
  const { group, haloMat } = machineStation;

  const benchPad = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.06, 1.65), matDark);
  benchPad.position.y = 0.03;
  benchPad.receiveShadow = true;
  benchPad.castShadow = true;
  group.add(benchPad);

  const padStrip = new THREE.Mesh(new THREE.BoxGeometry(2.04, 0.02, 0.035), haloMat);
  padStrip.position.set(0, 0.068, 0.8);
  group.add(padStrip);

  const cnc = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.18, 0.78), matMetal);
  cnc.position.set(-0.46, 0.65, -0.3);
  cnc.castShadow = true;
  cnc.receiveShadow = true;
  group.add(cnc);

  const cncWindow = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.56, 0.04), matGlass);
  cncWindow.position.set(-0.46, 0.78, 0.1);
  group.add(cncWindow);

  const cncLight = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.04, 0.04), haloMat);
  cncLight.position.set(-0.46, 1.09, 0.07);
  group.add(cncLight);

  const pipeV = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.44, 12), matSteel);
  pipeV.position.set(-0.46, 1.44, -0.3);
  group.add(pipeV);
  const pipeH = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.92, 12), matSteel);
  pipeH.rotation.z = Math.PI / 2;
  pipeH.position.set(0, 1.64, -0.3);
  group.add(pipeH);

  const towerLed = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.08, 12), haloMat);
  towerLed.position.set(-0.78, 1.28, -0.05);
  group.add(towerLed);

  const belt = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.2, 0.44), matTrim);
  belt.position.set(0, 0.22, 0.42);
  belt.castShadow = true;
  group.add(belt);

  const rail = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.04, 0.03), matSteel);
  rail.position.set(0, 0.34, 0.63);
  group.add(rail);

  const partMat = new THREE.MeshStandardMaterial({ color: '#dce3f0', roughness: 0.35, metalness: 0.38 });
  for (let i = 0; i < 3; i++) {
    const piece = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.14, 0.2), partMat);
    piece.position.set(-0.62 + i * 0.6, 0.39, 0.42);
    piece.castShadow = true;
    group.add(piece);
    conveyorBoxes.push(piece);
  }

  const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.3, 16), matTrim);
  ped.position.set(0.46, 0.21, -0.22);
  ped.castShadow = true;
  group.add(ped);

  armBase = new THREE.Group();
  armBase.position.set(0.46, 0.36, -0.22);
  group.add(armBase);

  armShoulder = new THREE.Group();
  const upperArm = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.66, 0.11), matSteel);
  upperArm.position.y = 0.32;
  upperArm.castShadow = true;
  armShoulder.add(upperArm);

  const joint = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.15, 12), haloMat);
  joint.rotation.x = Math.PI / 2;
  armShoulder.add(joint);

  armElbow = new THREE.Group();
  armElbow.position.set(0, 0.64, 0);
  const foreArm = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.5, 0.09), matSteel);
  foreArm.position.y = 0.24;
  foreArm.castShadow = true;
  armElbow.add(foreArm);
  const grip = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.07, 0.12), haloMat);
  grip.position.y = 0.5;
  armElbow.add(grip);

  armShoulder.add(armElbow);
  armBase.add(armShoulder);

  // Painel IHM em alta resolução (768x512)
  const hmiScreen = createDynamicScreen(768, 512);
  const hctx = hmiScreen.ctx;
  hctx.fillStyle = '#111c2e';
  hctx.fillRect(0, 0, 768, 512);
  hctx.strokeStyle = '#c1f17b';
  hctx.lineWidth = 14;
  hctx.strokeRect(20, 20, 728, 472);
  hctx.fillStyle = '#c1f17b';
  hctx.font = '800 62px monospace';
  hctx.textAlign = 'center';
  hctx.fillText('GARRETT · OK', 384, 170);
  hctx.fillStyle = '#ffffff';
  hctx.font = '800 54px monospace';
  hctx.fillText('5S · 5W2H', 384, 290);
  hctx.fillStyle = '#c6d0e3';
  hctx.font = '700 42px monospace';
  hctx.fillText('QUALIDADE & KPIs', 384, 395);
  hmiScreen.texture.needsUpdate = true;

  const hmiStand = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.62, 0.07), matTrim);
  hmiStand.position.set(0.88, 0.37, 0.04);
  group.add(hmiStand);
  const hmiBody = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.34, 0.08), matTrim);
  hmiBody.position.set(0.88, 0.74, 0.08);
  hmiBody.rotation.x = -0.35;
  group.add(hmiBody);
  const hmiFace = new THREE.Mesh(
    new THREE.PlaneGeometry(0.42, 0.28),
    new THREE.MeshBasicMaterial({ map: hmiScreen.texture })
  );
  hmiFace.position.set(0.88, 0.76, 0.13);
  hmiFace.rotation.x = -0.35;
  group.add(hmiFace);
}

// ---------- Estação 5: Mural de Diplomas (Parede esquerda) ----------
const diplomaScreen = createDynamicScreen(1280, 900);
const diplomaStation = createStationGroup('diplomas', -4.57, 2.45, -1.45, Math.PI / 2);
{
  const { group, haloMat } = diplomaStation;

  // Moldura nobre principal (com filete dourado interno)
  const outerFrame = new THREE.Mesh(new THREE.BoxGeometry(1.76, 1.28, 0.07), matTrim);
  outerFrame.castShadow = true;
  group.add(outerFrame);

  const goldTrim = new THREE.Mesh(new THREE.BoxGeometry(1.64, 1.16, 0.055), matGold);
  goldTrim.position.z = 0.012;
  group.add(goldTrim);

  const face = new THREE.Mesh(
    new THREE.PlaneGeometry(1.56, 1.08),
    new THREE.MeshBasicMaterial({ map: diplomaScreen.texture })
  );
  face.position.z = 0.044;
  group.add(face);

  // Luminária de galeria acima do diploma
  const galleryBar = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.045, 0.14), matTrim);
  galleryBar.position.set(0, 0.76, 0.09);
  group.add(galleryBar);
  const galleryGlow = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.018, 0.04), haloMat);
  galleryGlow.position.set(0, 0.735, 0.12);
  group.add(galleryGlow);

  // Mini aparador abaixo com canudo de diploma decorativo
  const ledge = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.055, 0.26), matDeskWood);
  ledge.position.set(0, -0.78, 0.12);
  ledge.castShadow = true;
  group.add(ledge);

  const scrollTube = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.055, 0.56, 16),
    new THREE.MeshStandardMaterial({ color: '#f3eee0', roughness: 0.65 })
  );
  scrollTube.rotation.z = Math.PI / 2;
  scrollTube.position.set(-0.22, -0.7, 0.14);
  scrollTube.castShadow = true;
  group.add(scrollTube);

  const scrollRibbon = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.06, 16), matGold);
  scrollRibbon.rotation.z = Math.PI / 2;
  scrollRibbon.position.set(-0.22, -0.7, 0.14);
  group.add(scrollRibbon);

  // Medalha / placa pequena no aparador
  const trophyBase = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.04, 0.12), matTrim);
  trophyBase.position.set(0.36, -0.73, 0.14);
  group.add(trophyBase);
  const trophyPlate = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 0.025), matGold);
  trophyPlate.position.set(0.36, -0.63, 0.14);
  group.add(trophyPlate);
}

// ---------- Estação 6: Expositor de Certificados (Parede de fundo, lado direito) ----------
const certScreen = createDynamicScreen(1280, 900);
const certStation = createStationGroup('certificados', 3.0, 2.38, -3.57, 0);
{
  const { group, haloMat } = certStation;

  const outerFrame = new THREE.Mesh(new THREE.BoxGeometry(1.74, 1.24, 0.07), matDark);
  outerFrame.castShadow = true;
  group.add(outerFrame);

  const accentTrim = new THREE.Mesh(new THREE.BoxGeometry(1.64, 1.14, 0.05), haloMat);
  accentTrim.position.z = 0.012;
  group.add(accentTrim);

  const face = new THREE.Mesh(
    new THREE.PlaneGeometry(1.56, 1.06),
    new THREE.MeshBasicMaterial({ map: certScreen.texture })
  );
  face.position.z = 0.044;
  group.add(face);

  // Barra de luz de galeria acima
  const bar = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.042, 0.14), matTrim);
  bar.position.set(0, 0.74, 0.09);
  group.add(bar);
  const barGlow = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.018, 0.04), haloMat);
  barGlow.position.set(0, 0.715, 0.12);
  group.add(barGlow);
}

// ---------- Pins HTML (com coordenadas inteiras para máxima nitidez) ----------
const pinButtons = {};
Object.entries(STATION_META).forEach(([id, meta]) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'pin-label';
  btn.textContent = meta.label;
  btn.addEventListener('click', () => focusStation(id));
  labelsLayer.appendChild(btn);
  pinButtons[id] = btn;
});

function updatePins() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  Object.entries(STATION_META).forEach(([id, meta]) => {
    const v = meta.anchor.clone().project(camera);
    const btn = pinButtons[id];
    const inFront = v.z < 1 && v.z > -1;
    btn.style.display = inFront ? 'inline-flex' : 'none';
    if (!inFront) return;
    btn.style.left = `${Math.round((v.x * 0.5 + 0.5) * width)}px`;
    btn.style.top = `${Math.round((-v.y * 0.5 + 0.5) * height)}px`;
    btn.classList.toggle('is-hovered', hoveredStation === id);
    btn.classList.toggle('is-dimmed', activeStation !== 'overview' && activeStation !== id);
  });
}

// ---------- Carregamento e carrossel de projetos / diplomas / certificados ----------
const SCREEN_CONFIG = {
  web: { screen: webScreen, prefix: 'WEB', style: 'dark', fit: 'cover', focusY: 0.35 },
  mobile: { screen: mobileScreen, prefix: 'MOBILE', style: 'dark', fit: 'cover', focusY: 0.35 },
  diplomas: { screen: diplomaScreen, prefix: 'DIPLOMA', style: 'diploma', fit: 'contain', focusY: 0.5 },
  certificados: { screen: certScreen, prefix: 'CERTIFICADO', style: 'certificado', fit: 'contain', focusY: 0.5 }
};

function refreshScreen(category) {
  const list = projectsData[category] || [];
  const cfg = SCREEN_CONFIG[category];
  if (!cfg || !list.length) return;
  const idx = ((activeIndex[category] % list.length) + list.length) % list.length;
  activeIndex[category] = idx;
  const item = list[idx];
  const subtitle = `${cfg.prefix} · ${idx + 1}/${list.length}`;
  loadImageIntoScreen(cfg.screen, item.imagem, item.titulo, subtitle, item.tags || [], {
    focusY: cfg.focusY,
    style: cfg.style,
    fit: cfg.fit
  });
}

function stepCollection(category, delta) {
  const list = projectsData[category] || [];
  if (list.length <= 1) return;
  activeIndex[category] = (activeIndex[category] + delta + list.length) % list.length;
  refreshScreen(category);
  if (activeStation === category) openDrawerForStation(category);
}

async function loadProjects() {
  try {
    const res = await fetch('./projetos.json', { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    projectsData = {
      web: Array.isArray(data.web) && data.web.length ? data.web : DEFAULT_PROJECTS.web,
      mobile: Array.isArray(data.mobile) && data.mobile.length ? data.mobile : DEFAULT_PROJECTS.mobile,
      diplomas: Array.isArray(data.diplomas) && data.diplomas.length ? data.diplomas : DEFAULT_PROJECTS.diplomas,
      certificados:
        Array.isArray(data.certificados) && data.certificados.length
          ? data.certificados
          : DEFAULT_PROJECTS.certificados
    };
  } catch {
    showBanner(
      'Usando dados padrão (para testar projetos.json localmente, rode com Live Server ou python3 -m http.server).'
    );
  }
  GALLERY_CATEGORIES.forEach(refreshScreen);
}

setInterval(() => {
  if (activeStation === 'overview' && !prefersReducedMotion) {
    GALLERY_CATEGORIES.forEach((cat) => stepCollection(cat, 1));
  }
}, 6500);

// ---------- Painel lateral (Drawer) ----------
function escapeHtml(text = '') {
  return String(text).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function renderTags(tags = []) {
  return `<div class="tag-row">${tags.map((t) => `<span>${escapeHtml(t)}</span>`).join('')}</div>`;
}

function renderDetailsList(detalhes = []) {
  if (!detalhes.length) return '';
  return `<dl class="drawer-dl">${detalhes
    .map(([k, v]) => `<div><dt>${escapeHtml(k)}</dt><dd>${escapeHtml(v)}</dd></div>`)
    .join('')}</dl>`;
}

const DRAWER_TITLES = {
  web: 'PROJETOS WEB · PC',
  mobile: 'PROJETOS MOBILE · CELULAR',
  diplomas: 'DIPLOMAS · FORMAÇÃO ACADÊMICA',
  certificados: 'CERTIFICADOS · CURSOS E CONQUISTAS'
};

function openDrawerForStation(stationId) {
  if (stationId === 'overview') {
    drawer.hidden = true;
    return;
  }

  if (stationId === 'perfil') {
    drawerEyebrow.textContent = PROFILE_DATA.eyebrow;
    drawerBody.innerHTML = `
      <img class="drawer-preview portrait" src="${escapeHtml(PROFILE_DATA.imagem)}" alt="Arthur Lima" onerror="this.style.display='none'">
      <h2>${PROFILE_DATA.titulo}</h2>
      <p>${PROFILE_DATA.resumo}</p>
      <p>${PROFILE_DATA.objetivo}</p>
      ${renderTags(PROFILE_DATA.tags)}
      <div class="drawer-actions">
        <a class="btn-accent" href="${escapeHtml(PROFILE_DATA.url)}" target="_blank" rel="noreferrer">${escapeHtml(PROFILE_DATA.labelBotao)}</a>
      </div>
    `;
  } else if (stationId === 'maquina') {
    drawerEyebrow.textContent = MACHINE_DATA.eyebrow;
    drawerBody.innerHTML = `
      <h2>${MACHINE_DATA.titulo}</h2>
      <p><strong>${escapeHtml(MACHINE_DATA.empresa)}</strong></p>
      <p>${escapeHtml(MACHINE_DATA.descricao)}</p>
      ${renderDetailsList(MACHINE_DATA.detalhes)}
      ${renderTags(MACHINE_DATA.tags)}
    `;
  } else if (GALLERY_CATEGORIES.includes(stationId)) {
    const list = projectsData[stationId] || [];
    const idx = ((activeIndex[stationId] % list.length) + list.length) % list.length;
    const item = list[idx];
    if (!item) return;

    drawerEyebrow.textContent = DRAWER_TITLES[stationId];
    let previewClass = 'drawer-preview';
    if (stationId === 'mobile') previewClass = 'drawer-preview mobile-shot';
    if (stationId === 'diplomas' || stationId === 'certificados') previewClass = 'drawer-preview doc-shot';

    drawerBody.innerHTML = `
      ${
        list.length > 1
          ? `<div class="carousel-controls">
               <button class="carousel-btn" type="button" id="proj-prev">← Anterior</button>
               <span class="carousel-count">${idx + 1} / ${list.length}</span>
               <button class="carousel-btn" type="button" id="proj-next">Próximo →</button>
             </div>`
          : ''
      }
      <img class="${previewClass}" src="${escapeHtml(item.imagem)}" alt="${escapeHtml(item.titulo)}" onerror="this.style.display='none'">
      <h2>${escapeHtml(item.titulo)}</h2>
      <p>${escapeHtml(item.descricao)}</p>
      ${renderDetailsList(item.detalhes || [])}
      ${renderTags(item.tags || [])}
      ${
        item.url
          ? `<div class="drawer-actions">
               <a class="btn-accent" href="${escapeHtml(item.url)}" target="_blank" rel="noreferrer">${escapeHtml(item.labelBotao || 'Abrir arquivo ↗')}</a>
             </div>`
          : ''
      }
    `;

    const prevBtn = document.getElementById('proj-prev');
    const nextBtn = document.getElementById('proj-next');
    if (prevBtn && nextBtn) {
      prevBtn.addEventListener('click', () => stepCollection(stationId, -1));
      nextBtn.addEventListener('click', () => stepCollection(stationId, 1));
    }
  }

  drawer.hidden = false;
}

function getResponsivePreset(id) {
  const preset = CAMERA_PRESETS[id] || CAMERA_PRESETS.overview;
  const pos = preset.pos.clone();
  const target = preset.target.clone();
  if (id === 'overview' && camera.aspect < 1.05) {
    const scale = Math.min(1.65, 1.25 / Math.max(0.55, camera.aspect));
    pos.sub(target).multiplyScalar(scale).add(target);
  }
  return { pos, target };
}

function focusStation(id) {
  activeStation = id;
  dockButtons.forEach((b) => b.classList.toggle('active', b.dataset.station === id));
  const goal = getResponsivePreset(id);
  if (prefersReducedMotion) {
    camera.position.copy(goal.pos);
    controls.target.copy(goal.target);
    cameraGoal = null;
  } else {
    cameraGoal = goal;
  }
  openDrawerForStation(id);
}

function showBanner(msg) {
  fallbackBanner.textContent = msg;
  fallbackBanner.hidden = false;
  setTimeout(() => {
    fallbackBanner.hidden = true;
  }, 6500);
}

// ---------- Eventos (Mouse, Touch, Teclado, Luminária) ----------
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let downPos = { x: 0, y: 0 };

function findStationAtPointer(event) {
  const rect = renderer.domElement.getBoundingClientRect();
  pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(interactiveGroups, true);
  if (!hits.length) return null;
  let obj = hits[0].object;
  while (obj) {
    if (obj.userData?.stationId) return obj.userData.stationId;
    obj = obj.parent;
  }
  return null;
}

renderer.domElement.addEventListener('pointerdown', (e) => {
  downPos = { x: e.clientX, y: e.clientY };
});

renderer.domElement.addEventListener('pointermove', (e) => {
  hoveredStation = findStationAtPointer(e);
  container.style.cursor = hoveredStation ? 'pointer' : 'grab';
});

renderer.domElement.addEventListener('pointerup', (e) => {
  if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 6) return;
  const hitStation = findStationAtPointer(e);
  if (hitStation) focusStation(hitStation);
});

dockButtons.forEach((btn) => btn.addEventListener('click', () => focusStation(btn.dataset.station)));
btnHome.addEventListener('click', () => focusStation('overview'));
drawerClose.addEventListener('click', () => focusStation('overview'));

btnLamp.addEventListener('click', () => {
  lampOn = !lampOn;
  deskLampLight.intensity = lampOn ? 2.7 : 0;
  matWarmBulb.emissiveIntensity = lampOn ? 2.1 : 0.08;
  btnLamp.classList.toggle('active', lampOn);
  btnLamp.setAttribute('aria-pressed', String(lampOn));
  btnLamp.textContent = lampOn ? 'Luminária: ON' : 'Luminária: OFF';
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && activeStation !== 'overview') {
    focusStation('overview');
  } else if (GALLERY_CATEGORIES.includes(activeStation) && e.key === 'ArrowRight') {
    stepCollection(activeStation, 1);
  } else if (GALLERY_CATEGORIES.includes(activeStation) && e.key === 'ArrowLeft') {
    stepCollection(activeStation, -1);
  }
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ---------- Loop de renderização ----------
const clock = new THREE.Clock();
let prevTime = 0;

function animate() {
  requestAnimationFrame(animate);
  const elapsed = clock.getElapsedTime();
  const dt = Math.min(0.05, elapsed - prevTime);
  prevTime = elapsed;

  if (!prefersReducedMotion) {
    conveyorBoxes.forEach((box) => {
      box.position.x += dt * 0.38;
      if (box.position.x > 0.76) box.position.x = -0.76;
    });

    armBase.rotation.y = Math.sin(elapsed * 0.72) * 0.55;
    armShoulder.rotation.z = -0.3 + Math.sin(elapsed * 1.15) * 0.16;
    armElbow.rotation.z = 0.7 + Math.cos(elapsed * 1.15) * 0.2;

    pcFans.forEach((fan) => {
      fan.rotation.z += dt * 3.5;
    });
  }

  Object.entries(hoverMats).forEach(([id, mat]) => {
    const target = hoveredStation === id || activeStation === id ? 1.2 : 0.42;
    mat.emissiveIntensity += (target - mat.emissiveIntensity) * 0.14;
  });

  if (cameraGoal) {
    camera.position.lerp(cameraGoal.pos, 0.08);
    controls.target.lerp(cameraGoal.target, 0.08);
    if (
      camera.position.distanceTo(cameraGoal.pos) < 0.03 &&
      controls.target.distanceTo(cameraGoal.target) < 0.03
    ) {
      cameraGoal = null;
    }
  }

  controls.update();
  updatePins();
  renderer.render(scene, camera);
}

loadProjects();
animate();