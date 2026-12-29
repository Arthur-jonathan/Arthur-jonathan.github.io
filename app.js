import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

// ---------- Conteúdo fixo do Perfil e da Experiência Industrial ----------
const PROFILE_DATA = {
  eyebrow: 'PERFIL & SOBRE MIM',
  titulo: 'Arthur <span>Lima</span>',
  imagem: 'assets/arthur-lima.jpg',
  resumo:
    'Estudante do 5º semestre de <strong>Análise e Desenvolvimento de Sistemas na FATEC Guarulhos</strong> (2025–2027) e técnico em <strong>Automação Industrial pelo IFSP</strong>, com mais de 2 anos de vivência prática em manufatura automotiva na Garrett.',
  objetivo:
    'Uno engenharia de software — APIs REST em Java/Spring Boot, aplicativos Android nativos e soluções IoT — à visão sistêmica de processos e qualidade (5S, 5W2H, Kaizen). Aberto a estágio ou posição júnior em Desenvolvimento de Software, Dados, Sistemas ou Automação.',
  tags: ['Java 17', 'Spring Boot', 'APIs REST', 'SQL / MySQL', 'C#', 'Android', 'Docker', 'Three.js', 'Git / GitHub', 'Scrum', 'IoT / 5S'],
  url: 'https://www.linkedin.com/in/arthur-jonathan-lima/',
  githubUrl: 'https://github.com/Arthur-jonathan',
  labelBotao: 'LinkedIn ↗'
};

const MACHINE_DATA = {
  eyebrow: 'EXPERIÊNCIA INDUSTRIAL & AUTOMAÇÃO',
  titulo: 'Operador de <span>Montagem Jr.</span>',
  empresa: 'Garrett · Manufatura automotiva (2024 — 2026)',
  descricao:
    'Atuação direta em ambiente industrial automotivo com foco rigoroso em padronização de processos, rastreabilidade (190 a 285 unidades/turno) e controle de qualidade.',
  detalhes: [
    ['Melhoria Contínua', '5S, 5W2H e Kaizen reduzindo ~15 min/turno na localização de insumos'],
    ['Indicadores', 'Acompanhamento de POPs, metas, normas internas e KPIs de produção'],
    ['Formação base', 'Técnico em Automação Industrial — IFSP (CLP, C, Eletrônica, Microcontroladores)'],
    ['Gestão Ágil', 'Projeto acadêmico Scrum na FATEC em equipe de 11 integrantes (2025)']
  ],
  tags: ['5S', '5W2H', 'Kaizen', 'Qualidade', 'Automação', 'KPIs']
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
      imagem: 'assets/diplomas/ifsp-automacao.svg',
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
      descricao: 'Graduação tecnológica (5º semestre) na FATEC Guarulhos.',
      imagem: 'assets/diplomas/fatec-ads.svg',
      detalhes: [
        ['Instituição', 'FATEC Guarulhos'],
        ['Período', '2025 — 2027'],
        ['Situação', 'Em andamento (5º sem.)']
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
      imagem: 'assets/certificados/scrum-fatec.svg',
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
  overview: { pos: new THREE.Vector3(1.15, 5.15, 8.75), target: new THREE.Vector3(-0.2, 1.68, -0.85) },
  perfil: { pos: new THREE.Vector3(-1.35, 2.18, 0.15), target: new THREE.Vector3(-3.05, 1.88, -2.35) },
  web: { pos: new THREE.Vector3(-0.35, 2.22, 0.35), target: new THREE.Vector3(-0.35, 1.98, -2.65) },
  mobile: { pos: new THREE.Vector3(0.82, 2.12, -0.25), target: new THREE.Vector3(1.78, 1.82, -2.35) },
  maquina: { pos: new THREE.Vector3(-0.15, 2.72, 1.85), target: new THREE.Vector3(2.95, 1.78, 0.58) },
  diplomas: { pos: new THREE.Vector3(-1.45, 2.48, -1.15), target: new THREE.Vector3(-4.55, 2.48, -1.45) },
  certificados: { pos: new THREE.Vector3(2.75, 2.45, -0.85), target: new THREE.Vector3(3.0, 2.38, -3.54) }
};

// Modos realistas de iluminação do quarto (Entardecer / Noite / Dia)
const MOOD_ORDER = ['entardecer', 'noite', 'dia'];
const MOOD_CONFIG = {
  entardecer: {
    label: 'Clima: Entardecer',
    bg: new THREE.Color('#131926'),
    ambient: 0.2,
    hemi: 0.58,
    hemiSky: new THREE.Color('#d8e6ff'),
    hemiGround: new THREE.Color('#2c2119'),
    keyColor: new THREE.Color('#ffe9cc'),
    keyIntensity: 1.48,
    windowDirColor: new THREE.Color('#ffbe88'),
    windowDirIntensity: 0.95,
    windowAreaColor: new THREE.Color('#9ec4ff'),
    windowAreaIntensity: 2.3,
    ceilingIntensity: 1.1,
    coveIntensity: 2.2,
    exposure: 1.08,
    beamOpacity: 0.14
  },
  noite: {
    label: 'Clima: Noite',
    bg: new THREE.Color('#0c111c'),
    ambient: 0.12,
    hemi: 0.34,
    hemiSky: new THREE.Color('#84a4db'),
    hemiGround: new THREE.Color('#1b1614'),
    keyColor: new THREE.Color('#dce8ff'),
    keyIntensity: 0.72,
    windowDirColor: new THREE.Color('#6b95e8'),
    windowDirIntensity: 0.58,
    windowAreaColor: new THREE.Color('#5a86d6'),
    windowAreaIntensity: 1.45,
    ceilingIntensity: 0.65,
    coveIntensity: 3.1,
    exposure: 1.02,
    beamOpacity: 0.08
  },
  dia: {
    label: 'Clima: Dia',
    bg: new THREE.Color('#1e2a40'),
    ambient: 0.32,
    hemi: 0.85,
    hemiSky: new THREE.Color('#f4f8ff'),
    hemiGround: new THREE.Color('#473b30'),
    keyColor: new THREE.Color('#fffaf0'),
    keyIntensity: 1.95,
    windowDirColor: new THREE.Color('#fff5e0'),
    windowDirIntensity: 1.35,
    windowAreaColor: new THREE.Color('#e6f2ff'),
    windowAreaIntensity: 3.4,
    ceilingIntensity: 1.45,
    coveIntensity: 1.2,
    exposure: 1.14,
    beamOpacity: 0.2
  }
};

const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
let prefersReducedMotion = reducedMotionQuery.matches;
reducedMotionQuery.addEventListener('change', (e) => {
  prefersReducedMotion = e.matches;
});

let projectsData = DEFAULT_PROJECTS;
const activeIndex = { web: 0, mobile: 0, diplomas: 0, certificados: 0 };
let activeStation = 'overview';
let hoveredStation = null;
let cameraGoal = null;
let lampOn = true;
let lampLevel = 1;
let currentMood = 'entardecer';

// ---------- DOM ----------
const container = document.getElementById('scene-container');
const labelsLayer = document.getElementById('labels-layer');
const drawer = document.getElementById('detail-drawer');
const drawerEyebrow = document.getElementById('drawer-eyebrow');
const drawerBody = document.getElementById('drawer-body');
const drawerClose = document.getElementById('drawer-close');
const btnHome = document.getElementById('btn-home');
const btnLamp = document.getElementById('btn-lamp');
const btnMood = document.getElementById('btn-mood');
const fallbackBanner = document.getElementById('fallback-banner');
const dockButtons = Array.from(document.querySelectorAll('.dock-btn'));

// ---------- Inicialização Three.js + MSAA Post-Processing ----------
let renderer;
try {
  renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: 'high-performance'
  });
} catch {
  showBanner('WebGL indisponível neste navegador. Atualize o navegador para visualizar a sala 3D.');
  throw new Error('WebGL indisponível');
}

RectAreaLightUniformsLib.init();

const initW = container.clientWidth || window.innerWidth;
const initH = container.clientHeight || window.innerHeight;
const MAX_ANISOTROPY = Math.min(renderer.capabilities.getMaxAnisotropy(), 16);

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(initW, initH);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = MOOD_CONFIG[currentMood].exposure;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.domElement.setAttribute('role', 'img');
renderer.domElement.setAttribute(
  'aria-label',
  'Sala de estudo 3D interativa de Arthur Lima. Arraste para girar, role para zoom e clique nas estações.'
);
container.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = MOOD_CONFIG[currentMood].bg.clone();
scene.fog = new THREE.Fog(MOOD_CONFIG[currentMood].bg.getHex(), 20, 44);

// IBL físico (reflexos realistas em metal, vidro, madeira envernizada e cerâmica)
const pmremGenerator = new THREE.PMREMGenerator(renderer);
const roomEnv = new RoomEnvironment(renderer);
const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
scene.environment = envRT.texture;
roomEnv.dispose();
pmremGenerator.dispose();

const camera = new THREE.PerspectiveCamera(40, initW / initH, 0.1, 80);
camera.position.copy(getResponsivePreset('overview').pos);

// Composer com MSAA 4x + Bloom sutil apenas nas fontes de luz brilhantes
const composerTarget = new THREE.WebGLRenderTarget(initW, initH, {
  type: THREE.HalfFloatType,
  samples: 4
});
const composer = new EffectComposer(renderer, composerTarget);
const renderPass = new RenderPass(scene, camera);
const bloomPass = new UnrealBloomPass(new THREE.Vector2(initW, initH), 0.2, 0.42, 0.94);
const outputPass = new OutputPass();
composer.addPass(renderPass);
composer.addPass(bloomPass);
composer.addPass(outputPass);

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

// ---------- Iluminação arquitetônica física (Area + Spot + Directional) ----------
const ambientLight = new THREE.AmbientLight(0xcbd9f5, MOOD_CONFIG[currentMood].ambient);
scene.add(ambientLight);

const hemiLight = new THREE.HemisphereLight(
  MOOD_CONFIG[currentMood].hemiSky.clone(),
  MOOD_CONFIG[currentMood].hemiGround.clone(),
  MOOD_CONFIG[currentMood].hemi
);
scene.add(hemiLight);

// Luz principal suave com sombras PCF de alta definição
const keyLight = new THREE.DirectionalLight(
  MOOD_CONFIG[currentMood].keyColor.clone(),
  MOOD_CONFIG[currentMood].keyIntensity
);
keyLight.position.set(4.1, 9.8, 6.2);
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
keyLight.shadow.radius = 2.8;
scene.add(keyLight);

