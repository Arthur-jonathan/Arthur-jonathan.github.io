import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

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
let lampLevel = 1;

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

const MAX_ANISOTROPY = Math.min(renderer.capabilities.getMaxAnisotropy(), 16);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
container.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color('#131a29');
scene.fog = new THREE.Fog('#131a29', 20, 44);

// Ambiente IBL realista para reflexos físicos em metal, madeira, vidro e cerâmica
const pmremGenerator = new THREE.PMREMGenerator(renderer);
const roomEnv = new RoomEnvironment(renderer);
const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
scene.environment = envRT.texture;
roomEnv.dispose();
pmremGenerator.dispose();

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

// ---------- Iluminação cinematográfica equilibrada (quente vs frio + sombras suaves) ----------
scene.add(new THREE.AmbientLight(0xcbd9f5, 0.24));
scene.add(new THREE.HemisphereLight(0xdbe8ff, 0x2a211b, 0.62));

// Luz principal suave de ambiente (gera sombras diagonais naturais)
const keyLight = new THREE.DirectionalLight(0xfff5e4, 1.38);
keyLight.position.set(4.2, 10.2, 6.4);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(2048, 2048);
keyLight.shadow.camera.near = 1;
keyLight.shadow.camera.far = 28;
keyLight.shadow.camera.left = -7.2;
keyLight.shadow.camera.right = 7.2;
keyLight.shadow.camera.top = 7.2;
keyLight.shadow.camera.bottom = -7.2;
keyLight.shadow.bias = -0.00025;
keyLight.shadow.normalBias = 0.022;
keyLight.shadow.radius = 2.6;
scene.add(keyLight);

// Luz natural fria do entardecer vinda pela janela esquerda
const windowFillLight = new THREE.DirectionalLight(0x8cb8ff, 0.85);
windowFillLight.position.set(-8.2, 4.6, 2.2);
scene.add(windowFillLight);

const windowBounce = new THREE.PointLight(0x8ab8ff, 1.15, 8.5, 1.4);
windowBounce.position.set(-3.9, 2.4, 1.45);
scene.add(windowBounce);

// Luz suave central do teto
const ceilingLight = new THREE.PointLight(0xf3f6ff, 1.25, 16, 1.25);
ceilingLight.position.set(0.1, 4.35, -0.35);
scene.add(ceilingLight);

// Luminária articulada quente na mesa (SpotLight direcional com cone real + brilho na cúpula)
const deskLampSpot = new THREE.SpotLight(0xffcb80, 10.5, 9.0, Math.PI * 0.38, 0.75, 1.35);
deskLampSpot.position.set(-2.22, DESK_TOP_Y + 0.92, -2.62);
deskLampSpot.target.position.set(-2.15, DESK_TOP_Y, -2.18);
deskLampSpot.castShadow = true;
deskLampSpot.shadow.mapSize.set(1024, 1024);
deskLampSpot.shadow.bias = -0.0003;
deskLampSpot.shadow.normalBias = 0.018;
deskLampSpot.shadow.radius = 3;
scene.add(deskLampSpot);
scene.add(deskLampSpot.target);

const deskLampFill = new THREE.PointLight(0xffd28f, 1.45, 4.4, 1.6);
deskLampFill.position.set(-2.22, DESK_TOP_Y + 0.84, -2.6);
scene.add(deskLampFill);

// Brilho suave do monitor sobre o teclado e mesa
const monitorBounceLight = new THREE.PointLight(0x9fd0ff, 0.7, 3.8, 1.6);
monitorBounceLight.position.set(-0.35, DESK_TOP_Y + 0.85, -2.25);
scene.add(monitorBounceLight);

// Fita de LED traseira quente/esmeralda
const ledBackLight = new THREE.PointLight(0xc1f17b, 0.85, 6.0, 1.5);
ledBackLight.position.set(-0.25, DESK_TOP_Y + 0.65, -3.25);
scene.add(ledBackLight);

// Luz técnica neutra na bancada industrial
const benchLight = new THREE.PointLight(0xeef6ff, 1.25, 7.2, 1.35);
benchLight.position.set(2.7, DESK_TOP_Y + 1.65, 0.55);
scene.add(benchLight);

// Focos de galeria sobre diplomas e certificados (suaves para manter o texto super legível)
const diplomaSpot = new THREE.SpotLight(0xfff1d6, 1.75, 5.2, Math.PI * 0.36, 0.8, 1.4);
diplomaSpot.position.set(-3.75, 3.35, -1.45);
diplomaSpot.target.position.set(-4.57, 2.45, -1.45);
scene.add(diplomaSpot);
scene.add(diplomaSpot.target);

const certSpot = new THREE.SpotLight(0xfff1d6, 1.75, 5.2, Math.PI * 0.36, 0.8, 1.4);
certSpot.position.set(3.0, 3.25, -2.75);
certSpot.target.position.set(3.0, 2.38, -3.57);
scene.add(certSpot);
scene.add(certSpot.target);

// ---------- Geradores de Texturas PBR (Color + Bump + Roughness) ----------
function configureColorTexture(tex, repeatX = 1, repeatY = 1) {
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = MAX_ANISOTROPY;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.needsUpdate = true;
  return tex;
}

function configureDataTexture(tex, repeatX = 1, repeatY = 1) {
  tex.anisotropy = MAX_ANISOTROPY;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.needsUpdate = true;
  return tex;
}

function createWoodPBR({ base = '#8c6547', grain = '#5c3c24', planks = false, repeatX = 1, repeatY = 1 }) {
  const size = 512;
  const colC = document.createElement('canvas');
  const bmpC = document.createElement('canvas');
  const rghC = document.createElement('canvas');
  colC.width = bmpC.width = rghC.width = size;
  colC.height = bmpC.height = rghC.height = size;

  const cCtx = colC.getContext('2d');
  const bCtx = bmpC.getContext('2d');
  const rCtx = rghC.getContext('2d');

  cCtx.fillStyle = base;
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = planks ? '#9c9c9c' : '#858585';
  rCtx.fillRect(0, 0, size, size);

  // Variação orgânica de fibras de madeira
  for (let i = 0; i < 260; i++) {
    const y = (i * 11.7) % size;
    const amp = 4 + (i % 7) * 1.4;
    const lightFiber = i % 4 === 0;
    const lw = 0.8 + (i % 4) * 0.65;

    cCtx.strokeStyle = lightFiber ? 'rgba(255,236,214,0.09)' : grain;
    cCtx.globalAlpha = lightFiber ? 0.55 : 0.14 + (i % 5) * 0.04;
    cCtx.lineWidth = lw;
    cCtx.beginPath();
    cCtx.moveTo(0, y);
    cCtx.bezierCurveTo(170, y + Math.sin(i * 0.7) * amp, 340, y - Math.cos(i * 0.5) * amp, size, y);
    cCtx.stroke();

    bCtx.strokeStyle = lightFiber ? 'rgba(210,210,210,0.22)' : 'rgba(55,55,55,0.28)';
    bCtx.lineWidth = lw;
    bCtx.beginPath();
    bCtx.moveTo(0, y);
    bCtx.bezierCurveTo(170, y + Math.sin(i * 0.7) * amp, 340, y - Math.cos(i * 0.5) * amp, size, y);
    bCtx.stroke();

    rCtx.strokeStyle = lightFiber ? 'rgba(115,115,115,0.2)' : 'rgba(185,185,185,0.25)';
    rCtx.lineWidth = lw;
    rCtx.beginPath();
    rCtx.moveTo(0, y);
    rCtx.bezierCurveTo(170, y + Math.sin(i * 0.7) * amp, 340, y - Math.cos(i * 0.5) * amp, size, y);
    rCtx.stroke();
  }
  cCtx.globalAlpha = 1;

  // Pequenos nós sutis de madeira natural
  for (let k = 0; k < 4; k++) {
    const kx = ((k * 137 + 68) % 420) + 45;
    const ky = ((k * 193 + 42) % 420) + 45;
    const grad = cCtx.createRadialGradient(kx, ky, 2, kx, ky, 18);
    grad.addColorStop(0, 'rgba(42, 24, 14, 0.34)');
    grad.addColorStop(0.6, 'rgba(60, 38, 22, 0.12)');
    grad.addColorStop(1, 'rgba(60, 38, 22, 0)');
    cCtx.fillStyle = grad;
    cCtx.beginPath();
    cCtx.ellipse(kx, ky, 22, 8, 0.08, 0, Math.PI * 2);
    cCtx.fill();
  }

  if (planks) {
    const rows = 8;
    const rowH = size / rows;
    for (let r = 0; r < rows; r++) {
      const y = r * rowH;
      const shade = ((r * 37) % 5) - 2;
      cCtx.fillStyle = shade >= 0 ? `rgba(255,236,210,${shade * 0.025})` : `rgba(20,10,5,${-shade * 0.032})`;
      cCtx.fillRect(0, y, size, rowH);

      rCtx.fillStyle = `rgba(${130 + shade * 12},${130 + shade * 12},${130 + shade * 12},0.3)`;
      rCtx.fillRect(0, y, size, rowH);

      // Chanfro escuro entre tábuas
      cCtx.strokeStyle = 'rgba(20, 12, 7, 0.62)';
      cCtx.lineWidth = 2.6;
      cCtx.beginPath();
      cCtx.moveTo(0, y);
      cCtx.lineTo(size, y);
      cCtx.stroke();

      bCtx.strokeStyle = '#181818';
      bCtx.lineWidth = 3.2;
      bCtx.beginPath();
      bCtx.moveTo(0, y);
      bCtx.lineTo(size, y);
      bCtx.stroke();

      rCtx.strokeStyle = '#f0f0f0';
      rCtx.lineWidth = 3.2;
      rCtx.beginPath();
      rCtx.moveTo(0, y);
      rCtx.lineTo(size, y);
      rCtx.stroke();

      const jointX = ((r * 173 + 90) % 420) + 45;
      [cCtx, bCtx, rCtx].forEach((ctx, idx) => {
        ctx.strokeStyle = idx === 0 ? 'rgba(20,12,7,0.55)' : idx === 1 ? '#1e1e1e' : '#ebebeb';
        ctx.lineWidth = idx === 0 ? 2.2 : 2.8;
        ctx.beginPath();
        ctx.moveTo(jointX, y);
        ctx.lineTo(jointX, y + rowH);
        ctx.stroke();
      });
    }
  }

  return {
    map: configureColorTexture(new THREE.CanvasTexture(colC), repeatX, repeatY),
    bumpMap: configureDataTexture(new THREE.CanvasTexture(bmpC), repeatX, repeatY),
    roughnessMap: configureDataTexture(new THREE.CanvasTexture(rghC), repeatX, repeatY)
  };
}

function createPlasterWallPBR(baseHex = '#2a354b') {
  const size = 512;
  const colC = document.createElement('canvas');
  const bmpC = document.createElement('canvas');
  colC.width = bmpC.width = size;
  colC.height = bmpC.height = size;
  const cCtx = colC.getContext('2d');
  const bCtx = bmpC.getContext('2d');

  // Gradiente sutil de iluminação arquitetônica (mais escuro próximo ao rodapé)
  const grad = cCtx.createLinearGradient(0, 0, 0, size);
  grad.addColorStop(0, '#323f58');
  grad.addColorStop(0.55, baseHex);
  grad.addColorStop(1, '#1d2536');
  cCtx.fillStyle = grad;
  cCtx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  // Microtextura de pintura fosca / reboco fino
  for (let i = 0; i < 6500; i++) {
    const x = (i * 73.13) % size;
    const y = (i * 191.71) % size;
    const s = 1 + (i % 3);
    const light = i % 2 === 0;
    cCtx.fillStyle = light ? 'rgba(255,255,255,0.018)' : 'rgba(0,0,0,0.025)';
    cCtx.fillRect(x, y, s, s);
    bCtx.fillStyle = light ? 'rgba(170,170,170,0.22)' : 'rgba(90,90,90,0.22)';
    bCtx.fillRect(x, y, s, s);
  }

  return {
    map: configureColorTexture(new THREE.CanvasTexture(colC)),
    bumpMap: configureDataTexture(new THREE.CanvasTexture(bmpC))
  };
}

