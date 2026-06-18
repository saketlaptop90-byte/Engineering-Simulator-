// ═══════════════════════════════════════════════════════════════════
// EngiSim 3D — Core Application
// Three.js scene, controls, modes, and machine management
// ═══════════════════════════════════════════════════════════════════

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { ghostMaterial, damagedOverlay } from './utils/materials.js';
import { injectSpeedInsights } from '@vercel/speed-insights';

// ─── Machine Imports ───
import { createEngine } from './machines/engine.js';
import { createAC } from './machines/ac.js';
import { createMotor } from './machines/motor.js';
import { createFan } from './machines/fan.js';
import { createClock } from './machines/clock.js';
import { createTransformer } from './machines/transformer.js';
import { createRefrigerator } from './machines/refrigerator.js';
import { createRocket } from './machines/rocket.js';
import { createTap } from './machines/tap.js';
import { createBattery } from './machines/battery.js';
import { createCharger } from './machines/charger.js';
import { createGears } from './machines/gears.js';

// ─── New Machine Imports ───
import { createV8Engine } from './machines/v8engine.js';
import { createV12Engine } from './machines/v12engine.js';
import { createInline6Engine } from './machines/inline6.js';
import { createBoxerEngine } from './machines/boxer.js';
import { createV6Engine } from './machines/v6engine.js';
import { createV10Engine } from './machines/v10engine.js';
import { createW12Engine } from './machines/w12engine.js';
import { createW16Engine } from './machines/w16engine.js';
import { createTransmission } from './machines/transmission.js';
import { createCPU } from './machines/cpu_architecture.js';
import { createGPU } from './machines/gpu.js';
import { createMotherboard } from './machines/motherboard.js';
import { createDieselEngine } from './machines/diesel.js';
import { createHybrid } from './machines/hybrid.js';
import { createCarburetor } from './machines/carburetor.js';
import { createFighterJet } from './machines/fighterjet.js';
import { createHelicopter } from './machines/helicopter.js';
import { createLaptop } from './machines/laptop.js';
import { createMobile } from './machines/mobile.js';
import { createTelevision } from './machines/television.js';
import { createTurbine } from './machines/turbine.js';
import { createCNCMachine } from './machines/cnc_machine.js';
import { createRobotArm } from './machines/robot_arm.js';
import { createPeriodicTable } from './machines/periodic_table.js';
import { createBiomolecules } from './machines/biomolecules.js';
import { createOrganicReactions } from './machines/organic.js';
import { createSkeleton } from './machines/anatomy_skeleton.js';
import { createCardiovascular } from './machines/anatomy_cardiovascular.js';
import { createNervous } from './machines/anatomy_nervous.js';
import { createOrgans } from './machines/anatomy_organs.js';
import { createCell } from './machines/cell_biology.js';

