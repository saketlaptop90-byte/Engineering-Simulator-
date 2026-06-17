import { steel, aluminum, castIron, darkSteel, redAccent, brass, rubber } from '../utils/materials.js';

export function createBoxerEngine(THREE) {
  const group = new THREE.Group();
  const parts = [];

  // 1. Engine Block (Split Case)
  const blockG = new THREE.Group();
  const blockL = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.2, 2.5), aluminum.clone());
  blockL.position.set(-0.5, 0, 0);
  blockG.add(blockL);
  const blockR = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.2, 2.5), aluminum.clone());
  blockR.position.set(0.5, 0, 0);
  blockG.add(blockR);
  group.add(blockG);
  parts.push({
    name: 'Engine Block (Split Case)', description: 'Horizontally opposed block, split down the middle.', material: 'Cast Aluminum', function: 'Housing cylinders horizontally', assemblyOrder: 1, connections: ['Crankshaft', 'Cylinder Heads'], failureEffect: 'Catastrophic engine failure', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:0, z:0}
  });

  // 2. Crankshaft
  const crankG = new THREE.Group();
  const crank = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 3.0, 16), steel.clone());
  crank.rotation.x = Math.PI / 2;
  crankG.add(crank);
  group.add(crankG);
  parts.push({
    name: 'Crankshaft', description: 'Central crankshaft with separate crankpin for each connecting rod.', material: 'Forged Steel', function: 'Converts linear to rotary motion', assemblyOrder: 2, connections: ['Engine Block', 'Pistons'], failureEffect: 'Engine lockup', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:-2, z:0}
  });

  // 3. Pistons (Left Bank)
  const pistLG = new THREE.Group();
  for (let i=0; i<3; i++) {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.4, 16), aluminum.clone());
    p.rotation.z = Math.PI / 2;
    p.position.set(-1.0, 0, -0.8 + i*0.8);
    pistLG.add(p);
  }
  group.add(pistLG);
  parts.push({
    name: 'Pistons (Left Bank)', description: 'Three pistons moving horizontally.', material: 'Forged Aluminum', function: 'Compresses air/fuel', assemblyOrder: 3, connections: ['Crankshaft'], failureEffect: 'Loss of compression', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:-2, y:0, z:0}
  });

  // 4. Pistons (Right Bank)
  const pistRG = new THREE.Group();
  for (let i=0; i<3; i++) {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.4, 16), aluminum.clone());
    p.rotation.z = Math.PI / 2;
    p.position.set(1.0, 0, -0.8 + i*0.8);
    pistRG.add(p);
  }
  group.add(pistRG);
  parts.push({
    name: 'Pistons (Right Bank)', description: 'Three pistons moving horizontally.', material: 'Forged Aluminum', function: 'Compresses air/fuel', assemblyOrder: 4, connections: ['Crankshaft'], failureEffect: 'Loss of compression', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:2, y:0, z:0}
  });

  // 5. Cylinder Heads
  const headsG = new THREE.Group();
  const headL = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.2, 2.5), aluminum.clone());
  headL.position.set(-1.3, 0, 0);
  headsG.add(headL);
  const headR = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.2, 2.5), aluminum.clone());
  headR.position.set(1.3, 0, 0);
  headsG.add(headR);
  group.add(headsG);
  parts.push({
    name: 'Cylinder Heads', description: 'Left and right cylinder heads housing horizontal valves.', material: 'Aluminum', function: 'Houses valves and cams', assemblyOrder: 5, connections: ['Engine Block'], failureEffect: 'Blown head gasket', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:3, z:0}
  });

  // 6. Intake Manifold (Spider)
  const intakeG = new THREE.Group();
  const intake = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.4, 2.0), redAccent.clone());
  intake.position.set(0, 1.0, 0);
  intakeG.add(intake);
  group.add(intakeG);
  parts.push({
    name: 'Intake Manifold', description: 'Central plenum with runners extending down to heads.', material: 'Cast Aluminum', function: 'Air delivery', assemblyOrder: 6, connections: ['Cylinder Heads'], failureEffect: 'Vacuum leak', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:4, z:0}
  });

  // 7. Exhaust Headers
  const exhaustG = new THREE.Group();
  const exL = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 2.5, 16), darkSteel.clone());
  exL.rotation.x = Math.PI / 2;
  exL.position.set(-1.6, -0.6, 0);
  exhaustG.add(exL);
  const exR = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 2.5, 16), darkSteel.clone());
  exR.rotation.x = Math.PI / 2;
  exR.position.set(1.6, -0.6, 0);
  exhaustG.add(exR);
  group.add(exhaustG);
  parts.push({
    name: 'Exhaust Headers', description: 'Underneath headers providing the signature "Boxer rumble".', material: 'Stainless Steel', function: 'Exhaust routing', assemblyOrder: 7, connections: ['Cylinder Heads'], failureEffect: 'Exhaust leak', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:-3, z:0}
  });

  // 8. Timing Belt System
  const timingG = new THREE.Group();
  const timing = new THREE.Mesh(new THREE.BoxGeometry(3.0, 1.2, 0.1), rubber.clone());
  timing.position.set(0, 0, -1.3);
  timingG.add(timing);
  group.add(timingG);
  parts.push({
    name: 'Timing Belt System', description: 'Very long timing belt wrapping around both heads and crank.', material: 'Kevlar/Rubber', function: 'Synchronization', assemblyOrder: 8, connections: ['Crankshaft', 'Cylinder Heads'], failureEffect: 'Engine dies instantly', cascadeFailures: ['Cylinder Heads'], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:0, z:-3}
  });

  // 9. Alternator
  const altG = new THREE.Group();
  const alt = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.6, 16), steel.clone());
  alt.rotation.x = Math.PI / 2;
  alt.position.set(0, 1.4, -1.0);
  altG.add(alt);
  group.add(altG);
  parts.push({
    name: 'Alternator', description: 'Top-mounted AC generator driven by accessory belt.', material: 'Aluminum / Copper', function: 'Electricity generation', assemblyOrder: 9, connections: ['Engine Block'], failureEffect: 'Battery drain', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:4, z:-2}
  });

  // 10. Flywheel
  const flyG = new THREE.Group();
  const fly = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 0.1, 32), steel.clone());
  fly.rotation.x = Math.PI / 2;
  fly.position.set(0, 0, 1.5);
  flyG.add(fly);
  group.add(flyG);
  parts.push({
    name: 'Flywheel', description: 'Stores rotational energy.', material: 'Steel', function: 'Momentum', assemblyOrder: 10, connections: ['Crankshaft'], failureEffect: 'Vibration', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:0, z:3}
  });

  const quizQuestions = [
    { question: 'What is the main advantage of a Boxer (Flat) engine?', options: ['It uses less fuel', 'Very low center of gravity', 'It has no moving parts', 'It is the cheapest to build'], correct: 1, explanation: 'Because the cylinders lay flat, the heavy engine mass is closer to the ground, improving vehicle handling.', difficulty: 'basic' },
    { question: 'What is the difference between a Boxer engine and a 180-degree V engine?', options: ['Boxers use diesel', 'In a Boxer, opposing pistons move in and out together (boxing); in a 180-deg V, they move left and right together on shared crankpins.', 'Boxers have fewer valves', 'There is no difference'], correct: 1, explanation: 'A true Boxer engine has a separate crank pin for every connecting rod, allowing opposing pistons to cancel each other\'s momentum.', difficulty: 'expert' },
    { question: 'Which two car manufacturers are most famous for using Boxer engines?', options: ['Ford and Chevy', 'Porsche and Subaru', 'Honda and Toyota', 'Ferrari and Lamborghini'], correct: 1, explanation: 'Porsche (flat-6 in 911s) and Subaru (flat-4s and flat-6s) heavily utilize the boxer layout.', difficulty: 'basic' },
    { question: 'Why is servicing spark plugs on a Boxer engine often difficult?', options: ['There are no spark plugs', 'The cylinder heads are pressed directly against the frame rails of the car', 'The spark plugs are inside the oil pan', 'They use special welded plugs'], correct: 1, explanation: 'Because the heads face outward horizontally, there is very little clearance between the valve covers and the wheel wells/chassis.', difficulty: 'advanced' },
    { question: 'What causes the signature "Subaru rumble"?', options: ['A broken muffler', 'Unequal length exhaust headers', 'The turbocharger', 'Misfiring cylinders'], correct: 1, explanation: 'Unequal length exhaust manifold pipes cause the exhaust pulses to arrive at the collector at irregular intervals, creating the iconic burble.', difficulty: 'advanced' },
    { question: 'Boxer engines are inherently balanced for:', options: ['Only 1st order forces', 'Primary and Secondary forces', 'Neither', 'Rotational inertia only'], correct: 1, explanation: 'Like an inline-6, a flat-6 boxer is perfectly balanced for primary and secondary forces without needing balance shafts.', difficulty: 'expert' },
  ];

  return {
    group, parts, description: 'A Flat-6 "Boxer" engine known for a low center of gravity.', quizQuestions,
    animate(time, speed, meshes) {
      const t = time * speed;
      if (meshes[1]) meshes[1].group.rotation.z = t * 10; // crank
      if (meshes[9]) meshes[9].group.rotation.z = t * 10; // flywheel
      // Piston animation - "Boxing" motion where opposing pairs move inward/outward simultaneously
      if (meshes[2] && meshes[3]) {
        const pL = meshes[2].group;
        const pR = meshes[3].group;
        pL.children[0].position.x = -1.0 + Math.sin(t*10)*0.2;
        pR.children[0].position.x = 1.0 - Math.sin(t*10)*0.2; // Opposing phase
        pL.children[1].position.x = -1.0 + Math.sin(t*10 + 2.09)*0.2;
        pR.children[1].position.x = 1.0 - Math.sin(t*10 + 2.09)*0.2;
        pL.children[2].position.x = -1.0 + Math.sin(t*10 + 4.18)*0.2;
        pR.children[2].position.x = 1.0 - Math.sin(t*10 + 4.18)*0.2;
      }
    }
  };
}
