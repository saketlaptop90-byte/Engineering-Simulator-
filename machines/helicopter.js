// ═══════════════════════════════════════════════════════════════════
// Helicopter — Rotary-Wing Aircraft
// ═══════════════════════════════════════════════════════════════════
import { steel, aluminum, darkSteel, chrome, glass, rubber, titanium, carbonFiber, plastic, brass, copper, tinted } from '../utils/materials.js';

export function createHelicopter(THREE) {
  const group = new THREE.Group();
  const parts = [];

  // ─── 1. Main Rotor — 4-blade rotor with variable pitch ───
  const mainRotorG = new THREE.Group();
  // Rotor hub — central disc with grips
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.15, 24), darkSteel.clone());
  mainRotorG.add(hub);
  const hubCap = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 12), chrome.clone());
  hubCap.scale.set(1, 0.5, 1);
  hubCap.position.y = 0.1;
  mainRotorG.add(hubCap);
  // Four blades with airfoil shape
  for (let i = 0; i < 4; i++) {
    const bladeGroup = new THREE.Group();
    // Main blade body — elongated flat shape
    const blade = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.04, 0.22), tinted(carbonFiber, 0x2a2a35));
    blade.position.x = 2.1;
    bladeGroup.add(blade);
    // Leading edge strip — heavier material for balance
    const leadingEdge = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.02, 0.03), titanium.clone());
    leadingEdge.position.set(2.1, 0, -0.12);
    bladeGroup.add(leadingEdge);
    // Blade tip weight
    const tipWeight = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.06, 0.24), tinted(steel, 0x556677));
    tipWeight.position.set(4.05, 0, 0);
    bladeGroup.add(tipWeight);
    // Blade grip / pitch bearing
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.28, 12), steel.clone());
    grip.rotation.z = Math.PI / 2;
    grip.position.x = 0.2;
    bladeGroup.add(grip);
    // Pitch horn link
    const pitchHorn = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.18, 0.04), steel.clone());
    pitchHorn.position.set(0.15, -0.12, 0.1);
    bladeGroup.add(pitchHorn);
    bladeGroup.rotation.y = (i / 4) * Math.PI * 2;
    mainRotorG.add(bladeGroup);
  }
  mainRotorG.position.set(0, 2.8, 0);
  group.add(mainRotorG);
  parts.push({
    name: 'Main Rotor',
    description: 'Four-blade fully articulated rotor system with variable pitch capability. Each blade can independently change pitch angle for cyclic and collective control. Carbon fiber composite blades with titanium leading edge strips and tip weights for proper centrifugal distribution.',
    material: 'Carbon Fiber / Titanium',
    function: 'Generate lift and thrust by spinning airfoils; pitch variation provides directional control',
    assemblyOrder: 9,
    connections: ['Rotor Mast', 'Swashplate', 'Transmission'],
    failureEffect: 'Total loss of lift — catastrophic uncontrolled descent',
    cascadeFailures: ['Swashplate', 'Rotor Mast'],
    originalPosition: { x: 0, y: 2.8, z: 0 },
    explodedPosition: { x: 0, y: 6, z: 0 }
  });

  // ─── 2. Tail Rotor — Anti-torque rotor ───
  const tailRotorG = new THREE.Group();
  // Tail rotor gearbox housing
  const trGearbox = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.25, 0.15), darkSteel.clone());
  tailRotorG.add(trGearbox);
  // Tail rotor hub
  const trHub = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.1, 16), steel.clone());
  trHub.rotation.x = Math.PI / 2;
  trHub.position.z = -0.12;
  tailRotorG.add(trHub);
  // Two tail rotor blades
  for (let i = 0; i < 2; i++) {
    const trBladeG = new THREE.Group();
    const trBlade = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.03, 1.1), tinted(carbonFiber, 0x333340));
    trBlade.position.z = -0.12;
    trBladeG.add(trBlade);
    const trTip = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.04, 0.08), tinted(steel, 0x667788));
    trTip.position.set(0, 0, i === 0 ? 0.43 : -0.67);
    trBladeG.add(trTip);
    trBladeG.rotation.z = i * Math.PI;
    trBladeG.position.z = -0.12;
    tailRotorG.add(trBladeG);
  }
  // Guard ring
  const guardCurve = new THREE.Mesh(new THREE.TorusGeometry(0.65, 0.02, 8, 32), darkSteel.clone());
  guardCurve.position.z = -0.12;
  tailRotorG.add(guardCurve);
  tailRotorG.position.set(0, 0.6, -5.2);
  tailRotorG.rotation.y = Math.PI / 2;
  group.add(tailRotorG);
  parts.push({
    name: 'Tail Rotor',
    description: 'Anti-torque rotor mounted at the end of the tail boom. Counteracts the reactive torque from the main rotor, providing yaw control via pilot pedals that change tail rotor blade pitch.',
    material: 'Carbon Fiber / Steel',
    function: 'Counteract main rotor torque; provide yaw (heading) control',
    assemblyOrder: 10,
    connections: ['Tail Boom', 'Transmission'],
    failureEffect: 'Loss of yaw control — uncontrolled spin around main rotor axis',
    cascadeFailures: ['Tail Boom'],
    originalPosition: { x: 0, y: 0.6, z: -5.2 },
    explodedPosition: { x: 0, y: 0.6, z: -8 }
  });

  // ─── 3. Fuselage — Main body with windows ───
  const fuselageG = new THREE.Group();
  // Main body — rounded rectangular shape
  const bodyMain = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.4, 3.0), tinted(aluminum, 0x88929e));
  bodyMain.position.set(0, 0.3, 0);
  fuselageG.add(bodyMain);
  // Rounded top fairing
  const topFairing = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.8, 3.0, 16), tinted(aluminum, 0x8a949f));
  topFairing.rotation.x = Math.PI / 2;
  topFairing.position.set(0, 1.1, 0);
  topFairing.scale.set(1.1, 1, 1);
  fuselageG.add(topFairing);
  // Belly curve
  const belly = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.75, 2.8, 16), tinted(aluminum, 0x7e8890));
  belly.rotation.x = Math.PI / 2;
  belly.position.set(0, -0.35, 0);
  belly.scale.set(1.2, 1, 0.5);
  fuselageG.add(belly);
  // Nose taper
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.7, 1.2, 16), tinted(aluminum, 0x8a949f));
  nose.rotation.x = -Math.PI / 2;
  nose.position.set(0, 0.5, 2.0);
  nose.scale.set(1.1, 1, 0.9);
  fuselageG.add(nose);
  // Side windows — left and right
  for (let side = -1; side <= 1; side += 2) {
    for (let w = 0; w < 3; w++) {
      const win = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.35, 0.45), glass.clone());
      win.position.set(side * 0.82, 0.65, -0.5 + w * 0.6);
      fuselageG.add(win);
    }
  }
  // Tail transition fairing
  const tailTrans = new THREE.Mesh(new THREE.ConeGeometry(0.6, 1.5, 12), tinted(aluminum, 0x8a949f));
  tailTrans.rotation.x = Math.PI / 2;
  tailTrans.position.set(0, 0.5, -2.0);
  tailTrans.scale.set(1, 1, 0.85);
  fuselageG.add(tailTrans);
  group.add(fuselageG);
  parts.push({
    name: 'Fuselage',
    description: 'Semi-monocoque aluminum alloy fuselage providing structural enclosure for passengers, cargo, and mechanical systems. Features aerodynamic shaping for reduced drag and multiple window panels for visibility.',
    material: 'Aluminum Alloy',
    function: 'Structural body housing crew, passengers, engine, and avionics',
    assemblyOrder: 1,
    connections: ['Engine', 'Cockpit', 'Tail Boom', 'Skid Landing Gear', 'Transmission'],
    failureEffect: 'Structural failure — airframe disintegration in flight',
    cascadeFailures: ['Tail Boom', 'Engine', 'Skid Landing Gear'],
    originalPosition: { x: 0, y: 0, z: 0 },
    explodedPosition: { x: 0, y: 0, z: 0 }
  });

  // ─── 4. Engine — Turboshaft engine ───
  const engineG = new THREE.Group();
  // Compressor section — front intake cone
  const intakeCone = new THREE.Mesh(new THREE.ConeGeometry(0.25, 0.3, 16), chrome.clone());
  intakeCone.rotation.x = Math.PI / 2;
  intakeCone.position.set(0, 0, 0.55);
  engineG.add(intakeCone);
  // Compressor housing — cylindrical
  const compressor = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.28, 0.5, 20), tinted(titanium, 0x6a7580));
  compressor.rotation.x = Math.PI / 2;
  compressor.position.set(0, 0, 0.3);
  engineG.add(compressor);
  // Combustion chamber — wider section
  const combustion = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.5, 20), tinted(darkSteel, 0x4a4f58));
  combustion.rotation.x = Math.PI / 2;
  combustion.position.set(0, 0, 0);
  engineG.add(combustion);
  // Flame tubes visible through ports
  for (let i = 0; i < 6; i++) {
    const port = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.04, 8), tinted(brass, 0xcc8833));
    const a = (i / 6) * Math.PI * 2;
    port.position.set(Math.cos(a) * 0.38, Math.sin(a) * 0.38, 0);
    engineG.add(port);
  }
  // Turbine section
  const turbine = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.32, 0.4, 20), tinted(titanium, 0x707a84));
  turbine.rotation.x = Math.PI / 2;
  turbine.position.set(0, 0, -0.3);
  engineG.add(turbine);
  // Exhaust nozzle
  const exhaust = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.22, 0.3, 16), darkSteel.clone());
  exhaust.rotation.x = Math.PI / 2;
  exhaust.position.set(0, 0, -0.55);
  engineG.add(exhaust);
  // Power output shaft
  const powerShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.7, 12), chrome.clone());
  powerShaft.position.set(0, 0.35, 0);
  engineG.add(powerShaft);
  // Engine mounting brackets
  for (let side = -1; side <= 1; side += 2) {
    const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.12, 0.5), steel.clone());
    bracket.position.set(side * 0.42, 0.15, 0);
    engineG.add(bracket);
  }
  engineG.position.set(0, 1.5, -0.5);
  group.add(engineG);
  parts.push({
    name: 'Engine',
    description: 'Turboshaft gas turbine engine. Ingests air through compressor stages, mixes with fuel in combustion chamber, expands through turbine stages. Unlike turbojets, nearly all energy drives the output shaft rather than producing thrust.',
    material: 'Titanium / Nickel Superalloy',
    function: 'Convert fuel chemical energy into shaft power for transmission',
    assemblyOrder: 3,
    connections: ['Transmission', 'Fuselage'],
    failureEffect: 'Loss of power — autorotation required for emergency landing',
    cascadeFailures: ['Transmission', 'Main Rotor'],
    originalPosition: { x: 0, y: 1.5, z: -0.5 },
    explodedPosition: { x: 3, y: 3, z: -0.5 }
  });

  // ─── 5. Transmission — Main gearbox reducing RPM ───
  const transG = new THREE.Group();
  // Main gearbox housing — large tapered case
  const gearCase = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.65, 0.6, 8), tinted(aluminum, 0x99a3ad));
  gearCase.position.y = 0;
  transG.add(gearCase);
  // Top output flange
  const topFlange = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.4, 0.1, 16), steel.clone());
  topFlange.position.y = 0.35;
  transG.add(topFlange);
  // Mounting bolts around flange
  for (let i = 0; i < 8; i++) {
    const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.1, 6), chrome.clone());
    const a = (i / 8) * Math.PI * 2;
    bolt.position.set(Math.cos(a) * 0.37, 0.38, Math.sin(a) * 0.37);
    transG.add(bolt);
  }
  // Oil cooler fins
  for (let i = 0; i < 5; i++) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.04, 0.02), aluminum.clone());
    fin.position.set(0.55, -0.2 + i * 0.1, 0);
    transG.add(fin);
  }
  // Input shaft from engine
  const inputShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.5, 12), chrome.clone());
  inputShaft.rotation.x = Math.PI / 2;
  inputShaft.position.set(0, -0.1, -0.5);
  transG.add(inputShaft);
  // Tail rotor drive shaft output
  const tailDriveOut = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.4, 10), steel.clone());
  tailDriveOut.rotation.x = Math.PI / 2;
  tailDriveOut.position.set(0, 0.15, -0.5);
  transG.add(tailDriveOut);
  transG.position.set(0, 2.0, 0);
  group.add(transG);
  parts.push({
    name: 'Transmission',
    description: 'Epicyclic (planetary) gearbox reducing turboshaft output RPM (~20,000) to main rotor speed (~300 RPM). Also drives tail rotor via bevel gear and accessory systems. Heavily cooled with integrated oil system.',
    material: 'Aluminum Housing / Steel Gears',
    function: 'Reduce engine RPM to rotor speed; distribute power to main and tail rotors',
    assemblyOrder: 4,
    connections: ['Engine', 'Main Rotor', 'Rotor Mast', 'Tail Rotor'],
    failureEffect: 'Loss of rotor drive — immediate autorotation required',
    cascadeFailures: ['Main Rotor', 'Tail Rotor'],
    originalPosition: { x: 0, y: 2.0, z: 0 },
    explodedPosition: { x: 3, y: 4, z: 0 }
  });

  // ─── 6. Swashplate — Tilt mechanism for cyclic/collective control ───
  const swashG = new THREE.Group();
  // Stationary (non-rotating) lower plate
  const stationaryPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.06, 24), tinted(steel, 0x8899aa));
  stationaryPlate.position.y = -0.05;
  swashG.add(stationaryPlate);
  // Rotating upper plate
  const rotatingPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.05, 24), tinted(chrome, 0xc0ccdd));
  rotatingPlate.position.y = 0.05;
  swashG.add(rotatingPlate);
  // Bearing race between plates
  const bearingRace = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.025, 8, 32), brass.clone());
  bearingRace.position.y = 0;
  swashG.add(bearingRace);
  // Servo actuator push rods (3 — for cyclic + collective)
  for (let i = 0; i < 3; i++) {
    const servo = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.45, 8), chrome.clone());
    const angle = (i / 3) * Math.PI * 2;
    servo.position.set(Math.cos(angle) * 0.35, -0.28, Math.sin(angle) * 0.35);
    swashG.add(servo);
    // Servo body
    const servoBody = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.12, 8), darkSteel.clone());
    servoBody.position.set(Math.cos(angle) * 0.35, -0.55, Math.sin(angle) * 0.35);
    swashG.add(servoBody);
  }
  // Pitch control links going up to blades
  for (let i = 0; i < 4; i++) {
    const link = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.35, 8), steel.clone());
    const angle = (i / 4) * Math.PI * 2;
    link.position.set(Math.cos(angle) * 0.32, 0.22, Math.sin(angle) * 0.32);
    swashG.add(link);
  }
  // Scissors link (anti-rotation)
  const scissors1 = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.25, 0.03), steel.clone());
  scissors1.position.set(0.15, 0.15, 0.15);
  scissors1.rotation.z = 0.2;
  swashG.add(scissors1);
  const scissors2 = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.25, 0.03), steel.clone());
  scissors2.position.set(0.15, 0.15, 0.15);
  scissors2.rotation.z = -0.2;
  swashG.add(scissors2);
  swashG.position.set(0, 2.5, 0);
  group.add(swashG);
  parts.push({
    name: 'Swashplate',
    description: 'Two-plate mechanism with a non-rotating lower disc and a rotating upper disc separated by a bearing. Three hydraulic servo actuators tilt the stationary plate; pitch links transfer motion to blade grips. Tilting provides cyclic pitch; raising/lowering provides collective pitch.',
    material: 'Hardened Steel / Chrome / Brass Bearing',
    function: 'Translate pilot cyclic and collective inputs into blade pitch changes',
    assemblyOrder: 7,
    connections: ['Rotor Mast', 'Main Rotor', 'Cockpit'],
    failureEffect: 'Loss of flight control — unable to change rotor pitch',
    cascadeFailures: ['Main Rotor'],
    originalPosition: { x: 0, y: 2.5, z: 0 },
    explodedPosition: { x: -3, y: 5, z: 0 }
  });

  // ─── 7. Tail Boom — Structural beam to tail rotor ───
  const tailBoomG = new THREE.Group();
  // Main boom tube — tapered
  const boomTube = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.3, 3.8, 12), tinted(aluminum, 0x8a949f));
  boomTube.rotation.x = Math.PI / 2;
  boomTube.position.set(0, 0, -1.9);
  tailBoomG.add(boomTube);
  // Internal stiffener ribs
  for (let i = 0; i < 5; i++) {
    const rib = new THREE.Mesh(new THREE.TorusGeometry(0.22 - i * 0.01, 0.015, 6, 16), steel.clone());
    rib.rotation.x = Math.PI / 2;
    rib.position.set(0, 0, -0.5 - i * 0.7);
    tailBoomG.add(rib);
  }
  // Tail drive shaft running inside
  const driveshaft = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 3.6, 10), chrome.clone());
  driveshaft.rotation.x = Math.PI / 2;
  driveshaft.position.set(0, 0.15, -1.9);
  tailBoomG.add(driveshaft);
  // Horizontal stabilizer
  const hStab = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.04, 0.35), tinted(aluminum, 0x8a949f));
  hStab.position.set(0, 0, -3.5);
  tailBoomG.add(hStab);
  // Vertical fin
  const vFin = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.7, 0.45), tinted(aluminum, 0x8a949f));
  vFin.position.set(0, 0.4, -3.6);
  tailBoomG.add(vFin);
  tailBoomG.position.set(0, 0.5, -1.2);
  group.add(tailBoomG);
  parts.push({
    name: 'Tail Boom',
    description: 'Structural aluminum monocoque beam extending from the fuselage aft to the tail rotor. Houses the tail rotor drive shaft and supports the horizontal stabilizer and vertical fin for directional stability.',
    material: 'Aluminum Alloy',
    function: 'Structurally support tail rotor at proper moment arm; carry drive shaft and stabilizers',
    assemblyOrder: 2,
    connections: ['Fuselage', 'Tail Rotor'],
    failureEffect: 'Loss of tail rotor — uncontrolled yaw rotation',
    cascadeFailures: ['Tail Rotor'],
    originalPosition: { x: 0, y: 0.5, z: -1.2 },
    explodedPosition: { x: 0, y: 0.5, z: -5 }
  });

  // ─── 8. Skid Landing Gear — Tubular skids ───
  const skidG = new THREE.Group();
  // Two skid tubes (left and right)
  for (let side = -1; side <= 1; side += 2) {
    // Main skid tube — long horizontal
    const skidTubePath = new THREE.LineCurve3(
      new THREE.Vector3(side * 0.75, 0, 1.0),
      new THREE.Vector3(side * 0.75, 0, -1.0)
    );
    const skidTube = new THREE.Mesh(
      new THREE.TubeGeometry(skidTubePath, 8, 0.04, 8, false),
      tinted(steel, 0x667788)
    );
    skidG.add(skidTube);
    // Forward curved upturn
    const fwdCurve = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.04, 8, 12, Math.PI / 2), tinted(steel, 0x667788));
    fwdCurve.rotation.y = Math.PI / 2;
    fwdCurve.rotation.z = Math.PI;
    fwdCurve.position.set(side * 0.75, 0.25, 1.25);
    skidG.add(fwdCurve);
    // Cross tubes — vertical struts from fuselage to skid
    const fwdStrut = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.7, 8), steel.clone());
    fwdStrut.position.set(side * 0.75, 0.35, 0.5);
    fwdStrut.rotation.z = side * 0.12;
    skidG.add(fwdStrut);
    const aftStrut = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.7, 8), steel.clone());
    aftStrut.position.set(side * 0.75, 0.35, -0.5);
    aftStrut.rotation.z = side * 0.12;
    skidG.add(aftStrut);
    // Cross tubes — horizontal connecting struts top
    const fwdCross = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.3, 8), steel.clone());
    fwdCross.rotation.z = Math.PI / 2;
    fwdCross.position.set(side * 0.6, 0.7, 0.5);
    skidG.add(fwdCross);
    const aftCross = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.3, 8), steel.clone());
    aftCross.rotation.z = Math.PI / 2;
    aftCross.position.set(side * 0.6, 0.7, -0.5);
    skidG.add(aftCross);
    // Rubber skid shoes on bottom
    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.03, 1.8), rubber.clone());
    shoe.position.set(side * 0.75, -0.04, 0);
    skidG.add(shoe);
  }
  skidG.position.set(0, -1.1, 0.2);
  group.add(skidG);
  parts.push({
    name: 'Skid Landing Gear',
    description: 'Fixed tubular steel skid landing gear system. Two parallel skid tubes connected to the fuselage via cross tubes. Simpler and lighter than wheeled gear; absorbs landing loads through elastic bending. Rubber skid shoes protect ground surfaces and reduce wear.',
    material: 'Chrome-Moly Steel Tube / Rubber',
    function: 'Support helicopter on ground; absorb landing impact loads',
    assemblyOrder: 5,
    connections: ['Fuselage'],
    failureEffect: 'Hard landing damage — may collapse on touchdown',
    cascadeFailures: ['Fuselage'],
    originalPosition: { x: 0, y: -1.1, z: 0.2 },
    explodedPosition: { x: 0, y: -4, z: 0.2 }
  });

  // ─── 9. Cockpit — Instrument panel, cyclic, and collective sticks ───
  const cockpitG = new THREE.Group();
  // Windshield — large curved glass panels
  const windshield = new THREE.Mesh(new THREE.SphereGeometry(0.9, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2.5), glass.clone());
  windshield.scale.set(0.9, 0.7, 1.1);
  windshield.position.set(0, 0.5, 0.5);
  cockpitG.add(windshield);
  // Chin bubble
  const chinBubble = new THREE.Mesh(new THREE.SphereGeometry(0.5, 12, 10, 0, Math.PI * 2, Math.PI / 3, Math.PI / 3), glass.clone());
  chinBubble.position.set(0, -0.1, 0.8);
  chinBubble.scale.set(1.2, 0.6, 1);
  cockpitG.add(chinBubble);
  // Instrument panel — dark panel across front
  const panel = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.5, 0.06), tinted(plastic, 0x1a1a22));
  panel.position.set(0, 0.3, 0.6);
  cockpitG.add(panel);
  // Instruments — round gauges on panel
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 4; c++) {
      const gauge = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.03, 16), tinted(plastic, 0x111118));
      gauge.rotation.x = Math.PI / 2;
      gauge.position.set(-0.35 + c * 0.22, 0.2 + r * 0.2, 0.63);
      cockpitG.add(gauge);
      // Glass face
      const gaugeFace = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.005, 16), glass.clone());
      gaugeFace.rotation.x = Math.PI / 2;
      gaugeFace.position.set(-0.35 + c * 0.22, 0.2 + r * 0.2, 0.645);
      cockpitG.add(gaugeFace);
    }
  }
  // Cyclic stick (between pilot's knees)
  const cyclicBase = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.04, 12), darkSteel.clone());
  cyclicBase.position.set(0.15, -0.15, 0.35);
  cockpitG.add(cyclicBase);
  const cyclicStick = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, 0.5, 8), tinted(plastic, 0x222233));
  cyclicStick.position.set(0.15, 0.1, 0.35);
  cockpitG.add(cyclicStick);
  const cyclicGrip = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), rubber.clone());
  cyclicGrip.position.set(0.15, 0.35, 0.35);
  cockpitG.add(cyclicGrip);
  // Collective lever (left side, angled)
  const collectiveBase = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.04, 0.06), darkSteel.clone());
  collectiveBase.position.set(-0.4, -0.15, 0.2);
  cockpitG.add(collectiveBase);
  const collectiveLever = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.5, 8), tinted(plastic, 0x222233));
  collectiveLever.rotation.z = 0.4;
  collectiveLever.position.set(-0.5, 0.05, 0.2);
  cockpitG.add(collectiveLever);
  const collectiveGrip = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.1), rubber.clone());
  collectiveGrip.position.set(-0.6, 0.2, 0.2);
  cockpitG.add(collectiveGrip);
  // Throttle twist grip on collective
  const throttle = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.08, 8), tinted(rubber, 0x222222));
  throttle.rotation.x = Math.PI / 2;
  throttle.position.set(-0.6, 0.2, 0.26);
  cockpitG.add(throttle);
  // Anti-torque pedals
  for (let side = -1; side <= 1; side += 2) {
    const pedal = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.02, 0.12), tinted(aluminum, 0x778899));
    pedal.position.set(side * 0.2, -0.3, 0.7);
    cockpitG.add(pedal);
    const pedalArm = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.3, 6), steel.clone());
    pedalArm.rotation.x = Math.PI / 4;
    pedalArm.position.set(side * 0.2, -0.2, 0.6);
    cockpitG.add(pedalArm);
  }
  // Seats (two side by side)
  for (let side = -1; side <= 1; side += 2) {
    const seatBase = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.06, 0.35), tinted(plastic, 0x333344));
    seatBase.position.set(side * 0.3, -0.15, 0.15);
    cockpitG.add(seatBase);
    const seatBack = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.4, 0.06), tinted(plastic, 0x333344));
    seatBack.position.set(side * 0.3, 0.05, -0.02);
    cockpitG.add(seatBack);
  }
  cockpitG.position.set(0, 0.3, 1.2);
  group.add(cockpitG);
  parts.push({
    name: 'Cockpit',
    description: 'Flight deck with dual pilot stations. Features cyclic stick (between knees — controls tilt direction), collective lever (left side — controls overall blade pitch/altitude), throttle twist grip, and anti-torque pedals (yaw control). Instrument panel displays airspeed, altitude, engine torque, rotor RPM, and artificial horizon.',
    material: 'Aluminum / Glass / Plastic',
    function: 'Pilot interface: translate human inputs into rotor pitch commands',
    assemblyOrder: 6,
    connections: ['Fuselage', 'Swashplate'],
    failureEffect: 'Loss of flight instruments or control linkage — emergency procedures required',
    cascadeFailures: ['Swashplate'],
    originalPosition: { x: 0, y: 0.3, z: 1.2 },
    explodedPosition: { x: 0, y: 0.3, z: 5 }
  });

  // ─── 10. Rotor Mast — Central shaft connecting swashplate to rotor head ───
  const mastG = new THREE.Group();
  // Main mast shaft — thick steel tube
  const mastShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.2, 16), chrome.clone());
  mastShaft.position.y = 0.6;
  mastG.add(mastShaft);
  // Lower bearing housing where mast exits transmission
  const lowerBearing = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.18, 0.15, 16), darkSteel.clone());
  lowerBearing.position.y = 0;
  mastG.add(lowerBearing);
  // Upper bearing / mast head where rotor attaches
  const upperBearing = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.1, 0.1, 16), steel.clone());
  upperBearing.position.y = 1.2;
  mastG.add(upperBearing);
  // Mast nut — large securing nut at top
  const mastNut = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.06, 6), tinted(steel, 0x556677));
  mastNut.position.y = 1.28;
  mastG.add(mastNut);
  // Droop stops — limit blade droop at low RPM
  for (let i = 0; i < 4; i++) {
    const droopStop = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.08, 0.15), darkSteel.clone());
    const angle = (i / 4) * Math.PI * 2;
    droopStop.position.set(Math.cos(angle) * 0.13, 1.15, Math.sin(angle) * 0.13);
    mastG.add(droopStop);
  }
  // Swashplate guide sleeve
  const guideSleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.25, 16), tinted(brass, 0xbb9944));
  guideSleeve.position.y = 0.5;
  mastG.add(guideSleeve);
  mastG.position.set(0, 2.0, 0);
  group.add(mastG);
  parts.push({
    name: 'Rotor Mast',
    description: 'Hardened chrome-moly steel shaft transmitting torque from the transmission to the main rotor head. Supported by upper and lower bearings. The swashplate slides along the mast for collective pitch. Droop stops prevent blade contact with fuselage at low rotor RPM.',
    material: 'Chrome-Moly Steel',
    function: 'Transmit engine torque to rotor; provide axis of rotation and swashplate guide',
    assemblyOrder: 8,
    connections: ['Transmission', 'Swashplate', 'Main Rotor'],
    failureEffect: 'Mast bumping or mast failure — catastrophic in-flight rotor separation',
    cascadeFailures: ['Main Rotor', 'Swashplate'],
    originalPosition: { x: 0, y: 2.0, z: 0 },
    explodedPosition: { x: -3, y: 4, z: 0 }
  });

  // ─── Quiz Questions ───
  const quizQuestions = [
    {
      question: 'Why does a conventional helicopter need a tail rotor?',
      options: [
        'To provide forward thrust',
        'To counteract the torque reaction from the main rotor spinning the fuselage',
        'To generate additional lift at high altitude',
        'To cool the engine exhaust gases'
      ],
      correct: 1,
      explanation: 'Newton\'s Third Law: as the engine spins the main rotor one way, the fuselage tends to spin the opposite way. The tail rotor produces a sideways thrust to counteract this reactive torque and provide yaw control.',
      difficulty: 'basic'
    },
    {
      question: 'What is the difference between collective and cyclic pitch control?',
      options: [
        'Collective changes all blade pitches equally (altitude); cyclic changes pitch differentially around the disc (tilt direction)',
        'Collective controls yaw; cyclic controls altitude',
        'Collective is used only during landing; cyclic only during cruise',
        'There is no difference — they are two names for the same control'
      ],
      correct: 0,
      explanation: 'Collective pitch raises or lowers all blade angles simultaneously, controlling total lift (altitude). Cyclic pitch varies each blade\'s angle once per revolution via the tilting swashplate, tilting the rotor disc and thus the direction of thrust.',
      difficulty: 'basic'
    },
    {
      question: 'What is autorotation and when is it used?',
      options: [
        'An automatic engine restart procedure',
        'A computer-controlled hover mode',
        'Unpowered descent where airflow through the rotor from below drives the blades, allowing a controlled landing after engine failure',
        'A method to spin the tail rotor faster during turns'
      ],
      correct: 2,
      explanation: 'In autorotation, the pilot lowers collective, and upward airflow through the rotor disc (from the descent) drives the blades like a windmill, maintaining rotor RPM. The stored rotational energy is then used in a flare maneuver to cushion the landing.',
      difficulty: 'advanced'
    },
    {
      question: 'What is retreating blade stall and why does it limit a helicopter\'s maximum forward speed?',
      options: [
        'The tail rotor stalls when flying backwards',
        'The blade moving backward relative to flight direction sees lower airspeed and must increase angle of attack until it stalls',
        'Both blades stall simultaneously at high altitude',
        'Engine power is insufficient to spin the rotor at high speed'
      ],
      correct: 1,
      explanation: 'In forward flight, the advancing blade (moving into the wind) sees higher airspeed while the retreating blade (moving with the wind) sees lower airspeed. To balance lift, the retreating blade increases pitch angle until it exceeds the critical angle of attack and stalls, causing vibration, loss of lift, and a rolling tendency.',
      difficulty: 'expert'
    },
    {
      question: 'What is ground effect and how does it benefit a helicopter?',
      options: [
        'The ground absorbs rotor noise, making the helicopter quieter',
        'Reduced induced drag when hovering close to the ground because the surface restricts downwash, requiring less power to hover',
        'The ground heats the air, making it less dense and easier to fly in',
        'Magnetic fields from the ground stabilize the rotor RPM'
      ],
      correct: 1,
      explanation: 'When hovering within approximately one rotor diameter of the ground, the surface restricts the rotor\'s downwash and reduces the induced velocity. This decreases induced drag and requires 10-25% less power to maintain a hover compared to hovering out of ground effect (OGE).',
      difficulty: 'advanced'
    },
    {
      question: 'How do both Bernoulli\'s principle and Newton\'s Third Law explain helicopter rotor lift?',
      options: [
        'Only Bernoulli\'s principle applies; Newton\'s laws are irrelevant to flight',
        'Bernoulli explains lift via pressure differential from airfoil shape; Newton explains it as reaction force from accelerating air downward — both are valid complementary descriptions',
        'Newton\'s Third Law creates lift; Bernoulli\'s principle only creates drag',
        'Bernoulli applies to fixed wings only; Newton applies to rotors only'
      ],
      correct: 1,
      explanation: 'Both explanations are correct and complementary. Bernoulli\'s principle: the curved upper surface creates faster airflow and lower pressure above the blade. Newton\'s Third Law: the blade deflects air downward (downwash), and the equal-and-opposite reaction pushes the blade upward. They are two perspectives on the same physics.',
      difficulty: 'basic'
    }
  ];

  return {
    group,
    parts,
    description: 'A conventional single main rotor helicopter with tail rotor anti-torque system. The turboshaft engine drives the main rotor through an epicyclic transmission. Flight control is achieved through the swashplate mechanism which changes blade pitch cyclically and collectively. Capable of vertical takeoff/landing, hovering, and omnidirectional flight.',
    quizQuestions,
    animate(time, speed, meshes) {
      const t = time * speed;

      // Main rotor — continuous rotation around Y axis
      if (meshes[0]) {
        meshes[0].group.rotation.y = t * 6;
      }

      // Tail rotor — spins much faster, rotates around X axis (mounted sideways)
      if (meshes[1]) {
        // The tail rotor blades inside the group spin fast
        meshes[1].group.children.forEach((child, idx) => {
          // Rotate the blade groups (indices 2, 3 are blade groups)
          if (idx >= 2 && idx <= 3) {
            child.rotation.z = t * 18 + idx * Math.PI;
          }
        });
      }

      // Swashplate — gentle tilting to simulate cyclic input
      if (meshes[5]) {
        meshes[5].group.rotation.x = Math.sin(t * 0.8) * 0.06;
        meshes[5].group.rotation.z = Math.cos(t * 0.6) * 0.05;
        // Slight vertical oscillation simulating collective input
        meshes[5].group.position.y = 2.5 + Math.sin(t * 0.4) * 0.03;
      }

      // Subtle fuselage sway from rotor vibration
      if (meshes[2]) {
        meshes[2].group.rotation.z = Math.sin(t * 4) * 0.003;
        meshes[2].group.rotation.x = Math.sin(t * 3.7) * 0.002;
      }

      // Rotor mast spins with main rotor
      if (meshes[9]) {
        meshes[9].group.rotation.y = t * 6;
      }

      // Engine power shaft slight vibration
      if (meshes[3]) {
        meshes[3].group.children.forEach((child, idx) => {
          if (idx === 7) { // power shaft
            child.rotation.y = t * 20;
          }
        });
      }
    }
  };
}