// Luz direcional entrando pela janela esquerda
const windowDirLight = new THREE.DirectionalLight(
  MOOD_CONFIG[currentMood].windowDirColor.clone(),
  MOOD_CONFIG[currentMood].windowDirIntensity
);
windowDirLight.position.set(-8.5, 4.4, 2.0);
scene.add(windowDirLight);

// RectAreaLight real na janela (gera reflexos retangulares realistas no piso e mesa!)
const windowAreaLight = new THREE.RectAreaLight(
  MOOD_CONFIG[currentMood].windowAreaColor.clone(),
  MOOD_CONFIG[currentMood].windowAreaIntensity,
  2.0,
  1.8
);
windowAreaLight.position.set(-4.48, 2.55, 1.45);
windowAreaLight.lookAt(0.5, 1.4, 1.45);
scene.add(windowAreaLight);

// RectAreaLight suave do monitor iluminando teclado, mouse e desk mat
const monitorAreaLight = new THREE.RectAreaLight(0xb5d9ff, 1.85, 2.2, 1.2);
monitorAreaLight.position.set(-0.35, DESK_TOP_Y + 1.06, -2.75);
monitorAreaLight.lookAt(-0.35, DESK_TOP_Y + 0.25, -1.2);
scene.add(monitorAreaLight);

// RectAreaLight de fita LED quente/sutil atrás da escrivaninha lavando o painel ripado
const deskCoveLight = new THREE.RectAreaLight(0xffcf8a, MOOD_CONFIG[currentMood].coveIntensity, 4.6, 0.25);
deskCoveLight.position.set(-0.28, DESK_TOP_Y + 0.08, -3.48);
deskCoveLight.lookAt(-0.28, 3.2, -3.52);
scene.add(deskCoveLight);

// Luz suave de teto
const ceilingLight = new THREE.PointLight(0xf3f6ff, MOOD_CONFIG[currentMood].ceilingIntensity, 16, 1.3);
ceilingLight.position.set(0.1, 4.4, -0.35);
scene.add(ceilingLight);

// Luminária articulada quente na mesa (SpotLight direcional com cone real)
const deskLampSpot = new THREE.SpotLight(0xffc978, 11.5, 9.2, Math.PI * 0.38, 0.78, 1.35);
deskLampSpot.position.set(-2.22, DESK_TOP_Y + 0.92, -2.62);
deskLampSpot.target.position.set(-2.15, DESK_TOP_Y, -2.18);
deskLampSpot.castShadow = true;
deskLampSpot.shadow.mapSize.set(1024, 1024);
deskLampSpot.shadow.bias = -0.0003;
deskLampSpot.shadow.normalBias = 0.018;
deskLampSpot.shadow.radius = 3.2;
scene.add(deskLampSpot);
scene.add(deskLampSpot.target);

const deskLampFill = new THREE.PointLight(0xffd089, 1.5, 4.2, 1.6);
deskLampFill.position.set(-2.22, DESK_TOP_Y + 0.84, -2.6);
scene.add(deskLampFill);

// Luz técnica neutra na bancada industrial
const benchLight = new THREE.PointLight(0xeef6ff, 1.15, 7.2, 1.35);
benchLight.position.set(2.7, DESK_TOP_Y + 1.65, 0.55);
scene.add(benchLight);

// Focos suaves de galeria sobre diplomas, certificados e quadro da cruz
const diplomaSpot = new THREE.SpotLight(0xfff1d6, 1.55, 5.2, Math.PI * 0.36, 0.82, 1.4);
diplomaSpot.position.set(-3.75, 3.35, -1.45);
diplomaSpot.target.position.set(-4.57, 2.45, -1.45);
scene.add(diplomaSpot);
scene.add(diplomaSpot.target);

const certSpot = new THREE.SpotLight(0xfff1d6, 1.55, 5.2, Math.PI * 0.36, 0.82, 1.4);
certSpot.position.set(3.0, 3.25, -2.75);
certSpot.target.position.set(3.0, 2.38, -3.57);
scene.add(certSpot);
scene.add(certSpot.target);

const crossSpot = new THREE.SpotLight(0xfff2dc, 1.3, 4.5, Math.PI * 0.32, 0.85, 1.5);
crossSpot.position.set(-3.36, 4.15, -2.8);
crossSpot.target.position.set(-3.36, 3.36, -3.57);
scene.add(crossSpot);
scene.add(crossSpot.target);

// ---------- Motor Procedural de Ruído FBM + Normal Map (Sobel) para PBR Fotorrealista ----------
function hash2D(ix, iy, seed = 1337) {
  let n = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(seed, 1442695041);
  n = (n ^ (n >>> 13)) * 1274126177;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

function valueNoise2D(x, y, periodX, periodY, seed) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);

  const x0 = ((xi % periodX) + periodX) % periodX;
  const x1 = (x0 + 1) % periodX;
  const y0 = ((yi % periodY) + periodY) % periodY;
  const y1 = (y0 + 1) % periodY;

  const a = hash2D(x0, y0, seed);
  const b = hash2D(x1, y0, seed);
  const c = hash2D(x0, y1, seed);
  const d = hash2D(x1, y1, seed);

  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

function fbmTileable(u, v, freqX, freqY, octaves = 4, seed = 1) {
  let sum = 0;
  let amp = 0.5;
  let norm = 0;
  let fx = freqX;
  let fy = freqY;
  for (let o = 0; o < octaves; o++) {
    sum += valueNoise2D(u * fx, v * fy, fx, fy, seed + o * 97) * amp;
    norm += amp;
    amp *= 0.5;
    fx *= 2;
    fy *= 2;
  }
  return sum / norm;
}

function heightFieldToNormalTexture(height, size, strength = 2.2, repeatX = 1, repeatY = 1) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size);
  const d = img.data;

  const at = (x, y) => height[((y + size) % size) * size + ((x + size) % size)];

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const tl = at(x - 1, y - 1);
      const t = at(x, y - 1);
      const tr = at(x + 1, y - 1);
      const l = at(x - 1, y);
      const r = at(x + 1, y);
      const bl = at(x - 1, y + 1);
      const b = at(x, y + 1);
      const br = at(x + 1, y + 1);

      const dx = (tr + 2 * r + br - (tl + 2 * l + bl)) * strength;
      const dy = (bl + 2 * b + br - (tl + 2 * t + tr)) * strength;
      const dz = 1.0;
      const invLen = 1 / Math.hypot(dx, dy, dz);

      const idx = (y * size + x) * 4;
      d[idx] = Math.round((-dx * invLen * 0.5 + 0.5) * 255);
      d[idx + 1] = Math.round((-dy * invLen * 0.5 + 0.5) * 255);
      d[idx + 2] = Math.round((dz * invLen * 0.5 + 0.5) * 255);
      d[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return configureDataTexture(new THREE.CanvasTexture(c), repeatX, repeatY);
}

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

// Madeira PBR orgânica com veios FBM, tábuas alternadas, normalMap e roughnessMap reais
function createRealisticWoodPBR({
  baseRGB = [148, 106, 72],
  darkRGB = [82, 52, 31],
  planks = false,
  plankRows = 8,
  repeatX = 1,
  repeatY = 1,
  seed = 11,
  size = 512
}) {
  const colC = document.createElement('canvas');
  const rghC = document.createElement('canvas');
  colC.width = rghC.width = size;
  colC.height = rghC.height = size;
  const cCtx = colC.getContext('2d');
  const rCtx = rghC.getContext('2d');

  const colImg = cCtx.createImageData(size, size);
  const rghImg = rCtx.createImageData(size, size);
  const height = new Float32Array(size * size);

  const plankH = size / plankRows;
  const joints = Array.from({ length: plankRows }, (_, r) => Math.floor(hash2D(r, 7, seed) * size));
  const plankTint = Array.from({ length: plankRows }, (_, r) => (hash2D(r, 19, seed) - 0.5) * 26);
  const plankRoughShift = Array.from({ length: plankRows }, (_, r) => (hash2D(r, 31, seed) - 0.5) * 24);
  const plankOffset = Array.from({ length: plankRows }, (_, r) => hash2D(r, 43, seed) * 10);

  for (let y = 0; y < size; y++) {
    const row = planks ? Math.min(plankRows - 1, Math.floor(y / plankH)) : 0;
    const localY = planks ? y - row * plankH : y;
    const edgeDistY = planks ? Math.min(localY, plankH - localY) : 999;

    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;

      const rowShift = planks ? plankOffset[row] : 0;
      const warp = fbmTileable((u + rowShift) % 1, v, 2, 4, 3, seed) * 0.95;
      const ringVal = Math.sin((v * 14 + warp * 1.4 + u * 1.2) * Math.PI * 2) * 0.5 + 0.5;
      const fineFiber = fbmTileable((u + rowShift) % 1, v, 4, 48, 3, seed + 55);
      const pores = fbmTileable(u, v, 16, 96, 2, seed + 123);

      let grain = Math.pow(ringVal, 1.25) * 0.48 + fineFiber * 0.52;
      let hVal = grain * 0.55 + pores * 0.25;

      // Chanfro e junta real entre tábuas
      let seamFactor = 0;
      if (planks) {
        const jx = joints[row];
        const dx = Math.min(Math.abs(x - jx), size - Math.abs(x - jx));
        const seamY = edgeDistY < 2.6 ? 1 - edgeDistY / 2.6 : 0;
        const seamX = dx < 2.2 ? 1 - dx / 2.2 : 0;
        seamFactor = Math.max(seamY, seamX);
        hVal -= seamFactor * 0.95;
      }

      const tint = planks ? plankTint[row] : 0;
      const mix = Math.min(1, Math.max(0, grain * (1 - seamFactor * 0.85)));
      const r = Math.max(0, Math.min(255, darkRGB[0] + (baseRGB[0] - darkRGB[0]) * mix + tint - seamFactor * 68));
      const g = Math.max(0, Math.min(255, darkRGB[1] + (baseRGB[1] - darkRGB[1]) * mix + tint * 0.8 - seamFactor * 54));
      const b = Math.max(0, Math.min(255, darkRGB[2] + (baseRGB[2] - darkRGB[2]) * mix + tint * 0.62 - seamFactor * 42));

      const rghBase = planks ? 142 + plankRoughShift[row] : 118;
      const rgh = Math.max(
        55,
        Math.min(248, rghBase + (1 - grain) * 44 + (1 - pores) * 26 + seamFactor * 110)
      );

      const idx = (y * size + x) * 4;
      colImg.data[idx] = r;
      colImg.data[idx + 1] = g;
      colImg.data[idx + 2] = b;
      colImg.data[idx + 3] = 255;

      rghImg.data[idx] = rgh;
      rghImg.data[idx + 1] = rgh;
      rghImg.data[idx + 2] = rgh;
      rghImg.data[idx + 3] = 255;

      height[y * size + x] = hVal;
    }
  }

  cCtx.putImageData(colImg, 0, 0);
  rCtx.putImageData(rghImg, 0, 0);

  return {
    map: configureColorTexture(new THREE.CanvasTexture(colC), repeatX, repeatY),
    normalMap: heightFieldToNormalTexture(height, size, planks ? 2.4 : 1.4, repeatX, repeatY),
    roughnessMap: configureDataTexture(new THREE.CanvasTexture(rghC), repeatX, repeatY)
  };
}

