import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// ---------- Dados fixos de perfil e experiência (do seu HTML/currículo) ----------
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
    ['Ferramentas', '5S e 5W2H aplicados ao mapeamento de rotinas e identificação de gargalos'],
    ['Indicadores', 'Acompanhamento de metas, normas internas e indicadores de produção'],
    ['Formação base', 'Técnico em Automação Industrial — IFSP (2023–2024)'],
    ['Gestão Ágil', 'Projeto acadêmico Scrum na FATEC em equipe de 11 integrantes (2025)']
  ],
  tags: ['5S', '5W2H', 'Qualidade', 'Padronização', 'Automação', 'Segurança da Info']
};

// Fallback caso projetos.json ainda não carregue (ex.: abrindo via file://)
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
  ]
};

const STATION_META = {
  perfil: { label: 'Perfil & Sobre mim', anchor: new THREE.Vector3(-3.35, 2.75, 0.05) },
  web: { label: 'Projetos Web', anchor: new THREE.Vector3(-0.55, 2.68, -0.25) },
  mobile: { label: 'Projetos Mobile', anchor: new THREE.Vector3(1.95, 2.38, -0.2) },
  maquina: { label: 'Experiência Industrial', anchor: new THREE.Vector3(3.65, 2.48, 1.45) }
};

const CAMERA_PRESETS = {
  overview: { pos: new THREE.Vector3(-2.6, 5.4, 10.6), target: new THREE.Vector3(0.35, 0.95, 0.35) },
  perfil: { pos: new THREE.Vector3(-2.25, 1.9, 3.6), target: new THREE.Vector3(-3.35, 1.32, 0.05) },
  web: { pos: new THREE.Vector3(-0.55, 1.9, 3.5), target: new THREE.Vector3(-0.55, 1.42, -0.25) },
  mobile: { pos: new THREE.Vector3(1.0, 1.8, 2.75), target: new THREE.Vector3(1.95, 1.25, -0.2) },
  maquina: { pos: new THREE.Vector3(1.5, 2.85, 5.15), target: new THREE.Vector3(3.65, 1.15, 1.45) }
};

const TOP_Y = 0.32;
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let projectsData = DEFAULT_PROJECTS;
const activeIndex = { web: 0, mobile: 0 };
let activeStation = 'overview';
let hoveredStation = null;
let cameraGoal = null;

// ---------- DOM ----------
const container = document.getElementById('scene-container');
const labelsLayer = document.getElementById('labels-layer');
const drawer = document.getElementById('detail-drawer');
const drawerEyebrow = document.getElementById('drawer-eyebrow');
const drawerBody = document.getElementById('drawer-body');
const drawerClose = document.getElementById('drawer-close');
const btnHome = document.getElementById('btn-home');
const fallbackBanner = document.getElementById('fallback-banner');
const dockButtons = Array.from(document.querySelectorAll('.dock-btn'));

// ---------- Inicialização Three.js ----------
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
} catch {
  showBanner('Seu navegador não conseguiu iniciar WebGL. Use um navegador atualizado para ver o ambiente 3D.');
  throw new Error('WebGL indisponível');
}

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
container.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color('#101522');
scene.fog = new THREE.Fog('#101522', 14, 30);

const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 60);
camera.position.copy(getResponsivePreset('overview').pos);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.minDistance = 2.0;
controls.maxDistance = 19.0;
controls.maxPolarAngle = Math.PI * 0.48;
controls.target.copy(CAMERA_PRESETS.overview.target);
controls.addEventListener('start', () => {
  cameraGoal = null;
});

// ---------- Iluminação ----------
scene.add(new THREE.HemisphereLight(0xdce7ff, 0x101522, 0.78));

const keyLight = new THREE.DirectionalLight(0xf6f8ff, 1.55);
keyLight.position.set(-5.5, 9.5, 7.5);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(1024, 1024);
keyLight.shadow.camera.near = 1;
keyLight.shadow.camera.far = 26;
keyLight.shadow.camera.left = -7;
keyLight.shadow.camera.right = 7;
keyLight.shadow.camera.top = 7;
keyLight.shadow.camera.bottom = -7;
keyLight.shadow.bias = -0.0005;
scene.add(keyLight);

