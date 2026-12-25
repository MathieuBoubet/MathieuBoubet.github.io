import * as THREE from 'three';
import { makeCable, makeLabelTexture, type StudioMaterials } from '../core/proceduralKit';
import {
  box,
  createLaserWood,
  cylinder,
  makePanel,
  makeSpokedDisc,
  place,
  type FaceEdge,
  type Vec3,
} from '../core/panelKit';
import type { ProceduralArtifact } from './hardwareModels';

const T = 0.026;

/* ============================================================================
 * KART À HÉLICE — d'après kart-helice.webp, kart-cad-iso.webp et kart-cad-top.webp
 * ========================================================================== */
export function buildPropellerKartModel(m: StudioMaterials): ProceduralArtifact {
  const group = new THREE.Group();
  const wood = createLaserWood();
  const kart = new THREE.Group();
  place(group, kart, [0.14, 0.12, 0.02], [0, -0.62, 0]);
  kart.scale.setScalar(1.12);

  // Caisson avant (large, échancré pour les roues), col étroit, plancher arrière
  const outline: [number, number][] = [
    [0.52, 1.0], [0.52, 0.86], [0.36, 0.8], [0.3, 0.38], [0.13, 0.28], [0.13, 0.16],
    [0.46, -0.02], [0.46, -0.52], [0.32, -0.56], [0.32, -1.0],
  ];
  const loop = [...outline, ...outline.map(([x, z]): [number, number] => [-x, z]).reverse()];
  for (const y of [0.17, 0.33]) {
    kart.add(makePanel(loop.map(([x, z]): Vec3 => [x, y, z]), T, wood, { tooth: 0.075 }));
  }
  loop.forEach(([x0, z0], i) => {
    const [x1, z1] = loop[(i + 1) % loop.length];
    kart.add(
      makePanel([[x0, 0.17, z0], [x1, 0.17, z1], [x1, 0.33, z1], [x0, 0.33, z0]], T * 0.8, wood)
    );
  });

  // Capot trapézoïdal incliné et ses fentes d'assemblage
  kart.add(
    makePanel([[-0.15, 0.36, 0.96], [0.15, 0.36, 0.96], [0.32, 0.68, 0.4], [-0.32, 0.68, 0.4]], T, wood, {
      tooth: 0.08,
      holes: [
        [0.05, 0.14, 0.07, 0.018], [0.18, 0.14, 0.07, 0.018], [0.0, 0.32, 0.018, 0.08],
        [0.28, 0.32, 0.018, 0.08], [0.08, 0.46, 0.07, 0.018], [0.18, 0.46, 0.07, 0.018],
      ],
    })
  );
  for (const s of [-1, 1]) {
    kart.add(makePanel([[s * 0.15, 0.34, 0.95], [s * 0.31, 0.34, 0.41], [s * 0.31, 0.67, 0.41]], T, wood));
  }
  kart.add(makePanel([[-0.31, 0.34, 0.41], [0.31, 0.34, 0.41], [0.31, 0.67, 0.41], [-0.31, 0.67, 0.41]], T, wood));

  // Volant
  const steering = new THREE.Group();
  place(kart, steering, [0, 0.62, 0.27], [-0.42, 0, 0]);
  steering.add(makeSpokedDisc(0.15, 0.024, 4, wood, { rim: 0.2, hub: 0.24, spokeWidth: 0.24 }));
  cylinder(steering, 0.014, 0.18, m.chromeSteel, [0, 0, 0.08], [Math.PI / 2, 0, 0], 10);

  // Siège baquet : assise, dossier incliné, appuie-tête, joues
  const seat: [Vec3, Vec3, Vec3, Vec3][] = [
    [[-0.18, 0.44, 0.12], [0.18, 0.44, 0.12], [0.18, 0.4, -0.22], [-0.18, 0.4, -0.22]],
    [[-0.18, 0.4, -0.22], [0.18, 0.4, -0.22], [0.18, 0.78, -0.42], [-0.18, 0.78, -0.42]],
    [[-0.18, 0.78, -0.42], [0.18, 0.78, -0.42], [0.14, 0.92, -0.43], [-0.14, 0.92, -0.43]],
  ];
  seat.forEach((q) => kart.add(makePanel(q, T, wood, { tooth: 0.07 })));
  for (const s of [-1, 1]) {
    kart.add(
      makePanel([[s * 0.18, 0.44, 0.12], [s * 0.18, 0.4, -0.22], [s * 0.26, 0.52, -0.26], [s * 0.26, 0.54, 0.08]], T, wood)
    );
    kart.add(
      makePanel([[s * 0.18, 0.4, -0.22], [s * 0.18, 0.78, -0.42], [s * 0.26, 0.76, -0.33], [s * 0.26, 0.52, -0.2]], T, wood)
    );
    kart.add(makePanel([[s * 0.13, 0.34, 0.06], [s * 0.13, 0.34, -0.2], [s * 0.13, 0.42, -0.2], [s * 0.13, 0.43, 0.06]], T, wood));
    // Goussets du carénage
    kart.add(
      makePanel([[s * 0.29, 0.34, -0.5], [s * 0.29, 0.34, -0.99], [s * 0.29, 0.86, -0.96], [s * 0.29, 0.72, -0.82]], T, wood)
    );
  }

  // Carénage décagonal
  const duct = new THREE.Group();
  place(kart, duct, [0, 0.98, -0.88]);
  const R = 0.47;
  const DEPTH = 0.24;
  const corner = (i: number, r: number, z: number): Vec3 => {
    const a = ((i + 0.5) / 10) * Math.PI * 2 - Math.PI / 2;
    return [Math.cos(a) * r, Math.sin(a) * r, z];
  };
  for (let i = 0; i < 10; i++) {
    duct.add(
      makePanel(
        [corner(i, R, -DEPTH / 2), corner(i, R, DEPTH / 2), corner(i + 1, R, DEPTH / 2), corner(i + 1, R, -DEPTH / 2)],
        T,
        wood,
        { tooth: 0.06 }
      )
    );
  }
  for (const z of [-DEPTH / 2, DEPTH / 2]) {
    const ring = new THREE.Shape(Array.from({ length: 10 }, (_, i) => new THREE.Vector2(...(corner(i, R - 0.005, 0).slice(0, 2) as [number, number]))));
    ring.holes.push(new THREE.Path(Array.from({ length: 10 }, (_, i) => new THREE.Vector2(...(corner(i, R - 0.075, 0).slice(0, 2) as [number, number])))));
    const geo = new THREE.ExtrudeGeometry(ring, { depth: T, bevelEnabled: false });
    const mesh = new THREE.Mesh(geo, wood);
    mesh.castShadow = true;
    place(duct, mesh, [0, 0, z - T / 2]);
  }
  // Support moteur en étoile
  for (let i = 0; i < 3; i++) {
    const a = Math.PI / 2 + (i * Math.PI * 2) / 3;
    const [cx, cy] = [Math.cos(a), Math.sin(a)];
    const [px, py] = [-cy * 0.028, cx * 0.028];
    duct.add(
      makePanel(
        [[px, py, 0.1], [-px, -py, 0.1], [cx * 0.42 - px, cy * 0.42 - py, 0.1], [cx * 0.42 + px, cy * 0.42 + py, 0.1]],
        T,
        wood
      )
    );
  }
  cylinder(duct, 0.055, 0.12, m.anodizedDark, [0, 0, 0.05], [Math.PI / 2, 0, 0]);
  cylinder(duct, 0.057, 0.02, m.copper, [0, 0, 0.03], [Math.PI / 2, 0, 0]);

  // Hélice bipale vrillée
  const propeller = new THREE.Group();
  place(duct, propeller, [0, 0, -0.03]);
  const spinner = new THREE.Mesh(new THREE.SphereGeometry(0.045, 20, 14), m.chromeSteel);
  spinner.scale.z = 1.3;
  propeller.add(spinner);
  for (const s of [0, Math.PI]) {
    const blade = new THREE.BoxGeometry(0.34, 0.075, 0.012, 10, 1, 1);
    const pos = blade.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const r = (pos.getX(i) + 0.17) / 0.34;
      const chord = 0.55 + Math.sin(Math.min(1, r * 1.15) * Math.PI) * 0.65;
      const twist = 0.75 - r * 0.45;
      const y = pos.getY(i) * chord;
      const z = pos.getZ(i);
      pos.setXYZ(i, r * 0.34 + 0.03, y * Math.cos(twist) - z * Math.sin(twist), y * Math.sin(twist) + z * Math.cos(twist));
    }
    blade.computeVertexNormals();
    const mesh = new THREE.Mesh(blade, m.charcoalMatte);
    mesh.castShadow = true;
    place(propeller, mesh, [0, 0, 0], [0, 0, s]);
  }

  // Récepteur infrarouge sur plaque pastillée, au sommet, et ses fils jusqu'à la carte arrière
  box(kart, [0.13, 0.016, 0.24], m.pcbEmerald, [0, 1.47, -0.88]);
  box(kart, [0.05, 0.06, 0.035], m.icEpoxy, [0, 1.505, -0.95], undefined, 0.01);
  const irDome = new THREE.Mesh(new THREE.SphereGeometry(0.02, 14, 10), m.icEpoxy);
  place(kart, irDome, [0, 1.51, -0.968]);
  [0xb91c1c, 0xc2410c, 0x7c2d12].forEach((color, i) => {
    const dx = (i - 1) * 0.028;
    kart.add(
      makeCable([[dx, 1.48, -0.8], [0.12 + dx, 1.42, -0.62], [0.3 + dx, 1.05, -0.6], [0.27 + dx, 0.6, -0.58], [0.12 + dx, 0.4, -0.62]], 0.009, color)
    );
  });
  box(kart, [0.24, 0.018, 0.2], m.pcbEmerald, [0, 0.375, -0.7]);
  box(kart, [0.17, 0.032, 0.05], m.icEpoxy, [0, 0.4, -0.7]);
  cylinder(kart, 0.026, 0.07, m.pcbBlue, [0.08, 0.42, -0.64]);
  box(kart, [0.05, 0.04, 0.06], m.pcbBlue, [-0.08, 0.405, -0.64]);

  // Roues : pneus noirs striés, jante bois à rayons, axe fileté
  const tyreProfile: THREE.Vector2[] = [new THREE.Vector2(0.155, -0.1)];
  for (let i = 0; i <= 16; i++) {
    tyreProfile.push(new THREE.Vector2(i % 2 ? 0.2 : 0.208, -0.1 + (i / 16) * 0.2));
  }
  tyreProfile.push(new THREE.Vector2(0.155, 0.1));
  const tyreGeo = new THREE.LatheGeometry(tyreProfile, 40);
  const wheels: THREE.Group[] = [];
  const steered: THREE.Group[] = [];
  for (const [z, front] of [[0.58, true], [-0.72, false]] as const) {
    for (const s of [-1, 1]) {
      const pivot = new THREE.Group();
      place(kart, pivot, [s * (front ? 0.5 : 0.48), 0.21, z]);
      if (front) steered.push(pivot);
      const wheel = new THREE.Group();
      pivot.add(wheel);
      wheels.push(wheel);
      const tyre = new THREE.Mesh(tyreGeo, m.rubberBlack);
      tyre.castShadow = true;
      place(wheel, tyre, [0, 0, 0], [0, 0, Math.PI / 2]);
      place(wheel, makeSpokedDisc(0.16, 0.024, 6, wood, { hub: 0.3 }), [s * 0.075, 0, 0], [0, Math.PI / 2, 0]);
      cylinder(wheel, 0.03, 0.03, m.chromeSteel, [s * 0.1, 0, 0], [0, 0, Math.PI / 2], 6);
      cylinder(wheel, 0.013, 0.06, m.chromeSteel, [s * 0.13, 0, 0], [0, 0, Math.PI / 2], 10);
    }
  }

  // Émetteur : LED infrarouge et boutons sur carte nue, avec sa trame lumineuse
  const remote = new THREE.Group();
  place(group, remote, [-1.12, 0.16, 0.88], [0, 0.62, 0]);
  box(remote, [0.36, 0.022, 0.56], m.pcbEmerald, [0, 0.03, 0]);
  box(remote, [0.09, 0.035, 0.27], m.icEpoxy, [0.07, 0.06, 0.02]);
  for (const [bx, bz] of [[-0.09, 0.02], [-0.09, 0.18], [-0.15, 0.1], [-0.03, 0.1]] as const) {
    box(remote, [0.052, 0.024, 0.052], m.chromeSteel, [bx, 0.052, bz]);
    cylinder(remote, 0.015, 0.02, m.icEpoxy, [bx, 0.07, bz], undefined, 14);
  }
  const irMat = new THREE.MeshStandardMaterial({ color: 0xa78bfa, emissive: 0x8b5cf6, emissiveIntensity: 0.5, roughness: 0.2 });
  cylinder(remote, 0.024, 0.05, irMat, [-0.08, 0.06, -0.27], [Math.PI / 2, 0, 0], 16);
  box(remote, [0.05, 0.05, 0.02], m.icEpoxy, [0.05, 0.065, -0.2]);

  const beam = Array.from({ length: 4 }, () => {
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 8), new THREE.MeshBasicMaterial({ color: 0xc4b5fd }));
    group.add(dot);
    return dot;
  });
  const from = new THREE.Vector3(-1.28, 0.24, 0.68);
  const to = new THREE.Vector3(0.71, 1.78, -0.78);

  return {
    group,
    update: (elapsed) => {
      propeller.rotation.z = elapsed * 14;
      const turn = Math.sin(elapsed * 0.7) * 0.3;
      steered.forEach((p) => (p.rotation.y = turn));
      steering.rotation.z = -turn * 1.8;
      wheels.forEach((w) => (w.rotation.x = elapsed * 1.6));
      irMat.emissiveIntensity = Math.sin(elapsed * 9) > 0 ? 1.9 : 0.4;
      beam.forEach((dot, i) => dot.position.lerpVectors(from, to, (elapsed * 0.55 + i / 4) % 1));
    },
  };
}