function createBrushedMetalPBR() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y++) {
    const v = 112 + ((y * 37) % 34);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(0, y, 256, 1);
  }
  const tex = configureDataTexture(new THREE.CanvasTexture(c), 2, 2);
  return tex;
}

function createRugPBR() {
  const size = 512;
  const colC = document.createElement('canvas');
  const bmpC = document.createElement('canvas');
  colC.width = bmpC.width = size;
  colC.height = bmpC.height = size;
  const cCtx = colC.getContext('2d');
  const bCtx = bmpC.getContext('2d');

  cCtx.fillStyle = '#253247';
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#707070';
  bCtx.fillRect(0, 0, size, size);

  // Trama tecida de tapete bouclé
  for (let y = 0; y < size; y += 4) {
    for (let x = 0; x < size; x += 6) {
      const shift = (y / 4) % 2 === 0 ? 0 : 3;
      const alt = ((x + y) % 12 === 0);
      cCtx.fillStyle = alt ? 'rgba(255,255,255,0.055)' : 'rgba(12,18,28,0.12)';
      cCtx.fillRect((x + shift) % size, y, 4, 2);
      bCtx.fillStyle = alt ? '#b8b8b8' : '#4a4a4a';
      bCtx.fillRect((x + shift) % size, y, 4, 2);
    }
  }

  // Moldura geométrica sutil costurada
  cCtx.strokeStyle = 'rgba(193, 241, 123, 0.44)';
  cCtx.lineWidth = 5;
  cCtx.strokeRect(24, 24, 464, 464);

  cCtx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  cCtx.lineWidth = 2;
  cCtx.strokeRect(40, 40, 432, 432);

  return {
    map: configureColorTexture(new THREE.CanvasTexture(colC)),
    bumpMap: configureDataTexture(new THREE.CanvasTexture(bmpC))
  };
}

function createDeskMatPBR() {
  const w = 512, h = 256;
  const colC = document.createElement('canvas');
  const bmpC = document.createElement('canvas');
  colC.width = bmpC.width = w;
  colC.height = bmpC.height = h;
  const cCtx = colC.getContext('2d');
  const bCtx = bmpC.getContext('2d');

  cCtx.fillStyle = '#1c2331';
  cCtx.fillRect(0, 0, w, h);
  bCtx.fillStyle = '#787878';
  bCtx.fillRect(0, 0, w, h);

  for (let i = 0; i < 4000; i++) {
    const x = (i * 53.7) % w;
    const y = (i * 97.3) % h;
    cCtx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.025)' : 'rgba(0,0,0,0.04)';
    cCtx.fillRect(x, y, 2, 2);
    bCtx.fillStyle = i % 2 === 0 ? '#969696' : '#5e5e5e';
    bCtx.fillRect(x, y, 2, 2);
  }

  // Costura perimetral
  cCtx.strokeStyle = 'rgba(193, 241, 123, 0.32)';
  cCtx.lineWidth = 2;
  cCtx.setLineDash([8, 6]);
  cCtx.strokeRect(10, 10, w - 20, h - 20);

  return {
    map: configureColorTexture(new THREE.CanvasTexture(colC)),
    bumpMap: configureDataTexture(new THREE.CanvasTexture(bmpC))
  };
}

function createChairMeshTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#202838';
  ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = '#121824';
  for (let y = 0; y < 256; y += 8) {
    for (let x = 0; x < 256; x += 8) {
      ctx.beginPath();
      ctx.arc(x + ((y / 8) % 2) * 4, y + 4, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  return configureColorTexture(new THREE.CanvasTexture(c), 3, 4);
}

function createConveyorBeltTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#1a202c';
  ctx.fillRect(0, 0, 256, 128);
  for (let x = 0; x < 256; x += 24) {
    ctx.fillStyle = '#283142';
    ctx.fillRect(x, 0, 6, 128);
    ctx.fillStyle = '#121720';
    ctx.fillRect(x + 6, 0, 3, 128);
  }
  return configureColorTexture(new THREE.CanvasTexture(c), 3, 1);
}

function createHazardStripeTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 64;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#d9a520';
  ctx.fillRect(0, 0, 256, 64);
  ctx.fillStyle = '#191f2a';
  for (let x = -64; x < 320; x += 36) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 18, 0);
    ctx.lineTo(x + 36, 64);
    ctx.lineTo(x + 18, 64);
    ctx.closePath();
    ctx.fill();
  }
  return configureColorTexture(new THREE.CanvasTexture(c), 3, 1);
}

function createSoftShadowTexture(shape = 'rect', opacity = 0.42) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  if (shape === 'circle') {
    const g = ctx.createRadialGradient(128, 128, 12, 128, 128, 120);
    g.addColorStop(0, `rgba(6, 10, 18, ${opacity})`);
    g.addColorStop(0.65, `rgba(6, 10, 18, ${opacity * 0.4})`);
    g.addColorStop(1, 'rgba(6, 10, 18, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
  } else {
    ctx.fillStyle = `rgba(6, 10, 18, ${opacity})`;
    ctx.filter = 'blur(22px)';
    ctx.fillRect(36, 36, 184, 184);
    ctx.filter = 'none';
  }
  return new THREE.CanvasTexture(c);
}

function createContactShadow(w, d, shape = 'rect', opacity = 0.42) {
  const mat = new THREE.MeshBasicMaterial({
    map: createSoftShadowTexture(shape, opacity),
    transparent: true,
    depthWrite: false
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat);
  mesh.rotation.x = -Math.PI / 2;
  return mesh;
}

function createWindowSkyTexture() {
  const c = document.createElement('canvas');
  c.width = 768;
  c.height = 768;
  const ctx = c.getContext('2d');

  // Céu realista de fim de tarde / crepúsculo azul profundo com horizonte quente sutil
  const sky = ctx.createLinearGradient(0, 0, 0, 768);
  sky.addColorStop(0, '#102145');
  sky.addColorStop(0.45, '#25447c');
  sky.addColorStop(0.76, '#5c7db3');
  sky.addColorStop(0.92, '#b08b7c');
  sky.addColorStop(1, '#394666');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 768, 768);

  // Estrelas sutis no topo
  for (let i = 0; i < 45; i++) {
    const sx = (i * 157 + 23) % 768;
    const sy = (i * 67 + 15) % 240;
    const sr = 0.8 + (i % 3) * 0.55;
    ctx.fillStyle = `rgba(235, 245, 255, ${0.28 + (i % 4) * 0.16})`;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Lua suave com halo
  const moonGlow = ctx.createRadialGradient(575, 145, 10, 575, 145, 105);
  moonGlow.addColorStop(0, 'rgba(255, 248, 228, 0.92)');
  moonGlow.addColorStop(0.22, 'rgba(215, 232, 255, 0.35)');
  moonGlow.addColorStop(1, 'rgba(215, 232, 255, 0)');
  ctx.fillStyle = moonGlow;
  ctx.beginPath();
  ctx.arc(575, 145, 105, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#fff9e6';
  ctx.beginPath();
  ctx.arc(575, 145, 22, 0, Math.PI * 2);
  ctx.fill();

  // Nuvens em camadas
  ctx.fillStyle = 'rgba(230, 238, 255, 0.16)';
  [
    [160, 210, 155, 28],
    [495, 275, 175, 34],
    [310, 360, 140, 24]
  ].forEach(([cx, cy, rx, ry]) => {
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  });

  // Prédios distantes (camada de fundo com névoa atmosférica)
  const farBuildings = [
    [20, 490, 90, 280], [140, 455, 110, 315], [310, 430, 100, 340],
    [460, 470, 120, 300], [620, 445, 110, 325]
  ];
  farBuildings.forEach(([x, y, w, h]) => {
    ctx.fillStyle = 'rgba(30, 46, 78, 0.72)';
    ctx.fillRect(x, y, w, h);
  });

  // Silhueta urbana em primeiro plano com janelas iluminadas quentes
  const buildings = [
    [0, 530, 108, 240], [102, 485, 96, 285], [194, 550, 86, 220],
    [274, 460, 114, 310], [380, 520, 98, 250], [472, 478, 124, 292],
    [588, 535, 94, 235], [674, 495, 105, 275]
  ];
  buildings.forEach(([x, y, w, h], idx) => {
    ctx.fillStyle = idx % 2 === 0 ? '#111b30' : '#16243f';
    ctx.fillRect(x, y, w, h);
    for (let wy = y + 20; wy < 748; wy += 28) {
      for (let wx = x + 12; wx < x + w - 14; wx += 22) {
        if ((wx * 3 + wy + idx * 7) % 5 === 0) {
          ctx.fillStyle =
            (wx + wy) % 3 === 0 ? 'rgba(255, 214, 138, 0.78)' : 'rgba(205, 235, 255, 0.42)';
          ctx.fillRect(wx, wy, 9, 13);
        }
      }
    }
  });

  return configureColorTexture(new THREE.CanvasTexture(c));
}

function createBadgeTexture(text) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 512, 512);
  g.addColorStop(0, '#1e2940');
  g.addColorStop(1, '#121929');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);
  ctx.strokeStyle = '#c1f17b';
  ctx.lineWidth = 18;
  ctx.strokeRect(16, 16, 480, 480);
  ctx.fillStyle = '#f7f6f2';
  ctx.font = '800 256px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 224, 272);
  ctx.fillStyle = '#c1f17b';
  ctx.beginPath();
  ctx.arc(388, 334, 32, 0, Math.PI * 2);
  ctx.fill();
  return configureColorTexture(new THREE.CanvasTexture(c));
}

function createBibleSpineTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 160;
  const ctx = c.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 0, 160);
  grad.addColorStop(0, '#1b1412');
  grad.addColorStop(0.5, '#2b201d');
  grad.addColorStop(1, '#171110');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 160);

  // Frisos dourados sutis nas extremidades
  ctx.fillStyle = 'rgba(218, 184, 110, 0.78)';
  ctx.fillRect(46, 12, 7, 136);
  ctx.fillRect(62, 12, 3, 136);
  ctx.fillRect(458, 12, 7, 136);
  ctx.fillRect(446, 12, 3, 136);

  // Pequena cruz dourada discreta no centro da lombada
  ctx.fillStyle = 'rgba(226, 194, 118, 0.9)';
  ctx.fillRect(210, 76, 62, 7);
  ctx.fillRect(232, 56, 7, 47);

  // Escrita sutil "BÍBLIA"
  ctx.fillStyle = 'rgba(226, 194, 118, 0.85)';
  ctx.font = '600 28px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('BÍBLIA', 292, 81);

  return configureColorTexture(new THREE.CanvasTexture(c));
}

function createBinderSpineTexture(label) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#1f2a40';
  ctx.fillRect(0, 0, 256, 512);
  ctx.fillStyle = '#c1f17b';
  ctx.fillRect(0, 56, 256, 16);
  ctx.fillRect(0, 444, 256, 12);
  // Ilhós metálico de puxar o fichário
  ctx.strokeStyle = '#9aa7bf';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(128, 405, 22, 0, Math.PI * 2);
  ctx.stroke();

  ctx.save();
  ctx.translate(128, 232);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = '#f5f6fa';
  ctx.font = '700 30px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 0, 0);
  ctx.restore();

  return configureColorTexture(new THREE.CanvasTexture(c));
}