// Parede de reboco arquitetônico com gradiente de sombra no rodapé/canto + normalMap real
function createPlasterWallPBR(baseRGB = [40, 52, 74], cornerDarkSide = 'none') {
  const size = 512;
  const colC = document.createElement('canvas');
  const rghC = document.createElement('canvas');
  colC.width = rghC.width = size;
  colC.height = rghC.height = size;
  const cCtx = colC.getContext('2d');
  const rCtx = rghC.getContext('2d');

  const colImg = cCtx.createImageData(size, size);
  const rghImg = rCtx.createImageData(size, size);
  const height = new Float32Array(size * size);

  for (let y = 0; y < size; y++) {
    const v = y / size;
    // Gradiente vertical arquitetônico (mais claro no alto, sombra suave perto do rodapé)
    const vertShade = 1.12 - v * 0.24 - Math.pow(Math.max(0, v - 0.82) / 0.18, 2) * 0.22;

    for (let x = 0; x < size; x++) {
      const u = x / size;
      let cornerAO = 1.0;
      if (cornerDarkSide === 'left') {
        cornerAO = 0.72 + 0.28 * Math.min(1, u / 0.16);
      } else if (cornerDarkSide === 'right') {
        cornerAO = 0.72 + 0.28 * Math.min(1, (1 - u) / 0.16);
      }

      const macro = fbmTileable(u, v, 6, 6, 3, 211);
      const micro = fbmTileable(u, v, 32, 32, 2, 307);
      const shade = vertShade * cornerAO * (0.93 + macro * 0.14);

      const idx = (y * size + x) * 4;
      colImg.data[idx] = Math.max(0, Math.min(255, baseRGB[0] * shade + (micro - 0.5) * 6));
      colImg.data[idx + 1] = Math.max(0, Math.min(255, baseRGB[1] * shade + (micro - 0.5) * 6));
      colImg.data[idx + 2] = Math.max(0, Math.min(255, baseRGB[2] * shade + (micro - 0.5) * 7));
      colImg.data[idx + 3] = 255;

      const rgh = Math.round(215 + (micro - 0.5) * 32);
      rghImg.data[idx] = rgh;
      rghImg.data[idx + 1] = rgh;
      rghImg.data[idx + 2] = rgh;
      rghImg.data[idx + 3] = 255;

      height[y * size + x] = macro * 0.4 + micro * 0.6;
    }
  }

  cCtx.putImageData(colImg, 0, 0);
  rCtx.putImageData(rghImg, 0, 0);

  return {
    map: configureColorTexture(new THREE.CanvasTexture(colC)),
    normalMap: heightFieldToNormalTexture(height, size, 0.9),
    roughnessMap: configureDataTexture(new THREE.CanvasTexture(rghC))
  };
}

// Tapete bouclé trançado com normalMap real
function createRugPBR() {
  const size = 512;
  const colC = document.createElement('canvas');
  colC.width = colC.height = size;
  const cCtx = colC.getContext('2d');
  const colImg = cCtx.createImageData(size, size);
  const height = new Float32Array(size * size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;
      const weaveX = Math.sin(x * 1.15) * 0.5 + 0.5;
      const weaveY = Math.sin(y * 1.55 + ((x >> 2) % 2) * 1.6) * 0.5 + 0.5;
      const wool = fbmTileable(u, v, 14, 14, 3, 401);
      const fiber = weaveX * 0.45 + weaveY * 0.35 + wool * 0.2;

      const inOuterBorder =
        (x > 20 && x < 28 && y > 20 && y < size - 20) ||
        (x > size - 28 && x < size - 20 && y > 20 && y < size - 20) ||
        (y > 20 && y < 28 && x > 20 && x < size - 20) ||
        (y > size - 28 && y < size - 20 && x > 20 && x < size - 20);
      const inInnerLine =
        (x > 40 && x < 43 && y > 40 && y < size - 40) ||
        (x > size - 43 && x < size - 40 && y > 40 && y < size - 40) ||
        (y > 40 && y < 43 && x > 40 && x < size - 40) ||
        (y > size - 43 && y < size - 40 && x > 40 && x < size - 40);

      let r = 34 + fiber * 19;
      let g = 46 + fiber * 23;
      let b = 66 + fiber * 28;
      if (inOuterBorder) {
        r = 148 + fiber * 36;
        g = 192 + fiber * 40;
        b = 104 + fiber * 26;
      } else if (inInnerLine) {
        r = 95 + fiber * 24;
        g = 112 + fiber * 26;
        b = 136 + fiber * 26;
      }

      const idx = (y * size + x) * 4;
      colImg.data[idx] = r;
      colImg.data[idx + 1] = g;
      colImg.data[idx + 2] = b;
      colImg.data[idx + 3] = 255;
      height[y * size + x] = fiber;
    }
  }
  cCtx.putImageData(colImg, 0, 0);
  return {
    map: configureColorTexture(new THREE.CanvasTexture(colC)),
    normalMap: heightFieldToNormalTexture(height, size, 1.8)
  };
}

function createDeskMatPBR() {
  const size = 256;
  const colC = document.createElement('canvas');
  colC.width = colC.height = size;
  const cCtx = colC.getContext('2d');
  const height = new Float32Array(size * size);

  cCtx.fillStyle = '#19202e';
  cCtx.fillRect(0, 0, size, size);
  const img = cCtx.getImageData(0, 0, size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const n = fbmTileable(x / size, y / size, 24, 24, 2, 509);
      const idx = (y * size + x) * 4;
      img.data[idx] = 24 + n * 12;
      img.data[idx + 1] = 31 + n * 13;
      img.data[idx + 2] = 44 + n * 15;
      height[y * size + x] = n;
    }
  }
  cCtx.putImageData(img, 0, 0);
  cCtx.strokeStyle = 'rgba(193, 241, 123, 0.34)';
  cCtx.lineWidth = 2;
  cCtx.setLineDash([6, 5]);
  cCtx.strokeRect(8, 8, size - 16, size - 16);

  return {
    map: configureColorTexture(new THREE.CanvasTexture(colC)),
    normalMap: heightFieldToNormalTexture(height, size, 1.1)
  };
}

function createBrushedMetalNormal() {
  const size = 256;
  const height = new Float32Array(size * size);
  for (let y = 0; y < size; y++) {
    const streak = hash2D(0, y, 701);
    for (let x = 0; x < size; x++) {
      height[y * size + x] = streak * 0.7 + hash2D(x, y, 709) * 0.3;
    }
  }
  return heightFieldToNormalTexture(height, size, 0.75, 2, 2);
}

function createLinenCurtainPBR() {
  const size = 256;
  const colC = document.createElement('canvas');
  colC.width = colC.height = size;
  const cCtx = colC.getContext('2d');
  const img = cCtx.createImageData(size, size);
  const height = new Float32Array(size * size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const weave = ((x % 4 === 0 ? 0.65 : 0.45) + (y % 4 === 0 ? 0.65 : 0.45)) * 0.5;
      const n = fbmTileable(x / size, y / size, 8, 8, 2, 811);
      const v = weave * 0.55 + n * 0.45;
      const idx = (y * size + x) * 4;
      img.data[idx] = 44 + v * 20;
      img.data[idx + 1] = 54 + v * 22;
      img.data[idx + 2] = 72 + v * 26;
      img.data[idx + 3] = 255;
      height[y * size + x] = v;
    }
  }
  cCtx.putImageData(img, 0, 0);
  return {
    map: configureColorTexture(new THREE.CanvasTexture(colC), 2, 4),
    normalMap: heightFieldToNormalTexture(height, size, 1.1, 2, 4)
  };
}

function createChairMeshTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#1e2636';
  ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = '#101622';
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
  ctx.fillStyle = '#191f2b';
  ctx.fillRect(0, 0, 256, 128);
  for (let x = 0; x < 256; x += 24) {
    ctx.fillStyle = '#283142';
    ctx.fillRect(x, 0, 6, 128);
    ctx.fillStyle = '#11161f';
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
    g.addColorStop(0, `rgba(4, 7, 14, ${opacity})`);
    g.addColorStop(0.62, `rgba(4, 7, 14, ${opacity * 0.42})`);
    g.addColorStop(1, 'rgba(4, 7, 14, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
  } else {
    ctx.fillStyle = `rgba(4, 7, 14, ${opacity})`;
    ctx.filter = 'blur(22px)';
    ctx.fillRect(36, 36, 184, 184);
    ctx.filter = 'none';
  }
  return new THREE.CanvasTexture(c);
}