const rimLight = new THREE.DirectionalLight(0x6d9bff, 0.65);
rimLight.position.set(6.5, 5, -6.5);
scene.add(rimLight);

const accentLightLeft = new THREE.PointLight(0xc1f17b, 1.25, 7);
accentLightLeft.position.set(-1.9, 2.2, 1.1);
scene.add(accentLightLeft);

const accentLightMachine = new THREE.PointLight(0xc1f17b, 1.85, 8);
accentLightMachine.position.set(3.75, 2.4, 1.5);
scene.add(accentLightMachine);

// ---------- Materiais compartilhados ----------
const matPlatform = new THREE.MeshStandardMaterial({ color: '#1b2333', roughness: 0.55, metalness: 0.35 });
const matDark = new THREE.MeshStandardMaterial({ color: '#121826', roughness: 0.48, metalness: 0.42 });
const matMetal = new THREE.MeshStandardMaterial({ color: '#657087', roughness: 0.35, metalness: 0.72 });
const matSteelLight = new THREE.MeshStandardMaterial({ color: '#a8b2c7', roughness: 0.32, metalness: 0.75 });
const matAccent = new THREE.MeshStandardMaterial({
  color: '#c1f17b',
  emissive: '#c1f17b',
  emissiveIntensity: 0.65,
  roughness: 0.3
});
const matGlass = new THREE.MeshStandardMaterial({
  color: '#20283a',
  roughness: 0.12,
  metalness: 0.2,
  transparent: true,
  opacity: 0.55
});

// Grade sutil no chão
const grid = new THREE.GridHelper(32, 32, '#222d44', '#171f30');
grid.position.y = -0.02;
scene.add(grid);

// ---------- Utilitários de textura (CanvasTexture com fit "cover") ----------
function createDynamicScreen(canvasW, canvasH) {
  const canvas = document.createElement('canvas');
  canvas.width = canvasW;
  canvas.height = canvasH;
  const ctx = canvas.getContext('2d');
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
  return { canvas, ctx, texture };
}

function drawFallbackCard(screen, title, subtitle, tags = []) {
  const { canvas, ctx, texture } = screen;
  const w = canvas.width;
  const h = canvas.height;

  ctx.fillStyle = '#121826';
  ctx.fillRect(0, 0, w, h);

  const grad = ctx.createRadialGradient(w * 0.8, h * 0.2, 20, w * 0.5, h * 0.5, w * 0.8);
  grad.addColorStop(0, 'rgba(193, 241, 123, 0.22)');
  grad.addColorStop(1, 'rgba(16, 21, 34, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(193, 241, 123, 0.35)';
  ctx.lineWidth = Math.max(3, w * 0.008);
  ctx.strokeRect(w * 0.06, h * 0.06, w * 0.88, h * 0.88);

  ctx.fillStyle = '#c1f17b';
  ctx.font = `700 ${Math.round(w * 0.045)}px monospace`;
  ctx.textAlign = 'center';
  ctx.fillText(subtitle.toUpperCase(), w / 2, h * 0.36);

  ctx.fillStyle = '#f3f2ed';
  ctx.font = `700 ${Math.round(w * 0.085)}px "Segoe UI", Arial, sans-serif`;
  ctx.fillText(title, w / 2, h * 0.5);

  if (tags.length) {
    ctx.fillStyle = '#a4a9b5';
    ctx.font = `500 ${Math.round(w * 0.036)}px monospace`;
    ctx.fillText(tags.slice(0, 3).join(' · '), w / 2, h * 0.62);
  }
  texture.needsUpdate = true;
}

function loadImageCoverIntoScreen(screen, url, title, subtitle, tags = [], focusY = 0.5) {
  drawFallbackCard(screen, title, subtitle, tags);
  if (!url) return;

  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    const { canvas, ctx, texture } = screen;
    const cw = canvas.width;
    const ch = canvas.height;
    const imgRatio = img.width / img.height;
    const canvasRatio = cw / ch;

    let sx = 0, sy = 0, sw = img.width, sh = img.height;
    if (imgRatio > canvasRatio) {
      sw = img.height * canvasRatio;
      sx = (img.width - sw) * 0.5;
    } else {
      sh = img.width / canvasRatio;
      sy = (img.height - sh) * focusY;
    }

    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, cw, ch);

    // Faixa sutil com título do projeto na parte inferior
    const overlay = ctx.createLinearGradient(0, ch * 0.68, 0, ch);
    overlay.addColorStop(0, 'rgba(10, 14, 22, 0)');
    overlay.addColorStop(1, 'rgba(10, 14, 22, 0.88)');
    ctx.fillStyle = overlay;
    ctx.fillRect(0, ch * 0.68, cw, ch * 0.32);

    ctx.fillStyle = '#f3f2ed';
    ctx.font = `700 ${Math.round(cw * 0.052)}px "Segoe UI", Arial, sans-serif`;
    ctx.textAlign = 'left';
    ctx.fillText(title, cw * 0.055, ch * 0.91);

    ctx.fillStyle = '#c1f17b';
    ctx.font = `700 ${Math.round(cw * 0.028)}px monospace`;
    ctx.fillText(subtitle.toUpperCase(), cw * 0.055, ch * 0.83);

    texture.needsUpdate = true;
  };
  img.onerror = () => {
    drawFallbackCard(screen, title, subtitle, tags);
  };
  img.src = url;
}