// ═══════════════════════════════════════════════════════════════════
// MACHINE REGISTRY
// ═══════════════════════════════════════════════════════════════════
const MACHINES = [
  { id: 'engine', name: '4-Cylinder Engine', icon: '🔧', category: 'mechanical', create: createEngine },
  { id: 'motor', name: 'Electric Motor', icon: '⚡', category: 'electrical', create: createMotor },
  { id: 'fan', name: 'Ceiling Fan', icon: '🌀', category: 'electrical', create: createFan },
  { id: 'clock', name: 'Mechanical Clock', icon: '🕐', category: 'mechanical', create: createClock },
  { id: 'gears', name: 'Gear Train', icon: '⚙', category: 'mechanical', create: createGears },
  { id: 'transformer', name: 'Transformer', icon: '🔌', category: 'electrical', create: createTransformer },
  { id: 'ac', name: 'Air Conditioner', icon: '❄', category: 'thermal', create: createAC },
  { id: 'refrigerator', name: 'Refrigerator', icon: '🧊', category: 'thermal', create: createRefrigerator },
  { id: 'tap', name: 'Water Tap', icon: '🚰', category: 'thermal', create: createTap },
  { id: 'rocket', name: 'Rocket Engine', icon: '🚀', category: 'aerospace', create: createRocket },
  { id: 'battery', name: 'Lead-Acid Battery', icon: '🔋', category: 'electrical', create: createBattery },
  { id: 'charger', name: 'Phone Charger', icon: '🔌', category: 'electrical', create: createCharger },
  // ─── Engine Variants ───
  { id: 'v8engine', name: 'V8 Engine', icon: '🏎', category: 'engines', create: createV8Engine },
  { id: 'v12engine', name: 'V12 Engine', icon: '🏁', category: 'engines', create: createV12Engine },
  { id: 'inline6', name: 'Inline-6 Engine', icon: '⚙', category: 'engines', create: createInline6Engine },
  { id: 'boxer', name: 'Boxer Engine', icon: '🥊', category: 'engines', create: createBoxerEngine },
  { id: 'v6engine', name: 'V6 Engine', icon: '🏎', category: 'engines', create: createV6Engine },
  { id: 'v10engine', name: 'V10 Engine', icon: '🏎', category: 'engines', create: createV10Engine },
  { id: 'w12engine', name: 'W12 Engine', icon: '🏁', category: 'engines', create: createW12Engine },
  { id: 'w16engine', name: 'W16 Engine', icon: '🔥', category: 'engines', create: createW16Engine },
  { id: 'transmission', name: 'Transmission', icon: '🔄', category: 'engines', create: createTransmission },
  { id: 'diesel', name: 'Diesel Engine', icon: '⛽', category: 'engines', create: createDieselEngine },
  { id: 'hybrid', name: 'Hybrid Powertrain', icon: '🔋', category: 'engines', create: createHybrid },
  { id: 'carburetor', name: 'Carburetor', icon: '🌬', category: 'engines', create: createCarburetor },
  // ─── Advanced Machines ───
  { id: 'cpu', name: 'CPU Architecture', icon: '🧠', category: 'advanced', create: createCPU },
  { id: 'gpu', name: 'GPU Architecture', icon: '🎮', category: 'advanced', create: createGPU },
  { id: 'motherboard', name: 'Motherboard', icon: '🎛', category: 'advanced', create: createMotherboard },
  { id: 'fighterjet', name: 'Fighter Jet', icon: '✈', category: 'advanced', create: createFighterJet },
  { id: 'helicopter', name: 'Helicopter', icon: '🚁', category: 'advanced', create: createHelicopter },
  { id: 'laptop', name: 'Laptop Computer', icon: '💻', category: 'advanced', create: createLaptop },
  { id: 'mobile', name: 'Mobile Phone', icon: '📱', category: 'advanced', create: createMobile },
  { id: 'television', name: 'Television', icon: '📺', category: 'advanced', create: createTelevision },
  { id: 'turbine', name: 'Gas Turbine (Jet)', icon: '🔥', category: 'advanced', create: createTurbine },
  { id: 'cnc', name: '5-Axis CNC', icon: '⚙', category: 'advanced', create: createCNCMachine },
  { id: 'robotarm', name: 'Robotic Arm', icon: '🦾', category: 'advanced', create: createRobotArm },
  // ─── Chemistry ───
  { id: 'periodictable', name: 'Periodic Table (118)', icon: '⚛', category: 'chemistry', create: createPeriodicTable },
  { id: 'biomolecules', name: 'Biomolecules (DNA)', icon: '🧬', category: 'chemistry', create: createBiomolecules },
  { id: 'organic', name: 'Organic Reactions', icon: '🧪', category: 'chemistry', create: createOrganicReactions },
  // ─── The Human Atlas ───
  { id: 'skeleton', name: 'Skeletal System', icon: '💀', category: 'anatomy', create: createSkeleton },
  { id: 'cardio', name: 'Cardiovascular System', icon: '❤️', category: 'anatomy', create: createCardiovascular },
  { id: 'nervous', name: 'Nervous System', icon: '⚡', category: 'anatomy', create: createNervous },
  { id: 'organs', name: 'Internal Organs', icon: '🫁', category: 'anatomy', create: createOrgans },
  { id: 'cell', name: 'Cell Biology', icon: '🦠', category: 'anatomy', create: createCell },
];

const CATEGORY_MAP = {
  mechanical: 'machine-list-mechanical',
  electrical: 'machine-list-electrical',
  thermal: 'machine-list-thermal',
  aerospace: 'machine-list-aerospace',
  engines: 'machine-list-engines',
  advanced: 'machine-list-advanced',
  chemistry: 'machine-list-chemistry',
  anatomy: 'machine-list-anatomy',
};

// ═══════════════════════════════════════════════════════════════════
// STATE
// ═══════════════════════════════════════════════════════════════════
const state = {
  currentMode: 'explore',
  currentMachine: null,
  currentMachineData: null,
  selectedPartIndex: -1,
  damagedParts: new Set(),
  assemblyStep: 0,
  quizState: { score: 0, streak: 0, current: 0, total: 0, difficulty: 'basic', questions: [], answered: false },
  explodeFactor: 0,
  animSpeed: 1,
  wireframe: false,
  showLabels: false,
  animating: true,
};

// ═══════════════════════════════════════════════════════════════════
// THREE.JS SETUP
// ═══════════════════════════════════════════════════════════════════
let scene, camera, renderer, controls, raycaster, mouse;
let machineGroup = null;
let partMeshes = [];      // Array of { mesh, originalMat, partData }
let clock = new THREE.Clock();

function initThree() {
  const canvas = document.getElementById('three-canvas');
  const viewport = document.getElementById('viewport');

  // Scene
  scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x0a0e1a, 0.015);

  // Camera
  camera = new THREE.PerspectiveCamera(50, viewport.clientWidth / viewport.clientHeight, 0.1, 200);
  camera.position.set(6, 4, 8);

  // Renderer
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setSize(viewport.clientWidth, viewport.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;

  // Controls
  controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.minDistance = 1;
  controls.maxDistance = 30;
  controls.target.set(0, 0, 0);

  // Raycaster
  raycaster = new THREE.Raycaster();
  mouse = new THREE.Vector2();

  // Lighting
  setupLighting();

  // Grid + Ground
  setupEnvironment();

  // Events
  window.addEventListener('resize', onResize);
  canvas.addEventListener('click', onCanvasClick);
  canvas.addEventListener('mousemove', onCanvasMouseMove);

  updateLoader(70, 'Setting up scene...');
}