function createContactShadow(w, d, shape = 'rect', opacity = 0.44) {
  const mat = new THREE.MeshBasicMaterial({
    map: createSoftShadowTexture(shape, opacity),
    transparent: true,
    depthWrite: false
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat);
  mesh.rotation.x = -Math.PI / 2;
  return mesh;
}

function createWindowSkyTexture(mood = 'entardecer') {
  const c = document.createElement('canvas');
  c.width = 768;
  c.height = 768;
  const ctx = c.getContext('2d');

  const sky = ctx.createLinearGradient(0, 0, 0, 768);
  if (mood === 'dia') {
    sky.addColorStop(0, '#3a78c2');
    sky.addColorStop(0.55, '#7bb3e6');
    sky.addColorStop(0.88, '#cfe4f7');
    sky.addColorStop(1, '#a9c4de');
  } else if (mood === 'noite') {
    sky.addColorStop(0, '#070e21');
    sky.addColorStop(0.5, '#0f1d3b');
    sky.addColorStop(0.88, '#1c2f54');
    sky.addColorStop(1, '#121c33');
  } else {
    sky.addColorStop(0, '#102145');
    sky.addColorStop(0.42, '#25447c');
    sky.addColorStop(0.74, '#6b85b5');
    sky.addColorStop(0.9, '#c9937a');
    sky.addColorStop(1, '#444f6e');
  }
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 768, 768);

  if (mood !== 'dia') {
    for (let i = 0; i < (mood === 'noite' ? 75 : 42); i++) {
      const sx = (i * 157 + 23) % 768;
      const sy = (i * 67 + 15) % 260;
      const sr = 0.8 + (i % 3) * 0.55;
      ctx.fillStyle = `rgba(235, 245, 255, ${0.3 + (i % 4) * 0.16})`;
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }
    const moonGlow = ctx.createRadialGradient(575, 145, 10, 575, 145, 110);
    moonGlow.addColorStop(0, 'rgba(255, 248, 228, 0.94)');
    moonGlow.addColorStop(0.24, 'rgba(215, 232, 255, 0.36)');
    moonGlow.addColorStop(1, 'rgba(215, 232, 255, 0)');
    ctx.fillStyle = moonGlow;
    ctx.beginPath();
    ctx.arc(575, 145, 110, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff9e6';
    ctx.beginPath();
    ctx.arc(575, 145, 22, 0, Math.PI * 2);
    ctx.fill();
  } else {
    const sunGlow = ctx.createRadialGradient(560, 150, 15, 560, 150, 160);
    sunGlow.addColorStop(0, 'rgba(255, 252, 232, 0.95)');
    sunGlow.addColorStop(0.35, 'rgba(255, 244, 210, 0.35)');
    sunGlow.addColorStop(1, 'rgba(255, 244, 210, 0)');
    ctx.fillStyle = sunGlow;
    ctx.beginPath();
    ctx.arc(560, 150, 160, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = mood === 'dia' ? 'rgba(255, 255, 255, 0.55)' : 'rgba(230, 238, 255, 0.14)';
  [
    [160, 210, 155, 28],
    [495, 275, 175, 34],
    [310, 360, 140, 24]
  ].forEach(([cx, cy, rx, ry]) => {
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  });

  const farBuildings = [
    [20, 490, 90, 280], [140, 455, 110, 315], [310, 430, 100, 340],
    [460, 470, 120, 300], [620, 445, 110, 325]
  ];
  farBuildings.forEach(([x, y, w, h]) => {
    ctx.fillStyle = mood === 'dia' ? 'rgba(92, 118, 152, 0.55)' : 'rgba(26, 40, 68, 0.72)';
    ctx.fillRect(x, y, w, h);
  });

  const buildings = [
    [0, 530, 108, 240], [102, 485, 96, 285], [194, 550, 86, 220],
    [274, 460, 114, 310], [380, 520, 98, 250], [472, 478, 124, 292],
    [588, 535, 94, 235], [674, 495, 105, 275]
  ];
  buildings.forEach(([x, y, w, h], idx) => {
    ctx.fillStyle =
      mood === 'dia'
        ? idx % 2 === 0 ? '#5c6f8a' : '#6c809c'
        : idx % 2 === 0 ? '#10192d' : '#15223b';
    ctx.fillRect(x, y, w, h);
    for (let wy = y + 20; wy < 748; wy += 28) {
      for (let wx = x + 12; wx < x + w - 14; wx += 22) {
        if (mood === 'dia') {
          ctx.fillStyle = 'rgba(220, 238, 255, 0.35)';
          ctx.fillRect(wx, wy, 9, 13);
        } else if ((wx * 3 + wy + idx * 7) % (mood === 'noite' ? 4 : 5) === 0) {
          ctx.fillStyle =
            (wx + wy) % 3 === 0 ? 'rgba(255, 214, 138, 0.85)' : 'rgba(205, 235, 255, 0.45)';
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
  g.addColorStop(1, '#111827');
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

  ctx.fillStyle = 'rgba(218, 184, 110, 0.8)';
  ctx.fillRect(46, 12, 7, 136);
  ctx.fillRect(62, 12, 3, 136);
  ctx.fillRect(458, 12, 7, 136);
  ctx.fillRect(446, 12, 3, 136);

  ctx.fillStyle = 'rgba(226, 194, 118, 0.92)';
  ctx.fillRect(210, 76, 62, 7);
  ctx.fillRect(232, 56, 7, 47);

  ctx.fillStyle = 'rgba(226, 194, 118, 0.86)';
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

  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#f5f1e8');
  bg.addColorStop(1, '#eae2d4');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  for (let i = 0; i < 6500; i++) {
    const px = (i * 89.3) % w;
    const py = (i * 173.7) % h;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.22)' : 'rgba(95,82,64,0.035)';
    ctx.fillRect(px, py, 2, 2);
  }

  ctx.strokeStyle = 'rgba(180, 162, 130, 0.55)';
  ctx.lineWidth = 3;
  ctx.strokeRect(58, 66, w - 116, h - 132);

  const cx = w / 2;
  const topY = 215;
  const botY = 815;
  const crossY = 415;
  const armHalf = 178;
  const thick = 20;

  ctx.fillStyle = 'rgba(30, 36, 48, 0.08)';
  ctx.fillRect(cx - thick / 2 + 5, topY + 6, thick, botY - topY);
  ctx.fillRect(cx - armHalf + 5, crossY - thick / 2 + 6, armHalf * 2, thick);

  ctx.fillStyle = '#1f2634';
  ctx.fillRect(cx - thick / 2, topY, thick, botY - topY);
  ctx.fillRect(cx - armHalf, crossY - thick / 2, armHalf * 2, thick);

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

function createClockFaceTexture() {
  const s = 512;
  const c = document.createElement('canvas');
  c.width = c.height = s;
  const ctx = c.getContext('2d');
  const cx = s / 2;
  const cy = s / 2;

  const grad = ctx.createRadialGradient(cx, cy, 20, cx, cy, 240);
  grad.addColorStop(0, '#f4efe6');
  grad.addColorStop(1, '#e4dccd');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(cx, cy, 244, 0, Math.PI * 2);
  ctx.fill();

  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2;
    const isHour = i % 5 === 0;
    const r1 = isHour ? 182 : 206;
    const r2 = 224;
    ctx.strokeStyle = isHour ? '#1e2636' : 'rgba(30,38,54,0.35)';
    ctx.lineWidth = isHour ? (i % 15 === 0 ? 9 : 6) : 2.5;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
    ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
    ctx.stroke();
  }

  return configureColorTexture(new THREE.CanvasTexture(c));
}

function createLeafTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, '#62a668');
  g.addColorStop(0.55, '#407c49');
  g.addColorStop(1, '#285630');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 256);

  ctx.strokeStyle = 'rgba(165, 222, 152, 0.45)';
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

// ---------- Materiais PBR de Alta Fidelidade ----------
const floorPBR = createRealisticWoodPBR({
  baseRGB: [128, 91, 61],
  darkRGB: [68, 43, 25],
  planks: true,
  plankRows: 8,
  repeatX: 3,
  repeatY: 3,
  seed: 17,
  size: 512
});
const deskPBR = createRealisticWoodPBR({
  baseRGB: [162, 118, 82],
  darkRGB: [104, 69, 43],
  planks: false,
  repeatX: 2,
  repeatY: 1,
  seed: 31,
  size: 512
});
const walnutPBR = createRealisticWoodPBR({
  baseRGB: [102, 68, 44],
  darkRGB: [56, 35, 21],
  planks: false,
  repeatX: 1,
  repeatY: 1,
  seed: 53,
  size: 256
});
const slatPBR = createRealisticWoodPBR({
  baseRGB: [168, 124, 86],
  darkRGB: [108, 72, 44],
  planks: false,
  repeatX: 1,
  repeatY: 2,
  seed: 71,
  size: 256
});

const backWallPBR = createPlasterWallPBR([38, 49, 70], 'left');
const leftWallPBR = createPlasterWallPBR([38, 49, 70], 'right');
const rugPBR = createRugPBR();
const deskMatPBR = createDeskMatPBR();
const brushedNormal = createBrushedMetalNormal();
const curtainPBR = createLinenCurtainPBR();

const matFloor = new THREE.MeshPhysicalMaterial({
  map: floorPBR.map,
  normalMap: floorPBR.normalMap,
  normalScale: new THREE.Vector2(0.75, 0.75),
  roughnessMap: floorPBR.roughnessMap,
  roughness: 0.76,
  metalness: 0.04,
  clearcoat: 0.14,
  clearcoatRoughness: 0.45,
  envMapIntensity: 0.55
});

const matDeskWood = new THREE.MeshPhysicalMaterial({
  map: deskPBR.map,
  normalMap: deskPBR.normalMap,
  normalScale: new THREE.Vector2(0.45, 0.45),
  roughnessMap: deskPBR.roughnessMap,
  roughness: 0.54,
  metalness: 0.03,
  clearcoat: 0.22,
  clearcoatRoughness: 0.36,
  envMapIntensity: 0.65
});

const matWalnut = new THREE.MeshPhysicalMaterial({
  map: walnutPBR.map,
  normalMap: walnutPBR.normalMap,
  normalScale: new THREE.Vector2(0.45, 0.45),
  roughness: 0.48,
  metalness: 0.04,
  clearcoat: 0.28,
  clearcoatRoughness: 0.35,
  envMapIntensity: 0.6
});

const matSlatWood = new THREE.MeshStandardMaterial({
  map: slatPBR.map,
  normalMap: slatPBR.normalMap,
  normalScale: new THREE.Vector2(0.4, 0.4),
  roughness: 0.58,
  metalness: 0.04,
  envMapIntensity: 0.45
});

const matBackWall = new THREE.MeshStandardMaterial({
  map: backWallPBR.map,
  normalMap: backWallPBR.normalMap,
  normalScale: new THREE.Vector2(0.32, 0.32),
  roughnessMap: backWallPBR.roughnessMap,
  roughness: 0.92,
  metalness: 0.02,
  envMapIntensity: 0.24
});

const matLeftWall = new THREE.MeshStandardMaterial({
  map: leftWallPBR.map,
  normalMap: leftWallPBR.normalMap,
  normalScale: new THREE.Vector2(0.32, 0.32),
  roughnessMap: leftWallPBR.roughnessMap,
  roughness: 0.92,
  metalness: 0.02,
  envMapIntensity: 0.24
});

const matWallOuter = new THREE.MeshStandardMaterial({
  color: '#121826',
  roughness: 0.88,
  metalness: 0.06,
  envMapIntensity: 0.18
});

const matTrim = new THREE.MeshStandardMaterial({
  color: '#161e2c',
  roughness: 0.46,
  metalness: 0.38,
  envMapIntensity: 0.7
});

const matDark = new THREE.MeshStandardMaterial({
  color: '#1b2333',
  normalMap: brushedNormal,
  normalScale: new THREE.Vector2(0.18, 0.18),
  roughness: 0.4,
  metalness: 0.45,
  envMapIntensity: 0.75
});

const matMatteBlack = new THREE.MeshStandardMaterial({
  color: '#1e2636',
  roughness: 0.74,
  metalness: 0.15,
  envMapIntensity: 0.35
});

const matMetal = new THREE.MeshStandardMaterial({
  color: '#8290a8',
  normalMap: brushedNormal,
  normalScale: new THREE.Vector2(0.28, 0.28),
  roughness: 0.3,
  metalness: 0.82,
  envMapIntensity: 1.0
});

const matSteel = new THREE.MeshStandardMaterial({
  color: '#d2dceb',
  normalMap: brushedNormal,
  normalScale: new THREE.Vector2(0.22, 0.22),
  roughness: 0.22,
  metalness: 0.9,
  envMapIntensity: 1.1
});

const matGold = new THREE.MeshStandardMaterial({
  color: '#dbb65e',
  roughness: 0.24,
  metalness: 0.88,
  envMapIntensity: 1.05
});

const matCopper = new THREE.MeshStandardMaterial({
  color: '#c97b4b',
  roughness: 0.28,
  metalness: 0.85,
  envMapIntensity: 0.95
});

const matGlass = new THREE.MeshPhysicalMaterial({
  color: '#6b85b3',
  roughness: 0.05,
  metalness: 0.08,
  clearcoat: 1.0,
  clearcoatRoughness: 0.04,
  reflectivity: 0.95,
  transparent: true,
  opacity: 0.24,
  envMapIntensity: 1.3
});

const matScreenGlass = new THREE.MeshPhysicalMaterial({
  color: '#ffffff',
  roughness: 0.08,
  metalness: 0.04,
  clearcoat: 1.0,
  clearcoatRoughness: 0.06,
  transparent: true,
  opacity: 0.032,
  depthWrite: false,
  envMapIntensity: 0.95
});

const matCeramicPot = new THREE.MeshPhysicalMaterial({
  color: '#eae4d8',
  roughness: 0.32,
  metalness: 0.02,
  clearcoat: 0.62,
  clearcoatRoughness: 0.22,
  envMapIntensity: 0.72
});

const matSoil = new THREE.MeshStandardMaterial({
  color: '#291c14',
  roughness: 0.96,
  metalness: 0.0,
  envMapIntensity: 0.14
});

const matPlantLeaf = new THREE.MeshStandardMaterial({
  map: createLeafTexture(),
  roughness: 0.44,
  metalness: 0.02,
  side: THREE.DoubleSide,
  envMapIntensity: 0.5
});

const matCurtain = new THREE.MeshStandardMaterial({
  map: curtainPBR.map,
  normalMap: curtainPBR.normalMap,
  normalScale: new THREE.Vector2(0.55, 0.55),
  roughness: 0.92,
  metalness: 0.0,
  side: THREE.DoubleSide,
  envMapIntensity: 0.2
});

const matCable = new THREE.MeshStandardMaterial({
  color: '#141820',
  roughness: 0.62,
  metalness: 0.12
});

const matWarmBulb = new THREE.MeshStandardMaterial({
  color: '#fff6de',
  emissive: '#ffcf7d',
  emissiveIntensity: 3.2,
  roughness: 0.12
});

const matLedStrip = new THREE.MeshStandardMaterial({
  color: '#c1f17b',
  emissive: '#c1f17b',
  emissiveIntensity: 1.75,
  roughness: 0.2
});

// Helper de folha botânica curvada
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

function createRealisticBook(bw, bh, bd, coverColor) {
  const g = new THREE.Group();
  const coverMat = new THREE.MeshStandardMaterial({ color: coverColor, roughness: 0.66, envMapIntensity: 0.35 });
  const pagesMat = new THREE.MeshStandardMaterial({ color: '#ece3cf', roughness: 0.85, envMapIntensity: 0.2 });

  const spine = new THREE.Mesh(new RoundedBoxGeometry(bw, bh, bd, 2, 0.008), coverMat);
  spine.castShadow = true;
  spine.receiveShadow = true;
  g.add(spine);

  const pages = new THREE.Mesh(new THREE.BoxGeometry(bw - 0.012, bh - 0.016, bd - 0.012), pagesMat);
  pages.position.set(0, 0.003, -0.004);
  g.add(pages);

  const band = new THREE.Mesh(new THREE.BoxGeometry(bw + 0.003, 0.014, 0.008), matGold);
  band.position.set(0, bh * 0.26, bd / 2 - 0.002);
  g.add(band);

  return g;
}

function addCable(parent, points, radius = 0.01, material = matCable) {
  const curve = new THREE.CatmullRomCurve3(points.map(([x, y, z]) => new THREE.Vector3(x, y, z)));
  const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 18, radius, 8, false), material);
  mesh.castShadow = true;
  parent.add(mesh);
  return mesh;
}

// ---------- 1. Arquitetura da Sala de Estudo ----------
const roomGroup = new THREE.Group();
scene.add(roomGroup);

const floorBase = new THREE.Mesh(new THREE.BoxGeometry(9.8, 0.26, 7.8), [
  matWallOuter, matWallOuter, matFloor, matWallOuter, matWallOuter, matWallOuter
]);
floorBase.position.set(0.05, -0.13, 0);
floorBase.receiveShadow = true;
roomGroup.add(floorBase);

const backWall = new THREE.Mesh(new THREE.BoxGeometry(9.8, 4.7, 0.24), [
  matWallOuter, matWallOuter, matWallOuter, matWallOuter, matBackWall, matWallOuter
]);
backWall.position.set(0.05, 2.35, -3.72);
backWall.receiveShadow = true;
backWall.castShadow = true;
roomGroup.add(backWall);

const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.24, 4.7, 7.8), [
  matLeftWall, matWallOuter, matWallOuter, matWallOuter, matWallOuter, matWallOuter
]);
leftWall.position.set(-4.72, 2.35, 0);
leftWall.receiveShadow = true;
leftWall.castShadow = true;
roomGroup.add(leftWall);

// Rodapés com chanfro
const baseboardBack = new THREE.Mesh(new RoundedBoxGeometry(9.45, 0.17, 0.06, 2, 0.008), matTrim);
baseboardBack.position.set(0.1, 0.085, -3.575);
baseboardBack.receiveShadow = true;
roomGroup.add(baseboardBack);

const baseboardLeft = new THREE.Mesh(new RoundedBoxGeometry(0.06, 0.17, 7.45, 2, 0.008), matTrim);
baseboardLeft.position.set(-4.575, 0.085, 0.05);
baseboardLeft.receiveShadow = true;
roomGroup.add(baseboardLeft);

// Sanca discreta no topo das paredes
const crownBack = new THREE.Mesh(new THREE.BoxGeometry(9.5, 0.075, 0.075), matTrim);
crownBack.position.set(0.1, 4.66, -3.57);
roomGroup.add(crownBack);
const crownLeft = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.075, 7.5), matTrim);
crownLeft.position.set(-4.57, 4.66, 0.05);
roomGroup.add(crownLeft);