function makeBadgeTexture(text, bg = '#171d2b', fg = '#f3f2ed', dot = true) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = 'rgba(193, 241, 123, 0.55)';
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, 246, 246);
  ctx.fillStyle = fg;
  ctx.font = '800 132px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, dot ? 116 : 128, 138);
  if (dot) {
    ctx.fillStyle = '#c1f17b';
    ctx.beginPath();
    ctx.arc(192, 166, 18, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ---------- Plataforma L-Shaped ----------
const lShape = new THREE.Shape();
lShape.moveTo(-4.85, -1.35);
lShape.lineTo(1.55, -1.35);
lShape.lineTo(1.55, -3.35);
lShape.lineTo(5.35, -3.35);
lShape.lineTo(5.35, 1.65);
lShape.lineTo(-4.85, 1.65);
lShape.closePath();

const platformGeo = new THREE.ExtrudeGeometry(lShape, {
  depth: 0.24,
  bevelEnabled: true,
  bevelThickness: 0.04,
  bevelSize: 0.06,
  bevelSegments: 3
});
platformGeo.rotateX(-Math.PI / 2);

const platformMesh = new THREE.Mesh(platformGeo, matPlatform);
platformMesh.position.y = 0.04;
platformMesh.receiveShadow = true;
platformMesh.castShadow = true;
scene.add(platformMesh);

// Trilhas luminosas ligando as estações na bancada
const traceMat = new THREE.MeshStandardMaterial({
  color: '#c1f17b',
  emissive: '#c1f17b',
  emissiveIntensity: 0.9,
  roughness: 0.25
});

function addTrace(x1, z1, x2, z2) {
  const dx = x2 - x1;
  const dz = z2 - z1;
  const len = Math.hypot(dx, dz);
  const seg = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.012, len), traceMat);
  seg.position.set((x1 + x2) / 2, TOP_Y + 0.006, (z1 + z2) / 2);
  seg.rotation.y = Math.atan2(dx, dz);
  scene.add(seg);
}

addTrace(-2.65, 0.52, -1.35, 0.52);
addTrace(-1.35, 0.52, -1.35, 0.02);
addTrace(0.55, 0.52, 1.95, 0.52);
addTrace(1.95, 0.52, 1.95, 0.08);
addTrace(1.95, 0.52, 2.55, 0.52);
addTrace(2.55, 0.52, 2.55, 1.35);

// Registro das estações clicáveis
const interactiveGroups = [];
const hoverMats = {};

function createStationGroup(id, x, z, rotY = 0) {
  const g = new THREE.Group();
  g.position.set(x, TOP_Y, z);
  g.rotation.y = rotY;
  g.userData.stationId = id;

  const haloMat = new THREE.MeshStandardMaterial({
    color: '#c1f17b',
    emissive: '#c1f17b',
    emissiveIntensity: 0.35,
    roughness: 0.35
  });
  hoverMats[id] = haloMat;

  scene.add(g);
  interactiveGroups.push(g);
  return { group: g, haloMat };
}

