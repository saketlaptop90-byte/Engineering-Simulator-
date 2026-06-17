import { glass, plastic, greenPCB, aluminum, copper, steel, blackPlastic } from '../utils/materials.js';
import * as THREE from 'three';

export function createMobile(THREE_arg) {
  const group = new THREE.Group();
  const parts = [];

  // 1. Display Assembly
  const dispG = new THREE.Group();
  const screen = new THREE.Mesh(new THREE.BoxGeometry(1.4, 3.0, 0.05), glass.clone());
  dispG.add(screen);
  group.add(dispG);
  parts.push({
    name: 'Display Assembly', description: 'AMOLED screen with Gorilla Glass.', material: 'Glass/OLED', function: 'Touch interface and visual output', assemblyOrder: 10, connections: ['Midframe', 'Main Board'], failureEffect: 'Shattered screen / dead pixels', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:0, z:2}
  });

  // 2. Back Cover
  const backG = new THREE.Group();
  const back = new THREE.Mesh(new THREE.BoxGeometry(1.4, 3.0, 0.05), glass.clone());
  back.position.z = -0.3;
  backG.add(back);
  group.add(backG);
  parts.push({
    name: 'Back Cover', description: 'Glass or metal back panel.', material: 'Glass', function: 'Rear protection and wireless charging passthrough', assemblyOrder: 1, connections: ['Midframe'], failureEffect: 'Cracked back', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:0, z:-2}
  });

  // 3. Midframe
  const frameG = new THREE.Group();
  const frame = new THREE.Mesh(new THREE.BoxGeometry(1.42, 3.02, 0.2), aluminum.clone());
  frame.position.z = -0.15;
  frameG.add(frame);
  group.add(frameG);
  parts.push({
    name: 'Midframe', description: 'Aluminum structural chassis.', material: 'Aluminum', function: 'Structural rigidity', assemblyOrder: 2, connections: ['Display Assembly', 'Back Cover', 'Main Board'], failureEffect: 'Bent phone', cascadeFailures: ['Display Assembly', 'Main Board'], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:0, z:-1}
  });

  // 4. Main Board (PCB)
  const pcbG = new THREE.Group();
  const pcb = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.0, 0.05), greenPCB.clone());
  pcb.position.set(0, 0.8, -0.1);
  pcbG.add(pcb);
  group.add(pcbG);
  parts.push({
    name: 'Main Board', description: 'High-density motherboard.', material: 'PCB', function: 'Connects all components', assemblyOrder: 3, connections: ['Midframe', 'Processor', 'Battery'], failureEffect: 'Dead phone', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:2, z:0}
  });

  // 5. Processor (SoC)
  const socG = new THREE.Group();
  const soc = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 0.05), steel.clone());
  soc.position.set(0, 0.8, -0.05);
  socG.add(soc);
  group.add(socG);
  parts.push({
    name: 'Processor (SoC)', description: 'System-on-chip integrating CPU, GPU, and NPU.', material: 'Silicon', function: 'Core computation', assemblyOrder: 4, connections: ['Main Board'], failureEffect: 'Bootloop or dead device', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:-1, y:2, z:0.5}
  });

  // 6. Battery
  const battG = new THREE.Group();
  const batt = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.5, 0.15), plastic.clone());
  batt.position.set(0, -0.5, -0.15);
  battG.add(batt);
  group.add(battG);
  parts.push({
    name: 'Battery', description: 'Lithium polymer pouch cell.', material: 'Li-Po', function: 'Power storage', assemblyOrder: 5, connections: ['Main Board', 'Midframe'], failureEffect: 'Swollen battery / rapid drain', cascadeFailures: ['Display Assembly'], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:-1, z:1}
  });

  // 7. Camera Module
  const camG = new THREE.Group();
  const cam1 = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.1, 16), steel.clone());
  cam1.rotation.x = Math.PI / 2;
  cam1.position.set(-0.4, 1.2, -0.25);
  camG.add(cam1);
  group.add(camG);
  parts.push({
    name: 'Camera Module', description: 'Multi-lens array with OIS.', material: 'Glass/Metal/Plastic', function: 'Photography and video', assemblyOrder: 6, connections: ['Main Board'], failureEffect: 'Blurry photos / won\'t focus', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:-2, y:2, z:-1}
  });

  // 8. Speaker & Microphones
  const spkG = new THREE.Group();
  const spk = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.2, 0.1), plastic.clone());
  spk.position.set(0, -1.4, -0.15);
  spkG.add(spk);
  group.add(spkG);
  parts.push({
    name: 'Speaker Module', description: 'Bottom-firing speaker and mic array.', material: 'Plastic/Magnet', function: 'Audio I/O', assemblyOrder: 7, connections: ['Charging Port'], failureEffect: 'No sound', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:-3, z:0}
  });

  // 9. Charging Port (Sub-board)
  const portG = new THREE.Group();
  const port = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.1, 0.1), steel.clone());
  port.position.set(0, -1.5, -0.15);
  portG.add(port);
  group.add(portG);
  parts.push({
    name: 'Charging Port', description: 'USB-C connector board.', material: 'PCB/Metal', function: 'Power and data transfer', assemblyOrder: 8, connections: ['Speaker Module', 'Main Board'], failureEffect: 'Won\'t charge', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:2, y:-3, z:0}
  });

  // 10. Antenna Bands
  const antG = new THREE.Group();
  const ant = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.05, 0.25), plastic.clone());
  ant.position.set(0, 1.5, -0.15);
  antG.add(ant);
  group.add(antG);
  parts.push({
    name: 'Antenna System', description: '5G/WiFi bands integrated into frame.', material: 'Plastic/Copper', function: 'Wireless communication', assemblyOrder: 9, connections: ['Midframe', 'Main Board'], failureEffect: 'No cellular signal', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:3, z:0}
  });

  const quizQuestions = [
    { question: 'What does SoC stand for in mobile phones?', options: ['System on Chip', 'State of Charge', 'Silicon Operating Core', 'Synchronous Optical Circuit'], correct: 0, explanation: 'System on Chip integrates CPU, GPU, memory controller, and modems into a single silicon die to save space and power.', difficulty: 'basic' },
    { question: 'Why do phones use AMOLED instead of traditional LCDs?', options: ['They are cheaper', 'AMOLED pixels emit their own light, allowing true blacks and thinner screens', 'They are unbreakable', 'They don\'t use battery'], correct: 1, explanation: 'OLED/AMOLED screens have no backlight; each pixel is an LED, resulting in infinite contrast and lower power draw in dark modes.', difficulty: 'basic' },
    { question: 'What is the main advantage of 5G mmWave?', options: ['Better wall penetration', 'Extreme data speeds over short, clear distances', 'Lower power consumption', 'Works worldwide universally'], correct: 1, explanation: 'mmWave offers gigabit speeds but is easily blocked by trees, windows, or even your hand.', difficulty: 'advanced' },
    { question: 'Why are phone batteries sealed inside rather than removable?', options: ['Planned obsolescence', 'To allow for thinner designs and IP68 water resistance', 'Safety regulations', 'Cost of clips'], correct: 1, explanation: 'Removing the bulky structural housing and latches required for swappable batteries allows for larger capacity pouches and tight waterproof seals.', difficulty: 'advanced' },
    { question: 'What does an IP68 rating mean?', options: ['It has 68 hours of battery', 'Dust tight (6) and protected against continuous submersion in water (8)', 'Internet Protocol version 68', 'Impact Protection up to 6.8 feet'], correct: 1, explanation: 'The first digit is solids/dust resistance (scale 0-6), the second is liquid resistance (scale 0-9).', difficulty: 'basic' },
    { question: 'What limits a phone\'s sustained gaming performance?', options: ['Screen refresh rate', 'Thermal dissipation (lack of active cooling fan)', 'RAM speed', 'Storage capacity'], correct: 1, explanation: 'Without a fan, a phone\'s SoC will quickly heat up and must throttle (slow down) to avoid melting the internal components or burning the user.', difficulty: 'expert' },
  ];

  return {
    group, parts, description: 'A modern smartphone.', quizQuestions,
    animate(time, speed, meshes) {
      const t = time * speed;
      // Pulse screen
      if (meshes[0]) {
        if (!meshes[0].group.children[0].material.emissive) {
          meshes[0].group.children[0].material = meshes[0].group.children[0].material.clone();
        }
        meshes[0].group.children[0].material.emissive.setHex(0x224488);
        meshes[0].group.children[0].material.emissiveIntensity = Math.sin(t*3)*0.2 + 0.2;
      }
    }
  };
}