function setupLighting() {
  // Ambient
  const ambient = new THREE.AmbientLight(0x334466, 0.6);
  scene.add(ambient);

  // Hemisphere
  const hemi = new THREE.HemisphereLight(0x88aacc, 0x333355, 0.5);
  scene.add(hemi);

  // Main directional
  const dir = new THREE.DirectionalLight(0xffffff, 1.2);
  dir.position.set(8, 12, 6);
  dir.castShadow = true;
  dir.shadow.mapSize.set(2048, 2048);
  dir.shadow.camera.near = 0.5;
  dir.shadow.camera.far = 50;
  dir.shadow.camera.left = -15;
  dir.shadow.camera.right = 15;
  dir.shadow.camera.top = 15;
  dir.shadow.camera.bottom = -15;
  scene.add(dir);

  // Fill light
  const fill = new THREE.DirectionalLight(0x6688cc, 0.4);
  fill.position.set(-5, 3, -5);
  scene.add(fill);

  // Rim light
  const rim = new THREE.DirectionalLight(0x88aaff, 0.3);
  rim.position.set(-3, 8, -8);
  scene.add(rim);
}

function setupEnvironment() {
  // Ground plane
  const groundGeo = new THREE.PlaneGeometry(60, 60);
  const groundMat = new THREE.MeshStandardMaterial({
    color: 0x0d1117, metalness: 0.3, roughness: 0.8
  });
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.01;
  ground.receiveShadow = true;
  ground.userData.isGround = true;
  scene.add(ground);

  // Grid
  const grid = new THREE.GridHelper(40, 80, 0x1a2744, 0x111827);
  grid.material.opacity = 0.3;
  grid.material.transparent = true;
  scene.add(grid);
}

// ═══════════════════════════════════════════════════════════════════
// LOADING
// ═══════════════════════════════════════════════════════════════════
function updateLoader(percent, status) {
  const fill = document.getElementById('loader-fill');
  const statusEl = document.getElementById('loader-status');
  if (fill) fill.style.width = percent + '%';
  if (statusEl) statusEl.textContent = status;
}

function hideLoader() {
  const ls = document.getElementById('loading-screen');
  ls.classList.add('fade-out');
  document.getElementById('app').classList.remove('hidden');
  setTimeout(() => ls.style.display = 'none', 800);
}

// ═══════════════════════════════════════════════════════════════════
// MACHINE LOADING
// ═══════════════════════════════════════════════════════════════════
function loadMachine(machineEntry) {
  // Clear previous
  if (machineGroup) {
    scene.remove(machineGroup);
    machineGroup = null;
  }
  partMeshes = [];
  state.selectedPartIndex = -1;
  state.damagedParts.clear();
  state.assemblyStep = 0;
  state.explodeFactor = 0;

  // Create machine
  const data = machineEntry.create(THREE);
  state.currentMachine = machineEntry;
  state.currentMachineData = data;

  machineGroup = data.group;
  machineGroup.position.set(0, 0, 0);
  scene.add(machineGroup);

  // Gather all part meshes
  data.parts.forEach((partData, idx) => {
    const mesh = machineGroup.children[idx];
    if (mesh) {
      mesh.userData.partIndex = idx;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      // Store original materials recursively
      const origMats = [];
      mesh.traverse(child => {
        if (child.isMesh) {
          origMats.push({ mesh: child, mat: child.material.clone() });
        }
      });
      partMeshes.push({ group: mesh, originalMats: origMats, partData, idx });
    }
  });

  // Center camera on machine
  const box = new THREE.Box3().setFromObject(machineGroup);
  const center = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z);
  const dist = maxDim * 2.5;

  controls.target.copy(center);
  camera.position.set(center.x + dist * 0.6, center.y + dist * 0.4, center.z + dist * 0.7);
  controls.update();

  // Update UI
  updateMachineUI(machineEntry, data);
  updatePartsList(data);

  // Show hint
  const hint = document.getElementById('viewport-hint');
  hint.classList.remove('hidden');
  setTimeout(() => hint.classList.add('hidden'), 4000);

  // Update stat counter
  document.getElementById('stat-parts').textContent = data.parts.length;
}

// ═══════════════════════════════════════════════════════════════════
// UI UPDATES
// ═══════════════════════════════════════════════════════════════════
function updateMachineUI(entry, data) {
  document.getElementById('machine-title').textContent = entry.name;
  document.getElementById('machine-description').textContent = data.description;
  const badge = document.getElementById('machine-category-badge');
  badge.textContent = entry.category.toUpperCase();
  badge.classList.remove('hidden');
}

