// ═══════════════════════════════════════════════════════════════════
// Lead-Acid Battery
// ═══════════════════════════════════════════════════════════════════
import { plastic, darkSteel, brass, lead, whitePlastic, electrolyte, steel, tinted } from '../utils/materials.js';

export function createBattery(THREE) {
  const group = new THREE.Group();
  const parts = [];

  // 1. Battery Casing
  const caseG = new THREE.Group();
  // Main box (open top for visibility)
  const front = new THREE.Mesh(new THREE.BoxGeometry(2.5, 1.5, 0.06), tinted(plastic, 0x1a1a2a));
  front.position.set(0, 0, 0.7);
  caseG.add(front);
  const back = new THREE.Mesh(new THREE.BoxGeometry(2.5, 1.5, 0.06), tinted(plastic, 0x1a1a2a));
  back.position.set(0, 0, -0.7);
  caseG.add(back);
  const left = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.5, 1.46), tinted(plastic, 0x1a1a2a));
  left.position.set(-1.25, 0, 0);
  caseG.add(left);
  const right = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.5, 1.46), tinted(plastic, 0x1a1a2a));
  right.position.set(1.25, 0, 0);
  caseG.add(right);
  const bottom = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.06, 1.46), tinted(plastic, 0x1a1a2a));
  bottom.position.y = -0.75;
  caseG.add(bottom);
  // Top lid
  const lid = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.06, 1.46), tinted(plastic, 0x222233));
  lid.position.y = 0.78;
  caseG.add(lid);
  group.add(caseG);
  parts.push({ name: 'Battery Casing', description: 'Polypropylene container resistant to acid, heat, and vibration. Houses cells and electrolyte. Sealed to prevent spills.', material: 'Polypropylene (PP)', function: 'Contain cells and electrolyte', assemblyOrder: 1, connections: ['Positive Terminal', 'Negative Terminal', 'Vent Caps'], failureEffect: 'Acid leak — corrosion hazard, environmental damage', cascadeFailures: ['Electrolyte'], originalPosition:{x:0,y:0,z:0}, explodedPosition:{x:0,y:0,z:0} });

  // 2. Positive Terminal
  const posG = new THREE.Group();
  const posTerm = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.25, 12), brass.clone());
  posTerm.position.set(-0.6, 1.0, 0);
  posG.add(posTerm);
  const posTop = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.12, 0.06, 12), brass.clone());
  posTop.position.set(-0.6, 1.15, 0);
  posG.add(posTop);
  // + symbol
  const hBar = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.03, 0.03), tinted(darkSteel, 0xff3333));
  hBar.position.set(-0.6, 1.2, 0);
  posG.add(hBar);
  const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 0.12), tinted(darkSteel, 0xff3333));
  vBar.position.set(-0.6, 1.2, 0);
  posG.add(vBar);
  group.add(posG);
  parts.push({ name: 'Positive Terminal', description: 'PbO₂ (lead dioxide) terminal post. Marked (+). Larger diameter than negative to prevent reverse connection.', material: 'Lead Alloy + Brass', function: 'Positive electrical connection', assemblyOrder: 8, connections: ['Positive Plates', 'Cell Connectors'], failureEffect: 'No electrical output on positive side', cascadeFailures: [], originalPosition:{x:0,y:0,z:0}, explodedPosition:{x:-1.5,y:2,z:0} });

  // 3. Negative Terminal
  const negG = new THREE.Group();
  const negTerm = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.22, 12), lead.clone());
  negTerm.position.set(0.6, 1.0, 0);
  negG.add(negTerm);
  const negTop = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.1, 0.06, 12), lead.clone());
  negTop.position.set(0.6, 1.13, 0);
  negG.add(negTop);
  // − symbol
  const minusBar = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.03, 0.03), tinted(darkSteel, 0x3333ff));
  minusBar.position.set(0.6, 1.18, 0);
  negG.add(minusBar);
  group.add(negG);
  parts.push({ name: 'Negative Terminal', description: 'Pure lead (Pb) terminal post. Marked (−). Slightly smaller diameter than positive.', material: 'Lead Alloy', function: 'Negative electrical connection', assemblyOrder: 9, connections: ['Negative Plates', 'Cell Connectors'], failureEffect: 'No electrical output on negative side', cascadeFailures: [], originalPosition:{x:0,y:0,z:0}, explodedPosition:{x:1.5,y:2,z:0} });

  // 4. Positive Plates
  const posPG = new THREE.Group();
  for (let i = 0; i < 6; i++) {
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.04, 1.1, 1.0), tinted(lead, 0x554433));
    plate.position.set(-0.9 + i * 0.18 * 2, -0.05, 0);
    posPG.add(plate);
    // Grid pattern
    const tab = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.12, 0.06), lead.clone());
    tab.position.set(-0.9 + i * 0.18 * 2, 0.6, 0);
    posPG.add(tab);
  }
  group.add(posPG);
  parts.push({ name: 'Positive Plates', description: 'Lead grid pasted with PbO₂ (lead dioxide). Active material undergoes reduction during discharge: PbO₂ + 4H⁺ + 2e⁻ → PbSO₄ + 2H₂O', material: 'Lead Grid + PbO₂ paste', function: 'Cathode — accept electrons during discharge', assemblyOrder: 2, connections: ['Positive Terminal', 'Separators', 'Electrolyte'], failureEffect: 'Reduced capacity, sulfation, cell failure', cascadeFailures: ['Cell Connectors', 'Electrolyte'], originalPosition:{x:0,y:0,z:0}, explodedPosition:{x:-2,y:0,z:0} });

  // 5. Negative Plates
  const negPG = new THREE.Group();
  for (let i = 0; i < 6; i++) {
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.04, 1.1, 1.0), tinted(lead, 0x778899));
    plate.position.set(-0.72 + i * 0.18 * 2, -0.05, 0);
    negPG.add(plate);
    const tab = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.12, 0.06), tinted(lead, 0x889999));
    tab.position.set(-0.72 + i * 0.18 * 2, 0.6, 0);
    negPG.add(tab);
  }
  group.add(negPG);
  parts.push({ name: 'Negative Plates', description: 'Lead grid with spongy lead (Pb) paste. Oxidized during discharge: Pb → PbSO₄ + 2e⁻', material: 'Lead Grid + Spongy Pb', function: 'Anode — release electrons during discharge', assemblyOrder: 3, connections: ['Negative Terminal', 'Separators', 'Electrolyte'], failureEffect: 'Reduced capacity, sulfation', cascadeFailures: ['Cell Connectors'], originalPosition:{x:0,y:0,z:0}, explodedPosition:{x:2,y:0,z:0} });

  // 6. Separators
  const sepG = new THREE.Group();
  for (let i = 0; i < 11; i++) {
    const sep = new THREE.Mesh(new THREE.BoxGeometry(0.015, 1.05, 0.95), whitePlastic.clone());
    sep.material.transparent = true; sep.material.opacity = 0.5;
    sep.position.set(-0.81 + i * 0.18, -0.05, 0);
    sepG.add(sep);
  }
  group.add(sepG);
  parts.push({ name: 'Separators', description: 'Microporous polyethylene sheets between plates. Prevent short circuits while allowing ion flow (H⁺, SO₄²⁻).', material: 'Microporous Polyethylene', function: 'Prevent plate contact while allowing ion migration', assemblyOrder: 4, connections: ['Positive Plates', 'Negative Plates'], failureEffect: 'Internal short circuit → rapid self-discharge, fire risk', cascadeFailures: ['Positive Plates', 'Negative Plates', 'Electrolyte'], originalPosition:{x:0,y:0,z:0}, explodedPosition:{x:0,y:0,z:3} });

  // 7. Electrolyte
  const elyteG = new THREE.Group();
  const elyte = new THREE.Mesh(new THREE.BoxGeometry(2.3, 1.0, 1.2), electrolyte.clone());
  elyte.position.y = -0.15;
  elyteG.add(elyte);
  group.add(elyteG);
  parts.push({ name: 'Electrolyte', description: 'Dilute sulfuric acid (H₂SO₄, ~37% concentration). Provides ions for electrochemical reactions. Specific gravity indicates charge state.', material: 'H₂SO₄ + H₂O (37%)', function: 'Ion transport medium for electrochemical reactions', assemblyOrder: 5, connections: ['Positive Plates', 'Negative Plates', 'Battery Casing'], failureEffect: 'No electrochemical reaction — dead battery', cascadeFailures: ['Positive Plates', 'Negative Plates'], originalPosition:{x:0,y:0,z:0}, explodedPosition:{x:0,y:-3,z:0} });

  // 8. Cell Connectors
  const connG = new THREE.Group();
  for (let i = 0; i < 5; i++) {
    const conn = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.06, 0.08), lead.clone());
    conn.position.set(-0.8 + i * 0.4, 0.72, 0);
    connG.add(conn);
  }
  group.add(connG);
  parts.push({ name: 'Cell Connectors', description: 'Lead bars connecting cells in series. Each cell provides ~2.1V, six cells in series = ~12.6V fully charged.', material: 'Cast Lead', function: 'Connect cells in series for 12V output', assemblyOrder: 6, connections: ['Positive Plates', 'Negative Plates', 'Positive Terminal', 'Negative Terminal'], failureEffect: 'Open cell — battery voltage drops, one cell dead', cascadeFailures: ['Positive Terminal', 'Negative Terminal'], originalPosition:{x:0,y:0,z:0}, explodedPosition:{x:0,y:3,z:0} });

  // 9. Vent Caps
  const ventG = new THREE.Group();
  for (let i = 0; i < 6; i++) {
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.1, 8), tinted(plastic, 0x333344));
    cap.position.set(-1.0 + i * 0.4, 0.88, 0);
    ventG.add(cap);
  }
  group.add(ventG);
  parts.push({ name: 'Vent Caps', description: 'Removable caps for adding distilled water. Include flame arrestors to prevent external ignition of hydrogen gas.', material: 'Polypropylene', function: 'Allow gas escape, prevent explosion', assemblyOrder: 7, connections: ['Battery Casing'], failureEffect: 'Pressure buildup — risk of battery explosion from H₂ gas', cascadeFailures: ['Battery Casing'], originalPosition:{x:0,y:0,z:0}, explodedPosition:{x:0,y:3,z:1} });

  const quizQuestions = [
    { question: 'A fully charged 12V lead-acid battery actually measures:', options: ['12.0V', '12.6V', '14.4V', '11.5V'], correct: 1, explanation: 'Each cell produces ~2.1V when fully charged. 6 cells × 2.1V = 12.6V.', difficulty: 'basic' },
    { question: 'The electrolyte in a lead-acid battery is:', options: ['Sodium chloride', 'Dilute sulfuric acid (H₂SO₄)', 'Hydrochloric acid', 'Pure water'], correct: 1, explanation: 'Lead-acid batteries use dilute sulfuric acid as the electrolyte for ion transport in the redox reactions.', difficulty: 'basic' },
    { question: 'Sulfation occurs when:', options: ['Battery overcharges', 'Lead sulfate crystals harden on plates after prolonged discharge', 'Electrolyte overflows', 'Terminals corrode'], correct: 1, explanation: 'When left discharged, soft PbSO₄ crystallizes into hard, irreversible crystals that reduce plate surface area and capacity.', difficulty: 'advanced' },
    { question: 'Specific gravity of electrolyte indicates:', options: ['Temperature', 'State of charge', 'Battery age', 'Terminal condition'], correct: 1, explanation: 'Higher SG (~1.265) = fully charged. Lower SG (~1.12) = discharged, because H₂SO₄ is consumed in the reaction.', difficulty: 'advanced' },
    { question: 'Why do lead-acid batteries produce hydrogen gas?', options: ['Chemical leak', 'Electrolysis of water during overcharging', 'Acid decomposition', 'Lead reaction'], correct: 1, explanation: 'During overcharging, excess current electrolyzes water into H₂ and O₂. Hydrogen is explosive — hence vent caps with flame arrestors.', difficulty: 'expert' },
    { question: 'The Peukert effect describes:', options: ['Temperature sensitivity', 'Capacity decreases at higher discharge rates', 'Voltage drop under load', 'Self-discharge rate'], correct: 1, explanation: 'Peukert\'s law: at higher discharge currents, the effective capacity is reduced. C = I^k × t, where k > 1.', difficulty: 'expert' },
  ];

  return {
    group, parts, description: 'A 12V lead-acid battery with 6 cells in series. Uses lead dioxide (PbO₂) and spongy lead (Pb) plates in sulfuric acid electrolyte for reversible electrochemical energy storage.', quizQuestions,
    animate(time, speed, meshes) {
      const t = time * speed;
      // Terminal glow
      if (meshes[1]) {
        meshes[1].group.children.forEach(c => {
          if (c.isMesh && c.material.emissive) {
            c.material.emissive.set(0xffaa00);
            c.material.emissiveIntensity = 0.1 + Math.sin(t * 2) * 0.08;
          }
        });
      }
      // Electrolyte shimmer
      if (meshes[6]) {
        meshes[6].group.children.forEach(c => {
          if (c.isMesh) {
            c.material.opacity = 0.35 + Math.sin(t * 3) * 0.05;
          }
        });
      }
    }
  };
}