// Sombras de contato suaves (Ambient Occlusion arquitetônico)
const rugAO = createContactShadow(4.78, 3.58, 'rect', 0.38);
rugAO.position.set(-0.35, 0.003, 0.15);
roomGroup.add(rugAO);

const deskAO = createContactShadow(8.15, 2.25, 'rect', 0.42);
deskAO.position.set(0.08, 0.004, -2.55);
roomGroup.add(deskAO);

const sideDeskAO = createContactShadow(2.42, 4.12, 'rect', 0.38);
sideDeskAO.position.set(2.98, 0.004, 0.35);
roomGroup.add(sideDeskAO);

// Tapete tecido com normalMap real
const rug = new THREE.Mesh(
  new RoundedBoxGeometry(4.4, 0.03, 3.2, 2, 0.012),
  new THREE.MeshStandardMaterial({
    map: rugPBR.map,
    normalMap: rugPBR.normalMap,
    normalScale: new THREE.Vector2(0.85, 0.85),
    roughness: 0.94,
    metalness: 0.0,
    envMapIntensity: 0.16
  })
);
rug.position.set(-0.35, 0.015, 0.15);
rug.receiveShadow = true;
roomGroup.add(rug);

// Painel ripado acústico com variação sutil de tonalidade entre ripas
const feltBack = new THREE.Mesh(
  new THREE.BoxGeometry(3.88, 2.96, 0.032),
  new THREE.MeshStandardMaterial({ color: '#131822', roughness: 0.96, envMapIntensity: 0.14 })
);
feltBack.position.set(-0.28, 2.52, -3.58);
feltBack.receiveShadow = true;
roomGroup.add(feltBack);

const slatGeo = new RoundedBoxGeometry(0.11, 2.92, 0.052, 2, 0.008);
for (let i = 0; i < 21; i++) {
  const slat = new THREE.Mesh(slatGeo, matSlatWood);
  slat.position.set(-2.08 + i * 0.18, 2.52, -3.548);
  slat.castShadow = true;
  slat.receiveShadow = true;
  roomGroup.add(slat);
}

// Quadro decorativo minimalista com cruz na parede de fundo
{
  const crossFrameGroup = new THREE.Group();
  crossFrameGroup.position.set(-3.36, 3.36, -3.575);

  const wallShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.06, 1.32),
    new THREE.MeshBasicMaterial({
      map: createSoftShadowTexture('rect', 0.36),
      transparent: true,
      depthWrite: false
    })
  );
  wallShadow.position.z = -0.018;
  crossFrameGroup.add(wallShadow);

  const frameOuter = new THREE.Mesh(new RoundedBoxGeometry(0.88, 1.14, 0.052, 3, 0.012), matTrim);
  frameOuter.castShadow = true;
  crossFrameGroup.add(frameOuter);

  const frameInner = new THREE.Mesh(new RoundedBoxGeometry(0.79, 1.05, 0.036, 2, 0.008), matGold);
  frameInner.position.z = 0.012;
  crossFrameGroup.add(frameInner);

  const artFace = new THREE.Mesh(
    new THREE.PlaneGeometry(0.75, 1.01),
    new THREE.MeshStandardMaterial({
      map: createMinimalCrossArtTexture(),
      roughness: 0.84,
      metalness: 0.02,
      envMapIntensity: 0.2
    })
  );
  artFace.position.z = 0.032;
  crossFrameGroup.add(artFace);

  const artGlass = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 1.01), matScreenGlass);
  artGlass.position.z = 0.036;
  crossFrameGroup.add(artGlass);

  roomGroup.add(crossFrameGroup);
}

