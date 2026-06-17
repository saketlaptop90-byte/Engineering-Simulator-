// ═══════════════════════════════════════════════════════════════════
// Phone Charger (SMPS)
// ═══════════════════════════════════════════════════════════════════
import { whitePlastic, greenPCB, copper, brass, darkSteel, plastic, steel, chrome, tinted } from '../utils/materials.js';

export function createCharger(THREE) {
  const group = new THREE.Group();
  const parts = [];

  // 1. Outer Casing
  const caseG = new THREE.Group();
  const caseBody = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.5, 0.7), whitePlastic.clone());
  caseG.add(caseBody);
  // Rounded edges detail
  for (let edge of [{x:-0.6,z:0},{x:0.6,z:0}]) {
    const round = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.7, 16, 1, false, 0, Math.PI), whitePlastic.clone());
    round.rotation.x = Math.PI / 2;
    round.position.set(edge.x, 0, 0);
    caseG.add(round);
  }
  group.add(caseG);
  parts.push({ name: 'Outer Casing', description: 'Fire-retardant polycarbonate shell. Provides electrical insulation and mechanical protection. UL94 V-0 rated.', material: 'Polycarbonate (PC)', function: 'Insulation and protection', assemblyOrder: 9, connections: ['PCB Board', 'USB Connector', 'AC Prongs'], failureEffect: 'Exposed live components — electrocution risk', cascadeFailures: [], originalPosition:{x:0,y:0,z:0}, explodedPosition:{x:0,y:2.5,z:0} });

  // 2. PCB Board
  const pcbG = new THREE.Group();
  const pcb = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.03, 0.55), greenPCB.clone());
  pcbG.add(pcb);
  // Copper traces
  for (let i = 0; i < 5; i++) {
    const trace = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.005, 0.02), copper.clone());
    trace.position.set(-0.05, 0.02, -0.2 + i * 0.1);
    pcbG.add(trace);
  }
  group.add(pcbG);
  parts.push({ name: 'PCB Board', description: 'FR-4 fiberglass circuit board with copper traces. Mounts all electronic components. Double-sided with solder mask.', material: 'FR-4 Fiberglass + Copper', function: 'Mount and interconnect components', assemblyOrder: 1, connections: ['Transformer', 'Rectifier', 'Capacitor', 'Voltage Regulator', 'SMD Components'], failureEffect: 'Cracked board = open circuits, total failure', cascadeFailures: ['Transformer', 'Rectifier', 'Capacitor', 'Voltage Regulator'], originalPosition:{x:0,y:0,z:0}, explodedPosition:{x:0,y:0,z:0} });

  // 3. Transformer
  const xfmrG = new THREE.Group();
  const core = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.3, 0.2), darkSteel.clone());
  core.position.set(-0.2, 0.17, 0);
  xfmrG.add(core);
  const priWind = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.28, 12), copper.clone());
  priWind.position.set(-0.25, 0.17, 0);
  xfmrG.add(priWind);
  const secWind = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.28, 12), tinted(copper, 0xdd9955));
  secWind.position.set(-0.15, 0.17, 0);
  xfmrG.add(secWind);
  group.add(xfmrG);
  parts.push({ name: 'Transformer', description: 'High-frequency ferrite-core transformer. Steps down switched high-frequency AC to low voltage. Much smaller than 50Hz transformers due to high frequency (65-150 kHz).', material: 'Ferrite Core + Copper', function: 'Step down voltage with galvanic isolation', assemblyOrder: 2, connections: ['PCB Board', 'Rectifier'], failureEffect: 'No voltage conversion — charger outputs nothing', cascadeFailures: ['Rectifier', 'Voltage Regulator'], originalPosition:{x:0,y:0,z:0}, explodedPosition:{x:-2,y:1,z:0} });

  // 4. Rectifier Diodes
  const rectG = new THREE.Group();
  for (let i = 0; i < 4; i++) {
    const diode = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.1, 8), tinted(plastic, 0x111122));
    diode.rotation.z = Math.PI / 2;
    diode.position.set(0.1 + i * 0.08, 0.07, 0.1);
    rectG.add(diode);
    // Cathode band
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.015, 8), tinted(plastic, 0x888899));
    band.rotation.z = Math.PI / 2;
    band.position.set(0.13 + i * 0.08, 0.07, 0.1);
    rectG.add(band);
    // Leads
    for (let s of [-0.07, 0.07]) {
      const lead = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.06, 4), steel.clone());
      lead.position.set(0.1 + i * 0.08 + s, 0.035, 0.1);
      rectG.add(lead);
    }
  }
  group.add(rectG);
  parts.push({ name: 'Rectifier Diodes', description: 'Schottky diodes converting AC to pulsating DC. Low forward voltage drop (0.3V vs 0.7V for silicon) improves efficiency.', material: 'Silicon (Schottky)', function: 'Convert AC to DC', assemblyOrder: 4, connections: ['Transformer', 'Capacitor', 'PCB Board'], failureEffect: 'No DC output or half-wave output (ripple)', cascadeFailures: ['Capacitor', 'Voltage Regulator'], originalPosition:{x:0,y:0,z:0}, explodedPosition:{x:1,y:1,z:1} });

  // 5. Filter Capacitor
  const capG = new THREE.Group();
  const capBody = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.3, 12), tinted(plastic, 0x112244));
  capBody.position.set(0.3, 0.17, -0.1);
  capG.add(capBody);
  // Stripe
  const stripe = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.082, 0.05, 12, 1, true), tinted(plastic, 0x888899));
  stripe.position.set(0.3, 0.28, -0.1);
  capG.add(stripe);
  // Leads
  const capL1 = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.08, 4), steel.clone());
  capL1.position.set(0.28, -0.01, -0.1);
  capG.add(capL1);
  const capL2 = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.08, 4), steel.clone());
  capL2.position.set(0.32, -0.01, -0.1);
  capG.add(capL2);
  group.add(capG);
  parts.push({ name: 'Filter Capacitor', description: 'Electrolytic capacitor smoothing pulsating DC into stable DC. Rated for voltage and temperature (e.g., 25V, 105°C).', material: 'Aluminum Electrolytic', function: 'Smooth DC voltage ripple', assemblyOrder: 5, connections: ['Rectifier', 'Voltage Regulator', 'PCB Board'], failureEffect: 'High ripple on output — device charging may fail or be damaged', cascadeFailures: ['Voltage Regulator'], originalPosition:{x:0,y:0,z:0}, explodedPosition:{x:2,y:1,z:-1} });

  // 6. Voltage Regulator IC
  const regG = new THREE.Group();
  const ic = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.04, 0.12), tinted(plastic, 0x050508));
  ic.position.set(0.15, 0.04, -0.15);
  regG.add(ic);
  // Pins
  for (let i = 0; i < 4; i++) {
    const pin = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.02, 0.04), steel.clone());
    pin.position.set(0.1 + i * 0.03, 0.015, -0.15);
    regG.add(pin);
  }
  // Dot marker
  const dot = new THREE.Mesh(new THREE.SphereGeometry(0.01, 6, 4), whitePlastic.clone());
  dot.position.set(0.1, 0.065, -0.19);
  regG.add(dot);
  group.add(regG);
  parts.push({ name: 'Voltage Regulator IC', description: 'PWM controller IC regulating output to exactly 5V/2A (or PD voltages). Monitors output via optocoupler feedback loop.', material: 'Silicon IC', function: 'Regulate output voltage precisely', assemblyOrder: 6, connections: ['PCB Board', 'Capacitor', 'USB Connector'], failureEffect: 'Wrong output voltage — can damage connected device', cascadeFailures: ['USB Connector'], originalPosition:{x:0,y:0,z:0}, explodedPosition:{x:1.5,y:1,z:-2} });

  // 7. USB Connector
  const usbG = new THREE.Group();
  const usbOuter = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.08, 0.35), tinted(steel, 0xccccdd));
  usbOuter.position.set(0.65, 0.04, 0);
  usbG.add(usbOuter);
  const usbInner = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.03, 0.3), tinted(plastic, 0xeeeeee));
  usbInner.position.set(0.65, 0.03, 0);
  usbG.add(usbInner);
  // Contacts
  for (let i = 0; i < 4; i++) {
    const contact = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.005, 0.02), brass.clone());
    contact.position.set(0.65, 0.045, -0.08 + i * 0.06);
    usbG.add(contact);
  }
  group.add(usbG);
  parts.push({ name: 'USB Connector', description: 'USB Type-A or Type-C output port. Provides standardized 5V (or PD negotiated voltage) to connected device.', material: 'Stainless Steel + Brass contacts', function: 'Output power to device', assemblyOrder: 7, connections: ['Voltage Regulator', 'PCB Board'], failureEffect: 'Cannot connect device — no charging', cascadeFailures: [], originalPosition:{x:0,y:0,z:0}, explodedPosition:{x:3,y:0,z:0} });

  // 8. AC Prongs
  const prongsG = new THREE.Group();
  for (let z of [-0.12, 0.12]) {
    const prong = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.03, 0.6), tinted(steel, 0xbbbbcc));
    prong.position.set(-0.65, 0, z);
    prongsG.add(prong);
  }
  group.add(prongsG);
  parts.push({ name: 'AC Prongs', description: 'Metal blades plugging into wall outlet. Conduct 110-240V AC mains to the charger circuit. Polarized for safety.', material: 'Nickel-plated Brass', function: 'Connect to AC mains supply', assemblyOrder: 8, connections: ['PCB Board'], failureEffect: 'No input power — charger doesn\'t work', cascadeFailures: ['Transformer'], originalPosition:{x:0,y:0,z:0}, explodedPosition:{x:-3,y:0,z:0} });

  // 9. SMD Components
  const smdG = new THREE.Group();
  const colors = [0x332211, 0x223311, 0x112233, 0x331122, 0x222211];
  for (let i = 0; i < 8; i++) {
    const smd = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.02, 0.02), tinted(plastic, colors[i % 5]));
    smd.position.set(-0.3 + i * 0.08, 0.03, 0.15 + (i % 2) * 0.08);
    smdG.add(smd);
  }
  // Small ceramic caps
  for (let i = 0; i < 3; i++) {
    const ceramic = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.02, 8), tinted(plastic, 0xddcc88));
    ceramic.position.set(-0.15 + i * 0.15, 0.03, -0.2);
    smdG.add(ceramic);
  }
  group.add(smdG);
  parts.push({ name: 'SMD Components', description: 'Surface-mount resistors, ceramic capacitors, and inductors. Provide filtering, current limiting, and voltage division.', material: 'Various (Ceramic, Carbon Film)', function: 'Signal conditioning and protection', assemblyOrder: 3, connections: ['PCB Board'], failureEffect: 'Circuit malfunction — varies by component', cascadeFailures: [], originalPosition:{x:0,y:0,z:0}, explodedPosition:{x:0,y:-2,z:2} });

  const quizQuestions = [
    { question: 'Why do modern chargers use SMPS instead of linear regulators?', options: ['Cheaper parts', 'Much smaller and more efficient at high power', 'Simpler design', 'Better aesthetics'], correct: 1, explanation: 'SMPS converts at high frequency (65-150 kHz), allowing tiny transformers. Efficiency is 85-95% vs ~50% for linear.', difficulty: 'advanced' },
    { question: 'The transformer in a USB charger operates at:', options: ['50/60 Hz (mains)', '65,000-150,000 Hz', '1 MHz', '1 Hz'], correct: 1, explanation: 'SMPS transformers operate at 65-150 kHz. Higher frequency = smaller core needed for same power.', difficulty: 'advanced' },
    { question: 'What does the rectifier do?', options: ['Increase voltage', 'Convert AC to DC', 'Store energy', 'Regulate voltage'], correct: 1, explanation: 'The rectifier (bridge of 4 diodes) converts alternating current into direct current (pulsating DC).', difficulty: 'basic' },
    { question: 'Schottky diodes are preferred because:', options: ['They\'re cheaper', 'Lower forward voltage drop = less heat = higher efficiency', 'They last longer', 'They\'re blue'], correct: 1, explanation: 'Schottky diodes have ~0.3V drop vs 0.7V for silicon, reducing power loss in the rectifier stage.', difficulty: 'expert' },
    { question: 'USB Power Delivery (PD) can provide up to:', options: ['5V only', '12V only', '100W (up to 20V × 5A)', '1000W'], correct: 2, explanation: 'USB PD 3.0 supports up to 100W (20V × 5A) with voltage negotiation between charger and device.', difficulty: 'basic' },
    { question: 'The filter capacitor\'s main job is to:', options: ['Store energy for days', 'Smooth pulsating DC into steady DC voltage', 'Block AC', 'Protect from lightning'], correct: 1, explanation: 'After rectification, DC has ripple. The capacitor charges during peaks and discharges during valleys, smoothing the output.', difficulty: 'basic' },
  ];

  return {
    group, parts, description: 'A switch-mode power supply (SMPS) phone charger converting 110-240V AC to regulated 5V DC via high-frequency switching, transformer isolation, and voltage regulation.', quizQuestions,
    animate(time, speed, meshes) {
      const t = time * speed;
      // PCB trace glow — simulating current flow
      if (meshes[1]) {
        meshes[1].group.children.forEach((c, i) => {
          if (c.isMesh && c.material.emissive && i > 0) {
            c.material.emissive.set(0x00ff44);
            c.material.emissiveIntensity = 0.2 + Math.sin(t * 6 + i) * 0.2;
          }
        });
      }
    }
  };
}
