import { redAccent, blueAccent, aluminum, ghostMaterial } from '../utils/materials.js';

export function createBiomolecules(THREE) {
  const group = new THREE.Group();
  const parts = [];

  const carbonMat = new THREE.MeshStandardMaterial({ color: 0x333333, roughness: 0.7 });
  const oxygenMat = new THREE.MeshStandardMaterial({ color: 0xff3333, roughness: 0.5 });
  const nitrogenMat = new THREE.MeshStandardMaterial({ color: 0x3333ff, roughness: 0.5 });
  const phosphorusMat = new THREE.MeshStandardMaterial({ color: 0xffaa00, roughness: 0.5 });
  const bondMat = new THREE.MeshStandardMaterial({ color: 0xcccccc, roughness: 0.3 });

  // 1. DNA Double Helix
  const dnaG = new THREE.Group();
  dnaG.position.set(-3, 0, 0);
  
  const basePairs = 20;
  const radius = 0.8;
  const heightStep = 0.3;
  const twistStep = Math.PI / 6;

  for (let i = 0; i < basePairs; i++) {
    const y = (i - basePairs/2) * heightStep;
    const angle = i * twistStep;
    
    // Backbone 1 (Sugar-Phosphate)
    const b1x = Math.cos(angle) * radius;
    const b1z = Math.sin(angle) * radius;
    const bp1 = new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 16), phosphorusMat);
    bp1.position.set(b1x, y, b1z);
    dnaG.add(bp1);
    
    // Backbone 2
    const b2x = Math.cos(angle + Math.PI) * radius;
    const b2z = Math.sin(angle + Math.PI) * radius;
    const bp2 = new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 16), phosphorusMat);
    bp2.position.set(b2x, y, b2z);
    dnaG.add(bp2);
    
    // Base Pair Bond
    const bond = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, radius*2, 8), bondMat);
    bond.position.set(0, y, 0);
    bond.rotation.y = -angle; // align with the pair
    bond.rotation.z = Math.PI / 2;
    dnaG.add(bond);
    
    // Adenine/Thymine or Cytosine/Guanine blobs
    const isAT = (i % 2 === 0);
    const m1 = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 16), isAT ? nitrogenMat : carbonMat);
    m1.position.set(Math.cos(angle)*(radius/2), y, Math.sin(angle)*(radius/2));
    dnaG.add(m1);
    
    const m2 = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 16), isAT ? oxygenMat : nitrogenMat);
    m2.position.set(Math.cos(angle+Math.PI)*(radius/2), y, Math.sin(angle+Math.PI)*(radius/2));
    dnaG.add(m2);
  }
  group.add(dnaG);
  parts.push({
    name: 'DNA Double Helix', description: 'Deoxyribonucleic acid. Two polynucleotide chains coiled around each other carrying genetic instructions.', material: 'Nucleotides (A,T,C,G)', function: 'Information storage', assemblyOrder: 1, connections: [], failureEffect: 'Genetic Mutation', cascadeFailures: ['Proteins'], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:-2, y:0, z:0}
  });

  // 2. Folded Protein (Alpha Helix & Beta Sheet representation)
  const proteinG = new THREE.Group();
  proteinG.position.set(2, 0, 0);
  
  // Create a continuous tube for the protein backbone
  class CustomCurve extends THREE.Curve {
      constructor(scale = 1) {
          super();
          this.scale = scale;
      }
      getPoint(t, optionalTarget = new THREE.Vector3()) {
          // Complex mathematical knot to simulate protein folding
          const tx = Math.sin(2 * Math.PI * t) * 1.5;
          const ty = Math.cos(4 * Math.PI * t) * 1.5;
          const tz = Math.sin(6 * Math.PI * t) * 1.5;
          return optionalTarget.set(tx, ty, tz).multiplyScalar(this.scale);
      }
  }
  const path = new CustomCurve(1);
  const tubeGeo = new THREE.TubeGeometry(path, 64, 0.2, 8, true);
  const proteinMesh = new THREE.Mesh(tubeGeo, oxygenMat); // Red ribbon
  proteinG.add(proteinMesh);
  group.add(proteinG);
  parts.push({
    name: 'Folded Protein', description: 'A chain of amino acids folded into a precise 3D structure dictating its biological function (e.g., an enzyme or antibody).', material: 'Amino Acids', function: 'Cellular machinery', assemblyOrder: 2, connections: [], failureEffect: 'Denaturation (Loss of function)', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:2, y:0, z:0}
  });

  // 3. Phospholipid Bilayer (Cell Membrane segment)
  const membraneG = new THREE.Group();
  membraneG.position.set(0, -4, 0);
  
  for(let x=-2; x<=2; x+=0.4) {
      for(let z=-2; z<=2; z+=0.4) {
          // Top layer
          const headTop = new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 16), phosphorusMat);
          headTop.position.set(x, 0.5, z);
          membraneG.add(headTop);
          const tailTop = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.4, 8), carbonMat);
          tailTop.position.set(x, 0.3, z);
          membraneG.add(tailTop);
          
          // Bottom layer
          const headBot = new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 16), phosphorusMat);
          headBot.position.set(x, -0.5, z);
          membraneG.add(headBot);
          const tailBot = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.4, 8), carbonMat);
          tailBot.position.set(x, -0.3, z);
          membraneG.add(tailBot);
      }
  }
  group.add(membraneG);
  parts.push({
    name: 'Phospholipid Bilayer', description: 'The cell membrane. Hydrophilic (water-loving) heads point outward, hydrophobic tails point inward.', material: 'Lipids', function: 'Cell boundary / Permeability', assemblyOrder: 3, connections: [], failureEffect: 'Cell lysis (death)', cascadeFailures: ['DNA', 'Proteins'], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:-2, z:0}
  });

  const quizQuestions = [
    { question: 'What are the four nucleotide bases in DNA?', options: ['Adenine, Thymine, Cytosine, Guanine', 'Carbon, Hydrogen, Oxygen, Nitrogen', 'Proline, Lysine, Valine, Serine', 'Uracil, Thymine, RNA, DNA'], correct: 0, explanation: 'A pairs with T. C pairs with G. These four letters make up the genetic code of all known life on Earth.', difficulty: 'basic' },
    { question: 'What determines the specific function of a protein?', options: ['Its color', 'Its 3D folded shape (conformation)', 'How much energy it contains', 'Its atomic weight'], correct: 1, explanation: 'The sequence of amino acids causes the protein to fold into a highly specific 3D shape. If the shape changes (denatures), the protein loses its function.', difficulty: 'advanced' },
    { question: 'Why does the cell membrane form a "bilayer"?', options: ['To be twice as strong', 'Because lipids have water-loving heads and water-fearing tails, so they naturally sandwich their tails together away from the water inside and outside the cell', 'To trap oxygen between the layers', 'Because DNA requires two layers to pass through'], correct: 1, explanation: 'This amphiphilic nature causes lipids to spontaneously self-assemble into a bilayer in water, creating a stable barrier for cells.', difficulty: 'advanced' }
  ];

  return {
    group, parts, description: 'Biological macromolecules. The molecular machinery of life.', quizQuestions,
    animate(time, speed, meshes) {
      const t = time * speed;
      
      // Rotate DNA
      if (meshes[0]) meshes[0].group.rotation.y = t;
      
      // Undulate Protein
      if (meshes[1]) {
          meshes[1].group.rotation.x = t * 0.5;
          meshes[1].group.rotation.y = t * 0.3;
          meshes[1].group.scale.set(1 + Math.sin(t*2)*0.05, 1 + Math.cos(t*2)*0.05, 1);
      }
      
      // Membrane wave
      if (meshes[2]) {
          const mGroup = meshes[2].group;
          mGroup.position.y = -4 + Math.sin(t)*0.2;
          mGroup.rotation.x = Math.sin(t*0.5)*0.1;
      }
    }
  };
}