// Relógio de parede minimalista funcional (marcando a hora real do relógio do visitante!)
let clockHourHand, clockMinHand, clockSecHand;
{
  const clockGroup = new THREE.Group();
  clockGroup.position.set(-4.56, 3.88, -0.58);
  clockGroup.rotation.y = Math.PI / 2;

  const clockRim = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.05, 32), matTrim);
  clockRim.rotation.x = Math.PI / 2;
  clockRim.castShadow = true;
  clockGroup.add(clockRim);

  const clockBezel = new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.018, 12, 36), matGold);
  clockBezel.position.z = 0.026;
  clockGroup.add(clockBezel);

  const clockDial = new THREE.Mesh(
    new THREE.CircleGeometry(0.295, 32),
    new THREE.MeshStandardMaterial({ map: createClockFaceTexture(), roughness: 0.72 })
  );
  clockDial.position.z = 0.027;
  clockGroup.add(clockDial);

  clockHourHand = new THREE.Group();
  clockHourHand.position.z = 0.033;
  const hBar = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.15, 0.006), matTrim);
  hBar.position.y = 0.06;
  clockHourHand.add(hBar);
  clockGroup.add(clockHourHand);

  clockMinHand = new THREE.Group();
  clockMinHand.position.z = 0.036;
  const mBar = new THREE.Mesh(new THREE.BoxGeometry(0.011, 0.21, 0.006), matTrim);
  mBar.position.y = 0.088;
  clockMinHand.add(mBar);
  clockGroup.add(clockMinHand);

  clockSecHand = new THREE.Group();
  clockSecHand.position.z = 0.04;
  const sBar = new THREE.Mesh(new THREE.BoxGeometry(0.005, 0.23, 0.004), matCopper);
  sBar.position.y = 0.095;
  clockSecHand.add(sBar);
  clockGroup.add(clockSecHand);

  const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.012, 14), matGold);
  pin.rotation.x = Math.PI / 2;
  pin.position.z = 0.042;
  clockGroup.add(pin);

  roomGroup.add(clockGroup);
}

// Tomada elétrica + filtro de linha realista sob a mesa + cesto de lixo telado
{
  const outletPlate = new THREE.Mesh(new RoundedBoxGeometry(0.14, 0.2, 0.016, 2, 0.004), matCeramicPot);
  outletPlate.position.set(-1.35, 0.48, -3.59);
  roomGroup.add(outletPlate);
  const socketHole = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.07, 0.018), matTrim);
  socketHole.position.set(-1.35, 0.48, -3.585);
  roomGroup.add(socketHole);

  // Filtro de linha no piso sob a escrivaninha
  const powerStrip = new THREE.Mesh(new RoundedBoxGeometry(0.42, 0.042, 0.095, 2, 0.008), matTrim);
  powerStrip.position.set(-1.28, 0.022, -3.26);
  powerStrip.rotation.y = 0.06;
  roomGroup.add(powerStrip);
  const stripLed = new THREE.Mesh(
    new THREE.BoxGeometry(0.022, 0.014, 0.022),
    new THREE.MeshStandardMaterial({ color: '#ff5252', emissive: '#ff5252', emissiveIntensity: 1.8 })
  );
  stripLed.position.set(-1.44, 0.046, -3.25);
  roomGroup.add(stripLed);

  addCable(roomGroup, [[-1.35, 0.46, -3.57], [-1.38, 0.2, -3.45], [-1.42, 0.03, -3.27]], 0.009);
  addCable(roomGroup, [[-1.12, DESK_TOP_Y - 0.05, -3.12], [-1.14, 0.55, -3.32], [-1.16, 0.03, -3.26]], 0.011);

  // Cesto de lixo metálico discreto sob a mesa ao lado do gaveteiro
  const binGroup = new THREE.Group();
  binGroup.position.set(-2.55, 0, -2.55);
  const binAO = createContactShadow(0.55, 0.55, 'circle', 0.4);
  binAO.position.y = 0.004;
  binGroup.add(binAO);
  const binBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.21, 0.165, 0.46, 20, 1, true),
    new THREE.MeshStandardMaterial({
      color: '#202838',
      roughness: 0.52,
      metalness: 0.65,
      side: THREE.DoubleSide
    })
  );
  binBody.position.y = 0.23;
  binBody.castShadow = true;
  binGroup.add(binBody);
  const binRim = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.01, 10, 24), matMetal);
  binRim.rotation.x = Math.PI / 2;
  binRim.position.y = 0.46;
  binGroup.add(binRim);
  const binBottom = new THREE.Mesh(new THREE.CircleGeometry(0.165, 18), matTrim);
  binBottom.rotation.x = -Math.PI / 2;
  binBottom.position.y = 0.008;
  binGroup.add(binBottom);
  roomGroup.add(binGroup);
}

// Janela arquitetônica com cortinas de linho, varão metálico, persiana e céu dinâmico
const skyTextures = {
  entardecer: createWindowSkyTexture('entardecer'),
  noite: createWindowSkyTexture('noite'),
  dia: createWindowSkyTexture('dia')
};
let skyPaneMat;
let windowBeamMat;
{
  const winGroup = new THREE.Group();
  winGroup.position.set(-4.58, 2.55, 1.45);
  winGroup.rotation.y = Math.PI / 2;

  skyPaneMat = new THREE.MeshBasicMaterial({ map: skyTextures[currentMood] });
  const skyPane = new THREE.Mesh(new THREE.PlaneGeometry(2.05, 1.85), skyPaneMat);
  skyPane.position.z = 0.015;
  winGroup.add(skyPane);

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

  // Varão de cortina + duas cortinas de linho com pregas orgânicas
  const curtainRod = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 2.95, 16), matTrim);
  curtainRod.rotation.z = Math.PI / 2;
  curtainRod.position.set(0, 1.18, 0.18);
  winGroup.add(curtainRod);
  [-1.48, 1.48].forEach((cx) => {
    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.034, 14, 12), matGold);
    finial.position.set(cx, 1.18, 0.18);
    winGroup.add(finial);
  });

  [-1.16, 1.16].forEach((sideX) => {
    const drapeGroup = new THREE.Group();
    for (let p = 0; p < 4; p++) {
      const fold = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.068, 2.72, 12), matCurtain);
      fold.scale.set(0.95, 1, 0.65);
      fold.position.set(sideX + (p - 1.5) * 0.082, -0.18, 0.18 + (p % 2) * 0.025);
      fold.castShadow = true;
      fold.receiveShadow = true;
      drapeGroup.add(fold);
    }
    winGroup.add(drapeGroup);
  });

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

  // Feixe volumétrico suave de luz natural entrando pela janela
  const beamCanvas = document.createElement('canvas');
  beamCanvas.width = 128;
  beamCanvas.height = 256;
  const bctx = beamCanvas.getContext('2d');
  const bg = bctx.createLinearGradient(0, 0, 0, 256);
  bg.addColorStop(0, 'rgba(185, 212, 255, 0.85)');
  bg.addColorStop(0.55, 'rgba(165, 200, 255, 0.28)');
  bg.addColorStop(1, 'rgba(165, 200, 255, 0)');
  bctx.fillStyle = bg;
  bctx.fillRect(0, 0, 128, 256);
  windowBeamMat = new THREE.MeshBasicMaterial({
    map: new THREE.CanvasTexture(beamCanvas),
    transparent: true,
    opacity: MOOD_CONFIG[currentMood].beamOpacity,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide
  });
  const windowBeam = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 3.2), windowBeamMat);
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

// Planta exuberante na prateleira central com folhas caídas e vaso cerâmico
{
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.108, 0.22, 22), matCeramicPot);
  pot.position.set(0.95, 3.625, -3.36);
  pot.castShadow = true;
  roomGroup.add(pot);

  const soil = new THREE.Mesh(new THREE.CircleGeometry(0.128, 18), matSoil);
  soil.rotation.x = -Math.PI / 2;
  soil.position.set(0.95, 3.732, -3.36);
  roomGroup.add(soil);

  for (let i = 0; i < 15; i++) {
    const a = (i / 15) * Math.PI * 2 + (i % 2) * 0.25;
    const leaf = new THREE.Mesh(smallLeafGeo, matPlantLeaf);
    const isOuter = i >= 6;
    const scale = isOuter ? 1.18 + (i % 3) * 0.18 : 0.86 + (i % 2) * 0.15;
    leaf.scale.set(scale, scale, scale);
    leaf.position.set(
      0.95 + Math.cos(a) * (isOuter ? 0.068 : 0.03),
      3.735 + (isOuter ? 0.01 : 0.03),
      -3.36 + Math.sin(a) * (isOuter ? 0.068 : 0.03)
    );
    leaf.rotation.y = a;
    leaf.rotation.x = isOuter ? 1.12 + (i % 3) * 0.18 : 0.58 + (i % 2) * 0.16;
    leaf.castShadow = true;
    roomGroup.add(leaf);
  }
}

// Fichários e caixas organizadoras na prateleira superior direita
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

  const potAO = createContactShadow(0.88, 0.88, 'circle', 0.46);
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
    const sc = 0.92 + (i % 3) * 0.18;
    leaf.scale.set(sc, sc, sc);
    leaf.position.set(endX, endY, endZ);
    leaf.rotation.y = -a + Math.PI / 2;
    leaf.rotation.x = 0.65 + (i % 2) * 0.22;
    leaf.castShadow = true;
    roomGroup.add(leaf);
  }
}

// ---------- 2. Mesa de Estudo em L + Cadeira + Luminária + Acessórios Reais ----------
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

// Passa-cabos metálico na mesa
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

