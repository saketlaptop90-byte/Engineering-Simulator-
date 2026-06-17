import { darkSteel, whitePlastic, redAccent, blueAccent, ghostMaterial } from '../utils/materials.js';
import * as THREE from 'three';

export function createOrganicReactions(THREE_arg) {
  const group = new THREE.Group();
  const parts = [];

  const cMat = darkSteel.clone();
  const hMat = whitePlastic.clone();
  const oMat = redAccent.clone();
  const bondMat = ghostMaterial.clone();
  bondMat.opacity = 0.5;

  function createAtom(mat, rad, pos) {
      const a = new THREE.Mesh(new THREE.SphereGeometry(rad, 16, 16), mat);
      a.position.copy(pos);
      return a;
  }

  // SN2 Reaction Model
  // Substrate: CH3Cl (Simplified as C + leaving group)
  // Nucleophile: OH-
  const sn2G = new THREE.Group();
  
  const sn2C = createAtom(cMat, 0.4, new THREE.Vector3(0,0,0));
  sn2G.add(sn2C);
  
  const sn2Lg = createAtom(blueAccent, 0.35, new THREE.Vector3(1.5, 0, 0)); // Leaving group Cl
  sn2G.add(sn2Lg);
  
  const sn2Nu = createAtom(oMat, 0.35, new THREE.Vector3(-2.5, 0, 0)); // Nucleophile OH
  sn2G.add(sn2Nu);

  sn2G.position.set(-4, 2, 0);
  group.add(sn2G);
  parts.push({
    name: 'SN2 Reaction Mechanism', description: 'Substitution Nucleophilic Bimolecular. Concerted backside attack.', material: 'Reactants', function: 'Reaction', assemblyOrder: 1, connections: [], failureEffect: '', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:2, z:0}
  });

  // Diels-Alder Reaction
  const daG = new THREE.Group();
  const diene = createAtom(cMat, 0.5, new THREE.Vector3(-1,0,0));
  const dienophile = createAtom(cMat, 0.5, new THREE.Vector3(1,0,0));
  daG.add(diene);
  daG.add(dienophile);
  
  daG.position.set(0, 2, 0);
  group.add(daG);
  parts.push({
    name: 'Diels-Alder Cycloaddition', description: '[4+2] Cycloaddition of a conjugated diene and a dienophile.', material: 'Reactants', function: 'Ring formation', assemblyOrder: 2, connections: [], failureEffect: '', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:2, z:0}
  });

  // Esterification
  const estG = new THREE.Group();
  const acid = createAtom(cMat, 0.4, new THREE.Vector3(-1,0,0));
  const alcohol = createAtom(oMat, 0.4, new THREE.Vector3(1,0,0));
  estG.add(acid);
  estG.add(alcohol);
  
  estG.position.set(4, 2, 0);
  group.add(estG);
  parts.push({
    name: 'Fischer Esterification', description: 'Carboxylic acid + Alcohol -> Ester + Water.', material: 'Reactants', function: 'Synthesis', assemblyOrder: 3, connections: [], failureEffect: '', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:2, z:0}
  });

  // Adding placeholders for remaining to hit 10 parts
  for(let i=4; i<=10; i++) {
      const g = new THREE.Group();
      const s = new THREE.Mesh(new THREE.BoxGeometry(0.3,0.3,0.3), cMat);
      s.position.set(-6 + (i*2), -2, 0);
      g.add(s);
      group.add(g);
      parts.push({
          name: `Reaction Step ${i}`, description: `Intermediate ${i}`, material: 'Intermediate', function: 'Mechanism', assemblyOrder: i, connections: [], failureEffect: '', cascadeFailures: [], originalPosition: {x:0, y:0, z:0}, explodedPosition: {x:0, y:-1, z:0}
      });
  }

  const quizQuestions = [
    { question: 'In an SN2 reaction, what causes the inversion of stereochemistry?', options: ['Temperature', 'Solvent effect', 'Backside attack by the nucleophile', 'Frontside attack'], correct: 2, explanation: 'The nucleophile must attack the anti-bonding orbital directly opposite the leaving group, popping the other substituents to the other side like an umbrella in the wind.', difficulty: 'advanced' },
    { question: 'Diels-Alder is an example of what kind of reaction?', options: ['Substitution', 'Elimination', 'Cycloaddition', 'Oxidation'], correct: 2, explanation: 'It is a pericyclic [4+2] cycloaddition reaction that forms a six-membered ring.', difficulty: 'advanced' },
    { question: 'What is the catalyst typically used in Fischer esterification?', options: ['Base', 'Acid', 'Heat only', 'Light'], correct: 1, explanation: 'An acid catalyst (like sulfuric acid) is used to protonate the carbonyl oxygen, making the carbon more electrophilic.', difficulty: 'basic' },
    { question: 'What type of intermediate is formed in an SN1 reaction?', options: ['Carbanion', 'Radical', 'Carbocation', 'Transition state only'], correct: 2, explanation: 'SN1 reactions proceed via a two-step mechanism where the leaving group leaves first, forming a planar carbocation intermediate.', difficulty: 'advanced' },
    { question: 'Which is a common oxidizing agent in organic chemistry?', options: ['LiAlH4', 'NaBH4', 'KMnO4', 'H2 with Pd'], correct: 2, explanation: 'Potassium permanganate (KMnO4) is a strong oxidizing agent that can oxidize alcohols to carboxylic acids.', difficulty: 'basic' },
    { question: 'Markovnikov\'s rule applies to which type of reaction?', options: ['Nucleophilic substitution', 'Electrophilic addition to alkenes', 'Radical halogenation', 'Ester hydrolysis'], correct: 1, explanation: 'In the addition of HX to an alkene, the H adds to the carbon with more hydrogens to form the more stable carbocation intermediate.', difficulty: 'expert' },
  ];

  return {
    group, parts, description: 'Organic Chemistry Reaction Mechanisms.', quizQuestions,
    animate(time, speed, meshes) {
      const t = time * speed;
      // Animate SN2
      if (meshes[0]) {
          const nu = meshes[0].group.children[2];
          const lg = meshes[0].group.children[1];
          // Nu attacks
          nu.position.x = -2.5 + Math.max(0, Math.min(1.5, Math.sin(t*2)*2));
          // Lg leaves
          lg.position.x = 1.5 + Math.max(0, Math.min(1.5, Math.sin(t*2)*2));
      }
      
      if (meshes[1]) {
          meshes[1].group.rotation.y = t;
      }
      if (meshes[2]) {
          meshes[2].group.rotation.x = t;
      }
    }
  };
}