function createMinimalCrossArtTexture() {
  const w = 768;
  const h = 1024;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');

  // Papel algodão off-white quente com textura sutil de galeria
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#f5f1e8');
  bg.addColorStop(1, '#ebe4d6');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Grão fino de papel artístico
  for (let i = 0; i < 6000; i++) {
    const px = (i * 89.3) % w;
    const py = (i * 173.7) % h;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.22)' : 'rgba(95,82,64,0.035)';
    ctx.fillRect(px, py, 2, 2);
  }

  // Passe-partout minimalista com filete interno fino
  ctx.strokeStyle = 'rgba(180, 162, 130, 0.55)';
  ctx.lineWidth = 3;
  ctx.strokeRect(58, 66, w - 116, h - 132);

  // Sombra sutil projetada pela cruz minimalista
  const cx = w / 2;
  const topY = 215;
  const botY = 815;
  const crossY = 415;
  const armHalf = 178;
  const thick = 20;

  ctx.fillStyle = 'rgba(30, 36, 48, 0.08)';
  ctx.fillRect(cx - thick / 2 + 5, topY + 6, thick, botY - topY);
  ctx.fillRect(cx - armHalf + 5, crossY - thick / 2 + 6, armHalf * 2, thick);

  // Cruz minimalista principal em grafite profundo
  ctx.fillStyle = '#1f2634';
  ctx.fillRect(cx - thick / 2, topY, thick, botY - topY);
  ctx.fillRect(cx - armHalf, crossY - thick / 2, armHalf * 2, thick);

  // Filete dourado fino acompanhando a geometria minimalista
  ctx.strokeStyle = '#c8a355';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(cx + thick / 2 + 12, topY + 26);
  ctx.lineTo(cx + thick / 2 + 12, crossY - thick / 2 - 12);
  ctx.lineTo(cx + armHalf - 22, crossY - thick / 2 - 12);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(cx - thick / 2 - 12, botY - 26);
  ctx.lineTo(cx - thick / 2 - 12, crossY + thick / 2 + 12);
  ctx.lineTo(cx - armHalf + 22, crossY + thick / 2 + 12);
  ctx.stroke();

  return configureColorTexture(new THREE.CanvasTexture(c));
}

function createLeafTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, '#5ea165');
  g.addColorStop(0.55, '#427d4a');
  g.addColorStop(1, '#2d5c35');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 256);

  // Nervura central e laterais
  ctx.strokeStyle = 'rgba(155, 212, 145, 0.42)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(64, 16);
  ctx.lineTo(64, 244);
  ctx.stroke();

  ctx.lineWidth = 1.6;
  for (let y = 48; y < 220; y += 26) {
    ctx.beginPath();
    ctx.moveTo(64, y);
    ctx.quadraticCurveTo(96, y - 10, 118, y - 24);
    ctx.moveTo(64, y);
    ctx.quadraticCurveTo(32, y - 10, 10, y - 24);
    ctx.stroke();
  }
  return configureColorTexture(new THREE.CanvasTexture(c));
}

function createSoftParticleTexture() {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  g.addColorStop(0, 'rgba(255, 250, 235, 0.95)');
  g.addColorStop(0.45, 'rgba(255, 245, 225, 0.35)');
  g.addColorStop(1, 'rgba(255, 245, 225, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

// ---------- Utilitário de telas dinâmicas de alta nitidez ----------
function createDynamicScreen(canvasW, canvasH) {
  const canvas = document.createElement('canvas');
  canvas.width = canvasW;
  canvas.height = canvasH;
  const ctx = canvas.getContext('2d');
  const texture = configureColorTexture(new THREE.CanvasTexture(canvas));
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
    ctx.fillStyle = style === 'diploma' ? '#f7f4ec' : '#eef3fa';
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = style === 'diploma' ? '#24324d' : '#1f3556';
    ctx.lineWidth = Math.round(w * 0.014);
    ctx.strokeRect(w * 0.045, h * 0.055, w * 0.91, h * 0.89);

    ctx.strokeStyle = style === 'diploma' ? '#b8944a' : '#7cb342';
    ctx.lineWidth = Math.round(w * 0.005);
    ctx.strokeRect(w * 0.068, h * 0.085, w * 0.864, h * 0.83);

    ctx.fillStyle = style === 'diploma' ? '#b8944a' : '#2d4770';
    ctx.font = `700 ${Math.round(w * 0.028)}px monospace`;
    ctx.textAlign = 'center';
    ctx.fillText(subtitle.toUpperCase(), w / 2, h * 0.24);

    ctx.fillStyle = '#151e30';
    const titleSize = Math.round(w * 0.056);
    ctx.font = `800 ${titleSize}px Georgia, "Segoe UI", serif`;
    const lines = wrapCanvasText(ctx, title, w * 0.74);
    const startY = h * 0.44 - ((lines.length - 1) * titleSize * 0.55);
    lines.forEach((ln, idx) => {
      ctx.fillText(ln, w / 2, startY + idx * titleSize * 1.2);
    });

    ctx.fillStyle = '#3c4a66';
    ctx.font = `600 ${Math.round(w * 0.032)}px "Segoe UI", Arial, sans-serif`;
    ctx.fillText('Arthur Lima', w / 2, h * 0.69);

    if (tags.length) {
      ctx.fillStyle = '#5a6882';
      ctx.font = `700 ${Math.round(w * 0.024)}px monospace`;
      ctx.fillText(tags.slice(0, 4).join('  ·  '), w / 2, h * 0.8);
    }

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
    ctx.fillStyle = '#151e30';
    ctx.fillRect(0, 0, w, h);

    const grad = ctx.createRadialGradient(w * 0.78, h * 0.2, 20, w * 0.5, h * 0.5, w * 0.85);
    grad.addColorStop(0, 'rgba(193, 241, 123, 0.25)');
    grad.addColorStop(1, 'rgba(21, 30, 48, 0)');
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

// ---------- Materiais PBR realistas ----------
const floorPBR = createWoodPBR({ base: '#75533a', grain: '#4c321f', planks: true, repeatX: 3, repeatY: 3 });
const deskPBR = createWoodPBR({ base: '#966c4c', grain: '#634129', planks: false, repeatX: 2, repeatY: 1 });
const slatPBR = createWoodPBR({ base: '#a17552', grain: '#6e492e', planks: false, repeatX: 1, repeatY: 2 });
const wallPBR = createPlasterWallPBR('#2a354b');
const rugPBR = createRugPBR();
const deskMatPBR = createDeskMatPBR();
const brushedBump = createBrushedMetalPBR();

const matFloor = new THREE.MeshStandardMaterial({
  map: floorPBR.map,
  bumpMap: floorPBR.bumpMap,
  bumpScale: 0.018,
  roughnessMap: floorPBR.roughnessMap,
  roughness: 0.72,
  metalness: 0.04,
  envMapIntensity: 0.45
});

const matDeskWood = new THREE.MeshPhysicalMaterial({
  map: deskPBR.map,
  bumpMap: deskPBR.bumpMap,
  bumpScale: 0.012,
  roughnessMap: deskPBR.roughnessMap,
  roughness: 0.56,
  metalness: 0.04,
  clearcoat: 0.16,
  clearcoatRoughness: 0.42,
  envMapIntensity: 0.55
});

const matSlatWood = new THREE.MeshStandardMaterial({
  map: slatPBR.map,
  bumpMap: slatPBR.bumpMap,
  bumpScale: 0.01,
  roughness: 0.6,
  metalness: 0.04,
  envMapIntensity: 0.4
});

const matWall = new THREE.MeshStandardMaterial({
  map: wallPBR.map,
  bumpMap: wallPBR.bumpMap,
  bumpScale: 0.008,
  roughness: 0.9,
  metalness: 0.02,
  envMapIntensity: 0.25
});

const matWallOuter = new THREE.MeshStandardMaterial({
  color: '#141c2c',
  roughness: 0.86,
  metalness: 0.06,
  envMapIntensity: 0.2
});

const matTrim = new THREE.MeshStandardMaterial({
  color: '#171f2e',
  roughness: 0.48,
  metalness: 0.35,
  envMapIntensity: 0.65
});

const matDark = new THREE.MeshStandardMaterial({
  color: '#1d2536',
  bumpMap: brushedBump,
  bumpScale: 0.003,
  roughness: 0.42,
  metalness: 0.42,
  envMapIntensity: 0.7
});

const matMatteBlack = new THREE.MeshStandardMaterial({
  color: '#202838',
  roughness: 0.74,
  metalness: 0.15,
  envMapIntensity: 0.35
});

const matMetal = new THREE.MeshStandardMaterial({
  color: '#7d8ba3',
  bumpMap: brushedBump,
  bumpScale: 0.005,
  roughness: 0.32,
  metalness: 0.78,
  envMapIntensity: 0.95
});

const matSteel = new THREE.MeshStandardMaterial({
  color: '#ccd6e6',
  bumpMap: brushedBump,
  bumpScale: 0.004,
  roughness: 0.24,
  metalness: 0.88,
  envMapIntensity: 1.05
});

const matGold = new THREE.MeshStandardMaterial({
  color: '#d8b25a',
  roughness: 0.26,
  metalness: 0.86,
  envMapIntensity: 1.0
});

const matGlass = new THREE.MeshPhysicalMaterial({
  color: '#6b85b3',
  roughness: 0.06,
  metalness: 0.08,
  clearcoat: 1.0,
  clearcoatRoughness: 0.05,
  reflectivity: 0.9,
  transparent: true,
  opacity: 0.26,
  envMapIntensity: 1.25
});

const matScreenGlass = new THREE.MeshPhysicalMaterial({
  color: '#ffffff',
  roughness: 0.1,
  metalness: 0.04,
  clearcoat: 1.0,
  clearcoatRoughness: 0.08,
  transparent: true,
  opacity: 0.035,
  depthWrite: false,
  envMapIntensity: 0.9
});

const matCeramicPot = new THREE.MeshPhysicalMaterial({
  color: '#e8e2d7',
  roughness: 0.34,
  metalness: 0.02,
  clearcoat: 0.55,
  clearcoatRoughness: 0.25,
  envMapIntensity: 0.65
});

const matSoil = new THREE.MeshStandardMaterial({
  color: '#2b1e16',
  roughness: 0.96,
  metalness: 0.0,
  envMapIntensity: 0.15
});

const matPlantLeaf = new THREE.MeshStandardMaterial({
  map: createLeafTexture(),
  roughness: 0.48,
  metalness: 0.02,
  side: THREE.DoubleSide,
  envMapIntensity: 0.45
});

const matCable = new THREE.MeshStandardMaterial({
  color: '#151922',
  roughness: 0.65,
  metalness: 0.1
});

const matWarmBulb = new THREE.MeshStandardMaterial({
  color: '#fff4d9',
  emissive: '#ffca75',
  emissiveIntensity: 2.6,
  roughness: 0.15
});

const matLedStrip = new THREE.MeshStandardMaterial({
  color: '#c1f17b',
  emissive: '#c1f17b',
  emissiveIntensity: 1.35,
  roughness: 0.2
});

// Helper de folha botânica curvada (substitui esferas/cones nas plantas)
function createCurvedLeafGeometry(width = 0.22, length = 0.38) {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(width * 0.65, length * 0.22, width * 0.58, length * 0.72, 0, length);
  shape.bezierCurveTo(-width * 0.58, length * 0.72, -width * 0.65, length * 0.22, 0, 0);

  const geo = new THREE.ShapeGeometry(shape, 8);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const t = y / length;
    const archZ = Math.sin(t * Math.PI) * length * 0.16 - t * t * length * 0.18;
    const cupZ = Math.abs(x) * 0.18;
    pos.setZ(i, archZ + cupZ);
  }
  geo.computeVertexNormals();
  return geo;
}

const largeLeafGeo = createCurvedLeafGeometry(0.28, 0.44);
const smallLeafGeo = createCurvedLeafGeometry(0.14, 0.22);

// Helper de livro realista (capa + miolo de folhas creme)
function createRealisticBook(bw, bh, bd, coverColor) {
  const g = new THREE.Group();
  const coverMat = new THREE.MeshStandardMaterial({ color: coverColor, roughness: 0.68, envMapIntensity: 0.35 });
  const pagesMat = new THREE.MeshStandardMaterial({ color: '#ece3cf', roughness: 0.85, envMapIntensity: 0.2 });

  const spine = new THREE.Mesh(new RoundedBoxGeometry(bw, bh, bd, 2, 0.008), coverMat);
  spine.castShadow = true;
  spine.receiveShadow = true;
  g.add(spine);

  const pages = new THREE.Mesh(new THREE.BoxGeometry(bw - 0.012, bh - 0.016, bd - 0.012), pagesMat);
  pages.position.set(0, 0.003, -0.004);
  g.add(pages);

  // Friso discreto na lombada
  const band = new THREE.Mesh(new THREE.BoxGeometry(bw + 0.003, 0.014, 0.008), matGold);
  band.position.set(0, bh * 0.26, bd / 2 - 0.002);
  g.add(band);

  return g;
}

// Helper de cabo curvo suave
function addCable(parent, points, radius = 0.011, material = matCable) {
  const curve = new THREE.CatmullRomCurve3(points.map(([x, y, z]) => new THREE.Vector3(x, y, z)));
  const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 18, radius, 8, false), material);
  mesh.castShadow = true;
  parent.add(mesh);
  return mesh;
}