// Porta-canetas cerâmico com canetas + bloco de notas adesivas (canto esquerdo da mesa)
{
  const cupGroup = new THREE.Group();
  cupGroup.position.set(-3.62, DESK_TOP_Y, -2.96);
  const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.062, 0.16, 18), matTrim);
  cup.position.y = 0.08;
  cup.castShadow = true;
  cupGroup.add(cup);
  [
    { x: -0.02, z: 0.01, rz: 0.14, rx: 0.08, mat: matSteel },
    { x: 0.02, z: -0.015, rz: -0.16, rx: -0.06, mat: matCopper },
    { x: 0.0, z: 0.02, rz: 0.05, rx: 0.18, mat: matLedStrip }
  ].forEach((p) => {
    const pen = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.24, 8), p.mat);
    pen.position.set(p.x, 0.14, p.z);
    pen.rotation.set(p.rx, 0, p.rz);
    cupGroup.add(pen);
  });
  deskGroup.add(cupGroup);

  const stickyPad = new THREE.Mesh(
    new RoundedBoxGeometry(0.16, 0.018, 0.16, 2, 0.003),
    new THREE.MeshStandardMaterial({ color: '#f3dd7a', roughness: 0.85 })
  );
  stickyPad.position.set(-3.6, DESK_TOP_Y + 0.009, -2.68);
  stickyPad.rotation.y = 0.18;
  deskGroup.add(stickyPad);
}

// Fone de ouvido over-ear profissional em suporte de alumínio (entre o Celular e a lateral direita)
{
  const hpGroup = new THREE.Group();
  hpGroup.position.set(2.58, DESK_TOP_Y, -2.55);
  hpGroup.rotation.y = -0.45;

  const hpAO = createContactShadow(0.38, 0.38, 'circle', 0.36);
  hpAO.position.y = 0.002;
  hpGroup.add(hpAO);

  const hpBase = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.135, 0.022, 24), matMetal);
  hpBase.position.y = 0.011;
  hpBase.castShadow = true;
  hpGroup.add(hpBase);

  const hpStem = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.018, 0.44, 14), matMetal);
  hpStem.position.y = 0.23;
  hpStem.castShadow = true;
  hpGroup.add(hpStem);

  const hpRest = new THREE.Mesh(new RoundedBoxGeometry(0.11, 0.028, 0.07, 2, 0.01), matWalnut);
  hpRest.position.y = 0.45;
  hpGroup.add(hpRest);

  // Arco acolchoado + conchas over-ear com detalhes metálicos
  const band = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.022, 12, 28, Math.PI), matMatteBlack);
  band.position.y = 0.32;
  band.castShadow = true;
  hpGroup.add(band);

  [-0.145, 0.145].forEach((sideX) => {
    const cupShell = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.052, 20), matDark);
    cupShell.rotation.z = Math.PI / 2;
    cupShell.position.set(sideX, 0.25, 0);
    cupShell.castShadow = true;
    hpGroup.add(cupShell);

    const accentRing = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.006, 8, 20), matGold);
    accentRing.rotation.y = Math.PI / 2;
    accentRing.position.set(sideX + (sideX > 0 ? 0.027 : -0.027), 0.25, 0);
    hpGroup.add(accentRing);

    const cushion = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.022, 10, 20), matMatteBlack);
    cushion.rotation.y = Math.PI / 2;
    cushion.position.set(sideX + (sideX > 0 ? -0.025 : 0.025), 0.25, 0);
    hpGroup.add(cushion);
  });

  deskGroup.add(hpGroup);
}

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
  roughness: 0.3,
  metalness: 0.58,
  clearcoat: 0.48,
  side: THREE.DoubleSide,
  envMapIntensity: 0.95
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

const coneMat = new THREE.MeshBasicMaterial({
  color: 0xffd28a,
  transparent: true,
  opacity: 0.048,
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

// Cadeira ergonômica esculpida com estrutura em Y metálico e tela mesh
{
  const chair = new THREE.Group();
  chair.position.set(-0.35, 0, -0.82);
  chair.rotation.y = 0.22;

  const chairAO = createContactShadow(1.08, 1.08, 'circle', 0.48);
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
    emissiveIntensity: 0.48,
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

  const standAO = createContactShadow(1.22, 0.65, 'rect', 0.38);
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
    ['Java', 'SQL', '5S'],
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

  // Desk mat com normalMap de tecido/couro e costura
  const deskMat = new THREE.Mesh(
    new RoundedBoxGeometry(2.58, 0.014, 1.04, 2, 0.006),
    new THREE.MeshStandardMaterial({
      map: deskMatPBR.map,
      normalMap: deskMatPBR.normalMap,
      normalScale: new THREE.Vector2(0.55, 0.55),
      roughness: 0.88,
      metalness: 0.04,
      envMapIntensity: 0.2
    })
  );
  deskMat.position.set(0.05, 0.007, 0.36);
  deskMat.receiveShadow = true;
  group.add(deskMat);

  // Braço articulado de monitor
  const clamp = new THREE.Mesh(new RoundedBoxGeometry(0.16, 0.48, 0.12, 2, 0.016), matTrim);
  clamp.position.set(0, 0.24, -0.46);
  clamp.castShadow = true;
  group.add(clamp);
  addCable(group, [[0, 0.44, -0.44], [0, 0.86, -0.38], [0, 1.02, -0.22]], 0.038, matMetal);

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

  // Par de caixas de som de estúdio (madeira nogueira + cone de cobre!) ao lado da soundbar
  [-1.02, 1.02].forEach((sx) => {
    const spk = new THREE.Group();
    spk.position.set(sx, 0.16, -0.22);
    spk.rotation.y = sx > 0 ? -0.18 : 0.18;

    const cabinet = new THREE.Mesh(new RoundedBoxGeometry(0.24, 0.32, 0.24, 3, 0.018), matWalnut);
    cabinet.castShadow = true;
    spk.add(cabinet);

    const baffle = new THREE.Mesh(new RoundedBoxGeometry(0.21, 0.29, 0.016, 2, 0.01), matTrim);
    baffle.position.z = 0.118;
    spk.add(baffle);

    const wooferRing = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.01, 10, 22), matCopper);
    wooferRing.position.set(0, -0.04, 0.128);
    spk.add(wooferRing);
    const wooferCone = new THREE.Mesh(new THREE.CircleGeometry(0.062, 20), matMatteBlack);
    wooferCone.position.set(0, -0.04, 0.127);
    spk.add(wooferCone);

    const tweeter = new THREE.Mesh(new THREE.SphereGeometry(0.026, 14, 10), matMetal);
    tweeter.scale.set(1, 1, 0.45);
    tweeter.position.set(0, 0.08, 0.126);
    spk.add(tweeter);

    group.add(spk);
  });

  // Soundbar central discreta sob o monitor
  const soundbar = new THREE.Mesh(new RoundedBoxGeometry(1.12, 0.1, 0.14, 3, 0.026), matDark);
  soundbar.position.set(0, 0.052, -0.08);
  soundbar.castShadow = true;
  group.add(soundbar);
  const soundLed = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.012, 0.01), haloMat);
  soundLed.position.set(0, 0.052, -0.008);
  group.add(soundLed);

  // Teclado mecânico (teclas via InstancedMesh!) + apoio de pulso em nogueira
  const kb = new THREE.Mesh(new RoundedBoxGeometry(1.06, 0.056, 0.36, 3, 0.014), matDark);
  kb.position.set(-0.08, 0.04, 0.44);
  kb.rotation.x = 0.06;
  kb.castShadow = true;
  group.add(kb);

  const wristRest = new THREE.Mesh(new RoundedBoxGeometry(1.04, 0.032, 0.13, 3, 0.012), matWalnut);
  wristRest.position.set(-0.08, 0.026, 0.72);
  wristRest.castShadow = true;
  wristRest.receiveShadow = true;
  group.add(wristRest);

  const keyGeo = new RoundedBoxGeometry(0.072, 0.026, 0.062, 2, 0.006);
  const keyMat = new THREE.MeshStandardMaterial({ color: '#333f57', roughness: 0.44, envMapIntensity: 0.5 });
  const regularCount = 42;
  const keyInst = new THREE.InstancedMesh(keyGeo, keyMat, regularCount);
  const dummy = new THREE.Object3D();
  let ki = 0;
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 11; c++) {
      const isAccent = (r === 0 && c === 0) || (r === 2 && c === 10);
      const kx = -0.5 + c * 0.084;
      const ky = 0.076 + (3 - r) * 0.004;
      const kz = 0.32 + r * 0.078;
      if (isAccent) {
        const ak = new THREE.Mesh(keyGeo, haloMat);
        ak.position.set(kx, ky, kz);
        group.add(ak);
      } else {
        dummy.position.set(kx, ky, kz);
        dummy.updateMatrix();
        keyInst.setMatrixAt(ki++, dummy.matrix);
      }
    }
  }
  keyInst.instanceMatrix.needsUpdate = true;
  group.add(keyInst);

  addCable(group, [[-0.08, 0.032, 0.25], [-0.14, 0.018, 0.05], [-0.45, 0.018, -0.25], [-0.74, 0.012, -0.45]], 0.008);

  // Mouse ergonômico esculpido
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

  // Gabinete PC com vidro temperado e interior detalhado (RAM, GPU, AIO)
  const pcAO = createContactShadow(0.64, 1.0, 'rect', 0.45);
  pcAO.position.set(-1.5, 0.003, -0.15);
  group.add(pcAO);

  const pcBody = new THREE.Mesh(new RoundedBoxGeometry(0.44, 0.88, 0.84, 3, 0.022), matDark);
  pcBody.position.set(-1.5, 0.45, -0.15);
  pcBody.castShadow = true;
  group.add(pcBody);

  [
    [-1.66, -0.48], [-1.34, -0.48], [-1.66, 0.18], [-1.34, 0.18]
  ].forEach(([px, pz]) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.036, 0.03, 12), matMetal);
    f.position.set(px, 0.015, pz);
    group.add(f);
  });

  const gpuBar = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.048, 0.46), matMetal);
  gpuBar.position.set(-1.31, 0.38, -0.14);
  group.add(gpuBar);
  const gpuStrip = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.014, 0.38), haloMat);
  gpuStrip.position.set(-1.288, 0.38, -0.14);
  group.add(gpuStrip);
  const cpuRing = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.011, 10, 22), haloMat);
  cpuRing.rotation.y = Math.PI / 2;
  cpuRing.position.set(-1.3, 0.62, -0.22);
  group.add(cpuRing);

  // Pentes de memória RAM iluminados dentro do PC
  [-0.04, -0.01].forEach((rz) => {
    const ram = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.14, 0.014), haloMat);
    ram.position.set(-1.31, 0.64, rz);
    group.add(ram);
  });

  const pcGlass = new THREE.Mesh(new THREE.PlaneGeometry(0.74, 0.76), matGlass);
  pcGlass.position.set(-1.275, 0.46, -0.15);
  pcGlass.rotation.y = Math.PI / 2;
  group.add(pcGlass);

  for (let i = 0; i < 3; i++) {
    const fanRing = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.014, 10, 24), haloMat);
    fanRing.position.set(-1.5, 0.23 + i * 0.23, 0.275);
    group.add(fanRing);
    for (let b = 0; b < 4; b++) {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.022, 0.008), matTrim);
      blade.rotation.z = (b * Math.PI) / 4;
      fanRing.add(blade);
    }
    pcFans.push(fanRing);
  }

  // Caneca de café cerâmica oca com alça, porta-copos de cortiça/nogueira e vapor suave
  const coaster = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.128, 0.012, 22), matWalnut);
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
    new THREE.MeshPhysicalMaterial({ color: '#2b160d', roughness: 0.08, clearcoat: 1.0, envMapIntensity: 1.1 })
  );
  coffee.rotation.x = -Math.PI / 2;
  coffee.position.set(1.08, 0.182, 0.48);
  group.add(coffee);

  const steamTex = createSoftParticleTexture();
  for (let i = 0; i < 4; i++) {
    const sMat = new THREE.SpriteMaterial({
      map: steamTex,
      color: 0xf4eee6,
      transparent: true,
      opacity: 0.16,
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

  const dockAO = createContactShadow(0.8, 0.72, 'rect', 0.36);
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

  const benchAO = createContactShadow(2.26, 1.82, 'rect', 0.38);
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

  // Torre Andon industrial de 3 níveis
  const stackPost = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.024, 0.12, 12), matTrim);
  stackPost.position.set(-0.78, 1.28, -0.05);
  group.add(stackPost);
  [
    { y: 1.36, color: '#2b4d2e', emissive: '#76ff7a', intensity: 1.9 },
    { y: 1.425, color: '#6b4f1d', emissive: '#ffb74d', intensity: 0.15 },
    { y: 1.49, color: '#5c2222', emissive: '#ff5252', intensity: 0.12 }
  ].forEach((s) => {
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

  [-0.96, 0.96].forEach((rx) => {
    const roller = new THREE.Mesh(new THREE.CylinderGeometry(0.098, 0.098, 0.45, 18), matSteel);
    roller.rotation.x = Math.PI / 2;
    roller.position.set(rx, 0.22, 0.42);
    group.add(roller);
  });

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
    normalMap: brushedNormal,
    normalScale: new THREE.Vector2(0.22, 0.22),
    roughness: 0.26,
    metalness: 0.68,
    envMapIntensity: 0.98
  });
  const pieceGeo = new RoundedBoxGeometry(0.2, 0.14, 0.2, 2, 0.018);
  for (let i = 0; i < 3; i++) {
    const piece = new THREE.Mesh(pieceGeo, partMat);
    piece.position.set(-0.62 + i * 0.6, 0.39, 0.42);
    piece.castShadow = true;
    group.add(piece);
    conveyorBoxes.push(piece);
  }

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

  const eStopBox = new THREE.Mesh(new RoundedBoxGeometry(0.11, 0.07, 0.11, 2, 0.01), hazardMat);
  eStopBox.position.set(0.88, 0.095, 0.44);
  group.add(eStopBox);
  const eStopBtn = new THREE.Mesh(
    new THREE.CylinderGeometry(0.034, 0.028, 0.035, 16),
    new THREE.MeshPhysicalMaterial({ color: '#d93025', roughness: 0.24, clearcoat: 0.75 })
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

  const galleryBar = new THREE.Mesh(new RoundedBoxGeometry(0.92, 0.044, 0.14, 2, 0.012), matTrim);
  galleryBar.position.set(0, 0.76, 0.09);
  group.add(galleryBar);
  const galleryGlow = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.018, 0.04), haloMat);
  galleryGlow.position.set(0, 0.735, 0.12);
  group.add(galleryGlow);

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

