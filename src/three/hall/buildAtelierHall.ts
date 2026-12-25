import * as THREE from 'three';
import { RoundedBoxGeometry, createStudioMaterials, makeCable } from '../core/proceduralKit';
import {
  POLE_ACCENT_HEX,
  buildHeaderPlaque,
  buildMiniatureArtifact,
  createArchMaterials,
  enableModelShadows,
  makeDarkWalnutFloorTexture,
  setupCozyAtelierLightingRig,
  type BuiltHallScene,
  type HallZoneBinding,
} from './hallArchKit';
import {
  attachPosterHitbox,
  buildAnechoicFoamWall,
  buildBenchInstruments,
  buildDetailedReworkTools,
  buildDevDeskProps,
  buildEbayRepairBox,
  buildIotBottomShelfGear,
  buildIotTopShelfGear,
  buildLeftSideWallDecor,
  buildPersonalBookshelf,
  buildPersonalPoster,
  buildPlaSpool,
  buildRfShackGearProps,
  buildRunningCornerProps,
  buildToolCabinet,
  buildToolPegboard,
  buildWallBinRack,
  buildWorkshopStool,
  makeComponentHopperBin,
  makeSoftRadialHaloTexture,
} from './workshopPropsKit';
import { bakeStaticSteps } from '../core/staticBake';
import { buildRepairBench } from './repairBench';
import { benchRepairs } from '../../content/repairs';
import type { ProjectPole } from '../../content/projects';

/* ============================================================================
 * Helper: Cozy Central Woven Atelier Rug (Charcoal Slate + Warm Terracotta Border)
 * ========================================================================== */
function makeCozyAtelierRug(): THREE.Mesh {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d')!;

  // Rich charcoal-indigo woven base
  ctx.fillStyle = '#252A34';
  ctx.fillRect(0, 0, 512, 256);

  // Subtle woven fabric horizontal/vertical grain
  for (let y = 0; y < 256; y += 4) {
    ctx.fillStyle = y % 8 === 0 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.08)';
    ctx.fillRect(0, y, 512, 2);
  }
  for (let x = 0; x < 512; x += 6) {
    ctx.fillStyle = 'rgba(255,255,255,0.02)';
    ctx.fillRect(x, 0, 2, 256);
  }

  // Warm woven terracotta & ochre geometric border (adds warm home-studio life!)
  ctx.strokeStyle = '#B45309';
  ctx.lineWidth = 8;
  ctx.strokeRect(18, 18, 476, 220);

  ctx.strokeStyle = 'rgba(245, 158, 11, 0.35)';
  ctx.lineWidth = 2;
  ctx.strokeRect(30, 30, 452, 196);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;

  const rug = new THREE.Mesh(
    new THREE.BoxGeometry(7.2, 0.018, 3.25),
    new THREE.MeshStandardMaterial({ map: tex, roughness: 0.94, metalness: 0.02 })
  );
  rug.receiveShadow = true;
  return rug;
}

/* ============================================================================
 * MAQUETTE 01 — L'ATELIER COSY & CHALEUREUX DE MATHIEU (ALIGNED 3-WALL ROOM)
 * - Mathematically watertight 3-wall room (\_______/) sharing exact corner hinges:
 *   zero crown/ceiling misalignment, zero clipped posters!
 * - Rich dark walnut hardwood floor + cozy central woven rug
 * - Warm golden central room lighting + practical local task lights + drifting dust motes
 *   (no flat full-bright whitewash, no industrial ceiling pipes, no jiggle!)
 * - Soft organic radial halo on hover
 * ========================================================================== */
