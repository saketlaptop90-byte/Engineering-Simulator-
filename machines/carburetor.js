import { aluminum, brass, steel, rubber, plastic, darkSteel, copper } from '../utils/materials.js';

export function createCarburetor(THREE) {
  const group = new THREE.Group();
  const parts = [];

  // 1. Carburetor Body
  const bodyG = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 2.0, 24), aluminum.clone());
  body.position.set(0, 0, 0);
  bodyG.add(body);
  group.add(bodyG);
  parts.push({
    name: 'Carburetor Body', description: 'Main aluminum casting housing the venturi and jets.', material: 'Cast Aluminum', function: 'Housing for air/fuel mixing', assemblyOrder: 1, connections: ['Venturi', 'Float Chamber'], failureEffect: 'Air leaks', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:0, z:0}
  });

  // 2. Venturi
  const venturiG = new THREE.Group();
  const ventShape = new THREE.LatheGeometry([
    new THREE.Vector2(0.8, 1.0), new THREE.Vector2(0.4, 0), new THREE.Vector2(0.8, -1.0)
  ], 32);
  const vent = new THREE.Mesh(ventShape, darkSteel.clone());
  venturiG.add(vent);
  group.add(venturiG);
  parts.push({
    name: 'Venturi', description: 'Narrowing throat that accelerates air, creating low pressure.', material: 'Aluminum', function: 'Create vacuum to draw fuel', assemblyOrder: 2, connections: ['Carburetor Body', 'Main Jet'], failureEffect: 'Poor fuel atomization', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:2, z:0}
  });

  // 3. Throttle Valve
  const throttleG = new THREE.Group();
  const throttle = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.78, 0.05, 32), brass.clone());
  throttle.position.set(0, -0.8, 0);
  throttleG.add(throttle);
  group.add(throttleG);
  parts.push({
    name: 'Throttle Valve', description: 'Butterfly valve controlling airflow into engine.', material: 'Brass', function: 'Controls engine speed', assemblyOrder: 3, connections: ['Carburetor Body'], failureEffect: 'Engine won\'t rev', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:-2, z:0}
  });

  // 4. Float Chamber
  const floatBowlG = new THREE.Group();
  const bowl = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.0, 1.2), aluminum.clone());
  bowl.position.set(1.0, -0.2, 0);
  floatBowlG.add(bowl);
  group.add(floatBowlG);
  parts.push({
    name: 'Float Chamber', description: 'Reservoir holding a small amount of fuel at constant level.', material: 'Aluminum', function: 'Fuel reservoir', assemblyOrder: 4, connections: ['Carburetor Body', 'Float & Needle Valve'], failureEffect: 'Fuel starvation or flooding', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:2, y:0, z:0}
  });

  // 5. Float & Needle Valve
  const floatG = new THREE.Group();
  const flt = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.8, 16), plastic.clone());
  flt.position.set(1.0, -0.4, 0);
  floatG.add(flt);
  group.add(floatG);
  parts.push({
    name: 'Float & Needle Valve', description: 'Controls fuel entering the bowl.', material: 'Plastic / Brass', function: 'Maintain fuel level', assemblyOrder: 5, connections: ['Float Chamber'], failureEffect: 'Flooding (if stuck open)', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:3, y:-1, z:0}
  });

  // 6. Main Jet
  const jetG = new THREE.Group();
  const jet = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.3, 16), brass.clone());
  jet.position.set(0.4, -0.5, 0);
  jetG.add(jet);
  group.add(jetG);
  parts.push({
    name: 'Main Jet', description: 'Calibrated orifice that meters fuel into venturi.', material: 'Brass', function: 'Meters main fuel flow', assemblyOrder: 6, connections: ['Float Chamber', 'Venturi'], failureEffect: 'Lean or rich running condition', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:1.5, y:-1.5, z:0}
  });

  // 7. Choke Valve
  const chokeG = new THREE.Group();
  const choke = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.78, 0.05, 32), brass.clone());
  choke.position.set(0, 0.8, 0);
  chokeG.add(choke);
  group.add(chokeG);
  parts.push({
    name: 'Choke Valve', description: 'Restricts air to provide rich mixture for cold starts.', material: 'Brass', function: 'Cold start enrichment', assemblyOrder: 7, connections: ['Carburetor Body'], failureEffect: 'Hard cold starting', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:3, z:0}
  });

  // 8. Accelerator Pump
  const accelG = new THREE.Group();
  const pump = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.6, 0.4), steel.clone());
  pump.position.set(-1.0, -0.2, 0);
  accelG.add(pump);
  group.add(accelG);
  parts.push({
    name: 'Accelerator Pump', description: 'Squirt fuel when throttle opens quickly to prevent hesitation.', material: 'Steel/Rubber', function: 'Transient fuel enrichment', assemblyOrder: 8, connections: ['Throttle Valve'], failureEffect: 'Hesitation on acceleration', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:-2, y:0, z:0}
  });

  // 9. Idle Circuit
  const idleG = new THREE.Group();
  const idlePath = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.5, 8), copper.clone());
  idlePath.position.set(0.6, -0.1, 0.5);
  idleG.add(idlePath);
  group.add(idleG);
  parts.push({
    name: 'Idle Circuit', description: 'Provides fuel when throttle is closed.', material: 'Brass passages', function: 'Engine idling', assemblyOrder: 9, connections: ['Carburetor Body'], failureEffect: 'Engine dies at idle', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:1, y:0, z:2}
  });

  const quizQuestions = [
    { question: 'What principle causes low pressure in the venturi?', options: ['Newton\'s Third Law', 'Bernoulli\'s Principle', 'Boyle\'s Law', 'Charles\'s Law'], correct: 1, explanation: 'Bernoulli\'s Principle states that an increase in the speed of a fluid occurs simultaneously with a decrease in pressure.', difficulty: 'advanced' },
    { question: 'What is the ideal stoichiometric air-fuel ratio for gasoline?', options: ['10.1:1', '14.7:1', '18.2:1', '8.5:1'], correct: 1, explanation: '14.7 parts air to 1 part fuel by mass is the stoichiometric ratio for perfect combustion of gasoline.', difficulty: 'basic' },
    { question: 'The throttle valve controls:', options: ['Fuel pressure', 'Amount of air entering the engine', 'Engine timing', 'Oil flow'], correct: 1, explanation: 'The throttle butterfly valve restricts the intake tract, controlling how much air the engine can draw in.', difficulty: 'basic' },
    { question: 'What does the choke do?', options: ['Stops the engine', 'Restricts air for a rich mixture on cold starts', 'Increases air flow for high rpm', 'Filters the air'], correct: 1, explanation: 'Cold engines need extra fuel to start; the choke restricts air, causing a higher vacuum to pull more fuel.', difficulty: 'advanced' },
    { question: 'What part prevents hesitation when the throttle is suddenly opened?', options: ['Main Jet', 'Float', 'Accelerator Pump', 'Choke'], correct: 2, explanation: 'The accelerator pump mechanically squirts a shot of fuel to compensate for the sudden rush of air.', difficulty: 'advanced' },
    { question: 'Why are carburetors largely replaced by fuel injection?', options: ['Carbs are too expensive', 'Fuel injection offers more precise fuel metering for emissions and efficiency', 'Carbs are too heavy', 'Carbs use electricity'], correct: 1, explanation: 'Fuel injection uses electronic sensors and injectors to precisely meter fuel, vastly improving emissions and fuel economy.', difficulty: 'expert' },
  ];

  return {
    group, parts, description: 'A mechanical device that blends air and fuel for an internal combustion engine.', quizQuestions,
    animate(time, speed, meshes) {
      const t = time * speed;
      if (meshes[2]) meshes[2].group.rotation.x = Math.sin(t*2) * 0.4; // throttle flap
      if (meshes[4]) meshes[4].group.position.y = Math.sin(t*5) * 0.05; // float bobbing
    }
  };
}