function updatePartsList(data) {
  const ul = document.getElementById('parts-list-ul');
  ul.innerHTML = '';
  data.parts.forEach((p, i) => {
    const li = document.createElement('li');
    const color = partMeshes[i] ? getPartColor(i) : '#888';
    li.innerHTML = `<span class="part-dot" style="background:${color}"></span>${p.name}`;
    li.addEventListener('click', () => selectPart(i));
    ul.appendChild(li);
  });
}

function getPartColor(idx) {
  if (!partMeshes[idx]) return '#888';
  const mats = partMeshes[idx].originalMats;
  if (mats.length > 0 && mats[0].mat.color) {
    return '#' + mats[0].mat.color.getHexString();
  }
  return '#888';
}

function selectPart(idx) {
  state.selectedPartIndex = idx;
  const data = state.currentMachineData;
  if (!data) return;

  const part = data.parts[idx];

  // Update info panel
  document.getElementById('part-info').classList.remove('hidden');
  document.getElementById('part-name').textContent = part.name;
  document.getElementById('part-material').textContent = part.material || '—';
  document.getElementById('part-function').textContent = part.function || '—';
  document.getElementById('part-connections').textContent = (part.connections || []).join(', ') || '—';
  document.getElementById('part-failure').textContent = part.failureEffect || '—';
  document.getElementById('part-description').textContent = part.description || '';

  // Highlight in list
  const items = document.querySelectorAll('#parts-list-ul li');
  items.forEach((li, i) => li.classList.toggle('active', i === idx));

  // Apply transparency to other parts
  applyPartHighlight(idx);

  // Handle mode-specific clicks
  if (state.currentMode === 'damage') {
    toggleDamage(idx);
  } else if (state.currentMode === 'assemble') {
    handleAssemblyClick(idx);
  }
}

function applyPartHighlight(activeIdx) {
  partMeshes.forEach(({ group, originalMats, idx }) => {
    group.traverse(child => {
      if (child.isMesh) {
        if (idx === activeIdx) {
          // Restore original material
          const orig = originalMats.find(o => o.mesh === child);
          if (orig) child.material = orig.mat.clone();
          // Add emissive glow
          if (child.material.emissive) {
            child.material.emissive.set(0x38bdf8);
            child.material.emissiveIntensity = 0.15;
          }
        } else {
          // Make transparent
          child.material = ghostMaterial.clone();
        }
      }
    });
  });
}

function clearHighlight() {
  state.selectedPartIndex = -1;
  document.getElementById('part-info').classList.add('hidden');
  const items = document.querySelectorAll('#parts-list-ul li');
  items.forEach(li => li.classList.remove('active'));

  // Restore all materials
  partMeshes.forEach(({ group, originalMats }) => {
    group.traverse(child => {
      if (child.isMesh) {
        const orig = originalMats.find(o => o.mesh === child);
        if (orig) child.material = orig.mat.clone();
      }
    });
  });

  // Re-apply damage visuals if in damage mode
  if (state.currentMode === 'damage') {
    applyDamageVisuals();
  }
}

// ═══════════════════════════════════════════════════════════════════
// RAYCASTING / INTERACTION
// ═══════════════════════════════════════════════════════════════════
function onCanvasClick(e) {
  if (!machineGroup) return;

  const viewport = document.getElementById('viewport');
  const rect = viewport.getBoundingClientRect();
  mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
  mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

  raycaster.setFromCamera(mouse, camera);
  const allMeshes = [];
  machineGroup.traverse(c => { if (c.isMesh && !c.userData.isGround) allMeshes.push(c); });

  const intersects = raycaster.intersectObjects(allMeshes, false);
  if (intersects.length > 0) {
    // Find which part group this mesh belongs to
    let obj = intersects[0].object;
    while (obj.parent && obj.parent !== machineGroup) obj = obj.parent;
    const idx = machineGroup.children.indexOf(obj);
    if (idx >= 0) {
      selectPart(idx);
    }
  } else {
    clearHighlight();
  }
}

function onCanvasMouseMove(e) {
  if (!machineGroup) return;

  const viewport = document.getElementById('viewport');
  const rect = viewport.getBoundingClientRect();
  mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
  mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

  raycaster.setFromCamera(mouse, camera);
  const allMeshes = [];
  machineGroup.traverse(c => { if (c.isMesh) allMeshes.push(c); });

  const intersects = raycaster.intersectObjects(allMeshes, false);
  const tooltip = document.getElementById('part-tooltip');

  if (intersects.length > 0) {
    let obj = intersects[0].object;
    while (obj.parent && obj.parent !== machineGroup) obj = obj.parent;
    const idx = machineGroup.children.indexOf(obj);
    if (idx >= 0 && state.currentMachineData) {
      const part = state.currentMachineData.parts[idx];
      tooltip.textContent = part.name;
      tooltip.style.left = e.clientX + 'px';
      tooltip.style.top = (e.clientY - rect.top) + 'px';
      tooltip.classList.remove('hidden');
      document.getElementById('three-canvas').style.cursor = 'pointer';
      return;
    }
  }
  tooltip.classList.add('hidden');
  document.getElementById('three-canvas').style.cursor = 'grab';
}