// ---------- Estação 1: Perfil & Foto ----------
const profileStation = createStationGroup('perfil', -3.35, 0.05, 0.32);
{
  const { group, haloMat } = profileStation;
  const base = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.09, 0.72), matDark);
  base.position.y = 0.045;
  base.castShadow = true;
  base.receiveShadow = true;
  group.add(base);

  const strip = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.025, 0.04), haloMat);
  strip.position.set(0, 0.1, 0.35);
  group.add(strip);

  const frame = new THREE.Mesh(new THREE.BoxGeometry(1.34, 1.94, 0.09), matDark);
  frame.position.set(0, 1.08, 0);
  frame.castShadow = true;
  group.add(frame);

  const photoScreen = createDynamicScreen(600, 750);
  loadImageCoverIntoScreen(
    photoScreen,
    PROFILE_DATA.imagem,
    'Arthur Lima',
    'ADS · IFSP · Garrett',
    ['SQL', 'Java', '5S'],
    0.25
  );
  const photoMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(1.18, 1.48),
    new THREE.MeshBasicMaterial({ map: photoScreen.texture })
  );
  photoMesh.position.set(0, 1.18, 0.05);
  group.add(photoMesh);

  const photoBorder = new THREE.Mesh(new THREE.BoxGeometry(1.24, 1.54, 0.02), haloMat);
  photoBorder.position.set(0, 1.18, 0.036);
  group.add(photoBorder);

  // Plaquinha "AL." flutuando ao lado da moldura
  const badgeTex = makeBadgeTexture('AL');
  const badge = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.46, 0.07),
    [matDark, matDark, matDark, matDark, new THREE.MeshBasicMaterial({ map: badgeTex }), matDark]
  );
  badge.position.set(0.95, 1.82, -0.05);
  badge.rotation.y = -0.18;
  badge.castShadow = true;
  group.add(badge);
}

// ---------- Estação 2: PC (Projetos Web) ----------
const webScreen = createDynamicScreen(1024, 576);
const webStation = createStationGroup('web', -0.55, -0.25, 0);
{
  const { group, haloMat } = webStation;
  // Base + haste
  const standBase = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.06, 0.52), matMetal);
  standBase.position.set(0, 0.03, -0.04);
  standBase.castShadow = true;
  group.add(standBase);

  const standNeck = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.52, 0.1), matMetal);
  standNeck.position.set(0, 0.3, -0.1);
  standNeck.castShadow = true;
  group.add(standNeck);

  // Monitor widescreen
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(2.64, 1.56, 0.12), matDark);
  bezel.position.set(0, 1.24, 0);
  bezel.castShadow = true;
  group.add(bezel);

  const screenMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(2.44, 1.37),
    new THREE.MeshBasicMaterial({ map: webScreen.texture })
  );
  screenMesh.position.set(0, 1.24, 0.064);
  group.add(screenMesh);

  const glowBar = new THREE.Mesh(new THREE.BoxGeometry(2.48, 0.025, 0.03), haloMat);
  glowBar.position.set(0, 0.48, 0.055);
  group.add(glowBar);

  // Caixinhas de som
  [-1.58, 1.58].forEach((sx) => {
    const spk = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.46, 0.3), matDark);
    spk.position.set(sx, 0.23, 0.08);
    spk.castShadow = true;
    group.add(spk);
    const woofer = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.03, 18), matMetal);
    woofer.rotation.x = Math.PI / 2;
    woofer.position.set(sx, 0.2, 0.23);
    group.add(woofer);
  });

  // Teclado mecânico
  const kbBase = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.075, 0.44), matDark);
  kbBase.position.set(-0.08, 0.038, 0.78);
  kbBase.castShadow = true;
  group.add(kbBase);

  const keyMat = new THREE.MeshStandardMaterial({ color: '#2b3447', roughness: 0.45 });
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 11; c++) {
      const isAccent = (r === 0 && c === 0) || (r === 2 && c === 10);
      const key = new THREE.Mesh(
        new THREE.BoxGeometry(0.085, 0.035, 0.075),
        isAccent ? haloMat : keyMat
      );
      key.position.set(-0.58 + c * 0.1, 0.09, 0.64 + r * 0.095);
      group.add(key);
    }
  }

  // Mouse
  const mouse = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.07, 0.34), matDark);
  mouse.position.set(0.84, 0.035, 0.8);
  mouse.castShadow = true;
  group.add(mouse);
  const wheel = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 0.08), haloMat);
  wheel.position.set(0.84, 0.075, 0.72);
  group.add(wheel);
}

