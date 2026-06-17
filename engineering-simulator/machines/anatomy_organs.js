import { ghostMaterial } from '../utils/materials.js';

export function createOrgans(THREE) {
  const group = new THREE.Group();
  const parts = [];

  const lungMat = new THREE.MeshStandardMaterial({ color: 0xffaaaa, roughness: 0.9, transparent: true, opacity: 0.8 });
  const liverMat = new THREE.MeshStandardMaterial({ color: 0x8b0000, roughness: 0.6 });
  const stomachMat = new THREE.MeshStandardMaterial({ color: 0xffcc99, roughness: 0.5 });
  const intestineMat = new THREE.MeshStandardMaterial({ color: 0xcc9966, roughness: 0.7 });
  const kidneyMat = new THREE.MeshStandardMaterial({ color: 0x660000, roughness: 0.6 });

  // 1. Lungs
  const lungG = new THREE.Group();
  const lungL = new THREE.Mesh(new THREE.SphereGeometry(1.5, 32, 32), lungMat);
  lungL.scale.set(0.7, 1.2, 0.8);
  lungL.position.set(-1.2, 12.5, 0);
  lungG.add(lungL);
  const lungR = new THREE.Mesh(new THREE.SphereGeometry(1.5, 32, 32), lungMat);
  lungR.scale.set(0.7, 1.2, 0.8);
  lungR.position.set(1.2, 12.5, 0);
  lungG.add(lungR);
  group.add(lungG);
  parts.push({
    name: 'Lungs', description: 'Primary organs of the respiratory system. They extract oxygen from the air and transfer it into the bloodstream.', material: 'Alveolar Tissue', function: 'Gas Exchange', assemblyOrder: 1, connections: ['Trachea', 'Heart'], failureEffect: 'Asphyxiation', cascadeFailures: ['Heart', 'Brain'], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:0, z:3}
  });

  // 2. Liver
  const liverG = new THREE.Group();
  const liver = new THREE.Mesh(new THREE.SphereGeometry(1.4, 32, 32), liverMat);
  liver.scale.set(1.2, 0.6, 0.8);
  liver.position.set(-0.8, 10.5, 0.5);
  liver.rotation.z = -0.2;
  liverG.add(liver);
  group.add(liverG);
  parts.push({
    name: 'Liver', description: 'The largest internal organ. Detoxifies chemicals, secretes bile, and synthesizes proteins necessary for blood clotting.', material: 'Hepatic Tissue', function: 'Metabolism & Detoxification', assemblyOrder: 2, connections: ['Stomach', 'Intestines'], failureEffect: 'Toxicity / Hepatic Failure', cascadeFailures: ['Brain', 'Kidneys'], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:-3, y:0, z:0}
  });

  // 3. Stomach
  const stomachG = new THREE.Group();
  const stomach = new THREE.Mesh(new THREE.SphereGeometry(0.8, 32, 32), stomachMat);
  stomach.scale.set(1.2, 0.8, 0.8);
  stomach.position.set(0.8, 10.0, 0.6);
  stomach.rotation.z = 0.3;
  stomachG.add(stomach);
  group.add(stomachG);
  parts.push({
    name: 'Stomach', description: 'A muscular hollow organ that uses highly acidic gastric juice to break down food.', material: 'Smooth Muscle & Mucosa', function: 'Digestion', assemblyOrder: 3, connections: ['Esophagus', 'Intestines'], failureEffect: 'Malnutrition / Ulcer', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:3, y:0, z:0}
  });

  // 4. Intestines (Small & Large)
  const intestineG = new THREE.Group();
  // Small Intestine (central blob)
  const smallInt = new THREE.Mesh(new THREE.SphereGeometry(1.2, 32, 32), intestineMat);
  smallInt.scale.set(1.0, 0.8, 0.6);
  smallInt.position.set(0, 8.5, 0.8);
  intestineG.add(smallInt);
  // Large Intestine (frame around small intestine)
  const largeInt = new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.3, 16, 32, Math.PI * 1.2), intestineMat);
  largeInt.rotation.z = Math.PI;
  largeInt.position.set(0, 8.5, 0.6);
  intestineG.add(largeInt);
  group.add(intestineG);
  parts.push({
    name: 'Intestines (Bowels)', description: 'The small intestine absorbs nutrients. The large intestine absorbs water and forms solid waste.', material: 'Smooth Muscle', function: 'Nutrient/Water Absorption', assemblyOrder: 4, connections: ['Stomach'], failureEffect: 'Dehydration / Malnutrition', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:-3, z:0}
  });

  // 5. Kidneys
  const kidneyG = new THREE.Group();
  const kidneyL = new THREE.Mesh(new THREE.SphereGeometry(0.4, 16, 16), kidneyMat);
  kidneyL.scale.set(0.8, 1.2, 0.6);
  kidneyL.position.set(-1.0, 9.5, -0.5);
  kidneyG.add(kidneyL);
  const kidneyR = new THREE.Mesh(new THREE.SphereGeometry(0.4, 16, 16), kidneyMat);
  kidneyR.scale.set(0.8, 1.2, 0.6);
  kidneyR.position.set(1.0, 9.5, -0.5);
  kidneyG.add(kidneyR);
  group.add(kidneyG);
  parts.push({
    name: 'Kidneys', description: 'Twin bean-shaped organs that filter blood to remove waste and regulate fluid balance, producing urine.', material: 'Renal Tissue', function: 'Blood Filtration', assemblyOrder: 5, connections: ['Aorta', 'Bladder'], failureEffect: 'Uremia / Renal Failure', cascadeFailures: ['Heart', 'Brain'], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:0, z:-3}
  });

  const quizQuestions = [
    { question: 'What is the primary function of the Small Intestine?', options: ['To break down food with acid', 'To absorb water and form waste', 'To absorb nutrients into the bloodstream', 'To pump blood'], correct: 2, explanation: 'While the stomach breaks food down, 90% of nutrient absorption actually happens in the 20-foot-long small intestine.', difficulty: 'basic' },
    { question: 'Which organ is the ONLY human organ capable of natural regeneration?', options: ['The Heart', 'The Liver', 'The Lungs', 'The Kidneys'], correct: 1, explanation: 'The liver is highly resilient. Even if 75% of it is removed, the remaining 25% can regenerate back into a full-sized liver.', difficulty: 'advanced' },
    { question: 'What is the functional filtering unit of the Kidney called?', options: ['Nephron', 'Alveoli', 'Neuron', 'Villi'], correct: 0, explanation: 'Each kidney contains about 1 million microscopic filters called nephrons, which remove urea and excess salts from the blood.', difficulty: 'advanced' }
  ];

  group.position.y = -8;

  return {
    group, parts, description: 'The Internal Organs (Viscera). The biochemical processing plants of the body.', quizQuestions,
    animate(time, speed, meshes) {
      const t = time * speed;
      // Breathing Lungs
      if (meshes[0]) {
          const breath = Math.sin(t * 2) * 0.1;
          meshes[0].group.scale.set(1 + breath, 1 + breath, 1 + breath);
      }
      // Peristalsis (Intestine squeezing)
      if (meshes[3]) {
          meshes[3].group.scale.set(1 + Math.sin(t*5)*0.02, 1 + Math.cos(t*4)*0.02, 1);
      }
    }
  };
}
