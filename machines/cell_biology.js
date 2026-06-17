import { redAccent, blueAccent, ghostMaterial, aluminum, darkSteel } from '../utils/materials.js';

export function createCell(THREE) {
  const group = new THREE.Group();
  const parts = [];

  const membraneMat = ghostMaterial.clone();
  membraneMat.color.setHex(0xaaccff);
  membraneMat.opacity = 0.2;

  const cytoplasmMat = ghostMaterial.clone();
  cytoplasmMat.color.setHex(0xaaaaaa);
  cytoplasmMat.opacity = 0.1;

  const nucleusMat = new THREE.MeshStandardMaterial({ color: 0xaa22bb, roughness: 0.5 });
  const nucleolusMat = new THREE.MeshStandardMaterial({ color: 0xee44ff, roughness: 0.4 });
  const mitoMat = new THREE.MeshStandardMaterial({ color: 0xffaa00, roughness: 0.7 });
  const erMat = new THREE.MeshStandardMaterial({ color: 0x44aaff, roughness: 0.6 });
  const golgiMat = new THREE.MeshStandardMaterial({ color: 0x44ffaa, roughness: 0.6 });

  // 1. Cell Membrane & Cytoplasm (Cutaway)
  const envG = new THREE.Group();
  const membrane = new THREE.Mesh(new THREE.SphereGeometry(4.0, 32, 32, 0, Math.PI * 1.5), membraneMat); // 3/4 sphere for cutaway
  membrane.material.side = THREE.DoubleSide;
  envG.add(membrane);
  
  const cytoplasm = new THREE.Mesh(new THREE.SphereGeometry(3.9, 32, 32, 0, Math.PI * 1.5), cytoplasmMat);
  cytoplasm.material.side = THREE.DoubleSide;
  envG.add(cytoplasm);
  group.add(envG);
  parts.push({
    name: 'Cell Membrane (Plasma Membrane)', description: 'A semi-permeable lipid bilayer that regulates what enters and exits the cell.', material: 'Phospholipids & Proteins', function: 'Barrier / Transport', assemblyOrder: 1, connections: [], failureEffect: 'Cell Lysis', cascadeFailures: ['All Organelles'], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:0, z:0} // Explode nothing, keep it as base
  });

  // 2. Nucleus & Nucleolus
  const nucG = new THREE.Group();
  const nucleus = new THREE.Mesh(new THREE.SphereGeometry(1.2, 32, 32, 0, Math.PI * 1.5), nucleusMat);
  nucleus.material.side = THREE.DoubleSide;
  nucleus.position.set(0, 0, 0);
  nucG.add(nucleus);
  
  const nucleolus = new THREE.Mesh(new THREE.SphereGeometry(0.4, 16, 16), nucleolusMat);
  nucleolus.position.set(0.2, 0.2, 0.2);
  nucG.add(nucleolus);
  group.add(nucG);
  parts.push({
    name: 'Nucleus & Nucleolus', description: 'The control center of the cell containing the DNA. The dense nucleolus synthesizes ribosomes.', material: 'Chromatin / Nuclear Envelope', function: 'Information Storage', assemblyOrder: 2, connections: ['Endoplasmic Reticulum'], failureEffect: 'Inability to divide/repair', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:3, z:0}
  });

  // 3. Mitochondria (The Powerhouse)
  const mitoG = new THREE.Group();
  for(let i=0; i<4; i++) {
      const mito = new THREE.Mesh(new THREE.CapsuleGeometry(0.3, 0.6, 16, 16), mitoMat);
      // Random placement around nucleus
      const angle = (i/4) * Math.PI * 2;
      mito.position.set(Math.cos(angle)*2.5, (Math.random()-0.5)*3, Math.sin(angle)*2.5);
      mito.rotation.set(Math.random(), Math.random(), Math.random());
      mitoG.add(mito);
  }
  group.add(mitoG);
  parts.push({
    name: 'Mitochondria', description: 'The powerhouse of the cell. Generates ATP (energy) through cellular respiration.', material: 'Double Membrane / Cristae', function: 'Energy Production (ATP)', assemblyOrder: 3, connections: ['Cytoplasm'], failureEffect: 'Cellular Asphyxiation / Energy Depletion', cascadeFailures: ['Nucleus', 'Membrane'], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:4, y:0, z:0}
  });

  // 4. Endoplasmic Reticulum (Rough ER)
  const erG = new THREE.Group();
  // We'll represent ER as folded tubes wrapping partially around nucleus
  for(let i=0; i<3; i++) {
      const erRibbon = new THREE.Mesh(new THREE.TorusGeometry(1.5 + i*0.3, 0.1, 8, 32, Math.PI), erMat);
      erRibbon.rotation.x = Math.PI / 2 + (Math.random()*0.2);
      erG.add(erRibbon);
  }
  group.add(erG);
  parts.push({
    name: 'Endoplasmic Reticulum (Rough & Smooth)', description: 'A network of folded membranes. Rough ER is studded with ribosomes and synthesizes proteins. Smooth ER synthesizes lipids.', material: 'Membrane Folds', function: 'Protein/Lipid Synthesis', assemblyOrder: 4, connections: ['Nucleus'], failureEffect: 'Protein misfolding', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:-3, y:2, z:0}
  });

  // 5. Golgi Apparatus
  const golgiG = new THREE.Group();
  for(let i=0; i<4; i++) {
      const sack = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.15, 8, 32, Math.PI*0.8), golgiMat);
      sack.position.set(2.0, -1.0 + (i*0.2), 0);
      sack.rotation.x = Math.PI / 2;
      sack.rotation.z = -Math.PI / 4;
      golgiG.add(sack);
  }
  group.add(golgiG);
  parts.push({
    name: 'Golgi Apparatus', description: 'The shipping center of the cell. Modifies, sorts, and packages proteins into vesicles for transport.', material: 'Membrane Sacs (Cisternae)', function: 'Packaging & Transport', assemblyOrder: 5, connections: ['Endoplasmic Reticulum'], failureEffect: 'Transport failure', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:-3, z:0}
  });

  const quizQuestions = [
    { question: 'What is famously known as the "powerhouse of the cell"?', options: ['Nucleus', 'Endoplasmic Reticulum', 'Mitochondria', 'Golgi Apparatus'], correct: 2, explanation: 'Mitochondria generate most of the chemical energy needed to power the cell\'s biochemical reactions in the form of ATP.', difficulty: 'basic' },
    { question: 'What makes the "Rough" Endoplasmic Reticulum rough?', options: ['It is damaged', 'It is covered in ribosomes', 'It contains rigid cholesterol', 'It is made of bone'], correct: 1, explanation: 'Ribosomes are tiny protein-building machines that attach to the outside of the Rough ER, giving it a bumpy or "rough" appearance under a microscope.', difficulty: 'advanced' },
    { question: 'Which organelle is responsible for packaging proteins into vesicles for delivery outside the cell?', options: ['Nucleus', 'Golgi Apparatus', 'Lysosome', 'Mitochondria'], correct: 1, explanation: 'The Golgi Apparatus acts like a post office; it receives proteins from the ER, modifies them, packages them, and ships them to their destination.', difficulty: 'basic' }
  ];

  return {
    group, parts, description: 'An Eukaryotic Animal Cell. The fundamental building block of complex life.', quizQuestions,
    animate(time, speed, meshes) {
      const t = time * speed;
      // Drift mitochondria slowly
      if (meshes[2]) {
          meshes[2].group.children.forEach((mito, idx) => {
              mito.position.y += Math.sin(t + idx) * 0.01;
              mito.rotation.x += 0.01;
          });
      }
      // Pulsate nucleolus
      if (meshes[1]) {
          meshes[1].group.children[1].scale.set(1 + Math.sin(t*3)*0.1, 1 + Math.sin(t*3)*0.1, 1 + Math.sin(t*3)*0.1);
      }
    }
  };
}