// ═══════════════════════════════════════════════════════════════════
// MODE MANAGEMENT
// ═══════════════════════════════════════════════════════════════════
function setMode(mode) {
  state.currentMode = mode;

  // Update toolbar buttons
  document.querySelectorAll('.mode-btn').forEach(b =>
    b.classList.toggle('active', b.dataset.mode === mode));

  // Show/hide panels
  document.querySelectorAll('.panel-section').forEach(p => p.classList.add('hidden'));
  const panelMap = {
    explore: 'panel-explore',
    explode: 'panel-explore',
    animate: 'panel-explore',
    damage: 'panel-damage',
    assemble: 'panel-assemble',
    quiz: 'panel-quiz',
  };
  document.getElementById(panelMap[mode]).classList.remove('hidden');

  // Show/hide controls
  document.getElementById('speed-control').classList.toggle('hidden', mode !== 'animate');
  document.getElementById('explode-control').classList.toggle('hidden', mode !== 'explode');

  // Reset visuals
  clearHighlight();

  // Mode-specific init
  if (mode === 'explode') {
    document.getElementById('explode-slider').value = state.explodeFactor;
  }
  if (mode === 'damage') {
    state.damagedParts.clear();
    updateDamageUI();
    generatePermutations();
  }
  if (mode === 'assemble') {
    initAssemblyMode();
  }
  if (mode === 'quiz') {
    initQuizPanel();
  }
  if (mode !== 'explode') {
    state.explodeFactor = 0;
    applyExplode(0);
  }
}

// ═══════════════════════════════════════════════════════════════════
// EXPLODE MODE
// ═══════════════════════════════════════════════════════════════════
function applyExplode(factor) {
  if (!state.currentMachineData) return;
  const data = state.currentMachineData;

  partMeshes.forEach(({ group, idx }) => {
    const ep = data.parts[idx].explodedPosition;
    const op = data.parts[idx].originalPosition || new THREE.Vector3();
    if (ep) {
      group.position.lerpVectors(
        new THREE.Vector3(op.x || 0, op.y || 0, op.z || 0),
        new THREE.Vector3(ep.x, ep.y, ep.z),
        factor
      );
    }
  });
}

// ═══════════════════════════════════════════════════════════════════
// DAMAGE SIMULATION
// ═══════════════════════════════════════════════════════════════════
function toggleDamage(idx) {
  if (state.damagedParts.has(idx)) {
    state.damagedParts.delete(idx);
  } else if (state.damagedParts.size < 2) {
    state.damagedParts.add(idx);
  }
  updateDamageUI();
  applyDamageVisuals();
}

function applyDamageVisuals() {
  partMeshes.forEach(({ group, originalMats, idx }) => {
    group.traverse(child => {
      if (child.isMesh) {
        if (state.damagedParts.has(idx)) {
          child.material = damagedOverlay.clone();
        } else {
          const orig = originalMats.find(o => o.mesh === child);
          if (orig) child.material = orig.mat.clone();
        }
      }
    });
  });

  // Also highlight cascade-affected parts
  if (state.currentMachineData) {
    const cascadeAffected = getCascadeAffected();
    partMeshes.forEach(({ group, idx }) => {
      if (cascadeAffected.has(idx) && !state.damagedParts.has(idx)) {
        group.traverse(child => {
          if (child.isMesh) {
            child.material = child.material.clone();
            if (child.material.emissive) {
              child.material.emissive.set(0xffa500);
              child.material.emissiveIntensity = 0.4;
            }
            child.material.transparent = true;
            child.material.opacity = 0.7;
          }
        });
      }
    });
  }
}

function getCascadeAffected() {
  const affected = new Set();
  if (!state.currentMachineData) return affected;
  const parts = state.currentMachineData.parts;

  state.damagedParts.forEach(dmgIdx => {
    const dmgPart = parts[dmgIdx];
    if (dmgPart.cascadeFailures) {
      dmgPart.cascadeFailures.forEach(name => {
        const idx = parts.findIndex(p => p.name === name);
        if (idx >= 0) affected.add(idx);
      });
    }
  });
  return affected;
}

