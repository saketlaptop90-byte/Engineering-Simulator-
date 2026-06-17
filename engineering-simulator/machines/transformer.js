// ═══════════════════════════════════════════════════════════════════
// Electrical Transformer
// ═══════════════════════════════════════════════════════════════════
import { darkSteel, copper, brass, insulation, steel, aluminum, plastic, wireCoil, tinted } from '../utils/materials.js';

export function createTransformer(THREE) {
  const group = new THREE.Group();
  const parts = [];

  // 1. Iron Core (E-I shape)
  const coreG = new THREE.Group();
  // Bottom horizontal bar
  const bottom = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.3, 0.8), darkSteel.clone());
  bottom.position.y = -1.0;
  coreG.add(bottom);
  // Top horizontal bar
  const top = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.3, 0.8), darkSteel.clone());
  top.position.y = 1.0;
  coreG.add(top);
  // Left leg
  const leftLeg = new THREE.Mesh(new THREE.BoxGeometry(0.35, 1.7, 0.8), darkSteel.clone());
  leftLeg.position.set(-1.2, 0, 0);
  coreG.add(leftLeg);
  // Right leg
  const rightLeg = new THREE.Mesh(new THREE.BoxGeometry(0.35, 1.7, 0.8), darkSteel.clone());
  rightLeg.position.set(1.2, 0, 0);
  coreG.add(rightLeg);
  // Center leg
  const centerLeg = new THREE.Mesh(new THREE.BoxGeometry(0.35, 1.7, 0.8), darkSteel.clone());
  centerLeg.position.set(0, 0, 0);
  coreG.add(centerLeg);
  group.add(coreG);
  parts.push({ name: 'Iron Core', description: 'E-I shaped laminated silicon steel core. Provides low-reluctance path for magnetic flux. Laminations reduce eddy current losses.', material: 'Silicon Steel Laminations', function: 'Magnetic flux path between coils', assemblyOrder: 1, connections: ['Primary Coil', 'Secondary Coil', 'Laminations'], failureEffect: 'Core saturation, overheating, reduced efficiency', cascadeFailures: ['Primary Coil', 'Secondary Coil'], originalPosition:{x:0,y:0,z:0}, explodedPosition:{x:0,y:0,z:0} });

  // 2. Primary Coil
  const priG = new THREE.Group();
  const priCoil = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 1.4, 24), wireCoil.clone());
  priCoil.position.set(-0.6, 0, 0);
  priG.add(priCoil);
  // Wire wrapping visual
  for (let i = 0; i < 10; i++) {
    const wrap = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.015, 8, 24), copper.clone());
    wrap.position.set(-0.6, -0.6 + i * 0.14, 0);
    wrap.rotation.x = Math.PI / 2;
    priG.add(wrap);
  }
  group.add(priG);
  parts.push({ name: 'Primary Coil', description: 'Input winding connected to AC source. Number of turns determines voltage ratio (N₁/N₂ = V₁/V₂). Enameled copper wire.', material: 'Enameled Copper Wire', function: 'Accept input AC voltage', assemblyOrder: 3, connections: ['Iron Core', 'Primary Terminals', 'Insulation'], failureEffect: 'Open circuit: no output. Short circuit: fire risk, core saturation', cascadeFailures: ['Iron Core', 'Secondary Coil'], originalPosition:{x:0,y:0,z:0}, explodedPosition:{x:-3,y:0,z:0} });

  // 3. Secondary Coil
  const secG = new THREE.Group();
  const secCoil = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 1.4, 24), tinted(wireCoil, 0xbb6622));
  secCoil.position.set(0.6, 0, 0);
  secG.add(secCoil);
  for (let i = 0; i < 8; i++) {
    const wrap = new THREE.Mesh(new THREE.TorusGeometry(0.47, 0.018, 8, 24), tinted(copper, 0xdd8844));
    wrap.position.set(0.6, -0.5 + i * 0.15, 0);
    wrap.rotation.x = Math.PI / 2;
    secG.add(wrap);
  }
  group.add(secG);
  parts.push({ name: 'Secondary Coil', description: 'Output winding delivering transformed voltage. Fewer turns = step-down, more turns = step-up transformer.', material: 'Enameled Copper Wire', function: 'Deliver transformed output voltage', assemblyOrder: 4, connections: ['Iron Core', 'Secondary Terminals', 'Insulation'], failureEffect: 'No output voltage to load', cascadeFailures: [], originalPosition:{x:0,y:0,z:0}, explodedPosition:{x:3,y:0,z:0} });

  // 4. Insulation
  const insG = new THREE.Group();
  const insL = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 1.5, 24, 1, true), insulation.clone());
  insL.material.transparent = true; insL.material.opacity = 0.5;
  insL.position.set(-0.6, 0, 0);
  insG.add(insL);
  const insR = new THREE.Mesh(new THREE.CylinderGeometry(0.51, 0.51, 1.5, 24, 1, true), insulation.clone());
  insR.material.transparent = true; insR.material.opacity = 0.5;
  insR.position.set(0.6, 0, 0);
  insG.add(insR);
  group.add(insG);
  parts.push({ name: 'Insulation', description: 'Dielectric barriers between windings and core. Kraft paper, varnish, or Nomex rated for operating temperature class.', material: 'Kraft Paper / Nomex', function: 'Prevent short circuits between windings and core', assemblyOrder: 2, connections: ['Primary Coil', 'Secondary Coil', 'Iron Core'], failureEffect: 'Insulation breakdown → short circuit → fire', cascadeFailures: ['Primary Coil', 'Secondary Coil'], originalPosition:{x:0,y:0,z:0}, explodedPosition:{x:0,y:0,z:3} });

  // 5. Primary Terminals
  const priTermG = new THREE.Group();
  const priBox = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.3, 0.3), plastic.clone());
  priBox.position.set(-1.5, 1.3, 0);
  priTermG.add(priBox);
  for (let z of [-0.08, 0.08]) {
    const t = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.2, 8), brass.clone());
    t.position.set(-1.5, 1.55, z);
    priTermG.add(t);
  }
  group.add(priTermG);
  parts.push({ name: 'Primary Terminals', description: 'Input connection points for AC supply. Typically marked H1, H2 for high-voltage side.', material: 'Brass', function: 'Connect input power supply', assemblyOrder: 7, connections: ['Primary Coil'], failureEffect: 'Loose connection causes arcing, heating', cascadeFailures: ['Primary Coil'], originalPosition:{x:0,y:0,z:0}, explodedPosition:{x:-4,y:2,z:0} });

  // 6. Secondary Terminals
  const secTermG = new THREE.Group();
  const secBox = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.3, 0.3), plastic.clone());
  secBox.position.set(1.5, 1.3, 0);
  secTermG.add(secBox);
  for (let z of [-0.08, 0.08]) {
    const t = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.2, 8), brass.clone());
    t.position.set(1.5, 1.55, z);
    secTermG.add(t);
  }
  group.add(secTermG);
  parts.push({ name: 'Secondary Terminals', description: 'Output connection points for load. Marked X1, X2 for low-voltage side.', material: 'Brass', function: 'Connect output to load', assemblyOrder: 8, connections: ['Secondary Coil'], failureEffect: 'Cannot deliver power to load', cascadeFailures: [], originalPosition:{x:0,y:0,z:0}, explodedPosition:{x:4,y:2,z:0} });

  // 7. Mounting Base
  const baseG = new THREE.Group();
  const base = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.15, 1.2), steel.clone());
  base.position.y = -1.3;
  baseG.add(base);
  for (let x of [-1.5, 1.5]) {
    for (let z of [-0.4, 0.4]) {
      const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.08, 6), chrome.clone());
      bolt.position.set(x, -1.18, z);
      baseG.add(bolt);
    }
  }
  group.add(baseG);
  parts.push({ name: 'Mounting Base', description: 'Steel base plate for securing transformer to surface. Includes vibration dampening feet.', material: 'Steel', function: 'Structural mounting', assemblyOrder: 5, connections: ['Iron Core'], failureEffect: 'Vibration, physical instability', cascadeFailures: [], originalPosition:{x:0,y:0,z:0}, explodedPosition:{x:0,y:-3,z:0} });

  // 8. Lamination Layers (visible detail)
  const lamG = new THREE.Group();
  for (let i = 0; i < 8; i++) {
    const lam = new THREE.Mesh(new THREE.BoxGeometry(2.95, 0.01, 0.78), tinted(darkSteel, 0x556677));
    lam.position.set(0, -0.95 + i * 0.28, 0);
    lamG.add(lam);
  }
  group.add(lamG);
  parts.push({ name: 'Lamination Layers', description: 'Thin silicon steel sheets (0.35mm typical) with insulating coating. Stack direction alternates to break eddy current paths.', material: 'Grain-Oriented Silicon Steel', function: 'Reduce eddy current and hysteresis losses', assemblyOrder: 6, connections: ['Iron Core'], failureEffect: 'Increased core losses, overheating, buzzing', cascadeFailures: ['Iron Core'], originalPosition:{x:0,y:0,z:0}, explodedPosition:{x:0,y:0,z:-3} });

  const quizQuestions = [
    { question: 'The voltage ratio of a transformer depends on:', options: ['Wire thickness', 'Turns ratio N₁/N₂', 'Core color', 'Terminal material'], correct: 1, explanation: 'V₁/V₂ = N₁/N₂. The voltage ratio is directly proportional to the turns ratio.', difficulty: 'basic' },
    { question: 'Why is the core made of laminations?', options: ['To save iron', 'To reduce eddy current losses', 'For appearance', 'To increase flux'], correct: 1, explanation: 'Laminations interrupt eddy current paths, reducing I²R losses that would cause excessive heating.', difficulty: 'advanced' },
    { question: 'A transformer with 100 primary turns and 10 secondary turns is a:', options: ['Step-up', 'Step-down', 'Isolation', 'Auto-transformer'], correct: 1, explanation: 'N₁ > N₂ means V₂ < V₁, making it a step-down transformer (ratio 10:1).', difficulty: 'basic' },
    { question: 'Transformers work on the principle of:', options: ['Electrostatics', 'Mutual electromagnetic induction', 'Thermoelectric effect', 'Piezoelectricity'], correct: 1, explanation: 'Transformers operate by mutual induction — changing current in primary creates changing flux that induces voltage in secondary.', difficulty: 'basic' },
    { question: 'At no-load, a transformer primarily draws:', options: ['Full rated current', 'Magnetizing current (small)', 'Zero current', 'DC current'], correct: 1, explanation: 'At no-load, the primary draws a small magnetizing current to establish core flux, typically 2-5% of rated current.', difficulty: 'expert' },
    { question: 'The efficiency of a transformer is maximum when:', options: ['Load is maximum', 'Core loss equals copper loss', 'Core loss is zero', 'Temperature is lowest'], correct: 1, explanation: 'Maximum efficiency occurs when variable copper losses (I²R) equal constant core losses (eddy + hysteresis).', difficulty: 'expert' },
  ];

  return {
    group, parts, description: 'An electrical transformer converting AC voltage levels via electromagnetic induction between coupled coils on a shared laminated iron core.', quizQuestions,
    animate(time, speed, meshes) {
      const t = time * speed;
      // Glow on primary coil
      if (meshes[1]) {
        meshes[1].group.children.forEach(c => {
          if (c.isMesh && c.material.emissive) {
            c.material.emissive.set(0xcc7733);
            c.material.emissiveIntensity = 0.2 + Math.sin(t * 4) * 0.15;
          }
        });
      }
      // Glow on secondary coil (phase shifted)
      if (meshes[2]) {
        meshes[2].group.children.forEach(c => {
          if (c.isMesh && c.material.emissive) {
            c.material.emissive.set(0xdd8844);
            c.material.emissiveIntensity = 0.2 + Math.sin(t * 4 + 1) * 0.15;
          }
        });
      }
    }
  };
}