// ---------- 1. Arquitetura da Sala de Estudo ----------
const roomGroup = new THREE.Group();
scene.add(roomGroup);

// Piso de tábuas de madeira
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

// Rodapés com chanfro e sombra de contato
const baseboardBack = new THREE.Mesh(new RoundedBoxGeometry(9.45, 0.17, 0.06, 2, 0.008), matTrim);
baseboardBack.position.set(0.1, 0.085, -3.575);
baseboardBack.receiveShadow = true;
roomGroup.add(baseboardBack);

const baseboardLeft = new THREE.Mesh(new RoundedBoxGeometry(0.06, 0.17, 7.45, 2, 0.008), matTrim);
baseboardLeft.position.set(-4.575, 0.085, 0.05);
baseboardLeft.receiveShadow = true;
roomGroup.add(baseboardLeft);

// Sanca discreta no topo das paredes
const crownBack = new THREE.Mesh(new THREE.BoxGeometry(9.5, 0.07, 0.07), matTrim);
crownBack.position.set(0.1, 4.66, -3.57);
roomGroup.add(crownBack);
const crownLeft = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 7.5), matTrim);
crownLeft.position.set(-4.57, 4.66, 0.05);
roomGroup.add(crownLeft);

// Sombras de contato suaves no piso (efeito Ambient Occlusion)
const rugAO = createContactShadow(4.75, 3.55, 'rect', 0.36);
rugAO.position.set(-0.35, 0.003, 0.15);
roomGroup.add(rugAO);

const deskAO = createContactShadow(8.1, 2.2, 'rect', 0.38);
deskAO.position.set(0.08, 0.004, -2.55);
roomGroup.add(deskAO);

const sideDeskAO = createContactShadow(2.4, 4.1, 'rect', 0.34);
sideDeskAO.position.set(2.98, 0.004, 0.35);
roomGroup.add(sideDeskAO);

// Tapete tecido com borda arredondada
const rug = new THREE.Mesh(
  new RoundedBoxGeometry(4.4, 0.028, 3.2, 2, 0.01),
  new THREE.MeshStandardMaterial({
    map: rugPBR.map,
    bumpMap: rugPBR.bumpMap,
    bumpScale: 0.014,
    roughness: 0.94,
    metalness: 0.0,
    envMapIntensity: 0.18
  })
);
rug.position.set(-0.35, 0.014, 0.15);
rug.receiveShadow = true;
roomGroup.add(rug);

// Painel ripado acústico atrás do setup (feltro + ripas chanfradas)
const feltBack = new THREE.Mesh(
  new THREE.BoxGeometry(3.88, 2.96, 0.032),
  new THREE.MeshStandardMaterial({ color: '#141924', roughness: 0.95, envMapIntensity: 0.15 })
);
feltBack.position.set(-0.28, 2.52, -3.58);
feltBack.receiveShadow = true;
roomGroup.add(feltBack);

for (let i = 0; i < 21; i++) {
  const slat = new THREE.Mesh(new RoundedBoxGeometry(0.11, 2.92, 0.052, 2, 0.008), matSlatWood);
  slat.position.set(-2.08 + i * 0.18, 2.52, -3.548);
  slat.castShadow = true;
  slat.receiveShadow = true;
  roomGroup.add(slat);
}

// Quadro decorativo minimalista com cruz na parede de fundo (equilíbrio à esquerda do ripado)
{
  const crossFrameGroup = new THREE.Group();
  crossFrameGroup.position.set(-3.36, 3.36, -3.575);

  // Sombra suave na parede atrás da moldura
  const wallShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.06, 1.32),
    new THREE.MeshBasicMaterial({
      map: createSoftShadowTexture('rect', 0.34),
      transparent: true,
      depthWrite: false
    })
  );
  wallShadow.position.z = -0.018;
  crossFrameGroup.add(wallShadow);

  // Moldura externa slim fosca
  const frameOuter = new THREE.Mesh(new RoundedBoxGeometry(0.88, 1.14, 0.052, 3, 0.012), matTrim);
  frameOuter.castShadow = true;
  crossFrameGroup.add(frameOuter);

  // Filete interno dourado sutil
  const frameInner = new THREE.Mesh(new RoundedBoxGeometry(0.79, 1.05, 0.036, 2, 0.008), matGold);
  frameInner.position.z = 0.012;
  crossFrameGroup.add(frameInner);

  // Arte minimalista impressa em papel algodão
  const artFace = new THREE.Mesh(
    new THREE.PlaneGeometry(0.75, 1.01),
    new THREE.MeshStandardMaterial({
      map: createMinimalCrossArtTexture(),
      roughness: 0.82,
      metalness: 0.02,
      envMapIntensity: 0.2
    })
  );
  artFace.position.z = 0.032;
  crossFrameGroup.add(artFace);

  // Vidro discreto de galeria
  const artGlass = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 1.01), matScreenGlass);
  artGlass.position.z = 0.036;
  crossFrameGroup.add(artGlass);

  roomGroup.add(crossFrameGroup);
}

// Tomada elétrica discreta sob a mesa
{
  const outletPlate = new THREE.Mesh(new RoundedBoxGeometry(0.14, 0.2, 0.016, 2, 0.004), matCeramicPot);
  outletPlate.position.set(-1.35, 0.48, -3.59);
  roomGroup.add(outletPlate);
  const socketHole = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.07, 0.018), matTrim);
  socketHole.position.set(-1.35, 0.48, -3.585);
  roomGroup.add(socketHole);
}

// Janela arquitetônica com vidro reflexivo, persiana e feixe suave de luz do entardecer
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

  // Camada de vidro físico com reflexo sutil
  const glassPane = new THREE.Mesh(new THREE.PlaneGeometry(2.05, 1.85), matGlass);
  glassPane.position.z = 0.036;
  winGroup.add(glassPane);

  // Persiana superior parcialmente recolhida
  for (let i = 0; i < 6; i++) {
    const blindSlat = new THREE.Mesh(new THREE.BoxGeometry(2.02, 0.036, 0.014), matTrim);
    blindSlat.position.set(0, 0.85 - i * 0.048, 0.068);
    blindSlat.rotation.x = 0.35;
    winGroup.add(blindSlat);
  }

  const frameTop = new THREE.Mesh(new RoundedBoxGeometry(2.26, 0.11, 0.15, 2, 0.012), matTrim);
  frameTop.position.set(0, 0.95, 0.04);
  winGroup.add(frameTop);

  const frameBot = new THREE.Mesh(new RoundedBoxGeometry(2.38, 0.095, 0.27, 2, 0.014), matDeskWood);
  frameBot.position.set(0, -0.95, 0.09);
  frameBot.castShadow = true;
  frameBot.receiveShadow = true;
  winGroup.add(frameBot);

  [-1.07, 1.07].forEach((fx) => {
    const side = new THREE.Mesh(new RoundedBoxGeometry(0.1, 1.98, 0.15, 2, 0.012), matTrim);
    side.position.set(fx, 0, 0.04);
    winGroup.add(side);
  });

  const mullionV = new THREE.Mesh(new THREE.BoxGeometry(0.045, 1.86, 0.075), matTrim);
  mullionV.position.set(0, 0, 0.042);
  winGroup.add(mullionV);
  const mullionH = new THREE.Mesh(new THREE.BoxGeometry(2.06, 0.045, 0.075), matTrim);
  mullionH.position.set(0, 0.15, 0.042);
  winGroup.add(mullionH);

  // Suculenta realista no peitoril
  const miniPot = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.078, 0.16, 20), matCeramicPot);
  miniPot.position.set(-0.62, -0.82, 0.13);
  miniPot.castShadow = true;
  winGroup.add(miniPot);
  const miniSoil = new THREE.Mesh(new THREE.CircleGeometry(0.095, 16), matSoil);
  miniSoil.rotation.x = -Math.PI / 2;
  miniSoil.position.set(-0.62, -0.742, 0.13);
  winGroup.add(miniSoil);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const petal = new THREE.Mesh(smallLeafGeo, matPlantLeaf);
    petal.scale.set(0.52, 0.55, 0.52);
    petal.position.set(-0.62 + Math.cos(a) * 0.02, -0.74, 0.13 + Math.sin(a) * 0.02);
    petal.rotation.y = a;
    petal.rotation.x = 0.55 + (i % 2) * 0.25;
    winGroup.add(petal);
  }

  roomGroup.add(winGroup);

  // Feixe suave de luz azulada entrando pela janela
  const beamCanvas = document.createElement('canvas');
  beamCanvas.width = 128;
  beamCanvas.height = 256;
  const bctx = beamCanvas.getContext('2d');
  const bg = bctx.createLinearGradient(0, 0, 0, 256);
  bg.addColorStop(0, 'rgba(155, 198, 255, 0.16)');
  bg.addColorStop(0.55, 'rgba(140, 185, 255, 0.05)');
  bg.addColorStop(1, 'rgba(140, 185, 255, 0)');
  bctx.fillStyle = bg;
  bctx.fillRect(0, 0, 128, 256);
  const beamMat = new THREE.MeshBasicMaterial({
    map: new THREE.CanvasTexture(beamCanvas),
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide
  });
  const windowBeam = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 3.2), beamMat);
  windowBeam.position.set(-3.45, 1.55, 1.45);
  windowBeam.rotation.y = Math.PI / 2;
  windowBeam.rotation.x = -0.68;
  roomGroup.add(windowBeam);
}

// Prateleiras suspensas com bordas chanfradas
function addShelf(x, y, width) {
  const shelf = new THREE.Mesh(new RoundedBoxGeometry(width, 0.072, 0.45, 2, 0.01), matDeskWood);
  shelf.position.set(x, y, -3.38);
  shelf.castShadow = true;
  shelf.receiveShadow = true;
  roomGroup.add(shelf);

  [-width * 0.38, width * 0.38].forEach((bx) => {
    const bracket = new THREE.Mesh(new RoundedBoxGeometry(0.038, 0.16, 0.32, 2, 0.006), matTrim);
    bracket.position.set(x + bx, y - 0.11, -3.42);
    roomGroup.add(bracket);
  });
}

addShelf(-0.28, 3.48, 3.3);
addShelf(3.0, 3.48, 2.2);

// Livros verticais realistas na prateleira central
const bookColors = ['#3d5c85', '#7ea352', '#2b3b59', '#9e4f4a', '#486b61', '#b88b5a', '#35435e'];
let bookCursor = -1.72;
for (let i = 0; i < 9; i++) {
  const bw = 0.072 + (i % 3) * 0.016;
  const bh = 0.33 + (i % 4) * 0.048;
  const book = createRealisticBook(bw, bh, 0.255, bookColors[i % bookColors.length]);
  book.position.set(bookCursor + bw / 2, 3.516 + bh / 2, -3.38);
  if (i === 8) {
    book.position.x += 0.04;
    book.rotation.z = -0.14;
  }
  roomGroup.add(book);
  bookCursor += bw + 0.015;
}