function updateDamageUI() {
  const container = document.getElementById('damaged-parts-list');
  const analysisDiv = document.getElementById('damage-analysis');
  const cascadeDiv = document.getElementById('cascade-result');

  if (!state.currentMachineData) return;
  const parts = state.currentMachineData.parts;

  // Show damaged tags
  container.innerHTML = '';
  state.damagedParts.forEach(idx => {
    const tag = document.createElement('span');
    tag.className = 'damaged-tag';
    tag.textContent = '💔 ' + parts[idx].name;
    container.appendChild(tag);
  });

  // Show cascade analysis
  if (state.damagedParts.size > 0) {
    analysisDiv.classList.remove('hidden');
    cascadeDiv.innerHTML = '';

    state.damagedParts.forEach(idx => {
      const part = parts[idx];
      const item = document.createElement('div');
      item.className = 'cascade-item';
      item.innerHTML = `<span class="cascade-arrow">⚡</span>
        <span class="cascade-text"><strong>${part.name}</strong> failure: ${part.failureEffect || 'System degradation'}</span>`;
      cascadeDiv.appendChild(item);

      if (part.cascadeFailures) {
        part.cascadeFailures.forEach(name => {
          const cascadePart = parts.find(p => p.name === name);
          const sub = document.createElement('div');
          sub.className = 'cascade-item';
          sub.innerHTML = `<span class="cascade-arrow">&nbsp;&nbsp;→</span>
            <span class="cascade-text">Cascades to <strong>${name}</strong>: ${cascadePart?.failureEffect || 'Performance degraded'}</span>`;
          cascadeDiv.appendChild(sub);
        });
      }
    });
  } else {
    analysisDiv.classList.add('hidden');
  }
}

function generatePermutations() {
  const permDiv = document.getElementById('permutation-list');
  if (!state.currentMachineData) { permDiv.innerHTML = '<p style="color:var(--text-muted);font-size:0.8rem;">Load a machine first</p>'; return; }
  const parts = state.currentMachineData.parts;
  const permType = document.querySelector('.perm-controls .active')?.dataset.perm || 'single';

  permDiv.innerHTML = '';

  if (permType === 'single') {
    parts.forEach((p, i) => {
      const div = document.createElement('div');
      div.className = 'perm-item';
      div.innerHTML = `<div class="perm-parts">💔 ${p.name}</div><div class="perm-effect">${p.failureEffect || 'System affected'}</div>`;
      div.addEventListener('click', () => {
        state.damagedParts.clear();
        state.damagedParts.add(i);
        updateDamageUI();
        applyDamageVisuals();
      });
      permDiv.appendChild(div);
    });
  } else {
    // Double combinations
    for (let i = 0; i < parts.length; i++) {
      for (let j = i + 1; j < parts.length; j++) {
        const div = document.createElement('div');
        div.className = 'perm-item';
        const combinedEffect = `${parts[i].failureEffect || 'Degraded'} + ${parts[j].failureEffect || 'Degraded'}`;
        div.innerHTML = `<div class="perm-parts">💔 ${parts[i].name} + ${parts[j].name}</div><div class="perm-effect">${combinedEffect}</div>`;
        div.addEventListener('click', () => {
          state.damagedParts.clear();
          state.damagedParts.add(i);
          state.damagedParts.add(j);
          updateDamageUI();
          applyDamageVisuals();
        });
        permDiv.appendChild(div);
      }
    }
  }
}

// ═══════════════════════════════════════════════════════════════════
// ASSEMBLY MODE
// ═══════════════════════════════════════════════════════════════════
function initAssemblyMode() {
  if (!state.currentMachineData) return;
  state.assemblyStep = 0;
  const parts = state.currentMachineData.parts;
  const sorted = [...parts].sort((a, b) => (a.assemblyOrder || 0) - (b.assemblyOrder || 0));

  // Hide all parts initially
  partMeshes.forEach(({ group }) => group.visible = false);

  updateAssemblyUI(sorted);
}

function handleAssemblyClick(clickedIdx) {
  if (!state.currentMachineData) return;
  const parts = state.currentMachineData.parts;
  const sorted = [...parts].sort((a, b) => (a.assemblyOrder || 0) - (b.assemblyOrder || 0));

  if (state.assemblyStep >= sorted.length) return;

  const expected = sorted[state.assemblyStep];
  const expectedIdx = parts.indexOf(expected);

  if (clickedIdx === expectedIdx) {
    // Correct!
    partMeshes[clickedIdx].group.visible = true;
    // Restore materials for this part
    partMeshes[clickedIdx].group.traverse(child => {
      if (child.isMesh) {
        const orig = partMeshes[clickedIdx].originalMats.find(o => o.mesh === child);
        if (orig) child.material = orig.mat.clone();
      }
    });
    state.assemblyStep++;
    updateAssemblyUI(sorted);
  }

  // Show all parts as ghosted so user can click correct one
  partMeshes.forEach(({ group, idx }) => {
    if (!group.visible) {
      group.visible = true;
      group.traverse(child => {
        if (child.isMesh) child.material = ghostMaterial.clone();
      });
    }
  });
}

