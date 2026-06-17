// ═══════════════════════════════════════════════════════════════════
// Air Conditioner (Split System)
// ═══════════════════════════════════════════════════════════════════
import { steel, darkSteel, aluminum, copper, brass, plastic, whitePlastic, chrome, rubber, tinted } from '../utils/materials.js';

export function createAC(THREE) {
  const group = new THREE.Group();
  const parts = [];

  // 1. Compressor
  const compG = new THREE.Group();
  const compBody = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 1.0, 24), darkSteel.clone());
  compBody.position.set(-2, -0.5, 0);
  compG.add(compBody);
  const compTop = new THREE.Mesh(new THREE.SphereGeometry(0.5, 16, 12, 0, Math.PI*2, 0, Math.PI/2), darkSteel.clone());
  compTop.position.set(-2, 0.0, 0);
  compG.add(compTop);
  const compPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.05, 24), steel.clone());
  compPlate.position.set(-2, -1.05, 0);
  compG.add(compPlate);
  // Suction/discharge ports
  for (let z of [-0.2, 0.2]) {
    const port = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.2, 8), copper.clone());
    port.rotation.x = Math.PI / 2;
    port.position.set(-2, 0.2, z);
    compG.add(port);
  }
  group.add(compG);
  parts.push({ name: 'Compressor', description: 'Heart of the AC system. Compresses low-pressure refrigerant gas into high-pressure, high-temperature gas. Scroll or reciprocating type.', material: 'Cast Iron / Steel', function: 'Compress refrigerant gas', assemblyOrder: 1, connections: ['Condenser Coil', 'Evaporator Coil', 'Refrigerant Lines'], failureEffect: 'No cooling — entire system fails', cascadeFailures: ['Condenser Coil', 'Evaporator Coil'], originalPosition:{x:0,y:0,z:0}, explodedPosition:{x:-4,y:0,z:0} });

  // 2. Condenser Coil
  const condG = new THREE.Group();
  const condFrame = new THREE.Mesh(new THREE.BoxGeometry(0.15, 2.0, 2.5), aluminum.clone());
  condFrame.position.set(-0.5, 0, 0);
  condG.add(condFrame);
  // Zigzag tubes
  for (let i = 0; i < 8; i++) {
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.3, 8), copper.clone());
    tube.position.set(-0.5, -0.8 + i * 0.25, 0);
    tube.rotation.x = Math.PI / 2;
    condG.add(tube);
  }
  // Fins
  for (let j = 0; j < 15; j++) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.01, 1.8, 0.12), aluminum.clone());
    fin.position.set(-0.5, 0, -1.0 + j * 0.15);
    condG.add(fin);
  }
  group.add(condG);
  parts.push({ name: 'Condenser Coil', description: 'Outdoor heat exchanger. Hot refrigerant releases heat to ambient air, condensing from gas to liquid. Fins increase surface area.', material: 'Copper Tubes + Aluminum Fins', function: 'Reject heat to outdoor air', assemblyOrder: 3, connections: ['Compressor', 'Condenser Fan', 'Expansion Valve'], failureEffect: 'Poor heat rejection, high head pressure, reduced cooling', cascadeFailures: ['Compressor'], originalPosition:{x:0,y:0,z:0}, explodedPosition:{x:-1,y:0,z:0} });

  // 3. Condenser Fan
  const cfanG = new THREE.Group();
  const cfanHub = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.1, 16), darkSteel.clone());
  cfanHub.rotation.z = Math.PI / 2;
  cfanHub.position.set(-1.0, 0, 0);
  cfanG.add(cfanHub);
  for (let i = 0; i < 4; i++) {
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.8, 0.15), tinted(plastic, 0x445566));
    const a = (i / 4) * Math.PI * 2;
    blade.position.set(-1.0, Math.sin(a) * 0.5, Math.cos(a) * 0.5);
    blade.rotation.x = a + 0.2;
    cfanG.add(blade);
  }
  group.add(cfanG);
  parts.push({ name: 'Condenser Fan', description: 'Axial fan forcing ambient air across condenser coils. Enhances heat transfer rate.', material: 'Plastic / Aluminum', function: 'Force air across condenser coils', assemblyOrder: 4, connections: ['Condenser Coil'], failureEffect: 'Overheating, compressor shutdown on high pressure', cascadeFailures: ['Compressor', 'Condenser Coil'], originalPosition:{x:0,y:0,z:0}, explodedPosition:{x:-2.5,y:0,z:0} });

  // 4. Expansion Valve
  const expG = new THREE.Group();
  const valveBody = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.3, 12), brass.clone());
  valveBody.position.set(0.8, -0.8, 0);
  expG.add(valveBody);
  const sensing = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 8), brass.clone());
  sensing.position.set(0.8, -0.6, 0);
  expG.add(sensing);
  const inTube = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.4, 8), copper.clone());
  inTube.rotation.z = Math.PI / 2;
  inTube.position.set(0.5, -0.8, 0);
  expG.add(inTube);
  const outTube = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.4, 8), copper.clone());
  outTube.rotation.z = Math.PI / 2;
  outTube.position.set(1.1, -0.8, 0);
  expG.add(outTube);
  group.add(expG);
  parts.push({ name: 'Expansion Valve', description: 'Thermostatic expansion valve (TXV) meters refrigerant flow into evaporator. Creates pressure drop causing flash evaporation and cooling.', material: 'Brass', function: 'Meter and expand refrigerant', assemblyOrder: 5, connections: ['Condenser Coil', 'Evaporator Coil'], failureEffect: 'Flooding (too much refrigerant) or starving (too little) of evaporator', cascadeFailures: ['Evaporator Coil', 'Compressor'], originalPosition:{x:0,y:0,z:0}, explodedPosition:{x:1.5,y:-2,z:0} });

  // 5. Evaporator Coil
  const evapG = new THREE.Group();
  const evapFrame = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.5, 2.0), aluminum.clone());
  evapFrame.position.set(2.5, 0, 0);
  evapG.add(evapFrame);
  for (let i = 0; i < 6; i++) {
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.8, 8), copper.clone());
    tube.position.set(2.5, -0.55 + i * 0.22, 0);
    tube.rotation.x = Math.PI / 2;
    evapG.add(tube);
  }
  for (let j = 0; j < 12; j++) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.008, 1.3, 0.08), aluminum.clone());
    fin.position.set(2.5, 0, -0.8 + j * 0.14);
    evapG.add(fin);
  }
  group.add(evapG);
  parts.push({ name: 'Evaporator Coil', description: 'Indoor heat exchanger. Cold refrigerant absorbs room heat, evaporating from liquid to gas. Cools and dehumidifies indoor air.', material: 'Copper Tubes + Aluminum Fins', function: 'Absorb heat from indoor air', assemblyOrder: 6, connections: ['Expansion Valve', 'Evaporator Blower', 'Compressor'], failureEffect: 'No cooling, ice formation, water leakage', cascadeFailures: ['Compressor'], originalPosition:{x:0,y:0,z:0}, explodedPosition:{x:4,y:0,z:0} });

  // 6. Evaporator Blower
  const blowerG = new THREE.Group();
  const blowerDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 1.5, 24, 1, true), tinted(plastic, 0x556677));
  blowerDrum.rotation.x = Math.PI / 2;
  blowerDrum.position.set(3.2, 0, 0);
  blowerG.add(blowerDrum);
  for (let i = 0; i < 16; i++) {
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.35, 1.4), tinted(plastic, 0x667788));
    const a = (i / 16) * Math.PI * 2;
    blade.position.set(3.2, Math.sin(a) * 0.25, Math.cos(a) * 0.25);
    blade.rotation.z = a;
    blowerG.add(blade);
  }
  group.add(blowerG);
  parts.push({ name: 'Evaporator Blower', description: 'Centrifugal (squirrel cage) blower circulating indoor air across the evaporator coil. Speed controls cooling rate.', material: 'Galvanized Steel / Plastic', function: 'Circulate indoor air across evaporator', assemblyOrder: 7, connections: ['Evaporator Coil'], failureEffect: 'No air circulation — room doesn\'t cool despite cold coil', cascadeFailures: ['Evaporator Coil'], originalPosition:{x:0,y:0,z:0}, explodedPosition:{x:5,y:0,z:2} });

  // 7. Refrigerant Lines
  const linesG = new THREE.Group();
  // Liquid line (thin)
  const points1 = [new THREE.Vector3(-1.6,-0.3,0.2), new THREE.Vector3(-0.5,-0.3,0.2), new THREE.Vector3(0.5,-0.8,0)];
  const curve1 = new THREE.CatmullRomCurve3(points1);
  const lineGeo1 = new THREE.TubeGeometry(curve1, 20, 0.04, 8, false);
  const line1 = new THREE.Mesh(lineGeo1, copper.clone());
  linesG.add(line1);
  // Suction line (thick)
  const points2 = [new THREE.Vector3(2.5,0.5,0.2), new THREE.Vector3(1.0,0.5,0.5), new THREE.Vector3(-1.6,0.2,-0.2)];
  const curve2 = new THREE.CatmullRomCurve3(points2);
  const lineGeo2 = new THREE.TubeGeometry(curve2, 20, 0.06, 8, false);
  const line2 = new THREE.Mesh(lineGeo2, copper.clone());
  linesG.add(line2);
  group.add(linesG);
  parts.push({ name: 'Refrigerant Lines', description: 'Copper tubing connecting components. Suction line (large, insulated) and liquid line (small). Must be leak-free.', material: 'Copper Tubing', function: 'Transport refrigerant between components', assemblyOrder: 8, connections: ['Compressor', 'Condenser Coil', 'Expansion Valve', 'Evaporator Coil'], failureEffect: 'Refrigerant leak → gradual loss of cooling', cascadeFailures: ['Compressor'], originalPosition:{x:0,y:0,z:0}, explodedPosition:{x:0,y:3,z:0} });

  // 8. Filter/Drier
  const filterG = new THREE.Group();
  const filterBody = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.5, 12), brass.clone());
  filterBody.rotation.z = Math.PI / 2;
  filterBody.position.set(0.2, -0.8, 0.2);
  filterG.add(filterBody);
  group.add(filterG);
  parts.push({ name: 'Filter/Drier', description: 'Removes moisture and particles from refrigerant. Contains desiccant (molecular sieve) and filtration media.', material: 'Copper / Steel', function: 'Remove moisture and debris from refrigerant', assemblyOrder: 9, connections: ['Refrigerant Lines'], failureEffect: 'Moisture contamination → ice blockage → expansion valve malfunction', cascadeFailures: ['Expansion Valve'], originalPosition:{x:0,y:0,z:0}, explodedPosition:{x:0,y:-3,z:2} });

  // 9. Thermostat
  const thermoG = new THREE.Group();
  const thermoBox = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.25, 0.1), whitePlastic.clone());
  thermoBox.position.set(3.2, 1.2, 0.4);
  thermoG.add(thermoBox);
  const display = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.12, 0.01), tinted(plastic, 0x112233));
  display.position.set(3.2, 1.22, 0.46);
  thermoG.add(display);
  group.add(thermoG);
  parts.push({ name: 'Thermostat', description: 'Temperature sensor and controller. Activates compressor when room temperature exceeds setpoint. Modern units use electronic control.', material: 'Plastic / Electronics', function: 'Sense temperature and control compressor cycling', assemblyOrder: 2, connections: ['Compressor'], failureEffect: 'No temperature control — compressor runs continuously or not at all', cascadeFailures: ['Compressor'], originalPosition:{x:0,y:0,z:0}, explodedPosition:{x:4,y:3,z:2} });

  const quizQuestions = [
    { question: 'What component creates the cooling effect in an AC?', options: ['Compressor', 'Condenser', 'Evaporator coil (refrigerant evaporation)', 'Thermostat'], correct: 2, explanation: 'The evaporator is where refrigerant absorbs heat from room air and evaporates, creating the cooling effect.', difficulty: 'basic' },
    { question: 'The refrigeration cycle is based on the principle that:', options: ['Cold flows naturally', 'Evaporation absorbs heat, condensation releases heat', 'Electricity creates cold', 'Fans cool air directly'], correct: 1, explanation: 'Refrigeration exploits phase changes: evaporation absorbs heat (cooling) and condensation releases heat (heating).', difficulty: 'advanced' },
    { question: 'What happens if the condenser fan fails?', options: ['Nothing', 'Compressor overheats and shuts down on high pressure', 'Room cools faster', 'Evaporator freezes'], correct: 1, explanation: 'Without condenser airflow, the refrigerant can\'t reject heat, head pressure rises, and the compressor trips on high-pressure safety.', difficulty: 'advanced' },
    { question: 'A TXV (Thermostatic Expansion Valve) controls:', options: ['Compressor speed', 'Fan speed', 'Refrigerant flow rate into evaporator', 'Room temperature'], correct: 2, explanation: 'The TXV meters liquid refrigerant into the evaporator based on superheat, maintaining optimal evaporator performance.', difficulty: 'expert' },
    { question: 'R-410A replaced R-22 because R-22:', options: ['Is more expensive', 'Depletes the ozone layer (contains chlorine)', 'Is flammable', 'Has lower cooling capacity'], correct: 1, explanation: 'R-22 (an HCFC) contains chlorine which damages the ozone layer. R-410A (an HFC) has zero ODP.', difficulty: 'advanced' },
    { question: 'The COP of an air conditioner is:', options: ['Output power / input power', 'Cooling capacity / electrical power input', 'Temperature difference / pressure', 'Weight / volume'], correct: 1, explanation: 'COP (Coefficient of Performance) = Q_cooling / W_input. Higher COP means more efficient cooling.', difficulty: 'expert' },
  ];

  return {
    group, parts, description: 'A split-system air conditioner using the vapor-compression refrigeration cycle to transfer heat from indoor to outdoor air.', quizQuestions,
    animate(time, speed, meshes) {
      const t = time * speed;
      if (meshes[2]) meshes[2].group.rotation.x = t * 5; // condenser fan
      if (meshes[5]) meshes[5].group.rotation.z = t * 4; // blower
    }
  };
}