// Pilha horizontal de livros + BÍBLIA discreta e refinada no topo da pilha
{
  const stackX = -0.25;
  const stackZ = -3.36;
  const shelfTopY = 3.516;

  const baseBook1 = createRealisticBook(0.46, 0.068, 0.3, '#334566');
  baseBook1.position.set(stackX, shelfTopY + 0.034, stackZ);
  baseBook1.rotation.y = 0.04;
  roomGroup.add(baseBook1);

  const baseBook2 = createRealisticBook(0.42, 0.058, 0.28, '#4e6b60');
  baseBook2.position.set(stackX + 0.01, shelfTopY + 0.068 + 0.029, stackZ);
  baseBook2.rotation.y = -0.05;
  roomGroup.add(baseBook2);

  // Bíblia discreta no topo (couro fosco, miolo creme dourado, lombada com cruz dourada e fitilho curvo)
  const bibleGroup = new THREE.Group();
  bibleGroup.position.set(stackX - 0.01, shelfTopY + 0.068 + 0.058 + 0.046, stackZ + 0.01);
  bibleGroup.rotation.y = 0.03;

  const matLeather = new THREE.MeshStandardMaterial({
    color: '#211917',
    roughness: 0.62,
    metalness: 0.06,
    envMapIntensity: 0.42
  });
  const matPages = new THREE.MeshStandardMaterial({
    color: '#ede2c6',
    roughness: 0.72,
    metalness: 0.12,
    envMapIntensity: 0.45
  });
  const matBibleSpine = new THREE.MeshStandardMaterial({
    map: createBibleSpineTexture(),
    roughness: 0.55,
    metalness: 0.1,
    envMapIntensity: 0.5
  });

  const pagesBlock = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.072, 0.235), matPages);
  pagesBlock.position.set(0.008, 0, -0.004);
  bibleGroup.add(pagesBlock);

  const topCover = new THREE.Mesh(new RoundedBoxGeometry(0.375, 0.014, 0.258, 2, 0.004), matLeather);
  topCover.position.y = 0.041;
  topCover.castShadow = true;
  bibleGroup.add(topCover);

  const botCover = new THREE.Mesh(new RoundedBoxGeometry(0.375, 0.014, 0.258, 2, 0.004), matLeather);
  botCover.position.y = -0.041;
  bibleGroup.add(botCover);

  const spineMesh = new THREE.Mesh(new THREE.BoxGeometry(0.372, 0.094, 0.018), [
    matLeather, matLeather, matLeather, matLeather, matBibleSpine, matLeather
  ]);
  spineMesh.position.z = 0.122;
  spineMesh.castShadow = true;
  bibleGroup.add(spineMesh);

  // Fitilho dourado natural saindo da Bíblia
  const ribbonMat = new THREE.MeshStandardMaterial({ color: '#c99f4c', roughness: 0.48, metalness: 0.2 });
  addCable(
    bibleGroup,
    [
      [0.14, -0.004, 0.04],
      [0.2, -0.01, 0.055],
      [0.23, -0.055, 0.068],
      [0.222, -0.14, 0.076]
    ],
    0.0055,
    ribbonMat
  );

  roomGroup.add(bibleGroup);
}

// Planta realista na prateleira central (folhas botânicas curvadas + vaso cerâmico)
{
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.108, 0.22, 22), matCeramicPot);
  pot.position.set(0.95, 3.625, -3.36);
  pot.castShadow = true;
  roomGroup.add(pot);

  const soil = new THREE.Mesh(new THREE.CircleGeometry(0.128, 18), matSoil);
  soil.rotation.x = -Math.PI / 2;
  soil.position.set(0.95, 3.732, -3.36);
  roomGroup.add(soil);

  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2 + (i % 2) * 0.25;
    const leaf = new THREE.Mesh(smallLeafGeo, matPlantLeaf);
    const isOuter = i >= 6;
    const scale = isOuter ? 1.15 + (i % 3) * 0.18 : 0.85 + (i % 2) * 0.15;
    leaf.scale.set(scale, scale, scale);
    leaf.position.set(
      0.95 + Math.cos(a) * (isOuter ? 0.065 : 0.03),
      3.735 + (isOuter ? 0.01 : 0.03),
      -3.36 + Math.sin(a) * (isOuter ? 0.065 : 0.03)
    );
    leaf.rotation.y = a;
    leaf.rotation.x = isOuter ? 1.08 + (i % 3) * 0.18 : 0.58 + (i % 2) * 0.16;
    leaf.castShadow = true;
    roomGroup.add(leaf);
  }
}

// Fichários e caixas na prateleira superior direita (acima dos Certificados)
{
  const binderCert = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.42, 0.32), [
    matDark, matDark, matDark, matDark,
    new THREE.MeshStandardMaterial({ map: createBinderSpineTexture('CERTIFICADOS'), roughness: 0.48 }),
    matDark
  ]);
  binderCert.position.set(2.26, 3.726, -3.36);
  binderCert.castShadow = true;
  roomGroup.add(binderCert);

  const binderCursos = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.42, 0.32), [
    matDark, matDark, matDark, matDark,
    new THREE.MeshStandardMaterial({ map: createBinderSpineTexture('CURSOS · TI'), roughness: 0.48 }),
    matDark
  ]);
  binderCursos.position.set(2.44, 3.726, -3.36);
  binderCursos.castShadow = true;
  roomGroup.add(binderCursos);

  [3.08, 3.66].forEach((bx, idx) => {
    const box = new THREE.Mesh(
      new RoundedBoxGeometry(0.48, 0.26, 0.3, 2, 0.012),
      idx === 0 ? matMetal : matDark
    );
    box.position.set(bx, 3.646, -3.37);
    box.castShadow = true;
    roomGroup.add(box);
    const lid = new THREE.Mesh(new RoundedBoxGeometry(0.5, 0.032, 0.32, 2, 0.008), matTrim);
    lid.position.set(bx, 3.78, -3.37);
    roomGroup.add(lid);
  });
}

// Planta grande de piso realista (vaso torneado + caules curvos + folhas botânicas)
{
  const potProfile = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.21, 0.0),
    new THREE.Vector2(0.25, 0.14),
    new THREE.Vector2(0.29, 0.38),
    new THREE.Vector2(0.275, 0.45),
    new THREE.Vector2(0.24, 0.45),
    new THREE.Vector2(0.24, 0.38)
  ];
  const floorPot = new THREE.Mesh(new THREE.LatheGeometry(potProfile, 26), matCeramicPot);
  floorPot.position.set(-3.95, 0.0, 2.85);
  floorPot.castShadow = true;
  floorPot.receiveShadow = true;
  roomGroup.add(floorPot);

  const potAO = createContactShadow(0.85, 0.85, 'circle', 0.44);
  potAO.position.set(-3.95, 0.004, 2.85);
  roomGroup.add(potAO);

  const potSoil = new THREE.Mesh(new THREE.CircleGeometry(0.24, 20), matSoil);
  potSoil.rotation.x = -Math.PI / 2;
  potSoil.position.set(-3.95, 0.39, 2.85);
  roomGroup.add(potSoil);

  const stemMat = new THREE.MeshStandardMaterial({ color: '#335c36', roughness: 0.72 });
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2 + 0.15;
    const h = 0.78 + (i % 3) * 0.22;
    const reach = 0.26 + (i % 3) * 0.11;
    const endX = -3.95 + Math.cos(a) * reach;
    const endZ = 2.85 + Math.sin(a) * reach;
    const endY = 0.38 + h;

    addCable(
      roomGroup,
      [
        [-3.95 + Math.cos(a) * 0.04, 0.37, 2.85 + Math.sin(a) * 0.04],
        [-3.95 + Math.cos(a) * reach * 0.55, 0.38 + h * 0.62, 2.85 + Math.sin(a) * reach * 0.55],
        [endX, endY, endZ]
      ],
      0.013,
      stemMat
    );

    const leaf = new THREE.Mesh(largeLeafGeo, matPlantLeaf);
    const sc = 0.88 + (i % 3) * 0.18;
    leaf.scale.set(sc, sc, sc);
    leaf.position.set(endX, endY, endZ);
    leaf.rotation.y = -a + Math.PI / 2;
    leaf.rotation.x = 0.65 + (i % 2) * 0.22;
    leaf.castShadow = true;
    roomGroup.add(leaf);
  }
}

// ---------- 2. Mesa de Estudo em L + Cadeira + Luminária ----------
const deskGroup = new THREE.Group();
scene.add(deskGroup);

const mainTop = new THREE.Mesh(new RoundedBoxGeometry(7.96, 0.085, 1.92, 3, 0.018), matDeskWood);
mainTop.position.set(0.08, DESK_TOP_Y - 0.042, -2.55);
mainTop.receiveShadow = true;
mainTop.castShadow = true;
deskGroup.add(mainTop);

const sideTop = new THREE.Mesh(new RoundedBoxGeometry(2.16, 0.085, 3.92, 3, 0.018), matDeskWood);
sideTop.position.set(2.98, DESK_TOP_Y - 0.042, 0.35);
sideTop.receiveShadow = true;
sideTop.castShadow = true;
deskGroup.add(sideTop);

// Passa-cabos metálico discreto na mesa
const grommet = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.012, 20), matTrim);
grommet.position.set(-1.12, DESK_TOP_Y + 0.002, -3.12);
deskGroup.add(grommet);

const deskLed = new THREE.Mesh(new THREE.BoxGeometry(7.4, 0.026, 0.026), matLedStrip);
deskLed.position.set(0.05, DESK_TOP_Y - 0.042, -3.52);
deskGroup.add(deskLed);

[
  [-3.78, -3.4], [-3.78, -1.7],
  [3.92, -3.4], [3.92, 2.18],
  [2.02, 2.18], [2.02, -1.7]
].forEach(([lx, lz]) => {
  const leg = new THREE.Mesh(new RoundedBoxGeometry(0.08, DESK_TOP_Y - 0.08, 0.08, 2, 0.012), matTrim);
  leg.position.set(lx, (DESK_TOP_Y - 0.08) / 2, lz);
  leg.castShadow = true;
  deskGroup.add(leg);

  const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.02, 14), matMetal);
  foot.position.set(lx, 0.01, lz);
  deskGroup.add(foot);
});

// Gaveteiro detalhado com frestas e puxadores metálicos
const drawers = new THREE.Mesh(new RoundedBoxGeometry(0.76, 0.96, 1.1, 2, 0.018), matDark);
drawers.position.set(-3.28, 0.48, -2.45);
drawers.castShadow = true;
drawers.receiveShadow = true;
deskGroup.add(drawers);
[0.24, 0.52, 0.8].forEach((hy) => {
  const face = new THREE.Mesh(new RoundedBoxGeometry(0.72, 0.25, 0.024, 2, 0.008), matMatteBlack);
  face.position.set(-3.28, hy - 0.02, -1.896);
  deskGroup.add(face);
  const handle = new THREE.Mesh(new RoundedBoxGeometry(0.24, 0.024, 0.032, 2, 0.008), matSteel);
  handle.position.set(-3.28, hy, -1.876);
  deskGroup.add(handle);
});

// Luminária articulada de arquiteto posicionada livre entre o Perfil e o PC
const lampGroup = new THREE.Group();
lampGroup.position.set(-2.42, DESK_TOP_Y, -3.16);
const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.18, 0.04, 26), matTrim);
lampBase.position.y = 0.02;
lampBase.castShadow = true;
lampGroup.add(lampBase);

const lampPivot = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.056, 14), matGold);
lampPivot.rotation.z = Math.PI / 2;
lampPivot.position.set(0, 0.058, 0);
lampGroup.add(lampPivot);

const lampArm1 = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.017, 0.66, 12), matTrim);
lampArm1.position.set(0, 0.36, 0.05);
lampArm1.rotation.x = 0.16;
lampArm1.castShadow = true;
lampGroup.add(lampArm1);

const lampJoint = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.056, 14), matGold);
lampJoint.rotation.z = Math.PI / 2;
lampJoint.position.set(0.01, 0.67, 0.1);
lampGroup.add(lampJoint);

const lampArm2 = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.56, 12), matTrim);
lampArm2.position.set(0.09, 0.84, 0.29);
lampArm2.rotation.x = 0.94;
lampArm2.rotation.z = -0.26;
lampArm2.castShadow = true;
lampGroup.add(lampArm2);