// ---------- Partículas sutis de poeira atmosférica ----------
const dustCount = 52;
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
    size: 0.052,
    transparent: true,
    opacity: 0.24,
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
  const width = container.clientWidth || window.innerWidth;
  const height = container.clientHeight || window.innerHeight;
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
  if (!document.hidden && activeStation === 'overview' && !prefersReducedMotion) {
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
        <a class="btn-outline" href="${escapeHtml(PROFILE_DATA.githubUrl)}" target="_blank" rel="noreferrer">GitHub ↗</a>
        <a class="btn-outline" href="demos/index.html" target="_blank" rel="noreferrer">Demos ▶</a>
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
        item.apkUrl || item.demoUrl || item.url
          ? `<div class="drawer-actions">
               ${
                 item.apkUrl
                   ? `<a class="btn-accent" href="${escapeHtml(item.apkUrl)}" target="_blank" rel="noreferrer">⬇ Baixar APK Android (.apk)</a>`
                   : ''
               }
               ${
                 item.demoUrl
                   ? `<a class="${item.apkUrl ? 'btn-outline' : 'btn-accent'}" href="${escapeHtml(item.demoUrl)}" target="_blank" rel="noreferrer">Testar no navegador ▶</a>`
                   : ''
               }
               ${
                 item.url
                   ? `<a class="${item.apkUrl || item.demoUrl ? 'btn-outline' : 'btn-accent'}" href="${escapeHtml(item.url)}" target="_blank" rel="noreferrer">${escapeHtml(item.labelBotao || 'Abrir arquivo ↗')}</a>`
                   : ''
               }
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

function cycleMood() {
  const nextIdx = (MOOD_ORDER.indexOf(currentMood) + 1) % MOOD_ORDER.length;
  currentMood = MOOD_ORDER[nextIdx];
  const cfg = MOOD_CONFIG[currentMood];
  if (btnMood) btnMood.textContent = cfg.label;
  if (skyPaneMat) {
    skyPaneMat.map = skyTextures[currentMood];
    skyPaneMat.needsUpdate = true;
  }
}

// ---------- Eventos (Mouse, Touch, Teclado, Luminária, Clima, ResizeObserver) ----------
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

if (btnMood) {
  btnMood.addEventListener('click', cycleMood);
}

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && activeStation !== 'overview') {
    focusStation('overview');
  } else if (GALLERY_CATEGORIES.includes(activeStation) && e.key === 'ArrowRight') {
    stepCollection(activeStation, 1);
  } else if (GALLERY_CATEGORIES.includes(activeStation) && e.key === 'ArrowLeft') {
    stepCollection(activeStation, -1);
  }
});

function handleResize() {
  const w = container.clientWidth || window.innerWidth;
  const h = container.clientHeight || window.innerHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
  composer.setSize(w, h);
  bloomPass.setSize(w, h);
}

const resizeObserver = new ResizeObserver(handleResize);
resizeObserver.observe(container);

// ---------- Loop de renderização com pausa automática em aba oculta ----------
let lastNow = performance.now();
let elapsed = 0;

function animate(now = performance.now()) {
  const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
  lastNow = now;
  elapsed += dt;

  // Transição suave da luminária
  const targetLamp = lampOn ? 1 : 0;
  lampLevel += (targetLamp - lampLevel) * Math.min(1, dt * 8);
  deskLampSpot.intensity = 11.5 * lampLevel;
  deskLampFill.intensity = 1.5 * lampLevel;
  matWarmBulb.emissiveIntensity = 0.08 + 3.12 * lampLevel;
  coneMat.opacity = 0.048 * lampLevel;

  // Transição suave do clima (Entardecer / Noite / Dia)
  const mood = MOOD_CONFIG[currentMood];
  const mLerp = Math.min(1, dt * 3.5);
  scene.background.lerp(mood.bg, mLerp);
  scene.fog.color.copy(scene.background);
  ambientLight.intensity += (mood.ambient - ambientLight.intensity) * mLerp;
  hemiLight.intensity += (mood.hemi - hemiLight.intensity) * mLerp;
  hemiLight.color.lerp(mood.hemiSky, mLerp);
  hemiLight.groundColor.lerp(mood.hemiGround, mLerp);
  keyLight.intensity += (mood.keyIntensity - keyLight.intensity) * mLerp;
  keyLight.color.lerp(mood.keyColor, mLerp);
  windowDirLight.intensity += (mood.windowDirIntensity - windowDirLight.intensity) * mLerp;
  windowDirLight.color.lerp(mood.windowDirColor, mLerp);
  windowAreaLight.intensity += (mood.windowAreaIntensity - windowAreaLight.intensity) * mLerp;
  windowAreaLight.color.lerp(mood.windowAreaColor, mLerp);
  ceilingLight.intensity += (mood.ceilingIntensity - ceilingLight.intensity) * mLerp;
  deskCoveLight.intensity += (mood.coveIntensity - deskCoveLight.intensity) * mLerp;
  renderer.toneMappingExposure += (mood.exposure - renderer.toneMappingExposure) * mLerp;
  if (windowBeamMat) {
    windowBeamMat.opacity += (mood.beamOpacity - windowBeamMat.opacity) * mLerp;
  }

  // Relógio de parede sincronizado com a hora real
  const dateNow = new Date();
  const secs = dateNow.getSeconds() + dateNow.getMilliseconds() / 1000;
  const mins = dateNow.getMinutes() + secs / 60;
  const hrs = (dateNow.getHours() % 12) + mins / 60;
  if (clockHourHand) clockHourHand.rotation.z = -(hrs / 12) * Math.PI * 2;
  if (clockMinHand) clockMinHand.rotation.z = -(mins / 60) * Math.PI * 2;
  if (clockSecHand) clockSecHand.rotation.z = -(secs / 60) * Math.PI * 2;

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

    steamSprites.forEach((s) => {
      const t = (elapsed * 0.28 + s.userData.phase) % 1;
      s.position.y = 0.21 + t * 0.34;
      s.position.x = s.userData.baseX + Math.sin(elapsed * 1.6 + s.userData.phase * 6) * 0.025;
      s.position.z = s.userData.baseZ + Math.cos(elapsed * 1.3 + s.userData.phase * 6) * 0.02;
      const sc = 0.07 + t * 0.11;
      s.scale.set(sc, sc, sc);
      s.material.opacity = Math.sin(t * Math.PI) * 0.16;
    });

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
    const target = hoveredStation === id || activeStation === id ? 1.35 : 0.48;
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
  composer.render();
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    renderer.setAnimationLoop(null);
  } else {
    lastNow = performance.now();
    renderer.setAnimationLoop(animate);
  }
});

loadProjects();
renderer.setAnimationLoop(animate);

const sceneLoader = document.getElementById('scene-loader');
if (sceneLoader) {
  requestAnimationFrame(() => {
    sceneLoader.classList.add('is-hidden');
    setTimeout(() => sceneLoader.remove(), 450);
  });
}
