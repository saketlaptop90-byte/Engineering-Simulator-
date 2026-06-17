import { steel, aluminum, darkSteel, gold, copper, glass, redAccent } from '../utils/materials.js';

export function createGPU(THREE) {
  const group = new THREE.Group();
  const parts = [];

  // Material for the black PCB
  const pcbMat = new THREE.MeshStandardMaterial({
    color: 0x111111, roughness: 0.8, metalness: 0.2
  });
  
  const siliconMat = new THREE.MeshStandardMaterial({
    color: 0x1a1a1a, emissive: 0x00ff88, emissiveIntensity: 0.2, roughness: 0.2, metalness: 0.8
  });

  const vramMat = new THREE.MeshStandardMaterial({
    color: 0x222222, roughness: 0.9
  });

  // 1. PCB Board
  const pcbG = new THREE.Group();
  const pcb = new THREE.Mesh(new THREE.BoxGeometry(6.0, 0.1, 3.0), pcbMat);
  pcbG.add(pcb);
  
  // PCIe connector
  const pcie = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.2, 0.2), gold.clone());
  pcie.position.set(-1.0, -0.15, 1.4);
  pcbG.add(pcie);
  
  group.add(pcbG);
  parts.push({
    name: 'Graphics Card PCB & PCIe Connector', description: 'Multi-layer printed circuit board hosting the power delivery, VRAM, and GPU die.', material: 'FR4 / Gold', function: 'Electrical routing', assemblyOrder: 1, connections: ['Motherboard PCIe Slot'], failureEffect: 'No display', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:-3, z:0}
  });

  // 2. Power Delivery (VRMs & Capacitors)
  const vrmG = new THREE.Group();
  for(let i=0; i<12; i++) {
      const choke = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.15, 0.2), darkSteel.clone());
      choke.position.set(2.2, 0.125, -1.2 + i*0.2);
      vrmG.add(choke);
      
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.15, 16), aluminum.clone());
      cap.position.set(1.8, 0.125, -1.2 + i*0.2);
      vrmG.add(cap);
  }
  group.add(vrmG);
  parts.push({
    name: 'VRMs (Voltage Regulator Modules)', description: 'Chokes, MOSFETs, and Capacitors converting 12V from the power supply down to 1V for the GPU die.', material: 'Various Metals', function: 'Power filtration and stepping', assemblyOrder: 2, connections: ['PCB', 'Power Connectors'], failureEffect: 'Card dies under load', cascadeFailures: ['GPU Die'], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:3, y:0, z:0}
  });

  // 3. VRAM (GDDR6 Memory Modules)
  const vramG = new THREE.Group();
  // Surround the GPU die with 8 memory chips
  const vramPositions = [
      [-0.8, -0.8], [0, -0.8], [0.8, -0.8],
      [-0.8, 0.8], [0, 0.8], [0.8, 0.8],
      [-0.8, 0], [0.8, 0]
  ];
  vramPositions.forEach(pos => {
      const chip = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.05, 0.5), vramMat);
      chip.position.set(pos[0], 0.075, pos[1]);
      vramG.add(chip);
  });
  group.add(vramG);
  parts.push({
    name: 'VRAM (Video RAM)', description: 'Ultra-fast GDDR memory chips surrounding the GPU die to hold textures and framebuffers.', material: 'Silicon / Plastic', function: 'Graphics memory', assemblyOrder: 3, connections: ['Memory Controller'], failureEffect: 'Artifacting / Glitched textures', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:1.5, z:0}
  });

  // 4. GPU Silicon Die
  const dieG = new THREE.Group();
  const die = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.05, 1.2), siliconMat);
  die.position.y = 0.075;
  dieG.add(die);
  // Simulate SMs (Streaming Multiprocessors) visually
  for(let i=0; i<8; i++) {
      for(let j=0; j<8; j++) {
          const sm = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.01, 0.12), gold.clone());
          sm.position.set(-0.525 + i*0.15, 0.105, -0.525 + j*0.15);
          dieG.add(sm);
      }
  }
  group.add(dieG);
  parts.push({
    name: 'GPU Silicon Die', description: 'Massive silicon die containing thousands of ALU cores designed for parallel math operations.', material: 'Silicon', function: 'Graphics & AI processing', assemblyOrder: 4, connections: ['PCB', 'VRAM'], failureEffect: 'Black screen', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:2, z:0}
  });

  // 5. Coldplate & Vapor Chamber
  const plateG = new THREE.Group();
  const plate = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.2, 2.5), copper.clone());
  plate.position.y = 0.2;
  plateG.add(plate);
  group.add(plateG);
  parts.push({
    name: 'Copper Vapor Chamber', description: 'A flat hollow copper plate containing liquid that boils and condenses, spreading heat instantly.', material: 'Copper / Vapor', function: 'Heat absorption', assemblyOrder: 5, connections: ['GPU Die', 'Heatpipes'], failureEffect: 'Overheating', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:3, z:0}
  });

  // 6. Heatpipes
  const pipesG = new THREE.Group();
  for(let i=0; i<6; i++) {
      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 5.8, 16), copper.clone());
      pipe.rotation.z = Math.PI / 2;
      pipe.position.set(0, 0.4, -1.0 + i*0.4);
      pipesG.add(pipe);
  }
  group.add(pipesG);
  parts.push({
    name: 'Heatpipes', description: 'Carry heat from the vapor chamber to the massive fin array.', material: 'Copper', function: 'Heat transport', assemblyOrder: 6, connections: ['Vapor Chamber', 'Fins'], failureEffect: 'Throttling', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:4, z:0}
  });

  // 7. Massive Fin Stack
  const finsG = new THREE.Group();
  for(let i=0; i<60; i++) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.02, 1.2, 2.8), aluminum.clone());
      fin.position.set(-2.9 + i*0.1, 1.0, 0);
      finsG.add(fin);
  }
  group.add(finsG);
  parts.push({
    name: 'Aluminum Fin Array', description: 'Massive surface area spanning the length of the card to dissipate 300W+ of heat.', material: 'Aluminum', function: 'Heat dissipation', assemblyOrder: 7, connections: ['Heatpipes'], failureEffect: 'Overheating', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:5, z:0}
  });

  // 8. Fans and Shroud
  const shroudG = new THREE.Group();
  const shroud = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.4, 3.2), darkSteel.clone());
  shroud.position.y = 1.8;
  shroudG.add(shroud);
  
  // 3 Fans
  const fans = [];
  for(let i=0; i<3; i++) {
      const fanHub = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.1, 16), steel.clone());
      fanHub.position.set(-2.0 + i*2.0, 2.05, 0);
      
      for(let b=0; b<9; b++) {
          const blade = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.05, 0.3), aluminum.clone());
          blade.position.copy(fanHub.position);
          blade.rotation.y = (b/9) * Math.PI * 2;
          blade.rotation.x = 0.2; // blade pitch
          // We will animate the hub and blades together, so put them in a group
      }
      // For simplicity of animation, add to array
      const fanGroup = new THREE.Group();
      fanGroup.add(fanHub);
      for(let b=0; b<9; b++) {
          const blade = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.02, 0.2), redAccent.clone());
          blade.position.set(Math.cos((b/9)*Math.PI*2)*0.4, 0, Math.sin((b/9)*Math.PI*2)*0.4);
          blade.rotation.y = -(b/9)*Math.PI*2;
          blade.rotation.x = 0.3;
          fanGroup.add(blade);
      }
      fanGroup.position.set(-2.0 + i*2.0, 2.05, 0);
      fans.push(fanGroup);
      shroudG.add(fanGroup);
  }
  
  group.add(shroudG);
  parts.push({
    name: 'Cooling Fans & Shroud', description: 'Triple axial fans pushing ambient air through the fin stack.', material: 'Plastic', function: 'Active cooling', assemblyOrder: 8, connections: ['Fin Stack'], failureEffect: 'Overheating / Loud noise', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:7, z:0}
  });

  // 9. Backplate
  const backplateG = new THREE.Group();
  const bp = new THREE.Mesh(new THREE.BoxGeometry(6.0, 0.1, 3.0), steel.clone());
  bp.position.y = -0.2;
  backplateG.add(bp);
  group.add(backplateG);
  parts.push({
    name: 'Metal Backplate', description: 'Protects the rear PCB components and prevents the heavy card from sagging.', material: 'Aluminum', function: 'Structural support', assemblyOrder: 9, connections: ['PCB'], failureEffect: 'GPU Sag', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:-4, z:0}
  });

  // 10. I/O Bracket
  const ioG = new THREE.Group();
  const io = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.0, 3.0), steel.clone());
  io.position.set(-3.05, 0.8, 0);
  ioG.add(io);
  group.add(ioG);
  parts.push({
    name: 'I/O Shield Bracket', description: 'Houses HDMI and DisplayPort connectors and secures to the PC case.', material: 'Steel', function: 'Display output', assemblyOrder: 10, connections: ['PCB'], failureEffect: 'Loose connections', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:-2, y:0, z:0}
  });

  const quizQuestions = [
    { question: 'What is the primary difference between a CPU and a GPU architecture?', options: ['GPUs are slower', 'CPUs have a few very fast, complex cores. GPUs have thousands of simpler, slower cores designed for parallel math.', 'GPUs use hard drives instead of RAM', 'CPUs cannot do math'], correct: 1, explanation: 'CPUs are designed to do a few complex tasks sequentially very fast. GPUs are designed to do thousands of simple geometry/pixel calculations simultaneously.', difficulty: 'basic' },
    { question: 'What is VRAM?', options: ['Virtual Random Access Memory', 'Video Random Access Memory', 'Variable Rate Acoustic Modulation', 'Vapor RAM'], correct: 1, explanation: 'VRAM is extremely high-bandwidth memory (like GDDR6) soldered right next to the GPU die to store massive textures and framebuffers without waiting for system RAM.', difficulty: 'basic' },
    { question: 'Why do modern GPUs need such massive coolers taking up 3 or 4 PCIe slots?', options: ['Because they are heavy', 'Because rendering 3D graphics draws hundreds of watts of electricity, turning directly into heat', 'To look impressive', 'To hold more VRAM'], correct: 1, explanation: 'High-end GPUs can draw over 450 watts. All of that power converts to heat, which must be dissipated to prevent the silicon from melting.', difficulty: 'advanced' },
    { question: 'What is the purpose of the VRMs (Voltage Regulator Modules) on the GPU PCB?', options: ['To process graphics', 'To control fan speeds', 'To step down the 12V from the power supply to the highly stable ~1V required by the delicate silicon die', 'To generate RGB lighting'], correct: 2, explanation: 'The silicon die runs at very low voltage but massive amperage (often >300 amps). The VRMs filter and step down the voltage safely.', difficulty: 'advanced' },
    { question: 'What is GPU Sag?', options: ['When framerates drop', 'When the heavy heatsink bends the PCB or damages the motherboard PCIe slot over time', 'When VRAM gets too hot', 'When the fans stop spinning'], correct: 1, explanation: 'Because modern coolers are massive chunks of copper and aluminum, gravity pulls the end of the card down, warping the board. Backplates and support brackets prevent this.', difficulty: 'basic' },
    { question: 'What is a vapor chamber?', options: ['A smoke machine', 'A flat heatpipe mechanism that uses a vacuum and liquid phase-change to spread heat evenly across the coldplate', 'A type of fan', 'The housing for the GPU die'], correct: 1, explanation: 'Instead of linear heatpipes, a vapor chamber is a flat plane where liquid boils, spreading the vapor/heat uniformly across the entire heatsink base.', difficulty: 'expert' },
  ];

  return {
    group, parts, description: 'A massive Graphics Processing Unit designed for extreme parallel computation.', quizQuestions,
    animate(time, speed, meshes) {
      const t = time * speed;
      // Animate fans
      if (meshes[7]) { // shroudG
         const fansGroup = meshes[7].group;
         // fans are children 1, 2, 3
         if (fansGroup.children.length >= 4) {
             fansGroup.children[1].rotation.y = -t * 20;
             fansGroup.children[2].rotation.y = -t * 20;
             fansGroup.children[3].rotation.y = -t * 20;
         }
      }
      
      // Animate SM cores pulsing
      if (meshes[3]) {
          const dieG = meshes[3].group;
          // SMs start at child index 1
          for(let i=1; i<dieG.children.length; i++) {
              dieG.children[i].material.emissiveIntensity = 0.2 + Math.sin(t*10 + i)*0.8;
          }
      }
    }
  };
}
