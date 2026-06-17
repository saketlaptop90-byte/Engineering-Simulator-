import { redAccent, blueAccent, ghostMaterial } from '../utils/materials.js';

export function createCardiovascular(THREE) {
  const group = new THREE.Group();
  const parts = [];

  const arteryMat = redAccent.clone();
  arteryMat.emissive.setHex(0x550000);
  
  const veinMat = blueAccent.clone();
  veinMat.emissive.setHex(0x000055);

  const muscleMat = new THREE.MeshStandardMaterial({
    color: 0xaa2222, roughness: 0.8, emissive: 0x220000
  });

  // 1. Heart (Myocardium)
  const heartG = new THREE.Group();
  // Left Ventricle (Thicker)
  const lv = new THREE.Mesh(new THREE.SphereGeometry(1.2, 32, 32), muscleMat);
  lv.scale.set(0.8, 1.2, 0.8);
  lv.position.set(0.5, 12.0, 0);
  lv.rotation.z = -0.3;
  heartG.add(lv);
  // Right Ventricle
  const rv = new THREE.Mesh(new THREE.SphereGeometry(1.0, 32, 32), muscleMat);
  rv.scale.set(0.8, 1.0, 0.8);
  rv.position.set(-0.5, 12.2, 0.3);
  rv.rotation.z = 0.2;
  heartG.add(rv);
  // Atria
  const la = new THREE.Mesh(new THREE.SphereGeometry(0.6, 16, 16), muscleMat);
  la.position.set(0.8, 13.5, -0.2);
  heartG.add(la);
  const ra = new THREE.Mesh(new THREE.SphereGeometry(0.7, 16, 16), muscleMat);
  ra.position.set(-0.8, 13.5, 0.2);
  heartG.add(ra);
  group.add(heartG);
  parts.push({
    name: 'Heart (Myocardium)', description: 'A powerful muscular pump consisting of 4 chambers. It beats around 100,000 times a day.', material: 'Cardiac Muscle Tissue', function: 'Pump blood', assemblyOrder: 1, connections: ['Aorta', 'Vena Cava', 'Pulmonary Artery'], failureEffect: 'Cardiac Arrest (Death)', cascadeFailures: ['All Systems'], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:0, z:3}
  });

  // 2. Aorta (Main Artery)
  const aortaG = new THREE.Group();
  // Ascending aorta and arch
  const arch = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.3, 16, 32, Math.PI), arteryMat);
  arch.rotation.y = Math.PI/4;
  arch.position.set(0, 13.8, 0);
  aortaG.add(arch);
  // Descending aorta
  const desc = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.2, 8.0, 16), arteryMat);
  desc.position.set(-0.5, 9.5, -0.5);
  aortaG.add(desc);
  group.add(aortaG);
  parts.push({
    name: 'Aorta', description: 'The largest artery in the body, carrying oxygenated blood under high pressure from the left ventricle to the rest of the body.', material: 'Elastic Connective Tissue', function: 'Oxygenated Blood Distribution', assemblyOrder: 2, connections: ['Heart', 'Systemic Arteries'], failureEffect: 'Aortic Rupture (Fatal Hemorrhage)', cascadeFailures: ['Brain', 'Organs'], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:-2, y:2, z:0}
  });

  // 3. Vena Cava (Main Vein)
  const venaG = new THREE.Group();
  // Superior Vena Cava
  const svc = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 2.0, 16), veinMat);
  svc.position.set(-1.2, 14.8, 0.2);
  venaG.add(svc);
  // Inferior Vena Cava
  const ivc = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 6.0, 16), veinMat);
  ivc.position.set(-1.0, 10.0, 0.2);
  venaG.add(ivc);
  group.add(venaG);
  parts.push({
    name: 'Vena Cava', description: 'The largest veins in the body, returning deoxygenated blood to the right atrium.', material: 'Connective Tissue', function: 'Deoxygenated Blood Return', assemblyOrder: 3, connections: ['Heart', 'Systemic Veins'], failureEffect: 'Venous Return Failure', cascadeFailures: ['Heart'], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:-3, y:2, z:0}
  });

  // 4. Pulmonary Circulation
  const pulmG = new THREE.Group();
  // Pulmonary Artery (Blue, because it carries deoxygenated blood away from heart)
  const pulmArtery = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 3.0, 16), veinMat);
  pulmArtery.rotation.z = Math.PI/2;
  pulmArtery.position.set(0, 14.0, 0.5);
  pulmG.add(pulmArtery);
  // Pulmonary Veins (Red, because they carry oxygenated blood to the heart)
  const pulmVeinsL = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 2.0, 16), arteryMat);
  pulmVeinsL.rotation.z = Math.PI/2;
  pulmVeinsL.position.set(1.5, 13.5, -0.5);
  pulmG.add(pulmVeinsL);
  const pulmVeinsR = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 2.0, 16), arteryMat);
  pulmVeinsR.rotation.z = Math.PI/2;
  pulmVeinsR.position.set(-1.5, 13.5, -0.5);
  pulmG.add(pulmVeinsR);
  group.add(pulmG);
  parts.push({
    name: 'Pulmonary Arteries & Veins', description: 'The exception to the red/blue rule: Pulmonary Arteries carry blue (deoxygenated) blood to lungs. Pulmonary Veins carry red (oxygenated) blood back to the heart.', material: 'Vascular Tissue', function: 'Gas Exchange Transport', assemblyOrder: 4, connections: ['Heart', 'Lungs'], failureEffect: 'Pulmonary Embolism', cascadeFailures: ['Heart', 'Lungs'], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:4, z:0}
  });

  // 5. Systemic Arterial Network (Limbs & Head)
  const sysArtG = new THREE.Group();
  // Carotid (Head)
  const carotidL = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 3.0, 8), arteryMat);
  carotidL.position.set(0.5, 16.0, 0);
  sysArtG.add(carotidL);
  const carotidR = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 3.0, 8), arteryMat);
  carotidR.position.set(-0.5, 16.0, 0);
  sysArtG.add(carotidR);
  // Arms
  const armL = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.04, 6.0, 8), arteryMat);
  armL.position.set(-3.0, 11.0, 0);
  armL.rotation.z = -0.3;
  sysArtG.add(armL);
  const armR = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.04, 6.0, 8), arteryMat);
  armR.position.set(3.0, 11.0, 0);
  armR.rotation.z = 0.3;
  sysArtG.add(armR);
  // Legs
  const legL = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.05, 8.0, 8), arteryMat);
  legL.position.set(-1.0, 4.0, 0);
  sysArtG.add(legL);
  const legR = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.05, 8.0, 8), arteryMat);
  legR.position.set(1.0, 4.0, 0);
  sysArtG.add(legR);
  group.add(sysArtG);
  parts.push({
    name: 'Peripheral Arteries', description: 'Carotid, Brachial, and Femoral arteries distributing blood to extremities.', material: 'Muscular Arteries', function: 'Peripheral Blood Supply', assemblyOrder: 5, connections: ['Aorta'], failureEffect: 'Ischemia / Stroke', cascadeFailures: ['Brain', 'Limbs'], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:3, y:0, z:0}
  });

  const quizQuestions = [
    { question: 'Which chamber of the heart pumps oxygenated blood to the entire body?', options: ['Right Atrium', 'Left Atrium', 'Right Ventricle', 'Left Ventricle'], correct: 3, explanation: 'The Left Ventricle has the thickest muscular wall because it must generate enough pressure to force blood through the aorta to the entire body.', difficulty: 'basic' },
    { question: 'What is unique about the Pulmonary Artery?', options: ['It is the only artery that has valves', 'It is the only artery that carries deoxygenated blood', 'It goes directly to the brain', 'It is made of cartilage'], correct: 1, explanation: 'By definition, arteries carry blood AWAY from the heart. The pulmonary artery carries oxygen-poor (blue) blood away from the right ventricle to the lungs.', difficulty: 'advanced' },
    { question: 'What prevents blood from flowing backward in the veins of your legs against gravity?', options: ['High pressure from the heart', 'Capillary action', 'One-way venous valves and skeletal muscle contraction', 'Magnetic forces in the blood'], correct: 2, explanation: 'Veins have very low pressure. As your leg muscles contract during movement, they squeeze the veins, pushing blood upwards through one-way valves.', difficulty: 'advanced' }
  ];

  group.position.y = -8;

  return {
    group, parts, description: 'The Cardiovascular System. A closed-loop hydraulic network for nutrient and oxygen transport.', quizQuestions,
    animate(time, speed, meshes) {
      const t = time * speed;
      // Heartbeat pulse (Systole / Diastole)
      // Normal resting heart rate is ~60-80 bpm. Let's make it pulse clearly.
      // We want a sharp contraction, then relaxation.
      const beat = Math.pow(Math.sin(t * 3), 4); // Sharp spike
      
      if (meshes[0]) {
          meshes[0].group.scale.set(1 - beat*0.1, 1 - beat*0.1, 1 - beat*0.1);
          meshes[0].group.children[0].material.emissiveIntensity = beat * 0.5; // flash red on beat
      }
      
      // Pulse traveling down aorta
      if (meshes[1]) {
          meshes[1].group.scale.set(1 + beat*0.05, 1, 1 + beat*0.05);
      }
    }
  };
}