// ---------- Estação 3: Celular (Projetos Mobile) ----------
const mobileScreen = createDynamicScreen(540, 1080);
const mobileStation = createStationGroup('mobile', 1.95, -0.2, -0.28);
{
  const { group, haloMat } = mobileStation;
  const dockBase = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.07, 0.68), matMetal);
  dockBase.position.y = 0.035;
  dockBase.castShadow = true;
  group.add(dockBase);

  const dockGlow = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.02, 0.03), haloMat);
  dockGlow.position.set(0, 0.075, 0.33);
  group.add(dockGlow);

  const dockBack = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.62, 0.06), matMetal);
  dockBack.position.set(0, 0.35, -0.14);
  dockBack.rotation.x = -0.25;
  group.add(dockBack);

  const phone = new THREE.Group();
  phone.position.set(0, 0.92, -0.02);
  phone.rotation.x = -0.25;

  const body = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.58, 0.09), matDark);
  body.castShadow = true;
  phone.add(body);

  const rim = new THREE.Mesh(new THREE.BoxGeometry(0.83, 1.61, 0.06), haloMat);
  rim.position.z = -0.015;
  phone.add(rim);

  const screenMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.72, 1.44),
    new THREE.MeshBasicMaterial({ map: mobileScreen.texture })
  );
  screenMesh.position.z = 0.048;
  phone.add(screenMesh);

  const notch = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.045, 0.015), matDark);
  notch.position.set(0, 0.66, 0.052);
  phone.add(notch);

  group.add(phone);
}