export function* buildAtelierHallSteps(scene: THREE.Scene): Generator<void, BuiltHallScene> {
  const arch = createArchMaterials();
  const studioMat = createStudioMaterials(0x10b981);
  setupCozyAtelierLightingRig(scene);

  // Cozy warm-greige plaster walls (soft & inviting under golden central light, not blinding white!)
  const cozyWallMat = new THREE.MeshStandardMaterial({
    color: 0xcbc2b4,
    roughness: 0.86,
    metalness: 0.02,
  });

  // --- 1. RICH DARK WALNUT FLOOR + COZY CENTRAL WOVEN RUG ---
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(28, 22),
    new THREE.MeshStandardMaterial({
      map: makeDarkWalnutFloorTexture(),
      roughness: 0.48,
      metalness: 0.06,
    })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  const centerRug = makeCozyAtelierRug();
  centerRug.position.set(0.1, 0.009, 0.42);
  scene.add(centerRug);

  // Soft warm plaster ceiling overhead
  const ceiling = new THREE.Mesh(
    new THREE.PlaneGeometry(28, 20),
    new THREE.MeshStandardMaterial({ color: 0xbcb3a5, roughness: 0.92 })
  );
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.set(0, 4.78, 0.6);
  scene.add(ceiling);

  // --- 2. EXACT MATHEMATICALLY WATERTIGHT 3-WALL ARCHITECTURE (\_______/) ---
  const CL_X = -3.36;
  const CR_X = 3.48;
  const WALL_Z = -2.6;
  const WING_ANGLE = 0.62; // Cozy wrap-around angle so both outer side walls stay clearly visible!
  const WING_LEN = 5.45;
  const WALL_H = 4.82;

  function addSeamlessWallSegment(x0: number, z0: number, x1: number, z1: number) {
    const dx = x1 - x0;
    const dz = z1 - z0;
    const len = Math.hypot(dx, dz);
    const angle = -Math.atan2(dz, dx);

    const seg = new THREE.Group();
    seg.position.set((x0 + x1) / 2, 0, (z0 + z1) / 2);
    seg.rotation.y = angle;
    scene.add(seg);

    // Wall slab recessed behind the inner room plane (z = -0.15) so inner face sits at exact z = 0!
    const wall = new THREE.Mesh(new THREE.BoxGeometry(len + 0.08, WALL_H, 0.3), cozyWallMat);
    wall.position.set(0, WALL_H / 2, -0.15);
    wall.receiveShadow = true;
    seg.add(wall);

    // Continuous dark walnut baseboard flush on inner room face
    const base = new THREE.Mesh(new THREE.BoxGeometry(len + 0.06, 0.16, 0.06), arch.walnutWood);
    base.position.set(0, 0.08, 0.025);
    seg.add(base);

    // Continuous warm oak crown molding flush along exact ceiling line (100% level across all 3 walls!)
    const crown = new THREE.Mesh(new THREE.BoxGeometry(len + 0.08, 0.12, 0.12), arch.oakWood);
    crown.position.set(0, 4.72, 0.04);
    seg.add(crown);

    // Continuous discreet electrical workbench raceway (goulotte 230V)
    const raceway = new THREE.Mesh(new THREE.BoxGeometry(len - 0.1, 0.095, 0.045), arch.whiteFrame);
    raceway.position.set(0, 1.15, 0.022);
    seg.add(raceway);
  }

  const leftOuterX = CL_X - WING_LEN * Math.cos(WING_ANGLE);
  const leftOuterZ = WALL_Z + WING_LEN * Math.sin(WING_ANGLE);
  const rightOuterX = CR_X + WING_LEN * Math.cos(WING_ANGLE);
  const rightOuterZ = WALL_Z + WING_LEN * Math.sin(WING_ANGLE);

  // Build ALL THREE walls from shared exact hinge vertices!
  addSeamlessWallSegment(leftOuterX, leftOuterZ, CL_X, WALL_Z);
  addSeamlessWallSegment(CL_X, WALL_Z, CR_X, WALL_Z);
  addSeamlessWallSegment(CR_X, WALL_Z, rightOuterX, rightOuterZ);

  // Clean vertical architectural oak corner trims sealing both exact corner seams Floor -> Ceiling!
  [
    [CL_X, WALL_Z],
    [CR_X, WALL_Z],
  ].forEach(([cx, cz]) => {
    const cornerFillet = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, WALL_H, 12), arch.walnutWood);
    cornerFillet.position.set(cx, WALL_H / 2, cz);
    scene.add(cornerFillet);
  });

  // =========================================================================
  // HELPER: Soft Luminous Radial Halo Zone Registration (ZERO Jiggle, ZERO Cones!)
  // Uses 1 shared hover PointLight instead of 4 separate lights to speed up PBR shader compilation.
  // =========================================================================
  const zones: HallZoneBinding[] = [];
  const sharedHoverAuraLight = new THREE.PointLight(0x10b981, 0.0, 5.2);
  sharedHoverAuraLight.position.set(0, 2.0, 0);
  scene.add(sharedHoverAuraLight);
  const zoneAuraStates: { pos: THREE.Vector3; accent: number; blend: number }[] = [];

  function registerZone(cfg: {
    pole: ProjectPole;
    parent: THREE.Object3D;
    localCenter: THREE.Vector3;
    hitSize: [number, number, number];
    labelWorldAnchor: THREE.Vector3;
    focusTarget: THREE.Vector3;
    plaqueLocalPos: THREE.Vector3;
    num: string;
    title: string;
    artifacts: { group: THREE.Group; update: (e: number) => void; baseY: number }[];
    extraUpdate?: (elapsed: number, hoverBlend: number) => void;
  }) {
    const accent = POLE_ACCENT_HEX[cfg.pole];
    const accentStr = `#${accent.toString(16).padStart(6, '0')}`;

    const plaque = buildHeaderPlaque(cfg.num, cfg.title, accentStr);
    plaque.position.copy(cfg.plaqueLocalPos);
    cfg.parent.add(plaque);

    // Soft organic radial halo on floor + gentle ambient aura on wall behind station
    const haloTex = makeSoftRadialHaloTexture(accent);

    const floorHaloMat = new THREE.MeshBasicMaterial({
      map: haloTex,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
    });
    const floorHalo = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 2.5), floorHaloMat);
    floorHalo.rotation.x = -Math.PI / 2;
    floorHalo.position.set(cfg.localCenter.x, 0.025, cfg.localCenter.z + 0.12);
    cfg.parent.add(floorHalo);

    const backAuraMat = new THREE.MeshBasicMaterial({
      map: haloTex,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
    });
    const backAura = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 2.5), backAuraMat);
    backAura.position.set(cfg.localCenter.x, 1.85, 0.03);
    cfg.parent.add(backAura);

    cfg.parent.updateMatrixWorld(true);
    const auraWorldPos = new THREE.Vector3(
      cfg.localCenter.x,
      2.0,
      cfg.localCenter.z + 0.35
    ).applyMatrix4(cfg.parent.matrixWorld);
    const auraState = { pos: auraWorldPos, accent, blend: 0 };
    zoneAuraStates.push(auraState);

    const hitBox = new THREE.Mesh(
      new THREE.BoxGeometry(cfg.hitSize[0], cfg.hitSize[1], cfg.hitSize[2]),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hitBox.position.set(cfg.localCenter.x, cfg.hitSize[1] / 2 + 0.08, cfg.localCenter.z);
    hitBox.userData = { pole: cfg.pole };
    cfg.parent.add(hitBox);

    zones.push({
      pole: cfg.pole,
      hitMeshes: [hitBox],
      labelAnchor: cfg.labelWorldAnchor,
      focusTarget: cfg.focusTarget,
      onUpdate: (_dt, elapsed, hoverBlend, reducedMotion) => {
        floorHaloMat.opacity = 0.2 + hoverBlend * 0.72;
        floorHalo.scale.setScalar(1 + hoverBlend * 0.14);
        backAuraMat.opacity = hoverBlend * 0.52;
        auraState.blend = hoverBlend;

        cfg.artifacts.forEach((a) => {
          a.group.position.y = a.baseY + hoverBlend * 0.035;
          if (!reducedMotion) {
            a.update(elapsed);
          }
        });
        cfg.extraUpdate?.(elapsed, hoverBlend);
      },
    });
  }

  const secretHitMeshes: THREE.Object3D[] = [];
  let solderingGlowMat: THREE.MeshStandardMaterial | null = null;

  // =========================================================================
  // ZONE 01 (Rooted cleanly on Left Wing Wall from exact Corner CL!):
  // ULTRA-DETAILED ESD SOLDERING & REPAIR WORKBENCH + HOPPER BINS ONLY HERE!
  // =========================================================================
  {
    // Local origin = exact Left Corner CL! Local -X runs cleanly along Left Wall, +Z into room!
    const leftWing = new THREE.Group();
    leftWing.position.set(CL_X, 0, WALL_Z);
    leftWing.rotation.y = WING_ANGLE;
    scene.add(leftWing);

    const bx = -1.86; // 0.62m clear margin from corner 0 -> ZERO clipping!
    const bz = 0.8;
    const w = 2.48;
    const d = 1.22;
    const h = 0.92;

    // Thick Butcher-Block Oak Workbench + Lower Shelf
    const top = new THREE.Mesh(new RoundedBoxGeometry(w, 0.085, d, 2, 0.015), arch.oakWood);
    top.position.set(bx, h, bz);
    top.castShadow = true;
    top.receiveShadow = true;
    leftWing.add(top);
    yield;

    const lowShelf = new THREE.Mesh(new RoundedBoxGeometry(w - 0.16, 0.045, d - 0.2, 2, 0.01), arch.oakWood);
    lowShelf.position.set(bx, 0.25, bz - 0.04);
    lowShelf.castShadow = true;
    lowShelf.receiveShadow = true;
    leftWing.add(lowShelf);
    yield;

    [-w / 2 + 0.12, w / 2 - 0.12].forEach((lx) => {
      [-d / 2 + 0.1, d / 2 - 0.1].forEach((lz) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.072, h, 0.072), arch.blackSteel);
        leg.position.set(bx + lx, h / 2, bz + lz);
        leg.castShadow = true;
        leg.receiveShadow = true;
        leftWing.add(leg);
      });
    });

    // Lower shelf: Open "eBay · REWORK" box + 3 Large Stacking Component Hopper Bins (ONLY on Left Workbench!)
    const ebayBox = buildEbayRepairBox();
    ebayBox.position.set(bx - 0.68, 0.275, bz + 0.04);
    ebayBox.rotation.y = 0.16;
    enableModelShadows(ebayBox);
    leftWing.add(ebayBox);
    yield;

    [
      { dx: 0.04, col: 0xdc2626, lbl: 'TRANSFO' },
      { dx: 0.39, col: 0x2563eb, lbl: 'CABLES' },
      { dx: 0.74, col: 0xeab308, lbl: 'BOITIERS' },
    ].forEach((b) => {
      const bin = makeComponentHopperBin({ colorHex: b.col, label: b.lbl, scale: 1.66 });
      bin.position.set(bx + b.dx, 0.275, bz + 0.06);
      enableModelShadows(bin);
      leftWing.add(bin);
    });

    // Red Rolling Steel Tool Cabinet + Outer-Left Side Wall Life Props (completely framed!)
    const toolCab = buildToolCabinet(arch, studioMat);
    toolCab.position.set(bx - 1.82, 0, bz - 0.04);
    toolCab.rotation.y = 0.12;
    enableModelShadows(toolCab);
    leftWing.add(toolCab);
    yield;

    const leftSideDecor = buildLeftSideWallDecor(arch, studioMat);
    leftSideDecor.position.set(bx - 2.02, 0, 0.03);
    enableModelShadows(leftSideDecor);
    leftWing.add(leftSideDecor);
    yield;

    // Swivel Workshop Stool
    const stool = buildWorkshopStool(arch, studioMat);
    stool.position.set(bx - 0.8, 0, bz + 0.86);
    enableModelShadows(stool);
    leftWing.add(stool);
    yield;

    // ESD Mat + Detailed Soldering/Rework Station + 3ème main + Scope + Multimeter
    const esdMat = new THREE.Mesh(new RoundedBoxGeometry(1.64, 0.014, 0.84, 2, 0.005), arch.esdGreen);
    esdMat.position.set(bx - 0.04, h + 0.05, bz + 0.12);
    esdMat.receiveShadow = true;
    leftWing.add(esdMat);
    yield;

    const { reworkStation, oscilloscope, multimeter, ironGlowMat } = buildBenchInstruments(studioMat);
    reworkStation.position.set(bx - 0.9, h + 0.045, bz - 0.24);
    reworkStation.rotation.y = 0.22;
    enableModelShadows(reworkStation);
    leftWing.add(reworkStation);
    yield;
    solderingGlowMat = ironGlowMat;

    const reworkTools = buildDetailedReworkTools(studioMat);
    reworkTools.position.set(bx - 0.5, h + 0.055, bz + 0.24);
    enableModelShadows(reworkTools);
    leftWing.add(reworkTools);
    yield;

    // Le poste à souder mène aussi au carnet de réparations
    const solderingHit = new THREE.Mesh(
      new THREE.BoxGeometry(0.84, 0.46, 0.88),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    solderingHit.position.set(bx - 0.88, h + 0.24, bz + 0.02);
    solderingHit.userData = { action: 'repair', id: '' };
    leftWing.add(solderingHit);
    yield;
    secretHitMeshes.push(solderingHit);

    oscilloscope.position.set(bx - 0.1, h + 0.045, bz - 0.36);
    enableModelShadows(oscilloscope);
    leftWing.add(oscilloscope);
    yield;

    multimeter.position.set(bx + 0.94, h + 0.045, bz + 0.24);
    multimeter.rotation.y = -0.25;
    enableModelShadows(multimeter);
    leftWing.add(multimeter);
    yield;

    const pcb = buildMiniatureArtifact('pcb-bio', POLE_ACCENT_HEX['hardware-pcb'], 0.42);
    pcb.group.position.set(bx + 0.16, h + 0.06, bz + 0.16);
    pcb.group.rotation.y = -0.18;
    enableModelShadows(pcb.group);
    leftWing.add(pcb.group);
    yield;

    const rafale = buildMiniatureArtifact('rafale', 0xd97706, 0.36);
    rafale.group.position.set(bx + 0.78, h + 0.05, bz - 0.18);
    rafale.group.rotation.y = 0.18;
    enableModelShadows(rafale.group);
    leftWing.add(rafale.group);
    yield;

    // FLUSH WALL-MOUNTED TOOL PEGBOARD + 12 STACKING HOPPER BINS (z = 0.04 right on Left Wall!)
    const pegboard = buildToolPegboard(arch, studioMat);
    pegboard.position.set(bx - 0.56, 1.84, 0.04);
    enableModelShadows(pegboard);
    leftWing.add(pegboard);
    yield;

    const binRack = buildWallBinRack(arch);
    binRack.position.set(bx + 0.66, 1.84, 0.04);
    enableModelShadows(binRack);
    leftWing.add(binRack);
    yield;

    // Upper Oak Wall Shelf + Warm Under-Shelf Bench LED Task Strip!
    const upperShelf = new THREE.Mesh(new RoundedBoxGeometry(2.44, 0.052, 0.44, 2, 0.01), arch.oakWood);
    upperShelf.position.set(bx, 2.54, 0.22);
    upperShelf.castShadow = true;
    upperShelf.receiveShadow = true;
    leftWing.add(upperShelf);
    yield;

    const benchLedStrip = new THREE.Mesh(
      new THREE.BoxGeometry(2.14, 0.02, 0.025),
      new THREE.MeshBasicMaterial({ color: 0xffe4b5 })
    );
    benchLedStrip.position.set(bx, 2.505, 0.2);
    leftWing.add(benchLedStrip);
    yield;

    const benchTaskLight = new THREE.PointLight(0xffd296, 3.6, 4.2, 1.5);
    benchTaskLight.position.set(bx, 2.34, 0.52);
    leftWing.add(benchTaskLight);
    yield;

    const pinball = buildMiniatureArtifact('pinball', 0xd97706, 0.34);
    pinball.group.position.set(bx - 0.72, 2.58, 0.24);
    pinball.group.rotation.y = 0.14;
    enableModelShadows(pinball.group);
    leftWing.add(pinball.group);
    yield;

    const bath = buildMiniatureArtifact('bath', 0x10b981, 0.34);
    bath.group.position.set(bx + 0.04, 2.58, 0.24);
    bath.group.rotation.y = -0.14;
    enableModelShadows(bath.group);
    leftWing.add(bath.group);
    yield;

    // Posters cleanly mounted flush on the Left Wall with full margins!
    const resistorPoster = buildPersonalPoster('resistor-chart', arch, 0.68, 0.88);
    resistorPoster.position.set(bx - 1.98, 2.56, 0.04);
    leftWing.add(resistorPoster);
    yield;

    const rafalePoster = buildPersonalPoster('rafale-blueprint', arch, 0.58, 0.74);
    rafalePoster.position.set(bx + 0.84, 3.0, 0.04);
    leftWing.add(rafalePoster);
    yield;

    leftWing.updateMatrixWorld(true);
    const label1World = new THREE.Vector3(bx + 0.1, 0.14, bz + 1.48).applyMatrix4(leftWing.matrixWorld);
    const focus1World = new THREE.Vector3(bx * 0.52, 1.5, bz).applyMatrix4(leftWing.matrixWorld);

    registerZone({
      pole: 'hardware-pcb',
      parent: leftWing,
      localCenter: new THREE.Vector3(bx, 0, bz),
      hitSize: [2.62, 3.05, 1.8],
      labelWorldAnchor: label1World,
      focusTarget: focus1World,
      plaqueLocalPos: new THREE.Vector3(bx, 3.64, 0.04),
      num: '01',
      title: 'PAILLASSE PCB',
      artifacts: [
        { ...pcb, baseY: h + 0.06 },
        { ...rafale, baseY: h + 0.05 },
        { ...pinball, baseY: 2.58 },
        { ...bath, baseY: 2.58 },
      ],
    });
  }

  // =========================================================================
  // ZONE 02 (Center-Left Wall, x = -1.88 -> 0.48m clear from left corner -3.36!):
  // 3D PYRAMIDAL RF ANECHOIC WALL + HB9CV + IC-705 + AUTHENTIC RF SHACK GEAR
  // =========================================================================
  {
    const z2 = new THREE.Group();
    z2.position.set(-1.88, 0, WALL_Z);
    scene.add(z2);

    const bz = 0.94;

    // 3D Pyramidal RF Anechoic Absorber Wall flush on Center Wall (100% unobstructed!)
    const anechoicWall = buildAnechoicFoamWall(2.02, 1.66, 13, 10);
    anechoicWall.position.set(0, 1.98, 0.04);
    z2.add(anechoicWall);
    yield;

    // Subtle cool cyan SDR screen glow illuminating the RF shack desk
    const rfGlow = new THREE.PointLight(0x38bdf8, 1.8, 3.2, 1.6);
    rfGlow.position.set(0.32, 1.42, bz + 0.48);
    z2.add(rfGlow);
    yield;

    // Oak RF Shack Desk + Lower Storage Shelf
    const top = new THREE.Mesh(new RoundedBoxGeometry(2.02, 0.08, 1.08, 2, 0.015), arch.oakWood);
    top.position.set(0, 0.88, bz);
    top.castShadow = true;
    top.receiveShadow = true;
    z2.add(top);
    yield;

    const lowShelf = new THREE.Mesh(new RoundedBoxGeometry(1.88, 0.045, 0.88, 2, 0.01), arch.oakWood);
    lowShelf.position.set(0, 0.24, bz - 0.04);
    lowShelf.castShadow = true;
    lowShelf.receiveShadow = true;
    z2.add(lowShelf);
    yield;

    [-0.91, 0.91].forEach((lx) => {
      [-0.43, 0.43].forEach((lz) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.062, 0.88, 0.062), arch.blackSteel);
        leg.position.set(lx, 0.44, bz + lz);
        leg.castShadow = true;
        leg.receiveShadow = true;
        z2.add(leg);
      });
    });

    // Authentic RF Shack Lower Shelf: RG-58 Coax Reel + SWR Meter + VHF Walkie-Talkie + 50Ω Dummy Load + Headset (NO Hopper Bins!)
    const coaxReel = buildPlaSpool(0x1e293b);
    coaxReel.position.set(-0.68, 0.33, bz + 0.04);
    coaxReel.scale.setScalar(1.04);
    enableModelShadows(coaxReel);
    z2.add(coaxReel);
    yield;

    const rfGear = buildRfShackGearProps(arch, studioMat);
    rfGear.position.set(-0.04, 0.265, bz);
    enableModelShadows(rfGear);
    z2.add(rfGear);
    yield;

    // 3-Leg Black Tripod holding HB9CV Antenna
    const triX = -0.45;
    const triZ = bz - 0.14;
    const triCol = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.032, 0.92, 12), arch.blackSteel);
    triCol.position.set(triX, 1.38, triZ);
    triCol.castShadow = true;
    z2.add(triCol);
    yield;
    for (let l = 0; l < 3; l++) {
      const a = (l / 3) * Math.PI * 2 + 0.3;
      const tLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.011, 0.42, 8), arch.blackSteel);
      tLeg.position.set(triX + Math.cos(a) * 0.12, 1.06, triZ + Math.sin(a) * 0.12);
      tLeg.rotation.z = Math.cos(a) * 0.45;
      tLeg.rotation.x = -Math.sin(a) * 0.45;
      tLeg.castShadow = true;
      z2.add(tLeg);
    }

    const hb9cv = buildMiniatureArtifact('hb9cv', POLE_ACCENT_HEX['rf-sdr'], 0.45);
    hb9cv.group.position.set(triX, 1.62, triZ);
    hb9cv.group.rotation.y = 0.08;
    enableModelShadows(hb9cv.group);
    z2.add(hb9cv.group);
    yield;

    // Icom IC-705 SDR with fixed 90° BNC elbow + live scrolling waterfall!
    const sdr = buildMiniatureArtifact('sdr', POLE_ACCENT_HEX['rf-sdr'], 0.48);
    sdr.group.position.set(0.35, 0.94, bz + 0.14);
    sdr.group.rotation.y = -0.18;
    enableModelShadows(sdr.group);
    z2.add(sdr.group);
    yield;

    z2.add(
      makeCable(
        [
          [triX, 1.62, triZ],
          [triX + 0.16, 1.36, triZ + 0.08],
          [0.14, 1.04, bz + 0.1],
        ],
        0.014,
        0x1e293b
      )
    );

    // VHF 144 MHz (CLICKABLE -> Amateur Radio License modal!) & Corkboard posters above Anechoic Foam Wall
    const hamPoster = buildPersonalPoster('ham-144mhz', arch, 0.62, 0.78);
    hamPoster.position.set(-0.52, 3.24, 0.04);
    secretHitMeshes.push(attachPosterHitbox(hamPoster, 'radio-license', 0.62, 0.78));
    z2.add(hamPoster);
    yield;

    const corkPoster = buildPersonalPoster('corkboard', arch, 0.62, 0.78);
    corkPoster.position.set(0.52, 3.24, 0.04);
    z2.add(corkPoster);
    yield;

    registerZone({
      pole: 'rf-sdr',
      parent: z2,
      localCenter: new THREE.Vector3(0, 0, bz),
      hitSize: [2.16, 2.72, 1.72],
      labelWorldAnchor: new THREE.Vector3(-1.88, 0.14, WALL_Z + bz + 1.34),
      focusTarget: new THREE.Vector3(-0.95, 1.56, -1.0),
      plaqueLocalPos: new THREE.Vector3(0, 3.84, 0.04),
      num: '02',
      title: 'SHACK RF / ANÉCHOÏQUE',
      artifacts: [
        { ...hb9cv, baseY: 1.62 },
        { ...sdr, baseY: 0.94 },
      ],
    });
  }

  // =========================================================================
  // ZONE 03 (Center-Right Wall, x = +0.52): 4-TIER IOT & ROBOTICS RACK
  // Authentic IoT Gear on Bottom & Top Shelves (ZERO Hopper Bins!)
  // =========================================================================
  let updateWeatherStation: ((elapsed: number) => void) | null = null;
  {
    const z3 = new THREE.Group();
    z3.position.set(0.52, 0, WALL_Z);
    scene.add(z3);

    const bz = 0.86;
    const rackW = 2.22;
    const rackD = 1.02;
    const rackH = 2.74;

    [-rackW / 2, rackW / 2].forEach((rx) => {
      [-rackD / 2, rackD / 2].forEach((rz) => {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.062, rackH, 0.062), arch.blackSteel);
        post.position.set(rx, rackH / 2, bz + rz);
        post.castShadow = true;
        post.receiveShadow = true;
        z3.add(post);
      });
    });

    [0.14, 0.72, 1.68, 2.68].forEach((sy) => {
      const shelf = new THREE.Mesh(new RoundedBoxGeometry(rackW + 0.04, 0.058, rackD, 2, 0.012), arch.oakWood);
      shelf.position.set(0, sy, bz);
      shelf.castShadow = true;
      shelf.receiveShadow = true;
      z3.add(shelf);
    });

    // Subtle warm shelf LED strips illuminating the IoT prototypes inside the rack!
    [1.64, 2.64].forEach((ly) => {
      const strip = new THREE.Mesh(
        new THREE.BoxGeometry(rackW - 0.18, 0.018, 0.022),
        new THREE.MeshBasicMaterial({ color: 0xffe4b5 })
      );
      strip.position.set(0, ly, bz - 0.28);
      z3.add(strip);
    });
    const rackLight = new THREE.PointLight(0xffd296, 2.8, 3.8, 1.5);
    rackLight.position.set(0, 2.15, bz + 0.25);
    z3.add(rackLight);
    yield;

    // Bottom shelf: LiPo Smart Charger + 3S Pack, 24V DIN PSU, Breadboard w/ ESP32 & LoRa Gateway!
    const iotBottom = buildIotBottomShelfGear(arch, studioMat);
    iotBottom.position.set(0, 0.17, bz);
    enableModelShadows(iotBottom);
    z3.add(iotBottom);
    yield;

    const sumo = buildMiniatureArtifact('sumo', 0x10b981, 0.42);
    sumo.group.position.set(-0.56, 0.78, bz + 0.08);
    sumo.group.rotation.y = 0.26;
    enableModelShadows(sumo.group);
    z3.add(sumo.group);
    yield;

    const kart = buildMiniatureArtifact('kart', 0xd97706, 0.4);
    kart.group.position.set(0.45, 0.78, bz + 0.06);
    kart.group.rotation.y = -0.22;
    enableModelShadows(kart.group);
    z3.add(kart.group);
    yield;

    const aquastat = buildMiniatureArtifact('aquastat', 0x0284c7, 0.44);
    aquastat.group.position.set(-0.52, 1.72, bz + 0.04);
    aquastat.group.rotation.y = 0.14;
    enableModelShadows(aquastat.group);
    z3.add(aquastat.group);
    yield;

    const solarGpu = buildMiniatureArtifact('solar-gpu', 0x76b900, 0.42);
    solarGpu.group.position.set(0.5, 1.72, bz + 0.04);
    solarGpu.group.rotation.y = -0.18;
    enableModelShadows(solarGpu.group);
    z3.add(solarGpu.group);
    yield;

    // Top crown shelf: Miniature STM32 LoRa Weather Station + OLED Dev Box + Twin Filament Spools!
    const iotTop = buildIotTopShelfGear(arch, studioMat);
    iotTop.group.position.set(0, 2.71, bz);
    enableModelShadows(iotTop.group);
    z3.add(iotTop.group);
    yield;
    updateWeatherStation = iotTop.update;

    [0xef4444, 0xf59e0b, 0x10b981, 0x3b82f6].forEach((col, i) => {
      z3.add(
        makeCable(
          [
            [rackW / 2 + 0.04, 2.38, bz + 0.24 + i * 0.03],
            [rackW / 2 + 0.08, 1.92, bz + 0.26 + i * 0.03],
            [rackW / 2 + 0.05, 1.56, bz + 0.24 + i * 0.03],
          ],
          0.01,
          col
        )
      );
    });

    registerZone({
      pole: 'embedded-iot',
      parent: z3,
      localCenter: new THREE.Vector3(0, 0, bz),
      hitSize: [2.36, 3.05, 1.55],
      labelWorldAnchor: new THREE.Vector3(0.52, 0.14, WALL_Z + bz + 1.34),
      focusTarget: new THREE.Vector3(0.42, 1.56, -1.0),
      plaqueLocalPos: new THREE.Vector3(0, 3.6, 0.04),
      num: '03',
      title: 'ÉTAGÈRE IOT',
      artifacts: [
        { ...sumo, baseY: 0.78 },
        { ...kart, baseY: 0.78 },
        { ...aquastat, baseY: 1.72 },
        { ...solarGpu, baseY: 1.72 },
      ],
    });
  }

  // =========================================================================
  // SECRET PERSONAL BOOKSHELF + CLICKABLE RADIOHEAD POSTER (Center-Far-Right Wall, x = +2.50!)
  // Generous 0.45m clear margin from Right Corner CR (+3.48) -> 100% UNCLIPPED!
  // =========================================================================
  const bookshelf = buildPersonalBookshelf(arch);
  bookshelf.group.position.set(2.5, 0, WALL_Z + 0.36);
  enableModelShadows(bookshelf.group);
  scene.add(bookshelf.group);
  yield;
  secretHitMeshes.push(bookshelf.hitMesh);

  // Real warm amber glow radiating from the cozy mushroom lamp atop the oak bookshelf!
  const shelfLampLight = new THREE.PointLight(0xffb85c, 3.2, 3.6, 1.5);
  shelfLampLight.position.set(2.26, 2.24, WALL_Z + 0.52);
  scene.add(shelfLampLight);

  const radioheadPoster = buildPersonalPoster('radiohead', arch, 0.84, 1.1);
  radioheadPoster.position.set(2.5, 2.94, WALL_Z + 0.04);
  secretHitMeshes.push(attachPosterHitbox(radioheadPoster, 'radiohead', 0.84, 1.1));
  scene.add(radioheadPoster);

  // =========================================================================
  // ZONE 04 (Rooted cleanly on Right Wing Wall from exact Corner CR!):
  // LIVED-IN DEV & IA WORKSTATION + GLASS PC TOWER + CLICKABLE RUNNING CORNER
  // =========================================================================
  {
    // Local origin = exact Right Corner CR! Local +X runs cleanly along Right Wall, +Z into room!
    const rightWing = new THREE.Group();
    rightWing.position.set(CR_X, 0, WALL_Z);
    rightWing.rotation.y = -WING_ANGLE;
    scene.add(rightWing);

    const bx = 1.78; // 0.65m clear margin from corner 0 -> ZERO clipping!
    const bz = 0.82;
    const w = 2.26;
    const d = 1.22;
    const h = 0.92;

    const top = new THREE.Mesh(new RoundedBoxGeometry(w, 0.08, d, 2, 0.015), arch.oakWood);
    top.position.set(bx, h, bz);
    top.castShadow = true;
    top.receiveShadow = true;
    rightWing.add(top);
    yield;

    [-w / 2 + 0.12, w / 2 - 0.12].forEach((lx) => {
      [-d / 2 + 0.1, d / 2 - 0.1].forEach((lz) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.068, h, 0.068), arch.blackSteel);
        leg.position.set(bx + lx, h / 2, bz + lz);
        leg.castShadow = true;
        leg.receiveShadow = true;
        rightWing.add(leg);
      });
    });

    const { monitors, keyboardAndMug, pcTower, updatePc } = buildDevDeskProps(arch, studioMat);
    monitors.position.set(bx + 0.28, h + 0.04, bz - 0.24);
    enableModelShadows(monitors);
    rightWing.add(monitors);
    yield;

    keyboardAndMug.position.set(bx + 0.24, h + 0.04, bz + 0.18);
    enableModelShadows(keyboardAndMug);
    rightWing.add(keyboardAndMug);
    yield;

    pcTower.position.set(bx + 1.38, 0, bz - 0.06);
    pcTower.rotation.y = -0.16;
    enableModelShadows(pcTower);
    rightWing.add(pcTower);
    yield;

    // Subtle cool emerald/cyan monitor & PC glow bringing the right desk corner to life!
    const deskGlow = new THREE.PointLight(0x34d399, 2.2, 3.6, 1.5);
    deskGlow.position.set(bx + 0.42, 1.48, bz + 0.3);
    rightWing.add(deskGlow);
    yield;

    const devStool = buildWorkshopStool(arch, studioMat);
    devStool.position.set(bx + 0.36, 0, bz + 0.84);
    enableModelShadows(devStool);
    rightWing.add(devStool);
    yield;

    const cloud = buildMiniatureArtifact('cloud-stack', POLE_ACCENT_HEX['ai-software'], 0.35);
    cloud.group.position.set(bx - 0.72, h + 0.06, bz + 0.14);
    cloud.group.rotation.y = -0.18;
    enableModelShadows(cloud.group);
    rightWing.add(cloud.group);
    yield;

    const aiNet = buildMiniatureArtifact('ai-neurons', 0x10b981, 0.36);
    aiNet.group.position.set(bx + 0.04, 2.02, bz - 0.24);
    aiNet.group.rotation.y = -0.14;
    enableModelShadows(aiNet.group);
    rightWing.add(aiNet.group);
    yield;

    // Personal Posters flush on Right Wall (100% clear of corner!)
    const pinballPoster = buildPersonalPoster('pinball-wpc', arch, 0.64, 0.84);
    pinballPoster.position.set(bx - 0.7, 2.78, 0.04);
    rightWing.add(pinballPoster);
    yield;

    // Mt. Fuji TOKYO LAB Poster (CLICKABLE -> Stage au Japon modal!)
    const tokyoPoster = buildPersonalPoster('tokyo-lab', arch, 0.7, 0.9);
    tokyoPoster.position.set(bx + 0.96, 2.78, 0.04);
    secretHitMeshes.push(attachPosterHitbox(tokyoPoster, 'tokyo', 0.7, 0.9));
    rightWing.add(tokyoPoster);
    yield;

    // --- OUTER-RIGHT SIDE WALL: CLICKABLE 3D RUNNING SHOES & MARATHON MEDALS/BIB CORNER! ---
    const runningCorner = buildRunningCornerProps(arch);
    runningCorner.group.position.set(bx + 2.26, 0, 0.05);
    enableModelShadows(runningCorner.group);
    rightWing.add(runningCorner.group);
    yield;
    secretHitMeshes.push(runningCorner.hitMesh);

    rightWing.updateMatrixWorld(true);
    const label4World = new THREE.Vector3(bx - 0.1, 0.14, bz + 1.5).applyMatrix4(rightWing.matrixWorld);
    const focus4World = new THREE.Vector3(bx * 0.52, 1.5, bz).applyMatrix4(rightWing.matrixWorld);

    registerZone({
      pole: 'ai-software',
      parent: rightWing,
      localCenter: new THREE.Vector3(bx, 0, bz),
      hitSize: [2.42, 2.72, 1.78],
      labelWorldAnchor: label4World,
      focusTarget: focus4World,
      plaqueLocalPos: new THREE.Vector3(bx + 0.12, 3.62, 0.04),
      num: '04',
      title: 'BUREAU IA & DEV',
      artifacts: [
        { ...cloud, baseY: h + 0.06 },
        { ...aiNet, baseY: 2.02 },
      ],
      extraUpdate: (elapsed) => {
        updatePc(elapsed);
      },
    });
  }

  // --- ÉTABLI DE RÉPARATION, au premier plan ---
  const repairBench = buildRepairBench(arch, studioMat);
  repairBench.group.position.set(0.06, 0, 6.2);
  scene.add(repairBench.group);
  secretHitMeshes.push(...repairBench.hitMeshes);
  yield;

  // --- 3. SUBTLE FLOATING GOLDEN DUST MOTES DRIFTING IN THE WARM CENTRAL LIGHT ---
  const moteCount = 46;
  const motePositions = new Float32Array(moteCount * 3);
  const moteSeeds: { bx: number; by: number; bz: number; sp: number }[] = [];
  for (let i = 0; i < moteCount; i++) {
    const bx = ((i * 73) % 100 / 100 - 0.5) * 9.5;
    const by = 0.6 + ((i * 41) % 100 / 100) * 3.4;
    const bz = -1.8 + ((i * 29) % 100 / 100) * 3.8;
    motePositions[i * 3] = bx;
    motePositions[i * 3 + 1] = by;
    motePositions[i * 3 + 2] = bz;
    moteSeeds.push({ bx, by, bz, sp: 0.25 + (i % 5) * 0.09 });
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePositions, 3));
  const moteMat = new THREE.PointsMaterial({
    color: 0xffdfa8,
    size: 0.048,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
  });
  const dustMotes = new THREE.Points(moteGeo, moteMat);
  scene.add(dustMotes);

  let shelfHoverBlend = 0;
  let solderingHoverBlend = 0;

  const built: BuiltHallScene = {
    zones,
    // Symmetrically centered wide cozy perspective framing ALL 4 zones + Bookshelf + Red Cabinet + Running Shoes!
    defaultCameraPos: new THREE.Vector3(0.06, 2.38, 11.45),
    defaultLookAt: new THREE.Vector3(0.06, 1.56, -1.05),
    secretHitMeshes,
    repairLabelAnchor: new THREE.Vector3(0.06, 0.42, 6.62),
    onSecretHover: (action, dt) => {
      const shelfTarget = action === 'bookshelf' ? 1 : 0;
      shelfHoverBlend += (shelfTarget - shelfHoverBlend) * Math.min(1, dt * 7);
      bookshelf.lampGlowMat.emissiveIntensity = 0.65 + shelfHoverBlend * 1.45;
      shelfLampLight.intensity = 3.2 + shelfHoverBlend * 3.5;

      const repairId = action?.startsWith('repair:') ? action.slice(7) : null;
      repairBench.setHover(repairId, dt);
      const solderTarget = repairId === '' ? 1 : 0;
      solderingHoverBlend += (solderTarget - solderingHoverBlend) * Math.min(1, dt * 8);
      if (solderingGlowMat) {
        solderingGlowMat.emissiveIntensity = 0.65 + solderingHoverBlend * 2.4;
      }
    },
    updateAmbient: (_dt, elapsed, reducedMotion) => {
      // Drive the single shared hover aura PointLight from whichever zone currently has the highest blend
      let strongest = zoneAuraStates[0];
      for (let i = 1; i < zoneAuraStates.length; i++) {
        if (zoneAuraStates[i].blend > strongest.blend) strongest = zoneAuraStates[i];
      }
      if (strongest && strongest.blend > 0.005) {
        sharedHoverAuraLight.position.copy(strongest.pos);
        sharedHoverAuraLight.color.setHex(strongest.accent);
        sharedHoverAuraLight.intensity = strongest.blend * 3.8;
      } else {
        sharedHoverAuraLight.intensity = 0;
      }

      if (reducedMotion) return;
      updateWeatherStation?.(elapsed);
      const attr = moteGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < moteCount; i++) {
        const s = moteSeeds[i];
        attr.setXYZ(
          i,
          s.bx + Math.sin(elapsed * s.sp + i) * 0.14,
          s.by + Math.cos(elapsed * s.sp * 0.8 + i * 1.7) * 0.1,
          s.bz + Math.sin(elapsed * s.sp * 0.6 + i * 2.3) * 0.1
        );
      }
      attr.needsUpdate = true;
    },
  };

  // Toutes les pièces immobiles de l'atelier sont fusionnées par matériau
  yield* bakeStaticSteps(scene, (t) => {
    const resting = t === 0;
    built.zones.forEach((z) => z.onUpdate(0.016, t, resting ? 0 : t % 1, false));
    built.updateAmbient?.(0.016, t, false);
    benchRepairs.forEach((r) => built.onSecretHover?.(resting ? null : `repair:${r.id}`, resting ? 1 : 0.1));
    built.onSecretHover?.(resting ? null : 'repair:', resting ? 1 : 0.1);
    built.onSecretHover?.(resting ? null : 'bookshelf', resting ? 1 : 0.1);
  });
  return built;
}