const shadePoints = [
  new THREE.Vector2(0.028, 0.22),
  new THREE.Vector2(0.072, 0.185),
  new THREE.Vector2(0.132, 0.105),
  new THREE.Vector2(0.18, 0.0)
];
const lampShadeMat = new THREE.MeshPhysicalMaterial({
  color: '#1b2334',
  roughness: 0.32,
  metalness: 0.55,
  clearcoat: 0.45,
  side: THREE.DoubleSide,
  envMapIntensity: 0.9
});
const lampHead = new THREE.Group();
lampHead.position.set(0.18, 0.98, 0.52);
lampHead.rotation.x = 0.34;
lampHead.rotation.z = -0.22;

const lampShade = new THREE.Mesh(new THREE.LatheGeometry(shadePoints, 26), lampShadeMat);
lampShade.position.y = -0.18;
lampShade.castShadow = true;
lampHead.add(lampShade);

const lampBulb = new THREE.Mesh(new THREE.SphereGeometry(0.052, 16, 16), matWarmBulb);
lampBulb.position.y = -0.11;
lampHead.add(lampBulb);

// Cone volumétrico bem sutil sob a cúpula da luminária
const coneMat = new THREE.MeshBasicMaterial({
  color: 0xffd28a,
  transparent: true,
  opacity: 0.05,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
  side: THREE.DoubleSide
});
const lampBeamCone = new THREE.Mesh(new THREE.ConeGeometry(0.62, 1.05, 24, 1, true), coneMat);
lampBeamCone.position.y = -0.68;
lampHead.add(lampBeamCone);

lampGroup.add(lampHead);
addCable(lampGroup, [[0, 0.02, -0.15], [-0.08, 0.015, -0.28], [-0.12, -0.06, -0.38]], 0.008);
deskGroup.add(lampGroup);

// Cadeira ergonômica esculpida com encosto em tela mesh e pistão cromado
{
  const chair = new THREE.Group();
  chair.position.set(-0.35, 0, -0.82);
  chair.rotation.y = 0.22;

  const chairAO = createContactShadow(1.05, 1.05, 'circle', 0.46);
  chairAO.position.set(0, 0.005, 0);
  chair.add(chairAO);

  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const arm = new THREE.Mesh(new RoundedBoxGeometry(0.058, 0.042, 0.42, 2, 0.01), matMetal);
    arm.position.set(Math.sin(a) * 0.2, 0.085, Math.cos(a) * 0.2);
    arm.rotation.y = a;
    arm.castShadow = true;
    chair.add(arm);

    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.042, 14), matTrim);
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(Math.sin(a) * 0.38, 0.036, Math.cos(a) * 0.38);
    chair.add(wheel);
  }
  const piston = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.052, 0.48, 16), matSteel);
  piston.position.y = 0.32;
  chair.add(piston);

  const seat = new THREE.Mesh(new RoundedBoxGeometry(0.76, 0.11, 0.72, 4, 0.042), matMatteBlack);
  seat.position.set(0, 0.58, 0);
  seat.castShadow = true;
  seat.receiveShadow = true;
  chair.add(seat);

  const meshBackMat = new THREE.MeshStandardMaterial({
    map: createChairMeshTexture(),
    roughness: 0.72,
    metalness: 0.15,
    envMapIntensity: 0.35
  });
  const backrest = new THREE.Mesh(new RoundedBoxGeometry(0.66, 0.88, 0.055, 3, 0.022), meshBackMat);
  backrest.position.set(0, 1.09, 0.33);
  backrest.rotation.x = 0.1;
  backrest.castShadow = true;
  chair.add(backrest);

  // Estrutura ergonômica traseira em Y metálico (deixa a tela mesh visível)
  const spinePost = new THREE.Mesh(new RoundedBoxGeometry(0.085, 0.52, 0.042, 2, 0.014), matMetal);
  spinePost.position.set(0, 0.86, 0.365);
  spinePost.rotation.x = 0.1;
  chair.add(spinePost);
  [-0.14, 0.14].forEach((sx) => {
    const branch = new THREE.Mesh(new RoundedBoxGeometry(0.055, 0.36, 0.036, 2, 0.012), matMetal);
    branch.position.set(sx, 1.19, 0.388);
    branch.rotation.x = 0.1;
    branch.rotation.z = sx > 0 ? -0.68 : 0.68;
    chair.add(branch);
  });
  const lumbar = new THREE.Mesh(new RoundedBoxGeometry(0.56, 0.048, 0.032, 2, 0.012), matLedStrip);
  lumbar.position.set(0, 0.96, 0.362);
  lumbar.rotation.x = 0.1;
  chair.add(lumbar);

  const headrest = new THREE.Mesh(new RoundedBoxGeometry(0.42, 0.19, 0.09, 4, 0.04), matMatteBlack);
  headrest.position.set(0, 1.66, 0.38);
  headrest.castShadow = true;
  chair.add(headrest);

  [-0.4, 0.4].forEach((ax) => {
    const post = new THREE.Mesh(new RoundedBoxGeometry(0.048, 0.28, 0.05, 2, 0.01), matMetal);
    post.position.set(ax, 0.72, 0.05);
    chair.add(post);
    const pad = new THREE.Mesh(new RoundedBoxGeometry(0.095, 0.042, 0.36, 3, 0.016), matMatteBlack);
    pad.position.set(ax, 0.87, 0.02);
    pad.castShadow = true;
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

  const standAO = createContactShadow(1.22, 0.65, 'rect', 0.35);
  standAO.position.set(0, 0.002, 0);
  group.add(standAO);

  const standBase = new THREE.Mesh(new RoundedBoxGeometry(1.06, 0.052, 0.48, 3, 0.014), matDark);
  standBase.position.y = 0.026;
  standBase.castShadow = true;
  standBase.receiveShadow = true;
  group.add(standBase);

  const accentBar = new THREE.Mesh(new RoundedBoxGeometry(0.96, 0.018, 0.028, 2, 0.006), haloMat);
  accentBar.position.set(0, 0.055, 0.22);
  group.add(accentBar);

  const frame = new THREE.Mesh(new RoundedBoxGeometry(0.96, 1.24, 0.072, 3, 0.018), matDark);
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

  const photoGlass = new THREE.Mesh(new THREE.PlaneGeometry(0.82, 1.04), matScreenGlass);
  photoGlass.position.set(0, 0.68, 0.005);
  photoGlass.rotation.x = -0.08;
  group.add(photoGlass);

  const photoRim = new THREE.Mesh(new RoundedBoxGeometry(0.87, 1.09, 0.015, 2, 0.006), haloMat);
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

  // Caderno de anotações realista com miolo de folhas e caneta metálica
  const notebookGroup = new THREE.Group();
  notebookGroup.position.set(0.18, 0.018, 0.52);
  notebookGroup.rotation.y = -0.22;
  const nbCover = new THREE.Mesh(
    new RoundedBoxGeometry(0.42, 0.032, 0.56, 2, 0.008),
    new THREE.MeshStandardMaterial({ color: '#2b3b59', roughness: 0.72, envMapIntensity: 0.35 })
  );
  nbCover.castShadow = true;
  notebookGroup.add(nbCover);
  const nbPages = new THREE.Mesh(
    new THREE.BoxGeometry(0.4, 0.022, 0.54),
    new THREE.MeshStandardMaterial({ color: '#efe8d8', roughness: 0.85 })
  );
  nbPages.position.x = 0.012;
  notebookGroup.add(nbPages);
  group.add(notebookGroup);

  const pen = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.009, 0.35, 12), matSteel);
  pen.rotation.z = Math.PI / 2;
  pen.rotation.y = 0.4;
  pen.position.set(0.24, 0.044, 0.54);
  pen.castShadow = true;
  group.add(pen);
  const penTip = new THREE.Mesh(new THREE.ConeGeometry(0.009, 0.032, 10), haloMat);
  penTip.rotation.z = -Math.PI / 2;
  penTip.position.set(0.41, 0.044, 0.47);
  group.add(penTip);
}