// ---------- Estação 4: Máquina Industrial (Garrett) ----------
const conveyorBoxes = [];
let armBase, armShoulder, armElbow;
const machineStation = createStationGroup('maquina', 3.65, 1.45, -0.3);
{
  const { group, haloMat } = machineStation;

  const floorPad = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.08, 2.0), matDark);
  floorPad.position.y = 0.04;
  floorPad.receiveShadow = true;
  floorPad.castShadow = true;
  group.add(floorPad);

  const padStrip = new THREE.Mesh(new THREE.BoxGeometry(2.36, 0.02, 0.04), haloMat);
  padStrip.position.set(0, 0.09, 0.98);
  group.add(padStrip);

  // Gabinete CNC
  const cnc = new THREE.Mesh(new THREE.BoxGeometry(1.08, 1.38, 0.92), matMetal);
  cnc.position.set(-0.5, 0.77, -0.32);
  cnc.castShadow = true;
  cnc.receiveShadow = true;
  group.add(cnc);

  const cncWindow = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.68, 0.05), matGlass);
  cncWindow.position.set(-0.5, 0.92, 0.145);
  group.add(cncWindow);

  const cncLight = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.05, 0.05), haloMat);
  cncLight.position.set(-0.5, 1.28, 0.1);
  group.add(cncLight);

  // Duto superior de automação
  const pipeV = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.55, 14), matSteelLight);
  pipeV.position.set(-0.5, 1.72, -0.32);
  group.add(pipeV);
  const pipeH = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.05, 14), matSteelLight);
  pipeH.rotation.z = Math.PI / 2;
  pipeH.position.set(0.0, 1.98, -0.32);
  group.add(pipeH);

  // Sinalizador / torre de luz
  const ledGreen = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.08, 12), haloMat);
  ledGreen.position.set(-0.85, 1.5, -0.1);
  group.add(ledGreen);

  // Esteira com peças em movimento
  const belt = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.24, 0.52), matDark);
  belt.position.set(0, 0.26, 0.5);
  belt.castShadow = true;
  group.add(belt);

  const beltRail = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.05, 0.04), matSteelLight);
  beltRail.position.set(0, 0.4, 0.76);
  group.add(beltRail);

  const boxMat = new THREE.MeshStandardMaterial({ color: '#c8d0e0', roughness: 0.4, metalness: 0.35 });
  for (let i = 0; i < 3; i++) {
    const piece = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.16, 0.24), boxMat);
    piece.position.set(-0.7 + i * 0.65, 0.46, 0.5);
    piece.castShadow = true;
    group.add(piece);
    conveyorBoxes.push(piece);
  }

  // Braço robótico articulado
  const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.36, 18), matDark);
  ped.position.set(0.55, 0.26, -0.25);
  ped.castShadow = true;
  group.add(ped);

  armBase = new THREE.Group();
  armBase.position.set(0.55, 0.44, -0.25);
  group.add(armBase);

  armShoulder = new THREE.Group();
  const upperArm = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.78, 0.14), matSteelLight);
  upperArm.position.y = 0.38;
  upperArm.castShadow = true;
  armShoulder.add(upperArm);

  const joint1 = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.18, 14), haloMat);
  joint1.rotation.x = Math.PI / 2;
  armShoulder.add(joint1);

  armElbow = new THREE.Group();
  armElbow.position.set(0, 0.76, 0);
  const foreArm = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.6, 0.11), matSteelLight);
  foreArm.position.y = 0.28;
  foreArm.castShadow = true;
  armElbow.add(foreArm);
  const grip = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.08, 0.14), haloMat);
  grip.position.y = 0.6;
  armElbow.add(grip);

  armShoulder.add(armElbow);
  armBase.add(armShoulder);

  // Painel IHM ("GARRETT / 5S · 5W2H")
  const hmiScreen = createDynamicScreen(320, 220);
  const hctx = hmiScreen.ctx;
  hctx.fillStyle = '#0e1624';
  hctx.fillRect(0, 0, 320, 220);
  hctx.strokeStyle = '#c1f17b';
  hctx.lineWidth = 6;
  hctx.strokeRect(8, 8, 304, 204);
  hctx.fillStyle = '#c1f17b';
  hctx.font = '700 26px monospace';
  hctx.textAlign = 'center';
  hctx.fillText('GARRETT · OK', 160, 74);
  hctx.fillStyle = '#f3f2ed';
  hctx.font = '700 22px monospace';
  hctx.fillText('5S · 5W2H', 160, 126);
  hctx.fillStyle = '#a4a9b5';
  hctx.font = '500 18px monospace';
  hctx.fillText('QUALIDADE & KPIs', 160, 168);
  hmiScreen.texture.needsUpdate = true;

  const hmiStand = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.72, 0.08), matDark);
  hmiStand.position.set(1.02, 0.44, 0.08);
  group.add(hmiStand);
  const hmiBody = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.38, 0.1), matDark);
  hmiBody.position.set(1.02, 0.86, 0.12);
  hmiBody.rotation.x = -0.35;
  group.add(hmiBody);
  const hmiFace = new THREE.Mesh(
    new THREE.PlaneGeometry(0.48, 0.32),
    new THREE.MeshBasicMaterial({ map: hmiScreen.texture })
  );
  hmiFace.position.set(1.02, 0.88, 0.18);
  hmiFace.rotation.x = -0.35;
  group.add(hmiFace);
}

// ---------- Pins HTML projetados sobre a cena 3D ----------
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
    const x = (v.x * 0.5 + 0.5) * width;
    const y = (-v.y * 0.5 + 0.5) * height;
    btn.style.left = `${x}px`;
    btn.style.top = `${y}px`;
    btn.classList.toggle('is-hovered', hoveredStation === id);
    btn.classList.toggle('is-dimmed', activeStation !== 'overview' && activeStation !== id);
  });
}

// ---------- Atualização das telas (PC e Celular) ----------
function refreshScreen(category) {
  const list = projectsData[category] || [];
  if (!list.length) return;
  const idx = ((activeIndex[category] % list.length) + list.length) % list.length;
  activeIndex[category] = idx;
  const item = list[idx];
  const targetScreen = category === 'web' ? webScreen : mobileScreen;
  const subtitle = category === 'web' ? `WEB · ${idx + 1}/${list.length}` : `MOBILE · ${idx + 1}/${list.length}`;
  loadImageCoverIntoScreen(targetScreen, item.imagem, item.titulo, subtitle, item.tags || [], 0.35);
}