/* ============================================================================
 * ROBOT SUMO — d'après sumo-cad-iso.webp et sumo-verif-ir.webp
 * ========================================================================== */
export function buildSumoRobotModel(m: StudioMaterials): ProceduralArtifact {
  const group = new THREE.Group();
  const wood = createLaserWood();
  const robot = new THREE.Group();
  group.add(robot);
  robot.scale.setScalar(1.12);
  robot.position.y = -0.03;

  const uno = new THREE.MeshStandardMaterial({ color: 0x2f9e2f, roughness: 0.4, metalness: 0.12 });
  const wheelGrey = new THREE.MeshStandardMaterial({ color: 0x6b7280, roughness: 0.55, metalness: 0.1 });

  // Deux plateaux perforés, tenons sur l'avant
  const deck = (y: number, half: number) => {
    const holes: [number, number, number, number][] = [];
    for (let i = 0; i < 6; i++) for (const v of [0.08, half * 2 - 0.12]) holes.push([0.12 + i * 0.15, v, 0.034, 0.034]);
    robot.add(
      makePanel([[-0.54, y, half], [0.54, y, half], [0.54, y, -half], [-0.54, y, -half]], 0.045, wood, { tooth: 0.15, holes })
    );
  };
  deck(0.42, 0.56);
  deck(0.72, 0.6);
  for (const x of [-0.42, 0.42]) for (const z of [-0.44, 0.44]) cylinder(robot, 0.028, 0.28, m.brushedAlu, [x, 0.57, z], undefined, 6);

  // Lame frontale en bois, face au ring
  robot.add(
    makePanel([[-0.6, 0.17, 0.72], [0.6, 0.17, 0.72], [0.6, 0.86, 0.618], [-0.6, 0.86, 0.618]], 0.045, wood, {
      tooth: 0.11,
      holes: [[0.39, 0.42, 0.42, 0.18], [0.1, 0.22, 0.16, 0.05], [0.94, 0.22, 0.16, 0.05], [0.52, 0.22, 0.16, 0.05]],
    })
  );
  for (const x of [-0.4, 0, 0.4]) {
    robot.add(makePanel([[x, 0.4, 0.69], [x, 0.4, 0.42], [x, 0.24, 0.7]], 0.04, wood));
  }

  // Télémètre à ultrasons dans la fenêtre de la lame
  box(robot, [0.42, 0.19, 0.02], m.pcbBlue, [0, 0.67, 0.612], [-0.15, 0, 0]);
  for (const x of [-0.12, 0.12]) {
    cylinder(robot, 0.075, 0.13, m.brushedAlu, [x, 0.678, 0.677], [Math.PI / 2 - 0.15, 0, 0], 28);
    cylinder(robot, 0.06, 0.012, m.charcoalMatte, [x, 0.688, 0.742], [Math.PI / 2 - 0.15, 0, 0], 28);
  }

  // Capteurs de distance infrarouges aux deux coins
  for (const s of [-1, 1]) {
    const ir = new THREE.Group();
    place(robot, ir, [s * 0.4, 0.85, 0.44], [0, s * 0.45, 0]);
    box(ir, [0.3, 0.12, 0.1], m.icEpoxy, [0, 0, 0], undefined, 0.015);
    for (const x of [-0.08, 0.08]) {
      cylinder(ir, 0.045, 0.06, m.rubberBlack, [x, 0.01, 0.06], [Math.PI / 2, 0, 0], 18);
      cylinder(ir, 0.032, 0.012, m.smokedGlass, [x, 0.01, 0.094], [Math.PI / 2, 0, 0], 18);
    }
    box(ir, [0.1, 0.05, 0.05], m.ptfeWhite, [0, -0.02, -0.07]);
  }

  // Shield de commande : microcontrôleur DIP-28, embase USB, connecteurs, quartz
  const board = new THREE.Group();
  place(robot, board, [0, 0.79, -0.12]);
  box(board, [0.78, 0.03, 0.88], uno, [0, 0, 0]);
  box(board, [0.13, 0.07, 0.52], m.icEpoxy, [0.12, 0.05, -0.08], undefined, 0.01);
  const legGeo = new THREE.BoxGeometry(0.018, 0.05, 0.012);
  for (let i = 0; i < 14; i++) {
    for (const s of [-1, 1]) place(board, new THREE.Mesh(legGeo, m.chromeSteel), [0.12 + s * 0.075, 0.035, -0.31 + i * 0.035]);
  }
  const chipLabel = new THREE.Mesh(
    new THREE.PlaneGeometry(0.44, 0.1),
    new THREE.MeshBasicMaterial({ map: makeLabelTexture({ bg: '#121519', fg: '#CBD5E1', lines: ['ATMEGA328P-PU'], width: 512, height: 116 }) })
  );
  place(board, chipLabel, [0.12, 0.0865, -0.08], [-Math.PI / 2, 0, Math.PI / 2]);
  for (const [x, len, z] of [[-0.35, 0.4, -0.18], [-0.35, 0.3, 0.22], [0.35, 0.36, -0.22], [0.35, 0.34, 0.2]] as const) {
    box(board, [0.055, 0.1, len], m.icEpoxy, [x, 0.06, z]);
  }
  box(board, [0.22, 0.17, 0.24], m.brushedAlu, [-0.12, 0.1, 0.36], undefined, 0.012);
  box(board, [0.16, 0.12, 0.02], m.charcoalMatte, [-0.12, 0.1, 0.484]);
  box(board, [0.1, 0.035, 0.05], m.chromeSteel, [-0.12, 0.035, 0.1], undefined, 0.012);
  for (const x of [-0.24, -0.15]) cylinder(board, 0.036, 0.09, m.chromeSteel, [x, 0.06, -0.02]);
  for (let i = 0; i < 3; i++) for (let k = 0; k < 2; k++) box(board, [0.014, 0.1, 0.014], m.enigGold, [0.24 + k * 0.035, 0.06, 0.34 + i * 0.035]);
  const powerLed = box(board, [0.035, 0.02, 0.022], m.accentGlow, [-0.2, 0.028, -0.3]);
  powerLed.castShadow = false;

  // Pont en H entre les plateaux, accumulateur, récepteur de départ
  box(robot, [0.72, 0.03, 0.62], uno, [0, 0.47, -0.1]);
  box(robot, [0.2, 0.13, 0.03], m.icEpoxy, [0.12, 0.55, -0.3]);
  box(robot, [0.2, 0.17, 0.1], m.brushedAlu, [0.12, 0.57, -0.37]);
  box(robot, [0.36, 0.15, 0.3], m.pcbBlue, [-0.14, 0.56, 0.12], undefined, 0.03);
  const startPcb = new THREE.MeshStandardMaterial({ color: 0xdc3b1e, roughness: 0.42 });
  box(robot, [0.2, 0.022, 0.24], startPcb, [-0.12, 0.99, -0.32], [0.16, 0.3, 0]);
  box(robot, [0.055, 0.05, 0.04], m.icEpoxy, [-0.13, 1.03, -0.27], [0.16, 0.3, 0]);
  box(robot, [0.07, 0.05, 0.07], m.ptfeWhite, [-0.1, 1.01, -0.4], [0.16, 0.3, 0]);

  // Nappe de fils de la photo de vérification
  [0x7c3aed, 0x9ca3af, 0xf3f4f6, 0xea580c, 0xeab308].forEach((color, i) => {
    const x = 0.33 - i * 0.012;
    robot.add(
      makeCable([[x, 0.9, -0.3 + i * 0.05], [0.42, 1.06 + i * 0.015, -0.42 + i * 0.03], [0.32 - i * 0.02, 0.92, -0.62 - i * 0.012], [0.16 + i * 0.03, 0.62, -0.58]], 0.013, color)
    );
  });

  // Capteurs de ligne sous l'avant et bille d'appui
  for (const x of [-0.34, 0.34]) {
    box(robot, [0.14, 0.02, 0.12], uno, [x, 0.24, 0.52]);
    box(robot, [0.07, 0.07, 0.07], m.icEpoxy, [x, 0.2, 0.52]);
  }
  const caster = new THREE.Mesh(new THREE.SphereGeometry(0.075, 20, 14), m.chromeSteel);
  place(robot, caster, [0, 0.2, -0.42]);
  cylinder(robot, 0.09, 0.16, m.charcoalMatte, [0, 0.32, -0.42]);

  // Grandes roues grises à cinq branches, bande de roulement caoutchouc, motoréducteurs
  const greyPair: FaceEdge = [wheelGrey, wheelGrey];
  const wheels: THREE.Group[] = [];
  for (const s of [-1, 1]) {
    const wheel = new THREE.Group();
    place(robot, wheel, [s * 0.67, 0.53, -0.06]);
    wheels.push(wheel);
    const spin = new THREE.Group();
    spin.rotation.y = Math.PI / 2;
    wheel.add(spin);
    spin.add(makeSpokedDisc(0.385, 0.1, 5, greyPair, { rim: 0.2, hub: 0.24, spokeWidth: 0.42 }));
    const tyre = new THREE.Mesh(new THREE.TorusGeometry(0.39, 0.026, 10, 56), m.rubberBlack);
    tyre.scale.z = 2;
    tyre.castShadow = true;
    spin.add(tyre);
    cylinder(wheel, 0.03, 0.14, m.chromeSteel, [0, 0, 0], [0, 0, Math.PI / 2], 12);
    box(robot, [0.3, 0.17, 0.2], m.brushedAlu, [s * 0.4, 0.3, -0.06], undefined, 0.02);
    cylinder(robot, 0.075, 0.2, m.chromeSteel, [s * 0.18, 0.3, -0.06], [0, 0, Math.PI / 2]);
  }

  return {
    group,
    update: (elapsed) => {
      // Recherche de l'adversaire : le robot pivote, les roues tournent en sens opposés
      const yaw = Math.sin(elapsed * 0.8) * 0.32;
      robot.rotation.y = 0.95 + yaw;
      wheels[0].rotation.x = yaw * 1.8;
      wheels[1].rotation.x = -yaw * 1.8;
    },
  };
}
