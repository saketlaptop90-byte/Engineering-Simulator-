import { ghostMaterial } from '../utils/materials.js';

export function createSkeleton(THREE) {
  const group = new THREE.Group();
  const parts = [];

  const boneMat = new THREE.MeshStandardMaterial({
    color: 0xeeeeee, roughness: 0.9, metalness: 0.0
  });

  // 1. Skull
  const skullG = new THREE.Group();
  const cranium = new THREE.Mesh(new THREE.SphereGeometry(1.2, 32, 32), boneMat);
  cranium.position.set(0, 16.5, 0);
  skullG.add(cranium);
  
  const jaw = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.8, 1.2), boneMat);
  jaw.position.set(0, 15.5, 0.3);
  skullG.add(jaw);
  group.add(skullG);
  parts.push({
    name: 'Skull (Cranium & Mandible)', description: 'Protects the brain and supports facial structures.', material: 'Cortical Bone', function: 'Protection', assemblyOrder: 1, connections: ['Spine'], failureEffect: 'Traumatic Brain Injury', cascadeFailures: ['Nervous System'], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:3, z:0}
  });

  // 2. Spine (Vertebral Column)
  const spineG = new THREE.Group();
  for(let i=0; i<24; i++) {
      const vert = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.3, 16), boneMat);
      // Slight natural S-curve
      const zCurve = Math.sin(i * 0.3) * 0.5;
      vert.position.set(0, 14.5 - (i * 0.4), zCurve - 0.5);
      vert.rotation.x = -Math.cos(i * 0.3) * 0.1;
      spineG.add(vert);
  }
  group.add(spineG);
  parts.push({
    name: 'Vertebral Column (Spine)', description: '24 articulating vertebrae protecting the spinal cord.', material: 'Cancellous & Cortical Bone', function: 'Structural Support & Cord Protection', assemblyOrder: 2, connections: ['Skull', 'Ribcage', 'Pelvis'], failureEffect: 'Paralysis', cascadeFailures: ['Nervous System', 'Legs'], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:0, z:-3}
  });

  // 3. Ribcage (Thoracic Cage)
  const ribcageG = new THREE.Group();
  const sternum = new THREE.Mesh(new THREE.BoxGeometry(0.4, 3.0, 0.2), boneMat);
  sternum.position.set(0, 12.0, 1.2);
  ribcageG.add(sternum);
  
  for(let i=0; i<10; i++) {
      const rib = new THREE.Mesh(new THREE.TorusGeometry(1.2 + (Math.sin(i/10 * Math.PI)*0.5), 0.1, 8, 32, Math.PI), boneMat);
      rib.rotation.x = Math.PI / 2;
      // Angle the ribs downwards slightly
      rib.rotation.y = 0.2; 
      rib.position.set(0, 13.5 - (i * 0.3), 0);
      ribcageG.add(rib);
  }
  group.add(ribcageG);
  parts.push({
    name: 'Thoracic Cage (Ribs & Sternum)', description: '12 pairs of ribs protecting the heart and lungs.', material: 'Bone & Costal Cartilage', function: 'Organ Protection & Respiration', assemblyOrder: 3, connections: ['Spine'], failureEffect: 'Pneumothorax (Punctured Lung)', cascadeFailures: ['Cardiovascular', 'Respiratory'], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:0, z:3}
  });

  // 4. Pelvis
  const pelvisG = new THREE.Group();
  const iliumL = new THREE.Mesh(new THREE.SphereGeometry(1.2, 16, 16), boneMat);
  iliumL.scale.set(1, 0.8, 0.4);
  iliumL.position.set(-1.0, 9.5, -0.2);
  pelvisG.add(iliumL);
  
  const iliumR = new THREE.Mesh(new THREE.SphereGeometry(1.2, 16, 16), boneMat);
  iliumR.scale.set(1, 0.8, 0.4);
  iliumR.position.set(1.0, 9.5, -0.2);
  pelvisG.add(iliumR);
  group.add(pelvisG);
  parts.push({
    name: 'Pelvis', description: 'Basin-shaped structure connecting the spine to the lower limbs.', material: 'Bone', function: 'Weight transfer & Protection', assemblyOrder: 4, connections: ['Spine', 'Femurs'], failureEffect: 'Loss of mobility', cascadeFailures: ['Legs'], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:-1, z:0}
  });

  // 5. Arms (Humerus, Radius, Ulna)
  const armsG = new THREE.Group();
  // Left Arm
  const humerusL = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 3.5, 16), boneMat);
  humerusL.position.set(-2.5, 12.0, 0);
  humerusL.rotation.z = -0.2;
  armsG.add(humerusL);
  const forearmL = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 3.0, 16), boneMat);
  forearmL.position.set(-3.0, 9.0, 0);
  armsG.add(forearmL);
  
  // Right Arm
  const humerusR = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 3.5, 16), boneMat);
  humerusR.position.set(2.5, 12.0, 0);
  humerusR.rotation.z = 0.2;
  armsG.add(humerusR);
  const forearmR = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 3.0, 16), boneMat);
  forearmR.position.set(3.0, 9.0, 0);
  armsG.add(forearmR);
  group.add(armsG);
  parts.push({
    name: 'Upper Limbs (Arms)', description: 'Humerus, Radius, and Ulna allowing for prehension.', material: 'Cortical Bone', function: 'Manipulation', assemblyOrder: 5, connections: ['Shoulder Girdle'], failureEffect: 'Loss of arm function', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:-4, y:0, z:0} // Explode sideways
  });

  // 6. Legs (Femur, Tibia, Fibula)
  const legsG = new THREE.Group();
  // Left Leg
  const femurL = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.2, 4.5, 16), boneMat);
  femurL.position.set(-1.2, 7.0, 0);
  femurL.rotation.z = -0.1;
  legsG.add(femurL);
  const tibiaL = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.15, 4.0, 16), boneMat);
  tibiaL.position.set(-1.4, 3.0, 0);
  legsG.add(tibiaL);
  
  // Right Leg
  const femurR = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.2, 4.5, 16), boneMat);
  femurR.position.set(1.2, 7.0, 0);
  femurR.rotation.z = 0.1;
  legsG.add(femurR);
  const tibiaR = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.15, 4.0, 16), boneMat);
  tibiaR.position.set(1.4, 3.0, 0);
  legsG.add(tibiaR);
  group.add(legsG);
  parts.push({
    name: 'Lower Limbs (Legs)', description: 'Femur, Tibia, and Fibula for locomotion and weight bearing.', material: 'Cortical Bone', function: 'Locomotion', assemblyOrder: 6, connections: ['Pelvis'], failureEffect: 'Inability to stand/walk', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:-3, z:0}
  });

  const quizQuestions = [
    { question: 'What is the longest and strongest bone in the human body?', options: ['Spine', 'Humerus', 'Femur', 'Tibia'], correct: 2, explanation: 'The femur (thigh bone) is the longest and strongest bone, capable of supporting up to 30 times the weight of an adult.', difficulty: 'basic' },
    { question: 'Where are red blood cells produced?', options: ['In the heart', 'In the liver', 'In the bone marrow', 'In the lungs'], correct: 2, explanation: 'Hematopoiesis (blood cell production) occurs primarily in the red bone marrow found in the center of flat bones and the ends of long bones.', difficulty: 'advanced' },
    { question: 'How many vertebrae make up the cervical (neck) section of the spine?', options: ['5', '7', '12', '24'], correct: 1, explanation: 'Almost all mammals, from humans to giraffes, have exactly 7 cervical vertebrae in their neck.', difficulty: 'advanced' }
  ];

  // Offset entire body down so it centers in camera
  group.position.y = -8;

  return {
    group, parts, description: 'The Human Skeletal System. 206 bones providing structure, protection, and mineral storage.', quizQuestions,
    animate(time, speed, meshes) {
      const t = time * speed;
      // Slight breathing animation on the ribcage
      if (meshes[2]) {
          meshes[2].group.scale.set(1 + Math.sin(t*2)*0.02, 1, 1 + Math.sin(t*2)*0.05);
      }
      // Slight idle sway
      group.rotation.y = Math.sin(t*0.5)*0.1;
    }
  };
}