function updateAssemblyUI(sorted) {
  const parts = state.currentMachineData.parts;
  const total = sorted.length;
  const step = state.assemblyStep;

  document.getElementById('assembly-fill').style.width = `${(step / total) * 100}%`;
  document.getElementById('assembly-step-counter').textContent = `Step ${step} / ${total}`;

  const instruction = document.getElementById('assembly-instruction');
  if (step < total) {
    instruction.innerHTML = `<p>Click on: <strong style="color:var(--accent)">${sorted[step].name}</strong></p>
      <p style="font-size:0.78rem;color:var(--text-muted);margin-top:4px">${sorted[step].description || ''}</p>`;
  } else {
    instruction.innerHTML = `<p style="color:var(--success)">✅ Assembly Complete! All ${total} parts assembled correctly.</p>`;
  }

  // Update step list
  const list = document.getElementById('assembly-order-list');
  list.innerHTML = '';
  sorted.forEach((p, i) => {
    const div = document.createElement('div');
    div.className = `assembly-step ${i < step ? 'completed' : ''} ${i === step ? 'current' : ''}`;
    div.innerHTML = `<span class="step-num">${i < step ? '✓' : i + 1}</span><span class="step-name">${p.name}</span>`;
    list.appendChild(div);
  });
}

// ═══════════════════════════════════════════════════════════════════
// QUIZ MODE
// ═══════════════════════════════════════════════════════════════════
function initQuizPanel() {
  state.quizState.score = 0;
  state.quizState.streak = 0;
  state.quizState.current = 0;
  updateQuizScoreUI();
  document.getElementById('quiz-body').classList.add('hidden');
  document.getElementById('btn-start-quiz').classList.remove('hidden');
}

function startQuiz() {
  if (!state.currentMachineData || !state.currentMachineData.quizQuestions) return;

  const diff = state.quizState.difficulty;
  let questions = state.currentMachineData.quizQuestions.filter(q => q.difficulty === diff);
  if (questions.length === 0) questions = state.currentMachineData.quizQuestions;

  // Shuffle
  questions = questions.sort(() => Math.random() - 0.5);
  state.quizState.questions = questions;
  state.quizState.total = questions.length;
  state.quizState.current = 0;
  state.quizState.score = 0;
  state.quizState.streak = 0;

  document.getElementById('btn-start-quiz').classList.add('hidden');
  document.getElementById('quiz-body').classList.remove('hidden');
  showQuestion();
}

function showQuestion() {
  const q = state.quizState.questions[state.quizState.current];
  if (!q) return;

  state.quizState.answered = false;
  document.getElementById('quiz-question-text').textContent = q.question;
  document.getElementById('quiz-feedback').classList.add('hidden');
  document.getElementById('btn-next-question').classList.add('hidden');

  const optList = document.getElementById('quiz-options-list');
  optList.innerHTML = '';
  const letters = 'ABCDEFGH';
  q.options.forEach((opt, i) => {
    const div = document.createElement('div');
    div.className = 'quiz-option';
    div.innerHTML = `<span class="opt-letter">${letters[i]}</span><span>${opt}</span>`;
    div.addEventListener('click', () => answerQuiz(i));
    optList.appendChild(div);
  });

  updateQuizScoreUI();
}

function answerQuiz(chosenIdx) {
  if (state.quizState.answered) return;
  state.quizState.answered = true;

  const q = state.quizState.questions[state.quizState.current];
  const options = document.querySelectorAll('.quiz-option');
  const feedback = document.getElementById('quiz-feedback');

  options.forEach((opt, i) => {
    if (i === q.correct) opt.classList.add('correct');
    if (i === chosenIdx && i !== q.correct) opt.classList.add('wrong');
  });

  if (chosenIdx === q.correct) {
    state.quizState.score++;
    state.quizState.streak++;
    feedback.textContent = '✅ Correct! ' + (q.explanation || '');
    feedback.className = 'correct-fb';
  } else {
    state.quizState.streak = 0;
    feedback.textContent = '❌ Incorrect. ' + (q.explanation || '');
    feedback.className = 'wrong-fb';
  }
  feedback.classList.remove('hidden');
  document.getElementById('btn-next-question').classList.remove('hidden');
  updateQuizScoreUI();
}

function nextQuestion() {
  state.quizState.current++;
  if (state.quizState.current < state.quizState.total) {
    showQuestion();
  } else {
    // Quiz complete
    document.getElementById('quiz-question-text').textContent = `Quiz Complete! Score: ${state.quizState.score}/${state.quizState.total}`;
    document.getElementById('quiz-options-list').innerHTML = '';
    document.getElementById('quiz-feedback').classList.add('hidden');
    document.getElementById('btn-next-question').classList.add('hidden');
    document.getElementById('btn-start-quiz').classList.remove('hidden');
    document.getElementById('btn-start-quiz').textContent = 'Retry Quiz';
  }
}

function updateQuizScoreUI() {
  document.getElementById('score-value').textContent = state.quizState.score;
  document.getElementById('streak-value').textContent = state.quizState.streak;
  document.getElementById('quiz-progress').textContent = `${state.quizState.current + (state.quizState.answered ? 1 : 0)}/${state.quizState.total}`;
}