// ---------- Estação 2: PC (Projetos Web) ----------
const webScreen = createDynamicScreen(1600, 900);
const webStation = createStationGroup('web', -0.35, DESK_TOP_Y, -2.65, 0);
const pcFans = [];
const steamSprites = [];
{
  const { group, haloMat } = webStation;

  // Desk mat com costura e textura de feltro/couro
  const deskMat = new THREE.Mesh(
    new RoundedBoxGeometry(2.58, 0.014, 1.04, 2, 0.006),
    new THREE.MeshStandardMaterial({
      map: deskMatPBR.map,
      bumpMap: deskMatPBR.bumpMap,
      bumpScale: 0.006,
      roughness: 0.86,
      metalness: 0.05,
      envMapIntensity: 0.22
    })
  );
  deskMat.position.set(0.05, 0.007, 0.36);
  deskMat.receiveShadow = true;
  group.add(deskMat);

  // Braço articulado de monitor preso na borda traseira
  const clamp = new THREE.Mesh(new RoundedBoxGeometry(0.16, 0.48, 0.12, 2, 0.016), matTrim);
  clamp.position.set(0, 0.24, -0.46);
  clamp.castShadow = true;
  group.add(clamp);

  addCable(
    group,
    [
      [0, 0.44, -0.44],
      [0, 0.86, -0.38],
      [0, 1.02, -0.22]
    ],
    0.038,
    matMetal
  );

  // Monitor fino com bordas arredondadas e vidro antirreflexo sutil
  const bezel = new THREE.Mesh(new RoundedBoxGeometry(2.38, 1.38, 0.075, 3, 0.024), matDark);
  bezel.position.set(0, 1.06, -0.18);
  bezel.castShadow = true;
  group.add(bezel);

  const screenMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(2.24, 1.25),
    new THREE.MeshBasicMaterial({ map: webScreen.texture })
  );
  screenMesh.position.set(0, 1.06, -0.14);
  group.add(screenMesh);

  const screenGlass = new THREE.Mesh(new THREE.PlaneGeometry(2.24, 1.25), matScreenGlass);
  screenGlass.position.set(0, 1.06, -0.137);
  group.add(screenGlass);

  const screenGlow = new THREE.Mesh(new RoundedBoxGeometry(2.24, 0.02, 0.022, 2, 0.006), haloMat);
  screenGlow.position.set(0, 0.39, -0.14);
  group.add(screenGlow);

  // Soundbar com corpo arredondado e botão metálico
  const soundbar = new THREE.Mesh(new RoundedBoxGeometry(1.12, 0.105, 0.14, 3, 0.026), matDark);
  soundbar.position.set(0, 0.055, -0.08);
  soundbar.castShadow = true;
  group.add(soundbar);
  const soundLed = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.012, 0.01), haloMat);
  soundLed.position.set(0, 0.055, -0.008);
  group.add(soundLed);

  // Teclado mecânico com chassi inclinado + cabo trançado
  const kb = new THREE.Mesh(new RoundedBoxGeometry(1.06, 0.056, 0.36, 3, 0.014), matDark);
  kb.position.set(-0.08, 0.04, 0.44);
  kb.rotation.x = 0.06;
  kb.castShadow = true;
  group.add(kb);

  const keyMat = new THREE.MeshStandardMaterial({ color: '#333f57', roughness: 0.46, envMapIntensity: 0.45 });
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 11; c++) {
      const isAccent = (r === 0 && c === 0) || (r === 2 && c === 10);
      const key = new THREE.Mesh(
        new RoundedBoxGeometry(0.072, 0.026, 0.062, 2, 0.006),
        isAccent ? haloMat : keyMat
      );
      key.position.set(-0.5 + c * 0.084, 0.076 + (3 - r) * 0.004, 0.32 + r * 0.078);
      group.add(key);
    }
  }
  addCable(group, [[-0.08, 0.032, 0.25], [-0.14, 0.018, 0.05], [-0.45, 0.018, -0.25], [-0.74, 0.012, -0.45]], 0.008);

  // Mouse ergonômico esculpido (em vez de bloco retangular)
  const mouseGroup = new THREE.Group();
  mouseGroup.position.set(0.74, 0.02, 0.45);
  const mouseBody = new THREE.Mesh(new THREE.SphereGeometry(0.11, 20, 14), matDark);
  mouseBody.scale.set(0.78, 0.48, 1.32);
  mouseBody.position.y = 0.024;
  mouseBody.castShadow = true;
  mouseGroup.add(mouseBody);
  const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.022, 12), haloMat);
  wheel.rotation.z = Math.PI / 2;
  wheel.position.set(0, 0.064, -0.055);
  mouseGroup.add(wheel);
  group.add(mouseGroup);

  // Gabinete PC gamer/dev com vidro temperado e componentes internos visíveis
  const pcAO = createContactShadow(0.62, 0.98, 'rect', 0.42);
  pcAO.position.set(-1.5, 0.003, -0.15);
  group.add(pcAO);

  const pcBody = new THREE.Mesh(new RoundedBoxGeometry(0.44, 0.88, 0.84, 3, 0.022), matDark);
  pcBody.position.set(-1.5, 0.45, -0.15);
  pcBody.castShadow = true;
  group.add(pcBody);

  // Pés metálicos do gabinete
  [
    [-1.66, -0.48], [-1.34, -0.48], [-1.66, 0.18], [-1.34, 0.18]
  ].forEach(([px, pz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.036, 0.03, 12), matMetal);
    f.position.set(px, 0.015, pz);
    group.add(f);
  });

  // Interior sutil visível atrás do vidro temperado (GPU + cooler CPU)
  const gpuBar = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.042, 0.44), matMetal);
  gpuBar.position.set(-1.31, 0.38, -0.14);
  group.add(gpuBar);
  const gpuStrip = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.014, 0.36), haloMat);
  gpuStrip.position.set(-1.288, 0.38, -0.14);
  group.add(gpuStrip);
  const cpuRing = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.01, 10, 22), haloMat);
  cpuRing.rotation.y = Math.PI / 2;
  cpuRing.position.set(-1.3, 0.62, -0.22);
  group.add(cpuRing);

  const pcGlass = new THREE.Mesh(new THREE.PlaneGeometry(0.74, 0.76), matGlass);
  pcGlass.position.set(-1.275, 0.46, -0.15);
  pcGlass.rotation.y = Math.PI / 2;
  group.add(pcGlass);

  for (let i = 0; i < 3; i++) {
    const fanRing = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.014, 10, 24), haloMat);
    fanRing.position.set(-1.5, 0.23 + i * 0.23, 0.275);
    group.add(fanRing);
    // Pás da ventoinha
    for (let b = 0; b < 4; b++) {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.022, 0.008), matTrim);
      blade.rotation.z = (b * Math.PI) / 4;
      fanRing.add(blade);
    }
    pcFans.push(fanRing);
  }

  // Caneca de café realista (oca + alça + porta-copos + vapor suave)
  const coaster = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.128, 0.012, 22), matTrim);
  coaster.position.set(1.08, 0.006, 0.48);
  group.add(coaster);

  const mugProfile = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.084, 0.0),
    new THREE.Vector2(0.095, 0.025),
    new THREE.Vector2(0.098, 0.2),
    new THREE.Vector2(0.086, 0.205),
    new THREE.Vector2(0.082, 0.18),
    new THREE.Vector2(0.08, 0.02),
    new THREE.Vector2(0.0, 0.02)
  ];
  const mug = new THREE.Mesh(new THREE.LatheGeometry(mugProfile, 24), matCeramicPot);
  mug.position.set(1.08, 0.012, 0.48);
  mug.castShadow = true;
  group.add(mug);

  const mugHandle = new THREE.Mesh(
    new THREE.TorusGeometry(0.056, 0.013, 10, 20, Math.PI * 1.15),
    matCeramicPot
  );
  mugHandle.position.set(1.168, 0.115, 0.48);
  mugHandle.rotation.z = -Math.PI * 0.56;
  mugHandle.castShadow = true;
  group.add(mugHandle);

  const coffee = new THREE.Mesh(
    new THREE.CircleGeometry(0.084, 20),
    new THREE.MeshPhysicalMaterial({ color: '#2b160d', roughness: 0.1, clearcoat: 0.9, envMapIntensity: 1.0 })
  );
  coffee.rotation.x = -Math.PI / 2;
  coffee.position.set(1.08, 0.182, 0.48);
  group.add(coffee);

  // Partículas suaves de vapor subindo do café
  const steamTex = createSoftParticleTexture();
  for (let i = 0; i < 4; i++) {
    const sMat = new THREE.SpriteMaterial({
      map: steamTex,
      color: 0xf4eee6,
      transparent: true,
      opacity: 0.18,
      depthWrite: false
    });
    const sprite = new THREE.Sprite(sMat);
    sprite.position.set(1.08, 0.22 + i * 0.08, 0.48);
    sprite.scale.set(0.12, 0.12, 0.12);
    sprite.userData = { phase: i * 0.25, baseX: 1.08, baseZ: 0.48 };
    group.add(sprite);
    steamSprites.push(sprite);
  }
}

// ---------- Estação 3: Celular (Projetos Mobile) ----------
const mobileScreen = createDynamicScreen(720, 1440);
const mobileStation = createStationGroup('mobile', 1.78, DESK_TOP_Y, -2.35, -0.26);
{
  const { group, haloMat } = mobileStation;

  const dockAO = createContactShadow(0.8, 0.72, 'rect', 0.35);
  dockAO.position.set(0, 0.002, 0);
  group.add(dockAO);

  const dockBase = new THREE.Mesh(new RoundedBoxGeometry(0.66, 0.055, 0.58, 3, 0.018), matMetal);
  dockBase.position.y = 0.028;
  dockBase.castShadow = true;
  group.add(dockBase);

  const dockGlow = new THREE.Mesh(new RoundedBoxGeometry(0.56, 0.016, 0.024, 2, 0.006), haloMat);
  dockGlow.position.set(0, 0.06, 0.27);
  group.add(dockGlow);

  const dockSupport = new THREE.Mesh(new RoundedBoxGeometry(0.24, 0.54, 0.048, 2, 0.012), matMetal);
  dockSupport.position.set(0, 0.3, -0.12);
  dockSupport.rotation.x = -0.24;
  group.add(dockSupport);

  const phone = new THREE.Group();
  phone.position.set(0, 0.78, -0.01);
  phone.rotation.x = -0.24;

  const body = new THREE.Mesh(new RoundedBoxGeometry(0.68, 1.34, 0.072, 4, 0.055), matDark);
  body.castShadow = true;
  phone.add(body);

  const rim = new THREE.Mesh(new RoundedBoxGeometry(0.705, 1.365, 0.046, 4, 0.058), matSteel);
  rim.position.z = -0.006;
  phone.add(rim);

  const screenMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.61, 1.22),
    new THREE.MeshBasicMaterial({ map: mobileScreen.texture })
  );
  screenMesh.position.z = 0.038;
  phone.add(screenMesh);

  const phoneGlass = new THREE.Mesh(new THREE.PlaneGeometry(0.61, 1.22), matScreenGlass);
  phoneGlass.position.z = 0.041;
  phone.add(phoneGlass);

  const notch = new THREE.Mesh(new RoundedBoxGeometry(0.17, 0.034, 0.012, 2, 0.01), matTrim);
  notch.position.set(0, 0.555, 0.043);
  phone.add(notch);

  addCable(group, [[0, 0.025, -0.28], [-0.08, 0.015, -0.58], [-0.25, 0.01, -0.92]], 0.008);
  group.add(phone);
}

// ---------- Estação 4: Bancada Industrial & Automação ----------
const conveyorBoxes = [];
let conveyorBeltTex;
let armBase, armShoulder, armElbow;
const machineStation = createStationGroup('maquina', 2.95, DESK_TOP_Y, 0.58, -Math.PI / 2);
{
  const { group, haloMat } = machineStation;

  const benchAO = createContactShadow(2.26, 1.82, 'rect', 0.36);
  benchAO.position.set(0, 0.002, 0);
  group.add(benchAO);

  const benchPad = new THREE.Mesh(new RoundedBoxGeometry(2.12, 0.062, 1.66, 3, 0.016), matDark);
  benchPad.position.y = 0.031;
  benchPad.receiveShadow = true;
  benchPad.castShadow = true;
  group.add(benchPad);

  const padStrip = new THREE.Mesh(new RoundedBoxGeometry(2.04, 0.02, 0.032, 2, 0.006), haloMat);
  padStrip.position.set(0, 0.068, 0.8);
  group.add(padStrip);

  // CNC com estrutura chanfrada em metal escovado e vidro de segurança físico
  const cnc = new THREE.Mesh(new RoundedBoxGeometry(0.96, 1.18, 0.78, 3, 0.028), matMetal);
  cnc.position.set(-0.46, 0.65, -0.3);
  cnc.castShadow = true;
  cnc.receiveShadow = true;
  group.add(cnc);

  const cncInterior = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.54, 0.08), matTrim);
  cncInterior.position.set(-0.46, 0.78, 0.055);
  group.add(cncInterior);

  const cncSpindle = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.032, 0.24, 14), matSteel);
  cncSpindle.position.set(-0.46, 0.9, 0.06);
  group.add(cncSpindle);

  const cncWindow = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.56, 0.022), matGlass);
  cncWindow.position.set(-0.46, 0.78, 0.1);
  group.add(cncWindow);

  const cncLight = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.036, 0.036), haloMat);
  cncLight.position.set(-0.46, 1.09, 0.07);
  group.add(cncLight);

  const pipeV = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, 0.44, 16), matSteel);
  pipeV.position.set(-0.46, 1.44, -0.3);
  group.add(pipeV);
  const pipeH = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.92, 16), matSteel);
  pipeH.rotation.z = Math.PI / 2;
  pipeH.position.set(0, 1.64, -0.3);
  group.add(pipeH);

  // Torre Andon industrial de 3 níveis (vermelho / âmbar / verde ativo)
  const stackPost = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.024, 0.12, 12), matTrim);
  stackPost.position.set(-0.78, 1.28, -0.05);
  group.add(stackPost);
  const stackColors = [
    { y: 1.36, color: '#2b4d2e', emissive: '#76ff7a', intensity: 1.4 },
    { y: 1.425, color: '#6b4f1d', emissive: '#ffb74d', intensity: 0.15 },
    { y: 1.49, color: '#5c2222', emissive: '#ff5252', intensity: 0.12 }
  ];
  stackColors.forEach((s) => {
    const seg = new THREE.Mesh(
      new THREE.CylinderGeometry(0.042, 0.042, 0.06, 16),
      new THREE.MeshStandardMaterial({
        color: s.color,
        emissive: s.emissive,
        emissiveIntensity: s.intensity,
        roughness: 0.25
      })
    );
    seg.position.set(-0.78, s.y, -0.05);
    group.add(seg);
  });

  // Esteira industrial com textura animada, roletes e faixa de segurança
  conveyorBeltTex = createConveyorBeltTexture();
  const beltSurfaceMat = new THREE.MeshStandardMaterial({
    map: conveyorBeltTex,
    roughness: 0.82,
    metalness: 0.08,
    envMapIntensity: 0.25
  });
  const belt = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.2, 0.44), [
    matTrim, matTrim, beltSurfaceMat, matTrim, matTrim, matTrim
  ]);
  belt.position.set(0, 0.22, 0.42);
  belt.castShadow = true;
  belt.receiveShadow = true;
  group.add(belt);

  // Roletes metálicos nas extremidades da esteira
  [-0.96, 0.96].forEach((rx) => {
    const roller = new THREE.Mesh(new THREE.CylinderGeometry(0.098, 0.098, 0.45, 18), matSteel);
    roller.rotation.x = Math.PI / 2;
    roller.position.set(rx, 0.22, 0.42);
    group.add(roller);
  });

  // Guarda-corpo com faixa zebrada industrial
  const hazardMat = new THREE.MeshStandardMaterial({
    map: createHazardStripeTexture(),
    roughness: 0.52,
    metalness: 0.15
  });
  const rail = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.055, 0.028), hazardMat);
  rail.position.set(0, 0.34, 0.64);
  group.add(rail);

  const partMat = new THREE.MeshStandardMaterial({
    color: '#dce4f2',
    bumpMap: brushedBump,
    bumpScale: 0.004,
    roughness: 0.28,
    metalness: 0.65,
    envMapIntensity: 0.95
  });
  for (let i = 0; i < 3; i++) {
    const piece = new THREE.Mesh(new RoundedBoxGeometry(0.2, 0.14, 0.2, 2, 0.018), partMat);
    piece.position.set(-0.62 + i * 0.6, 0.39, 0.42);
    piece.castShadow = true;
    group.add(piece);
    conveyorBoxes.push(piece);
  }

  // Braço robótico articulado com servos e mangueira pneumática
  const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.21, 0.3, 22), matTrim);
  ped.position.set(0.46, 0.21, -0.22);
  ped.castShadow = true;
  group.add(ped);

  armBase = new THREE.Group();
  armBase.position.set(0.46, 0.36, -0.22);
  group.add(armBase);

  armShoulder = new THREE.Group();
  const upperArm = new THREE.Mesh(new RoundedBoxGeometry(0.115, 0.66, 0.115, 3, 0.02), matSteel);
  upperArm.position.y = 0.32;
  upperArm.castShadow = true;
  armShoulder.add(upperArm);

  const joint = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.078, 0.16, 18), haloMat);
  joint.rotation.x = Math.PI / 2;
  armShoulder.add(joint);

  armElbow = new THREE.Group();
  armElbow.position.set(0, 0.64, 0);
  const elbowServo = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.14, 16), matTrim);
  elbowServo.rotation.x = Math.PI / 2;
  armElbow.add(elbowServo);

  const foreArm = new THREE.Mesh(new RoundedBoxGeometry(0.09, 0.5, 0.09, 3, 0.016), matSteel);
  foreArm.position.y = 0.24;
  foreArm.castShadow = true;
  armElbow.add(foreArm);
  const grip = new THREE.Mesh(new RoundedBoxGeometry(0.18, 0.07, 0.12, 2, 0.014), haloMat);
  grip.position.y = 0.5;
  armElbow.add(grip);

  armShoulder.add(armElbow);
  armBase.add(armShoulder);

  // Painel IHM em alta resolução + botão de emergência industrial
  const hmiScreen = createDynamicScreen(768, 512);
  const hctx = hmiScreen.ctx;
  hctx.fillStyle = '#0e1726';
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

  const hmiStand = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.044, 0.62, 14), matTrim);
  hmiStand.position.set(0.88, 0.37, 0.04);
  group.add(hmiStand);
  const hmiBody = new THREE.Mesh(new RoundedBoxGeometry(0.5, 0.36, 0.08, 3, 0.018), matTrim);
  hmiBody.position.set(0.88, 0.74, 0.08);
  hmiBody.rotation.x = -0.35;
  hmiBody.castShadow = true;
  group.add(hmiBody);
  const hmiFace = new THREE.Mesh(
    new THREE.PlaneGeometry(0.42, 0.28),
    new THREE.MeshBasicMaterial({ map: hmiScreen.texture })
  );
  hmiFace.position.set(0.88, 0.76, 0.126);
  hmiFace.rotation.x = -0.35;
  group.add(hmiFace);

  // Botão cogumelo de emergência vermelho (detalhe industrial autêntico)
  const eStopBox = new THREE.Mesh(new RoundedBoxGeometry(0.11, 0.07, 0.11, 2, 0.01), hazardMat);
  eStopBox.position.set(0.88, 0.095, 0.44);
  group.add(eStopBox);
  const eStopBtn = new THREE.Mesh(
    new THREE.CylinderGeometry(0.034, 0.028, 0.035, 16),
    new THREE.MeshPhysicalMaterial({ color: '#d93025', roughness: 0.25, clearcoat: 0.7 })
  );
  eStopBtn.position.set(0.88, 0.145, 0.44);
  group.add(eStopBtn);
}