async function loadProjects() {
  try {
    const res = await fetch('./projetos.json', { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    projectsData = {
      web: Array.isArray(data.web) && data.web.length ? data.web : DEFAULT_PROJECTS.web,
      mobile: Array.isArray(data.mobile) && data.mobile.length ? data.mobile : DEFAULT_PROJECTS.mobile
    };
  } catch {
    showBanner(
      'Usando projetos embutidos (para testar o carregamento de projetos.json localmente, use Live Server ou python3 -m http.server).'
    );
  }
  refreshScreen('web');
  refreshScreen('mobile');
}

// Troca automática nas telas 3D quando o visitante está na visão geral
setInterval(() => {
  if (activeStation === 'overview' && !prefersReducedMotion) {
    if (projectsData.web.length > 1) {
      activeIndex.web = (activeIndex.web + 1) % projectsData.web.length;
      refreshScreen('web');
    }
    if (projectsData.mobile.length > 1) {
      activeIndex.mobile = (activeIndex.mobile + 1) % projectsData.mobile.length;
      refreshScreen('mobile');
    }
  }
}, 6000);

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

function openDrawerForStation(stationId) {
  if (stationId === 'overview') {
    drawer.hidden = true;
    return;
  }

  if (stationId === 'perfil') {
    drawerEyebrow.textContent = PROFILE_DATA.eyebrow;
    drawerBody.innerHTML = `
      <img class="drawer-preview portrait" src="${escapeHtml(PROFILE_DATA.imagem)}" alt="Arthur Lima">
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
  } else if (stationId === 'web' || stationId === 'mobile') {
    const list = projectsData[stationId] || [];
    const idx = ((activeIndex[stationId] % list.length) + list.length) % list.length;
    const item = list[idx];
    if (!item) return;

    drawerEyebrow.textContent = stationId === 'web' ? 'PROJETOS WEB · PC' : 'PROJETOS MOBILE · CELULAR';
    const previewClass = stationId === 'mobile' ? 'drawer-preview mobile-shot' : 'drawer-preview';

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
               <a class="btn-accent" href="${escapeHtml(item.url)}" target="_blank" rel="noreferrer">${escapeHtml(item.labelBotao || 'Abrir projeto ↗')}</a>
             </div>`
          : ''
      }
    `;

    const prevBtn = document.getElementById('proj-prev');
    const nextBtn = document.getElementById('proj-next');
    if (prevBtn && nextBtn) {
      prevBtn.addEventListener('click', () => {
        activeIndex[stationId] = (idx - 1 + list.length) % list.length;
        refreshScreen(stationId);
        openDrawerForStation(stationId);
      });
      nextBtn.addEventListener('click', () => {
        activeIndex[stationId] = (idx + 1) % list.length;
        refreshScreen(stationId);
        openDrawerForStation(stationId);
      });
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

// ---------- Eventos (Raycaster + Navegação + Teclado) ----------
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
  const moved = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
  if (moved > 6) return;
  const hitStation = findStationAtPointer(e);
  if (hitStation) focusStation(hitStation);
});

dockButtons.forEach((btn) => {
  btn.addEventListener('click', () => focusStation(btn.dataset.station));
});
btnHome.addEventListener('click', () => focusStation('overview'));
drawerClose.addEventListener('click', () => focusStation('overview'));
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && activeStation !== 'overview') focusStation('overview');
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ---------- Loop de animação ----------
const clock = new THREE.Clock();
let prevTime = 0;

function animate() {
  requestAnimationFrame(animate);
  const elapsed = clock.getElapsedTime();
  const dt = Math.min(0.05, elapsed - prevTime);
  prevTime = elapsed;

  if (!prefersReducedMotion) {
    // Peças andando na esteira
    conveyorBoxes.forEach((box) => {
      box.position.x += dt * 0.42;
      if (box.position.x > 0.85) box.position.x = -0.85;
    });
    // Braço robótico trabalhando
    armBase.rotation.y = Math.sin(elapsed * 0.7) * 0.55;
    armShoulder.rotation.z = -0.32 + Math.sin(elapsed * 1.1) * 0.16;
    armElbow.rotation.z = 0.72 + Math.cos(elapsed * 1.1) * 0.22;
  }

  // Realce de hover / estação ativa
  Object.entries(hoverMats).forEach(([id, mat]) => {
    const target = hoveredStation === id || activeStation === id ? 1.15 : 0.35;
    mat.emissiveIntensity += (target - mat.emissiveIntensity) * 0.14;
  });

  // Transição suave de câmera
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