// ═══════════════════════════════════════════════════════════════════
// ANIMATION LOOP
// ═══════════════════════════════════════════════════════════════════
function animate() {
  requestAnimationFrame(animate);
  const dt = clock.getDelta();
  const elapsed = clock.getElapsedTime();

  controls.update();

  // Animate machine parts
  if (state.currentMode === 'animate' && state.currentMachineData && state.currentMachineData.animate) {
    state.currentMachineData.animate(elapsed, state.animSpeed, partMeshes);
  }

  renderer.render(scene, camera);
}

// ═══════════════════════════════════════════════════════════════════
// EVENT HANDLERS
// ═══════════════════════════════════════════════════════════════════
function onResize() {
  const viewport = document.getElementById('viewport');
  camera.aspect = viewport.clientWidth / viewport.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(viewport.clientWidth, viewport.clientHeight);
}

function setupUI() {
  // Populate machine list
  MACHINES.forEach(m => {
    const container = document.getElementById(CATEGORY_MAP[m.category]);
    if (!container) return;
    const btn = document.createElement('button');
    btn.className = 'machine-btn';
    btn.dataset.id = m.id;
    btn.innerHTML = `<span class="m-icon">${m.icon}</span><span class="m-name">${m.name}</span>`;
    btn.addEventListener('click', () => {
      document.querySelectorAll('.machine-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      loadMachine(m);
    });
    container.appendChild(btn);
  });

  // Mode buttons
  document.querySelectorAll('.mode-btn').forEach(b => {
    b.addEventListener('click', () => setMode(b.dataset.mode));
  });

  // Toolbar buttons
  document.getElementById('btn-reset-camera').addEventListener('click', () => {
    if (machineGroup) {
      const box = new THREE.Box3().setFromObject(machineGroup);
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z);
      controls.target.copy(center);
      camera.position.set(center.x + maxDim * 1.5, center.y + maxDim, center.z + maxDim * 1.5);
    }
  });

  document.getElementById('btn-wireframe').addEventListener('click', () => {
    state.wireframe = !state.wireframe;
    document.getElementById('btn-wireframe').classList.toggle('active', state.wireframe);
    if (machineGroup) {
      machineGroup.traverse(child => {
        if (child.isMesh) child.material.wireframe = state.wireframe;
      });
    }
  });

  document.getElementById('btn-fullscreen').addEventListener('click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  });

  document.getElementById('btn-labels').addEventListener('click', () => {
    state.showLabels = !state.showLabels;
    document.getElementById('btn-labels').classList.toggle('active', state.showLabels);
  });

  // Explode slider
  document.getElementById('explode-slider').addEventListener('input', (e) => {
    state.explodeFactor = parseFloat(e.target.value);
    document.getElementById('explode-value').textContent = Math.round(state.explodeFactor * 100) + '%';
    applyExplode(state.explodeFactor);
  });

  // Speed slider
  document.getElementById('speed-slider').addEventListener('input', (e) => {
    state.animSpeed = parseFloat(e.target.value);
    document.getElementById('speed-value').textContent = state.animSpeed.toFixed(1) + 'x';
  });

  // Search
  document.getElementById('machine-search').addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase();
    document.querySelectorAll('.machine-btn').forEach(btn => {
      const name = btn.querySelector('.m-name').textContent.toLowerCase();
      btn.style.display = name.includes(q) ? '' : 'none';
    });
  });

  // Damage permutation buttons
  document.querySelectorAll('.perm-controls .btn-sm').forEach(b => {
    b.addEventListener('click', () => {
      document.querySelectorAll('.perm-controls .btn-sm').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      generatePermutations();
    });
  });

  // Damage clear
  document.getElementById('btn-clear-damage').addEventListener('click', () => {
    state.damagedParts.clear();
    updateDamageUI();
    clearHighlight();
  });

  // Assembly reset
  document.getElementById('btn-reset-assembly').addEventListener('click', () => {
    initAssemblyMode();
  });

  // Quiz buttons
  document.getElementById('btn-start-quiz').addEventListener('click', startQuiz);
  document.getElementById('btn-next-question').addEventListener('click', nextQuestion);

  document.querySelectorAll('.diff-btn').forEach(b => {
    b.addEventListener('click', () => {
      document.querySelectorAll('.diff-btn').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      state.quizState.difficulty = b.dataset.diff;
    });
  });
}

// ═══════════════════════════════════════════════════════════════════
// INIT
// ═══════════════════════════════════════════════════════════════════
async function init() {
  updateLoader(20, 'Loading Three.js...');
  await new Promise(r => setTimeout(r, 200));

  updateLoader(40, 'Initializing 3D engine...');
  initThree();

  updateLoader(80, 'Setting up interface...');
  setupUI();

  updateLoader(90, 'Loading machines...');
  await new Promise(r => setTimeout(r, 300));

  updateLoader(100, 'Ready!');
  await new Promise(r => setTimeout(r, 500));

  hideLoader();
  animate();

  // Auto-load first machine
  const firstBtn = document.querySelector('.machine-btn');
  if (firstBtn) firstBtn.click();
}

// Initialize Speed Insights for performance monitoring
injectSpeedInsights();

init();
