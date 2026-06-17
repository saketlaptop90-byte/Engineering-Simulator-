import { plastic, aluminum, glass, greenPCB, copper, steel, blackPlastic } from '../utils/materials.js';
import * as THREE from 'three';

export function createLaptop(THREE_arg) {
  const group = new THREE.Group();
  const parts = [];

  // 1. Display Panel
  const displayG = new THREE.Group();
  const screen = new THREE.Mesh(new THREE.BoxGeometry(3.0, 2.0, 0.05), glass.clone());
  screen.position.set(0, 1.0, -1.0);
  displayG.add(screen);
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.2, 0.05), plastic.clone());
  bezel.position.set(0, 1.0, -1.05);
  displayG.add(bezel);
  group.add(displayG);
  parts.push({
    name: 'Display Panel', description: 'LCD/OLED screen with bezel and webcam.', material: 'Glass/Plastic', function: 'Visual output', assemblyOrder: 10, connections: ['Hinge', 'Mainboard'], failureEffect: 'No display', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:2, z:-2}
  });

  // 2. Keyboard Deck
  const deckG = new THREE.Group();
  const deck = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.1, 2.2), aluminum.clone());
  deck.position.set(0, -0.05, 0);
  deckG.add(deck);
  const keyboard = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.02, 1.0), plastic.clone());
  keyboard.position.set(0, 0, -0.2);
  deckG.add(keyboard);
  const trackpad = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.02, 0.6), glass.clone());
  trackpad.position.set(0, 0, 0.7);
  deckG.add(trackpad);
  group.add(deckG);
  parts.push({
    name: 'Keyboard Deck', description: 'Top case with keyboard keys and trackpad.', material: 'Aluminum', function: 'User input interface', assemblyOrder: 9, connections: ['Bottom Chassis'], failureEffect: 'Input failure', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:2, z:0}
  });

  // 3. Motherboard
  const moboG = new THREE.Group();
  const mobo = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.05, 1.5), greenPCB.clone());
  mobo.position.set(0, -0.2, -0.2);
  moboG.add(mobo);
  group.add(moboG);
  parts.push({
    name: 'Motherboard', description: 'Main printed circuit board.', material: 'FR4 PCB', function: 'Connects all components', assemblyOrder: 1, connections: ['CPU', 'RAM', 'SSD'], failureEffect: 'System dead', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:-1, z:0}
  });

  // 4. CPU (Processor)
  const cpuG = new THREE.Group();
  const cpu = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.05, 0.3), steel.clone());
  cpu.position.set(-0.5, -0.15, -0.5);
  cpuG.add(cpu);
  const heatpipe = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.5, 8), copper.clone());
  heatpipe.rotation.z = Math.PI / 2;
  heatpipe.position.set(0, -0.12, -0.5);
  cpuG.add(heatpipe);
  group.add(cpuG);
  parts.push({
    name: 'CPU & Heatsink', description: 'Central processing unit with copper heatpipes.', material: 'Silicon / Copper', function: 'Computation and thermal transfer', assemblyOrder: 2, connections: ['Motherboard', 'Cooling Fan'], failureEffect: 'System crash or thermal throttling', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:-1, y:1, z:-1}
  });

  // 5. RAM Modules
  const ramG = new THREE.Group();
  const ram = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.05, 0.2), greenPCB.clone());
  ram.position.set(0.5, -0.15, -0.5);
  ramG.add(ram);
  group.add(ramG);
  parts.push({
    name: 'RAM Modules', description: 'SO-DIMM memory sticks.', material: 'PCB', function: 'Volatile system memory', assemblyOrder: 3, connections: ['Motherboard'], failureEffect: 'No boot / Blue screen', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:1, y:1, z:-1}
  });

  // 6. SSD (Storage)
  const ssdG = new THREE.Group();
  const ssd = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.05, 0.8), greenPCB.clone());
  ssd.position.set(0.8, -0.15, 0);
  ssdG.add(ssd);
  group.add(ssdG);
  parts.push({
    name: 'SSD (Storage)', description: 'M.2 NVMe solid state drive.', material: 'PCB', function: 'Non-volatile storage', assemblyOrder: 4, connections: ['Motherboard'], failureEffect: 'No bootable device', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:2, y:1, z:0}
  });

  // 7. Battery Pack
  const batteryG = new THREE.Group();
  const battery = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.1, 0.8), plastic.clone());
  battery.position.set(0, -0.2, 0.6);
  batteryG.add(battery);
  group.add(batteryG);
  parts.push({
    name: 'Battery Pack', description: 'Lithium-ion polymer cells.', material: 'Li-Po', function: 'Portable power', assemblyOrder: 5, connections: ['Motherboard'], failureEffect: 'Won\'t turn on without AC power', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:-2, z:2}
  });

  // 8. Cooling Fan
  const fanG = new THREE.Group();
  const fan = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.1, 16), plastic.clone());
  fan.position.set(1.0, -0.2, -0.5);
  fanG.add(fan);
  group.add(fanG);
  parts.push({
    name: 'Cooling Fan', description: 'Centrifugal blower.', material: 'Plastic', function: 'Dissipates heat from heatpipes', assemblyOrder: 6, connections: ['CPU & Heatsink', 'Motherboard'], failureEffect: 'Overheating', cascadeFailures: ['CPU & Heatsink'], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:2, y:0, z:-2}
  });

  // 9. Hinge Mechanism
  const hingeG = new THREE.Group();
  const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 3.0, 16), steel.clone());
  hinge.rotation.z = Math.PI / 2;
  hinge.position.set(0, -0.05, -1.1);
  hingeG.add(hinge);
  group.add(hingeG);
  parts.push({
    name: 'Hinge Mechanism', description: 'Metal hinges connecting display to base.', material: 'Steel', function: 'Screen articulation', assemblyOrder: 8, connections: ['Display Panel', 'Keyboard Deck'], failureEffect: 'Screen flops down or bezel cracks', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:0, z:-3}
  });

  // 10. Bottom Chassis
  const bottomG = new THREE.Group();
  const bottom = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.1, 2.2), aluminum.clone());
  bottom.position.set(0, -0.3, 0);
  bottomG.add(bottom);
  group.add(bottomG);
  parts.push({
    name: 'Bottom Chassis', description: 'Lower case enclosure.', material: 'Aluminum', function: 'Protects internals', assemblyOrder: 7, connections: ['Keyboard Deck'], failureEffect: 'Physical damage', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:-3, z:0}
  });

  const quizQuestions = [
    { question: 'What does SSD stand for?', options: ['Solid State Drive', 'Super Speed Disk', 'Silicon Storage Device', 'System Sector Drive'], correct: 0, explanation: 'Solid State Drive uses flash memory instead of spinning magnetic platters.', difficulty: 'basic' },
    { question: 'What component transfers heat away from the CPU?', options: ['RAM', 'Heatpipe', 'SSD', 'Motherboard'], correct: 1, explanation: 'Copper heatpipes contain a fluid that vaporizes and condenses, efficiently moving heat to the fan radiator.', difficulty: 'basic' },
    { question: 'Thermal throttling occurs when:', options: ['The battery runs out', 'The CPU gets too hot and reduces clock speed to prevent damage', 'The internet is slow', 'The fan stops'], correct: 1, explanation: 'Modern CPUs lower their performance automatically if temperatures exceed safe limits.', difficulty: 'advanced' },
    { question: 'NVMe drives connect via which bus interface?', options: ['SATA', 'PCIe', 'USB', 'I2C'], correct: 1, explanation: 'NVMe uses the fast PCIe bus, allowing much higher speeds than older SATA drives.', difficulty: 'advanced' },
    { question: 'What is the purpose of the thermal paste?', options: ['Glue the heatsink', 'Fill microscopic air gaps between CPU and heatsink for better heat transfer', 'Cool the CPU directly', 'Prevent electrical shorts'], correct: 1, explanation: 'Thermal paste has high thermal conductivity and displaces insulating air between the chip and cooler.', difficulty: 'expert' },
    { question: 'SO-DIMM memory is used in laptops because:', options: ['It is faster', 'It is smaller than desktop DIMMs', 'It uses less power', 'It is cheaper'], correct: 1, explanation: 'Small Outline Dual In-line Memory Module (SO-DIMM) is about half the size of standard desktop RAM.', difficulty: 'basic' },
  ];

  return {
    group, parts, description: 'A portable laptop computer.', quizQuestions,
    animate(time, speed, meshes) {
      const t = time * speed;
      if (meshes[7]) meshes[7].group.rotation.y = t * 15; // fan spin
      // heatpipe glow
      if (meshes[3] && meshes[3].group.children[1]) {
        if (!meshes[3].group.children[1].material.emissive) {
          meshes[3].group.children[1].material = meshes[3].group.children[1].material.clone();
        }
        meshes[3].group.children[1].material.emissive.setHex(0xff3300);
        meshes[3].group.children[1].material.emissiveIntensity = Math.sin(t*2)*0.5 + 0.5;
      }
    }
  };
}
