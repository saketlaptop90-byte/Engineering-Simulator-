import { ghostMaterial } from '../utils/materials.js';

export function createNervous(THREE) {
  const group = new THREE.Group();
  const parts = [];

  const brainMat = new THREE.MeshStandardMaterial({
    color: 0xffcccc, roughness: 0.8, emissive: 0x221111
  });
  
  const nerveMat = new THREE.MeshStandardMaterial({
    color: 0xffffaa, roughness: 0.5, emissive: 0x444400
  });

  // 1. Brain (Cerebrum & Cerebellum)
  const brainG = new THREE.Group();
  // Cerebrum (Left/Right Hemispheres)
  const cerebrumL = new THREE.Mesh(new THREE.SphereGeometry(1.0, 32, 32), brainMat);
  cerebrumL.position.set(-0.3, 16.5, 0);
  cerebrumL.scale.set(0.8, 0.9, 1.2);
  brainG.add(cerebrumL);
  const cerebrumR = new THREE.Mesh(new THREE.SphereGeometry(1.0, 32, 32), brainMat);
  cerebrumR.position.set(0.3, 16.5, 0);
  cerebrumR.scale.set(0.8, 0.9, 1.2);
  brainG.add(cerebrumR);
  
  // Cerebellum (Base)
  const cerebellum = new THREE.Mesh(new THREE.SphereGeometry(0.5, 16, 16), brainMat);
  cerebellum.position.set(0, 15.6, -0.6);
  cerebellum.scale.set(1.5, 0.8, 1.0);
  brainG.add(cerebellum);
  group.add(brainG);
  parts.push({
    name: 'Brain (Encephalon)', description: 'The central processing unit of the body, containing ~86 billion neurons. Controls thought, memory, emotion, and organ function.', material: 'Grey/White Matter', function: 'Central Processing', assemblyOrder: 1, connections: ['Spinal Cord'], failureEffect: 'Brain Death', cascadeFailures: ['All Systems'], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:2, z:0}
  });

  // 2. Brainstem & Spinal Cord
  const cordG = new THREE.Group();
  const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.1, 7.0, 16), nerveMat);
  cord.position.set(0, 12.0, -0.5);
  cordG.add(cord);
  group.add(cordG);
  parts.push({
    name: 'Spinal Cord', description: 'The main data highway connecting the brain to the peripheral nerves.', material: 'Neural Tissue', function: 'Signal Transmission', assemblyOrder: 2, connections: ['Brain', 'Peripheral Nerves'], failureEffect: 'Paralysis', cascadeFailures: ['Limbs', 'Organs'], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:0, z:-2}
  });

  // 3. Peripheral Nerves (Arms)
  const armNerveG = new THREE.Group();
  const brachialL = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.02, 6.0, 8), nerveMat);
  brachialL.position.set(-2.5, 11.0, 0);
  brachialL.rotation.z = -0.3;
  armNerveG.add(brachialL);
  const brachialR = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.02, 6.0, 8), nerveMat);
  brachialR.position.set(2.5, 11.0, 0);
  brachialR.rotation.z = 0.3;
  armNerveG.add(brachialR);
  group.add(armNerveG);
  parts.push({
    name: 'Brachial Plexus (Arm Nerves)', description: 'Network of nerves sending motor commands to the arms and receiving sensory feedback.', material: 'Axons', function: 'Upper Limb Control', assemblyOrder: 3, connections: ['Spinal Cord'], failureEffect: 'Arm Paralysis', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:-3, y:0, z:0}
  });

  // 4. Peripheral Nerves (Legs)
  const legNerveG = new THREE.Group();
  const sciaticL = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.02, 8.0, 8), nerveMat);
  sciaticL.position.set(-1.0, 4.0, 0);
  legNerveG.add(sciaticL);
  const sciaticR = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.02, 8.0, 8), nerveMat);
  sciaticR.position.set(1.0, 4.0, 0);
  legNerveG.add(sciaticR);
  group.add(legNerveG);
  parts.push({
    name: 'Sciatic Nerve (Legs)', description: 'The longest and thickest nerve in the body, controlling the lower limbs.', material: 'Axons', function: 'Lower Limb Control', assemblyOrder: 4, connections: ['Spinal Cord'], failureEffect: 'Sciatica / Leg Paralysis', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:3, y:0, z:0}
  });

  const quizQuestions = [
    { question: 'What is the gap between two neurons called, where chemical neurotransmitters are released?', options: ['Axon', 'Dendrite', 'Synapse', 'Myelin Sheath'], correct: 2, explanation: 'Neurons don\'t actually touch. The synapse is the microscopic gap where electrical signals are converted to chemical signals to cross the gap.', difficulty: 'basic' },
    { question: 'What is the function of the Myelin Sheath?', options: ['To provide blood to the brain', 'To electrically insulate the axon and speed up signal transmission', 'To store memory', 'To produce adrenaline'], correct: 1, explanation: 'Myelin acts like the rubber insulation on a copper wire. Without it (like in Multiple Sclerosis), signals leak and slow down, causing neurological issues.', difficulty: 'advanced' },
    { question: 'Which part of the brain is primarily responsible for balance, coordination, and fine motor control?', options: ['Frontal Lobe', 'Brainstem', 'Hippocampus', 'Cerebellum'], correct: 3, explanation: 'The Cerebellum (little brain) at the back of the skull contains more neurons than the rest of the brain combined, dedicated entirely to coordinating movement.', difficulty: 'advanced' }
  ];

  group.position.y = -8;

  return {
    group, parts, description: 'The Nervous System. The body\'s electrical wiring and command center.', quizQuestions,
    animate(time, speed, meshes) {
      const t = time * speed;
      // Pulse neural signals (emissive intensity)
      const signal = Math.sin(t * 10) * 0.5 + 0.5;
      if (meshes[0]) meshes[0].group.children[0].material.emissiveIntensity = signal * 0.3;
      if (meshes[1]) meshes[1].group.children[0].material.emissiveIntensity = signal * 0.8;
      if (meshes[2]) {
          meshes[2].group.children[0].material.emissiveIntensity = signal * 0.5;
          meshes[2].group.children[1].material.emissiveIntensity = signal * 0.5;
      }
      if (meshes[3]) {
          meshes[3].group.children[0].material.emissiveIntensity = signal * 0.5;
          meshes[3].group.children[1].material.emissiveIntensity = signal * 0.5;
      }
    }
  };
}