// ---------- Estação 5: Mural de Diplomas (Parede esquerda) ----------
const diplomaScreen = createDynamicScreen(1280, 900);
const diplomaStation = createStationGroup('diplomas', -4.57, 2.45, -1.45, Math.PI / 2);
{
  const { group, haloMat } = diplomaStation;

  const outerFrame = new THREE.Mesh(new RoundedBoxGeometry(1.78, 1.3, 0.076, 3, 0.016), matTrim);
  outerFrame.castShadow = true;
  group.add(outerFrame);

  const goldTrim = new THREE.Mesh(new RoundedBoxGeometry(1.65, 1.17, 0.056, 2, 0.01), matGold);
  goldTrim.position.z = 0.012;
  group.add(goldTrim);

  const face = new THREE.Mesh(
    new THREE.PlaneGeometry(1.56, 1.08),
    new THREE.MeshBasicMaterial({ map: diplomaScreen.texture })
  );
  face.position.z = 0.044;
  group.add(face);

  const glass = new THREE.Mesh(new THREE.PlaneGeometry(1.56, 1.08), matScreenGlass);
  glass.position.z = 0.047;
  group.add(glass);

  // Luminária de galeria acima do diploma
  const galleryBar = new THREE.Mesh(new RoundedBoxGeometry(0.92, 0.044, 0.14, 2, 0.012), matTrim);
  galleryBar.position.set(0, 0.76, 0.09);
  group.add(galleryBar);
  const galleryGlow = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.018, 0.04), haloMat);
  galleryGlow.position.set(0, 0.735, 0.12);
  group.add(galleryGlow);

  // Mini aparador abaixo com canudo de diploma e placa de homenagem
  const ledge = new THREE.Mesh(new RoundedBoxGeometry(1.46, 0.058, 0.27, 2, 0.01), matDeskWood);
  ledge.position.set(0, -0.78, 0.12);
  ledge.castShadow = true;
  ledge.receiveShadow = true;
  group.add(ledge);

  const scrollTube = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.055, 0.56, 20),
    new THREE.MeshStandardMaterial({ color: '#f3eee0', roughness: 0.65 })
  );
  scrollTube.rotation.z = Math.PI / 2;
  scrollTube.position.set(-0.22, -0.7, 0.14);
  scrollTube.castShadow = true;
  group.add(scrollTube);

  const scrollRibbon = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.062, 20), matGold);
  scrollRibbon.rotation.z = Math.PI / 2;
  scrollRibbon.position.set(-0.22, -0.7, 0.14);
  group.add(scrollRibbon);

  const trophyBase = new THREE.Mesh(new RoundedBoxGeometry(0.22, 0.042, 0.12, 2, 0.008), matTrim);
  trophyBase.position.set(0.36, -0.73, 0.14);
  group.add(trophyBase);
  const trophyPlate = new THREE.Mesh(new RoundedBoxGeometry(0.18, 0.18, 0.025, 2, 0.006), matGold);
  trophyPlate.position.set(0.36, -0.63, 0.14);
  trophyPlate.castShadow = true;
  group.add(trophyPlate);
}

// ---------- Estação 6: Expositor de Certificados (Parede de fundo, lado direito) ----------
const certScreen = createDynamicScreen(1280, 900);
const certStation = createStationGroup('certificados', 3.0, 2.38, -3.57, 0);
{
  const { group, haloMat } = certStation;

  const outerFrame = new THREE.Mesh(new RoundedBoxGeometry(1.76, 1.26, 0.074, 3, 0.016), matDark);
  outerFrame.castShadow = true;
  group.add(outerFrame);

  const accentTrim = new THREE.Mesh(new RoundedBoxGeometry(1.65, 1.15, 0.052, 2, 0.01), haloMat);
  accentTrim.position.z = 0.012;
  group.add(accentTrim);

  const face = new THREE.Mesh(
    new THREE.PlaneGeometry(1.56, 1.06),
    new THREE.MeshBasicMaterial({ map: certScreen.texture })
  );
  face.position.z = 0.044;
  group.add(face);

  const glass = new THREE.Mesh(new THREE.PlaneGeometry(1.56, 1.06), matScreenGlass);
  glass.position.z = 0.047;
  group.add(glass);

  const bar = new THREE.Mesh(new RoundedBoxGeometry(0.95, 0.042, 0.14, 2, 0.012), matTrim);
  bar.position.set(0, 0.74, 0.09);
  group.add(bar);
  const barGlow = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.018, 0.04), haloMat);
  barGlow.position.set(0, 0.715, 0.12);
  group.add(barGlow);
}

// ---------- Partículas sutis de poeira atmosférica flutuando na luz ----------
const dustCount = 48;
const dustPositions = new Float32Array(dustCount * 3);
const dustSeeds = [];
for (let i = 0; i < dustCount; i++) {
  dustPositions[i * 3] = (Math.random() - 0.5) * 7.8;
  dustPositions[i * 3 + 1] = 0.7 + Math.random() * 3.2;
  dustPositions[i * 3 + 2] = -3.0 + Math.random() * 5.6;
  dustSeeds.push({
    x: dustPositions[i * 3],
    y: dustPositions[i * 3 + 1],
    z: dustPositions[i * 3 + 2],
    speed: 0.25 + Math.random() * 0.4,
    phase: Math.random() * Math.PI * 2
  });
}
const dustGeo = new THREE.BufferGeometry();
dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
const dustPoints = new THREE.Points(
  dustGeo,
  new THREE.PointsMaterial({
    map: createSoftParticleTexture(),
    color: 0xffefd4,
    size: 0.055,
    transparent: true,
    opacity: 0.26,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  })
);
scene.add(dustPoints);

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

  // Transição suave ao ligar/desligar a luminária
  const targetLamp = lampOn ? 1 : 0;
  lampLevel += (targetLamp - lampLevel) * Math.min(1, dt * 8);
  deskLampSpot.intensity = 10.5 * lampLevel;
  deskLampFill.intensity = 1.45 * lampLevel;
  matWarmBulb.emissiveIntensity = 0.08 + 2.52 * lampLevel;
  coneMat.opacity = 0.05 * lampLevel;

  if (!prefersReducedMotion) {
    conveyorBoxes.forEach((box) => {
      box.position.x += dt * 0.38;
      if (box.position.x > 0.76) box.position.x = -0.76;
    });
    if (conveyorBeltTex) {
      conveyorBeltTex.offset.x -= dt * 0.58;
    }

    armBase.rotation.y = Math.sin(elapsed * 0.72) * 0.55;
    armShoulder.rotation.z = -0.3 + Math.sin(elapsed * 1.15) * 0.16;
    armElbow.rotation.z = 0.7 + Math.cos(elapsed * 1.15) * 0.2;

    pcFans.forEach((fan) => {
      fan.rotation.z += dt * 3.8;
    });

    // Vapor suave subindo da caneca de café
    steamSprites.forEach((s) => {
      const t = (elapsed * 0.28 + s.userData.phase) % 1;
      s.position.y = 0.21 + t * 0.34;
      s.position.x = s.userData.baseX + Math.sin(elapsed * 1.6 + s.userData.phase * 6) * 0.025;
      s.position.z = s.userData.baseZ + Math.cos(elapsed * 1.3 + s.userData.phase * 6) * 0.02;
      const sc = 0.07 + t * 0.11;
      s.scale.set(sc, sc, sc);
      s.material.opacity = Math.sin(t * Math.PI) * 0.18;
    });

    // Poeira atmosférica flutuando suavemente
    const posAttr = dustGeo.attributes.position;
    for (let i = 0; i < dustCount; i++) {
      const d = dustSeeds[i];
      posAttr.setXYZ(
        i,
        d.x + Math.sin(elapsed * d.speed + d.phase) * 0.12,
        d.y + Math.cos(elapsed * d.speed * 0.8 + d.phase) * 0.09,
        d.z + Math.sin(elapsed * d.speed * 0.6 + d.phase * 1.4) * 0.1
      );
    }
    posAttr.needsUpdate = true;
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
