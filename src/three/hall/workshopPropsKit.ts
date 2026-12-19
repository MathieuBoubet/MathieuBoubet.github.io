import * as THREE from 'three';
import {
  RoundedBoxGeometry,
  makeCable,
  makeHelixSpring,
  type StudioMaterials,
} from '../core/proceduralKit';
import type { ArchMaterials } from './hallArchKit';

/* ============================================================================
 * 1. FAITHFUL 3D STACKING COMPONENT HOPPER BIN (Bac à bec plastique — photo!)
 *    Open sloped U-front scoop, side stiffening ribs, top lip, white front label
 *    slot, and tiny mixed electronic components nestled inside!
 * ========================================================================== */
let cachedBinSideGeo: THREE.ExtrudeGeometry | null = null;

function getBinSideWallGeo(): THREE.ExtrudeGeometry {
  if (cachedBinSideGeo) return cachedBinSideGeo;
  // Exact side profile of an Akro-Mils / industrial stacking hopper bin (length along X: -0.14..+0.14, height Y: 0..0.13)
  const s = new THREE.Shape();
  s.moveTo(-0.14, 0);
  s.lineTo(0.14, 0);
  s.lineTo(0.14, 0.056); // Low front scoop lip
  s.lineTo(0.085, 0.056);
  s.lineTo(0.045, 0.128); // Classic angled hopper ramp up to side rail!
  s.lineTo(-0.14, 0.128);
  s.closePath();

  cachedBinSideGeo = new THREE.ExtrudeGeometry(s, {
    depth: 0.014,
    bevelEnabled: true,
    bevelSize: 0.002,
    bevelThickness: 0.002,
    bevelSegments: 1,
  });
  return cachedBinSideGeo;
}

export function makeComponentHopperBin(opts: {
  colorHex: number;
  label: string;
  scale?: number;
}): THREE.Group {
  const bin = new THREE.Group();
  const plasticMat = new THREE.MeshStandardMaterial({
    color: opts.colorHex,
    roughness: 0.34,
    metalness: 0.06,
  });

  const w = 0.16; // bin width (X)
  const d = 0.28; // bin depth (Z: -0.14 back to +0.14 front)
  const h = 0.13; // bin back height

  // Bottom floor plate
  const floor = new THREE.Mesh(new THREE.BoxGeometry(w, 0.014, d), plasticMat);
  floor.position.set(0, 0.007, 0);
  bin.add(floor);

  // Back wall
  const back = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.014), plasticMat);
  back.position.set(0, h / 2, -d / 2 + 0.007);
  bin.add(back);

  // Low front scoop lip wall
  const frontLip = new THREE.Mesh(new THREE.BoxGeometry(w, 0.056, 0.016), plasticMat);
  frontLip.position.set(0, 0.028, d / 2 - 0.008);
  bin.add(frontLip);

  // Left & Right sloped hopper profile side walls (rotated so +X of profile runs toward +Z front!)
  const sideGeo = getBinSideWallGeo();
  [-w / 2, w / 2 - 0.014].forEach((sx) => {
    const side = new THREE.Mesh(sideGeo, plasticMat);
    side.rotation.y = -Math.PI / 2;
    side.position.set(sx + 0.014, 0, 0);
    bin.add(side);
  });

  // Top flared rim lip along back & side edges (gives exact stacking bin silhouette!)
  const rimBack = new THREE.Mesh(new THREE.BoxGeometry(w + 0.022, 0.012, 0.024), plasticMat);
  rimBack.position.set(0, h + 0.002, -d / 2 + 0.008);
  bin.add(rimBack);
  [-w / 2 - 0.004, w / 2 + 0.004].forEach((rx) => {
    const rimSide = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.012, 0.2), plasticMat);
    rimSide.position.set(rx, h + 0.002, -0.042);
    bin.add(rimSide);
  });

  // Crisp White Front Label Card tucked into the front label slot!
  const c = document.createElement('canvas');
  c.width = 160;
  c.height = 56;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#F8FAFC';
  ctx.fillRect(0, 0, 160, 56);
  ctx.strokeStyle = '#94A3B8';
  ctx.lineWidth = 3;
  ctx.strokeRect(2, 2, 156, 52);
  ctx.fillStyle = '#0F172A';
  ctx.font = 'bold 24px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(opts.label, 80, 30);
  const labelTex = new THREE.CanvasTexture(c);
  labelTex.colorSpace = THREE.SRGBColorSpace;

  const labelCard = new THREE.Mesh(
    new THREE.PlaneGeometry(w * 0.72, 0.036),
    new THREE.MeshBasicMaterial({ map: labelTex })
  );
  labelCard.position.set(0, 0.028, d / 2 + 0.002);
  bin.add(labelCard);

  // Tiny electronic parts mound nestled inside the hollow hopper bin!
  const partCols = [0xd4a373, 0x334155, 0xca8a04, 0x94a3b8];
  const partGeo = new THREE.BoxGeometry(0.022, 0.016, 0.032);
  for (let p = 0; p < 5; p++) {
    const part = new THREE.Mesh(
      partGeo,
      new THREE.MeshStandardMaterial({ color: partCols[p % partCols.length], roughness: 0.4, metalness: 0.5 })
    );
    part.position.set(-0.045 + p * 0.022, 0.024 + (p % 2) * 0.008, -0.04 + (p % 3) * 0.045);
    part.rotation.set(0.2 * p, 0.7 * p, 0.15 * p);
    bin.add(part);
  }

  if (opts.scale) bin.scale.setScalar(opts.scale);
  return bin;
}

/* ============================================================================
 * 2. WALL-MOUNTED LOUVERED PANEL + 12 COLORFUL COMPONENT HOPPER BINS!
 * ========================================================================== */
export function buildWallBinRack(arch: ArchMaterials): THREE.Group {
  const rack = new THREE.Group();

  // Dark powder-coated louvered steel mounting panel
  const backPanel = new THREE.Mesh(new RoundedBoxGeometry(1.18, 0.68, 0.03, 2, 0.008), arch.blackSteel);
  backPanel.castShadow = true;
  rack.add(backPanel);

  // 3 Rows × 4 Columns of real Red / Blue / Yellow Akro-Mils Component Hopper Bins!
  const rows: { y: number; color: number; labels: string[] }[] = [
    { y: 0.17, color: 0xdc2626, labels: ['RES E24', 'CAP SMD', 'LED 5mm', 'DIODES'] },
    { y: -0.06, color: 0x2563eb, labels: ['IC AOP', 'ESP32', 'MOSFET', 'REG 5V'] },
    { y: -0.29, color: 0xeab308, labels: ['VIS M3', 'BORNIER', 'DUPONT', 'SMA RF'] },
  ];

  rows.forEach((row) => {
    row.labels.forEach((lbl, colIdx) => {
      const bin = makeComponentHopperBin({
        colorHex: row.color,
        label: lbl,
        scale: 1.38,
      });
      bin.position.set(-0.39 + colIdx * 0.26, row.y, 0.18);
      rack.add(bin);
    });
  });

  return rack;
}

/* ============================================================================
 * 3. REALISTIC PEGBOARD WITH 3D MODELED WORKSHOP TOOLS
 *    (Screwdrivers, Wire Cutters, Pliers, Wrench, Hanging Test Leads)
 * ========================================================================== */
export function buildToolPegboard(arch: ArchMaterials, m: StudioMaterials): THREE.Group {
  const g = new THREE.Group();

  // Warm perforated oak/birch pegboard texture with dark circular peg holes!
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 320;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#D4B48C';
  ctx.fillRect(0, 0, 512, 320);
  ctx.fillStyle = '#574230';
  for (let x = 20; x < 500; x += 24) {
    for (let y = 20; y < 304; y += 24) {
      ctx.beginPath();
      ctx.arc(x, y, 3.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const pegTex = new THREE.CanvasTexture(c);
  pegTex.colorSpace = THREE.SRGBColorSpace;

  const board = new THREE.Mesh(
    new RoundedBoxGeometry(1.52, 0.88, 0.04, 2, 0.01),
    new THREE.MeshStandardMaterial({ map: pegTex, roughness: 0.65 })
  );
  board.castShadow = true;
  g.add(board);

  // 4 Precision Screwdrivers hung neatly on left (Red, Yellow, Blue, Green handles)
  const driverCols = [0xdc2626, 0xeab308, 0x2563eb, 0x16a34a];
  driverCols.forEach((col, i) => {
    const dx = -0.58 + i * 0.12;
    const handle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.024, 0.02, 0.16, 12),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.35 })
    );
    handle.position.set(dx, 0.22, 0.045);
    g.add(handle);
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.22, 8), m.chromeSteel);
    shaft.position.set(dx, 0.03, 0.045);
    g.add(shaft);
  });

  // Flush Wire Cutters + Needle-Nose Pliers hung in center
  [
    { x: -0.02, col: 0x0284c7 },
    { x: 0.18, col: 0xdc2626 },
  ].forEach((pl) => {
    const pMat = new THREE.MeshStandardMaterial({ color: pl.col, roughness: 0.4 });
    [-0.03, 0.03].forEach((off) => {
      const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.014, 0.2, 10), pMat);
      grip.position.set(pl.x + off, 0.1, 0.045);
      grip.rotation.z = off > 0 ? 0.16 : -0.16;
      g.add(grip);
    });
    const jaw = new THREE.Mesh(new THREE.ConeGeometry(0.034, 0.11, 6), m.chromeSteel);
    jaw.position.set(pl.x, 0.24, 0.045);
    g.add(jaw);
  });

  // Metallic Open-End Wrench + Caliper on right
  const wrench = new THREE.Mesh(new RoundedBoxGeometry(0.04, 0.32, 0.015, 2, 0.004), m.chromeSteel);
  wrench.position.set(0.38, 0.14, 0.045);
  g.add(wrench);
  const wHead = new THREE.Mesh(new THREE.TorusGeometry(0.04, 0.014, 8, 16, Math.PI * 1.4), m.chromeSteel);
  wHead.position.set(0.38, 0.31, 0.045);
  wHead.rotation.z = 0.8;
  g.add(wHead);

  // Hanging Red & Black Lab Banana Test Leads looping down from bottom peg!
  [
    { x: 0.56, col: 0xef4444 },
    { x: 0.62, col: 0x1e293b },
    { x: 0.5, col: 0xf59e0b },
  ].forEach((lead) => {
    g.add(
      makeCable(
        [
          [lead.x, 0.24, 0.045],
          [lead.x - 0.04, -0.02, 0.06],
          [lead.x + 0.02, -0.26, 0.05],
          [lead.x + 0.04, 0.22, 0.045],
        ],
        0.01,
        lead.col
      )
    );
  });

  // Small horizontal steel tool lip tray at bottom of pegboard with solder spool & flux syringe
  const lip = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.025, 0.12), arch.blackSteel);
  lip.position.set(-0.14, -0.32, 0.075);
  g.add(lip);

  const solderRoll = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.055, 0.08, 18),
    new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.4 })
  );
  solderRoll.rotation.z = Math.PI / 2;
  solderRoll.position.set(-0.46, -0.25, 0.08);
  g.add(solderRoll);

  const wireCore = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.065, 16), m.chromeSteel);
  wireCore.rotation.z = Math.PI / 2;
  wireCore.position.set(-0.46, -0.25, 0.08);
  g.add(wireCore);

  return g;
}

/* ============================================================================
 * 4. 2-IN-1 SOLDERING & HOT-AIR REWORK STATION + DIGITAL OSCILLOSCOPE + LAB PSU
 * ========================================================================== */
export function buildBenchInstruments(m: StudioMaterials): {
  reworkStation: THREE.Group;
  oscilloscope: THREE.Group;
  multimeter: THREE.Group;
  ironGlowMat: THREE.MeshStandardMaterial;
} {
  // --- A. 2-in-1 Hot-Air + Soldering Iron Rework Station (350°C Display!) ---
  const reworkStation = new THREE.Group();
  const base = new THREE.Mesh(new RoundedBoxGeometry(0.34, 0.24, 0.28, 2, 0.02), m.anodizedDark);
  base.position.y = 0.12;
  base.castShadow = true;
  reworkStation.add(base);

  // Digital dual-readout front face (350°C Iron / 380°C Hot Air)
  const sc = document.createElement('canvas');
  sc.width = 256;
  sc.height = 160;
  const sctx = sc.getContext('2d')!;
  sctx.fillStyle = '#0F172A';
  sctx.fillRect(0, 0, 256, 160);
  sctx.fillStyle = '#0284C7';
  sctx.fillRect(0, 0, 256, 18);
  sctx.fillStyle = '#EF4444';
  sctx.font = 'bold 42px "JetBrains Mono", monospace';
  sctx.fillText('350°', 18, 86);
  sctx.fillStyle = '#38BDF8';
  sctx.fillText('380°', 136, 86);
  sctx.fillStyle = '#94A3B8';
  sctx.font = 'bold 14px "JetBrains Mono", monospace';
  sctx.fillText('IRON', 32, 126);
  sctx.fillText('HOT AIR', 142, 126);
  const stTex = new THREE.CanvasTexture(sc);
  stTex.colorSpace = THREE.SRGBColorSpace;

  const frontFace = new THREE.Mesh(
    new THREE.PlaneGeometry(0.28, 0.18),
    new THREE.MeshBasicMaterial({ map: stTex })
  );
  frontFace.position.set(0, 0.12, 0.142);
  reworkStation.add(frontFace);

  // Hot-air wand resting in side cradle + soldering iron stand beside it!
  const wand = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.022, 0.26, 12), m.charcoalMatte);
  wand.position.set(0.21, 0.18, 0.02);
  wand.rotation.x = 0.35;
  reworkStation.add(wand);
  const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.02, 0.1, 10), m.chromeSteel);
  nozzle.position.set(0.21, 0.32, 0.08);
  nozzle.rotation.x = 0.35;
  reworkStation.add(nozzle);

  // Soldering iron stand + brass cleaner + detailed iron pen with heated chrome barrel & LED ring
  const standBase = new THREE.Mesh(new RoundedBoxGeometry(0.16, 0.03, 0.2, 2, 0.008), m.anodizedDark);
  standBase.position.set(-0.28, 0.015, 0.04);
  reworkStation.add(standBase);
  const sponge = new THREE.Mesh(
    new THREE.BoxGeometry(0.11, 0.02, 0.09),
    new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.9 })
  );
  sponge.position.set(-0.28, 0.035, 0.08);
  reworkStation.add(sponge);

  const ironAssembly = new THREE.Group();
  ironAssembly.position.set(-0.28, 0.14, 0.0);
  ironAssembly.rotation.x = -0.65;
  reworkStation.add(ironAssembly);

  const ironHandle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.017, 0.015, 0.18, 12),
    new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.35 })
  );
  ironHandle.position.y = 0.04;
  ironAssembly.add(ironHandle);

  const ironGlowMat = new THREE.MeshStandardMaterial({
    color: 0xf97316,
    emissive: 0xea580c,
    emissiveIntensity: 0.65,
    roughness: 0.25,
  });
  const ironHeatRing = new THREE.Mesh(new THREE.CylinderGeometry(0.0185, 0.0185, 0.018, 14), ironGlowMat);
  ironHeatRing.position.y = -0.055;
  ironAssembly.add(ironHeatRing);

  const ironBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.01, 0.1, 10), m.chromeSteel);
  ironBarrel.position.y = -0.11;
  ironAssembly.add(ironBarrel);

  const ironTip = new THREE.Mesh(new THREE.ConeGeometry(0.008, 0.035, 10), m.chromeSteel);
  ironTip.rotation.x = Math.PI;
  ironTip.position.y = -0.175;
  ironAssembly.add(ironTip);

  // --- B. 4-Channel Bench Digital Oscilloscope ---
  const oscilloscope = new THREE.Group();
  const scopeBody = new THREE.Mesh(
    new RoundedBoxGeometry(0.54, 0.32, 0.22, 3, 0.02),
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.42, metalness: 0.1 })
  );
  scopeBody.position.y = 0.16;
  scopeBody.castShadow = true;
  oscilloscope.add(scopeBody);

  // Crisp 2-channel oscilloscope waveform CanvasTexture (CH1 Yellow Sine + CH2 Cyan PWM)
  const oscC = document.createElement('canvas');
  oscC.width = 256;
  oscC.height = 176;
  const octx = oscC.getContext('2d')!;
  octx.fillStyle = '#090F18';
  octx.fillRect(0, 0, 256, 176);
  octx.strokeStyle = 'rgba(148,163,184,0.22)';
  octx.lineWidth = 1;
  for (let gx = 0; gx <= 256; gx += 32) {
    octx.beginPath();
    octx.moveTo(gx, 0);
    octx.lineTo(gx, 176);
    octx.stroke();
  }
  for (let gy = 0; gy <= 176; gy += 32) {
    octx.beginPath();
    octx.moveTo(0, gy);
    octx.lineTo(256, gy);
    octx.stroke();
  }
  // CH1 Yellow Sinusoid
  octx.strokeStyle = '#FACC15';
  octx.lineWidth = 3;
  octx.beginPath();
  for (let x = 0; x <= 256; x += 4) {
    const y = 62 + Math.sin(x * 0.08) * 32;
    if (x === 0) octx.moveTo(x, y);
    else octx.lineTo(x, y);
  }
  octx.stroke();
  // CH2 Cyan PWM Square Wave
  octx.strokeStyle = '#38BDF8';
  octx.lineWidth = 2.5;
  octx.beginPath();
  for (let x = 0; x <= 256; x += 4) {
    const y = x % 64 < 38 ? 116 : 154;
    if (x === 0) octx.moveTo(x, y);
    else octx.lineTo(x, y);
  }
  octx.stroke();
  const oscTex = new THREE.CanvasTexture(oscC);
  oscTex.colorSpace = THREE.SRGBColorSpace;

  const scopeScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.32, 0.22),
    new THREE.MeshBasicMaterial({ map: oscTex })
  );
  scopeScreen.position.set(-0.08, 0.17, 0.113);
  oscilloscope.add(scopeScreen);

  // Rotary knobs & BNC connectors on right panel
  for (let k = 0; k < 4; k++) {
    const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.025, 12), m.anodizedDark);
    knob.rotation.x = Math.PI / 2;
    knob.position.set(0.16 + (k % 2) * 0.06, 0.23 - Math.floor(k / 2) * 0.08, 0.12);
    oscilloscope.add(knob);
  }
  for (let b = 0; b < 3; b++) {
    const bnc = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.03, 10), m.chromeSteel);
    bnc.rotation.x = Math.PI / 2;
    bnc.position.set(0.13 + b * 0.055, 0.06, 0.12);
    oscilloscope.add(bnc);
  }

  // --- C. Handheld Green/Yellow Digital Multimeter (homage to tdb-real.webp!) ---
  const multimeter = new THREE.Group();
  const mmHolster = new THREE.Mesh(
    new RoundedBoxGeometry(0.17, 0.045, 0.28, 2, 0.014),
    new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.45 })
  );
  mmHolster.position.y = 0.025;
  multimeter.add(mmHolster);
  const mmFace = new THREE.Mesh(new RoundedBoxGeometry(0.14, 0.015, 0.24, 2, 0.005), m.anodizedDark);
  mmFace.position.y = 0.048;
  multimeter.add(mmFace);
  const mmLcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.11, 0.065),
    new THREE.MeshBasicMaterial({ color: 0x94a889 })
  );
  mmLcd.rotation.x = -Math.PI / 2;
  mmLcd.position.set(0, 0.058, -0.065);
  multimeter.add(mmLcd);
  const mmDial = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, 0.016, 16), m.charcoalMatte);
  mmDial.position.set(0, 0.06, 0.02);
  multimeter.add(mmDial);

  return { reworkStation, oscilloscope, multimeter, ironGlowMat };
}

/* ============================================================================
 * 5. RED ROLLING WORKSHOP TOOL CABINET (Servante d'Atelier sur Roulettes!)
 *    + Open "eBay REPARATION" Cardboard Box + Swivel Workshop Stool
 * ========================================================================== */
export function buildToolCabinet(arch: ArchMaterials, m: StudioMaterials): THREE.Group {
  const cab = new THREE.Group();
  const redPaint = new THREE.MeshStandardMaterial({
    color: 0xb91c1c,
    roughness: 0.34,
    metalness: 0.48,
  });

  // Main red steel rolling chest body
  const body = new THREE.Mesh(new RoundedBoxGeometry(0.95, 1.02, 0.62, 3, 0.025), redPaint);
  body.position.y = 0.62;
  body.castShadow = true;
  body.receiveShadow = true;
  cab.add(body);

  // Dark rubber ribbed top tray mat
  const topMat = new THREE.Mesh(new RoundedBoxGeometry(0.92, 0.03, 0.58, 2, 0.01), arch.blackSteel);
  topMat.position.y = 1.14;
  cab.add(topMat);

  // 5 Horizontal Steel Drawers with Brushed Aluminum Pull Bars
  const drawerYs = [0.98, 0.84, 0.68, 0.49, 0.28];
  const drawerHs = [0.11, 0.11, 0.14, 0.17, 0.2];
  drawerYs.forEach((dy, i) => {
    const face = new THREE.Mesh(new RoundedBoxGeometry(0.84, drawerHs[i], 0.024, 2, 0.006), redPaint);
    face.position.set(0, dy, 0.315);
    cab.add(face);
    const pull = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.02, 0.032), m.chromeSteel);
    pull.position.set(0, dy + drawerHs[i] * 0.28, 0.332);
    cab.add(pull);
  });

  // Side chrome push handle
  const pushBar = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.44, 10), m.chromeSteel);
  pushBar.rotation.x = Math.PI / 2;
  pushBar.position.set(0.54, 1.04, 0);
  cab.add(pushBar);

  // 4 Heavy-Duty Swivel Caster Wheels
  [
    [-0.36, -0.22],
    [0.36, -0.22],
    [-0.36, 0.22],
    [0.36, 0.22],
  ].forEach(([wx, wz]) => {
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.04, 16), arch.blackSteel);
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(wx, 0.055, wz);
    cab.add(wheel);
  });

  // Top of chest: 2 Stackable Red & Blue Component Hopper Bins + Open "eBay REPAIR" Parcel Box!
  const binA = makeComponentHopperBin({ colorHex: 0x2563eb, label: 'CMS LOT', scale: 1.45 });
  binA.position.set(-0.24, 1.155, 0.02);
  cab.add(binA);
  const binB = makeComponentHopperBin({ colorHex: 0xeab308, label: 'FUSIBLES', scale: 1.45 });
  binB.position.set(0.06, 1.155, 0.02);
  cab.add(binB);

  return cab;
}

export function buildEbayRepairBox(): THREE.Group {
  const g = new THREE.Group();
  const kraft = new THREE.MeshStandardMaterial({ color: 0xb68b5d, roughness: 0.88 });
  const box = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.3, 0.44), kraft);
  box.position.y = 0.15;
  box.castShadow = true;
  g.add(box);

  // Open cardboard flaps angled outward
  [-0.28, 0.28].forEach((fx) => {
    const flap = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.014, 0.42), kraft);
    flap.position.set(fx + (fx > 0 ? 0.07 : -0.07), 0.34, 0);
    flap.rotation.z = fx > 0 ? 0.55 : -0.55;
    g.add(flap);
  });

  // Crisp shipping label on front ("eBay · A REPARER")
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 112;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#FEFCE8';
  ctx.fillRect(0, 0, 256, 112);
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, 248, 104);
  ctx.fillStyle = '#DC2626';
  ctx.font = 'bold 28px "JetBrains Mono", monospace';
  ctx.fillText('eBay · REWORK', 18, 46);
  ctx.fillStyle = '#0F172A';
  ctx.font = 'bold 18px "JetBrains Mono", monospace';
  ctx.fillText('LOT CARTES HS -> OK', 18, 84);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sticker = new THREE.Mesh(
    new THREE.PlaneGeometry(0.36, 0.16),
    new THREE.MeshBasicMaterial({ map: tex })
  );
  sticker.position.set(0, 0.16, 0.222);
  g.add(sticker);

  return g;
}

export function buildWorkshopStool(arch: ArchMaterials, m: StudioMaterials): THREE.Group {
  const s = new THREE.Group();
  const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.22, 0.075, 24), arch.blackSteel);
  seat.position.y = 0.62;
  seat.castShadow = true;
  s.add(seat);
  const col = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.038, 0.54, 14), m.chromeSteel);
  col.position.y = 0.32;
  s.add(col);
  const footRing = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.014, 8, 24), m.chromeSteel);
  footRing.rotation.x = Math.PI / 2;
  footRing.position.y = 0.22;
  s.add(footRing);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.03, 0.28), arch.blackSteel);
    leg.position.set(Math.sin(a) * 0.14, 0.05, Math.cos(a) * 0.14);
    leg.rotation.y = a;
    s.add(leg);
  }
  return s;
}

/* ============================================================================
 * 6. LIVED-IN DEV & AI DESK PROPS (Dual Monitors, Mech Keyboard, Coffee Mug, Glass PC Tower!)
 * ========================================================================== */
function makeDevMonitorTexture(kind: 'ide' | 'terminal'): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 300;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#0D1117';
  ctx.fillRect(0, 0, 512, 300);
  ctx.fillStyle = '#161B22';
  ctx.fillRect(0, 0, 512, 26);

  ['#F43F5E', '#F59E0B', '#10B981'].forEach((col, i) => {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(16 + i * 14, 13, 4.5, 0, Math.PI * 2);
    ctx.fill();
  });

  if (kind === 'ide') {
    // Sidebar file tree
    ctx.fillStyle = '#111827';
    ctx.fillRect(0, 26, 98, 274);
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = i === 2 ? '#34D399' : '#64748B';
      ctx.fillRect(14, 46 + i * 24, 42 + ((i * 17) % 34), 7);
    }
    // Colorful syntax-highlighted code lines
    const colors = ['#C084FC', '#38BDF8', '#34D399', '#FBBF24', '#E2E8F0', '#F472B6'];
    for (let line = 0; line < 13; line++) {
      let lx = 114 + (line % 3 === 1 ? 18 : line % 3 === 2 ? 34 : 0);
      const y = 44 + line * 18;
      for (let tok = 0; tok < 4; tok++) {
        const w = 24 + ((line * 29 + tok * 43) % 66);
        if (lx + w > 495) break;
        ctx.fillStyle = colors[(line + tok) % colors.length];
        ctx.fillRect(lx, y, w, 7);
        lx += w + 10;
      }
    }
  } else {
    // Live AI Training Loss Curve + Terminal Output
    ctx.strokeStyle = 'rgba(56,189,248,0.2)';
    ctx.lineWidth = 1;
    for (let gx = 20; gx < 490; gx += 40) {
      ctx.beginPath();
      ctx.moveTo(gx, 40);
      ctx.lineTo(gx, 165);
      ctx.stroke();
    }
    ctx.strokeStyle = '#34D399';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let x = 20; x <= 490; x += 12) {
      const t = (x - 20) / 470;
      const y = 55 + (1 - Math.exp(-t * 3.8)) * 98 + Math.sin(x * 0.14) * 5;
      if (x === 20) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    ctx.fillStyle = '#38BDF8';
    ctx.font = 'bold 14px "JetBrains Mono", monospace';
    ctx.fillText('$ python train_yolo_clip.py --fp16', 20, 198);
    ctx.fillStyle = '#34D399';
    ctx.fillText('[OK] CLIP -98.48% | 11.8 ms CPU | mAP 96%', 20, 226);
    ctx.fillStyle = '#FBBF24';
    ctx.fillText('[LIVE] .NET 10 Blazor · 2 996 tests PASS', 20, 254);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function buildDevDeskProps(arch: ArchMaterials, m: StudioMaterials): {
  monitors: THREE.Group;
  keyboardAndMug: THREE.Group;
  pcTower: THREE.Group;
  updatePc: (elapsed: number) => void;
} {
  // Dual Curved/Angled Monitors on Matte-Black VESA Arm
  const monitors = new THREE.Group();
  const armPost = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.03, 0.56, 12), arch.blackSteel);
  armPost.position.set(0, 0.28, -0.18);
  monitors.add(armPost);

  // Main horizontal IDE monitor
  const mon1 = new THREE.Group();
  mon1.position.set(-0.22, 0.44, -0.06);
  mon1.rotation.y = 0.08;
  monitors.add(mon1);
  const frame1 = new THREE.Mesh(new RoundedBoxGeometry(0.84, 0.48, 0.035, 2, 0.01), arch.blackSteel);
  frame1.castShadow = true;
  mon1.add(frame1);
  const screen1 = new THREE.Mesh(
    new THREE.PlaneGeometry(0.79, 0.43),
    new THREE.MeshBasicMaterial({ map: makeDevMonitorTexture('ide') })
  );
  screen1.position.z = 0.02;
  mon1.add(screen1);

  // Tiny yellow sticky note on corner of main monitor!
  const postIt = new THREE.Mesh(
    new THREE.BoxGeometry(0.085, 0.085, 0.004),
    new THREE.MeshBasicMaterial({ color: 0xfef08a })
  );
  postIt.position.set(-0.38, -0.2, 0.024);
  postIt.rotation.z = 0.14;
  mon1.add(postIt);

  // Secondary angled terminal / AI telemetry monitor
  const mon2 = new THREE.Group();
  mon2.position.set(0.46, 0.45, 0.06);
  mon2.rotation.y = -0.34;
  monitors.add(mon2);
  const frame2 = new THREE.Mesh(new RoundedBoxGeometry(0.56, 0.42, 0.032, 2, 0.01), arch.blackSteel);
  frame2.castShadow = true;
  mon2.add(frame2);
  const screen2 = new THREE.Mesh(
    new THREE.PlaneGeometry(0.52, 0.38),
    new THREE.MeshBasicMaterial({ map: makeDevMonitorTexture('terminal') })
  );
  screen2.position.z = 0.018;
  mon2.add(screen2);

  // Mechanical Keyboard + Desk Pad + Mouse + Ceramic Coffee Mug
  const keyboardAndMug = new THREE.Group();
  const deskPad = new THREE.Mesh(new RoundedBoxGeometry(1.12, 0.008, 0.46, 2, 0.004), arch.blackSteel);
  deskPad.position.set(-0.08, 0.004, 0.18);
  keyboardAndMug.add(deskPad);

  const kbBody = new THREE.Mesh(new RoundedBoxGeometry(0.46, 0.026, 0.16, 2, 0.008), m.anodizedDark);
  kbBody.position.set(-0.18, 0.02, 0.24);
  keyboardAndMug.add(kbBody);

  // Bi-color mechanical keycap blocks
  const keyDark = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5 });
  const keyAccent = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.4 });
  for (let r = 0; r < 3; r++) {
    for (let col = 0; col < 10; col++) {
      const key = new THREE.Mesh(
        new THREE.BoxGeometry(0.032, 0.014, 0.032),
        (r === 0 && col === 0) || (r === 2 && col === 9) ? keyAccent : keyDark
      );
      key.position.set(-0.36 + col * 0.04, 0.038, 0.19 + r * 0.045);
      keyboardAndMug.add(key);
    }
  }

  // Wireless ergonomic mouse
  const mouse = new THREE.Mesh(new RoundedBoxGeometry(0.08, 0.035, 0.13, 3, 0.016), m.charcoalMatte);
  mouse.position.set(0.24, 0.022, 0.24);
  keyboardAndMug.add(mouse);

  // Warm ceramic coffee mug!
  const mug = new THREE.Mesh(
    new THREE.CylinderGeometry(0.046, 0.042, 0.11, 18),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25 })
  );
  mug.position.set(0.54, 0.055, 0.22);
  keyboardAndMug.add(mug);
  const coffee = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.04, 0.01, 16),
    new THREE.MeshStandardMaterial({ color: 0x3b1f10, roughness: 0.2 })
  );
  coffee.position.set(0.54, 0.106, 0.22);
  keyboardAndMug.add(coffee);

  // --- Glass-Side ATX PC Tower Standing Beside/Under the Dev Desk (Green/Amber Fans Inside!) ---
  const pcTower = new THREE.Group();
  const chassis = new THREE.Mesh(new RoundedBoxGeometry(0.38, 0.82, 0.72, 3, 0.02), arch.blackSteel);
  chassis.position.y = 0.41;
  chassis.castShadow = true;
  pcTower.add(chassis);

  const glassSide = new THREE.Mesh(new THREE.PlaneGeometry(0.64, 0.72), arch.clearGlass);
  glassSide.rotation.y = -Math.PI / 2;
  glassSide.position.set(-0.192, 0.42, 0);
  pcTower.add(glassSide);

  const fanRings: THREE.Mesh[] = [];
  const ringMat = new THREE.MeshBasicMaterial({ color: 0x10b981 });
  [0.24, 0.44, 0.64].forEach((fy) => {
    const r = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.01, 8, 24), ringMat);
    r.position.set(0, fy, 0.364);
    pcTower.add(r);
    fanRings.push(r);
  });

  // Glowing horizontal GPU bar visible on front-left edge
  const insideBar = new THREE.Mesh(
    new THREE.BoxGeometry(0.02, 0.03, 0.38),
    new THREE.MeshBasicMaterial({ color: 0x76b900 })
  );
  insideBar.position.set(-0.17, 0.36, 0.04);
  pcTower.add(insideBar);

  return {
    monitors,
    keyboardAndMug,
    pcTower,
    updatePc: (elapsed) => {
      const pulse = 0.96 + Math.sin(elapsed * 2.2) * 0.04;
      fanRings.forEach((f) => f.scale.setScalar(pulse));
    },
  };
}

/* ============================================================================
 * 7. PERSONAL WORKSHOP POSTERS (Clean Templates Ready for Mathieu's Custom Art!)
 *    Resistor Color Code · VHF 144 MHz Ham Radio · Tokyo Lab · Rafale Blueprint · Pinball WPC · Corkboard
 * ========================================================================== */
export type PersonalPosterKind =
  | 'resistor-chart'
  | 'ham-144mhz'
  | 'tokyo-lab'
  | 'rafale-blueprint'
  | 'pinball-wpc'
  | 'radiohead'
  | 'corkboard';

export function buildPersonalPoster(
  kind: PersonalPosterKind,
  arch: ArchMaterials,
  w = 0.78,
  h = 1.02
): THREE.Group {
  const g = new THREE.Group();
  const c = document.createElement('canvas');
  c.width = 320;
  c.height = 420;
  const ctx = c.getContext('2d')!;

  if (kind === 'resistor-chart') {
    ctx.fillStyle = '#FAF8F2';
    ctx.fillRect(0, 0, 320, 420);
    ctx.fillStyle = '#0F172A';
    ctx.fillRect(0, 0, 320, 62);
    ctx.fillStyle = '#F8FAFC';
    ctx.font = 'bold 20px "JetBrains Mono", monospace';
    ctx.fillText('RESISTOR CODE E24', 24, 38);

    // Classic resistor silhouette
    ctx.fillStyle = '#E5C687';
    ctx.fillRect(72, 92, 176, 48);
    ctx.fillStyle = '#94A3B8';
    ctx.fillRect(28, 112, 44, 8);
    ctx.fillRect(248, 112, 44, 8);
    ['#92400E', '#0F172A', '#DC2626', '#CA8A04'].forEach((col, i) => {
      ctx.fillStyle = col;
      ctx.fillRect(96 + i * 36, 92, 16, 48);
    });

    // 10 color bands table
    const bandCols = ['#0F172A', '#78350F', '#DC2626', '#EA580C', '#EAB308', '#16A34A', '#2563EB', '#7C3AED', '#64748B', '#E2E8F0'];
    bandCols.forEach((col, i) => {
      const y = 166 + i * 22;
      ctx.fillStyle = col;
      ctx.fillRect(28, y, 42, 15);
      ctx.fillStyle = '#334155';
      ctx.font = 'bold 14px "JetBrains Mono", monospace';
      ctx.fillText(`${i}  ·  ×10^${i} Ω`, 84, y + 12);
    });
  } else if (kind === 'ham-144mhz') {
    ctx.fillStyle = '#0F172A';
    ctx.fillRect(0, 0, 320, 420);
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 4;
    ctx.strokeRect(14, 14, 292, 392);

    ctx.fillStyle = '#F59E0B';
    ctx.font = 'bold 26px "JetBrains Mono", monospace';
    ctx.fillText('VHF 144 MHz', 32, 64);
    ctx.fillStyle = '#94A3B8';
    ctx.font = '14px "JetBrains Mono", monospace';
    ctx.fillText('AMATEUR RADIO · HB9CV', 32, 90);

    // Stylized Smith Chart + Cardioid Radar
    ctx.strokeStyle = 'rgba(56,189,248,0.45)';
    ctx.lineWidth = 2;
    [95, 65, 35].forEach((r) => {
      ctx.beginPath();
      ctx.arc(160, 224, r, 0, Math.PI * 2);
      ctx.stroke();
    });
    ctx.strokeStyle = '#10B981';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(160, 192, 54, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#F8FAFC';
    ctx.font = 'bold 18px "JetBrains Mono", monospace';
    ctx.fillText('GRAVES 143.050 MHz', 36, 356);
    ctx.fillStyle = '#34D399';
    ctx.font = '14px "JetBrains Mono", monospace';
    ctx.fillText('S11 < -15 dB · 50 Ω', 36, 384);
  } else if (kind === 'tokyo-lab') {
    // Minimalist Graphic Japanese Print (Stage Tokyo Bioelectronics!)
    ctx.fillStyle = '#F5F0E6';
    ctx.fillRect(0, 0, 320, 420);
    // Deep crimson rising sun disc
    ctx.fillStyle = '#DC2626';
    ctx.beginPath();
    ctx.arc(160, 150, 74, 0, Math.PI * 2);
    ctx.fill();
    // Stylized Mt Fuji silhouette + snow peak
    ctx.fillStyle = '#1E293B';
    ctx.beginPath();
    ctx.moveTo(22, 300);
    ctx.lineTo(132, 178);
    ctx.lineTo(188, 178);
    ctx.lineTo(298, 300);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#F8FAFC';
    ctx.beginPath();
    ctx.moveTo(132, 178);
    ctx.lineTo(188, 178);
    ctx.lineTo(212, 212);
    ctx.lineTo(175, 202);
    ctx.lineTo(155, 218);
    ctx.lineTo(136, 202);
    ctx.lineTo(108, 212);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 30px "JetBrains Mono", monospace';
    ctx.fillText('TOKYO LAB', 52, 352);
    ctx.font = '14px "JetBrains Mono", monospace';
    ctx.fillStyle = '#64748B';
    ctx.fillText('BIOELECTRONICS · 4-LAYER', 42, 382);
  } else if (kind === 'rafale-blueprint') {
    // Classic Aerospace Cyan Blueprint (Dassault Delta Jet)
    ctx.fillStyle = '#0C356A';
    ctx.fillRect(0, 0, 320, 420);
    ctx.strokeStyle = 'rgba(186,230,253,0.18)';
    ctx.lineWidth = 1;
    for (let i = 16; i < 310; i += 24) {
      ctx.beginPath();
      ctx.moveTo(i, 16);
      ctx.lineTo(i, 404);
      ctx.stroke();
    }
    for (let j = 16; j < 410; j += 24) {
      ctx.beginPath();
      ctx.moveTo(16, j);
      ctx.lineTo(304, j);
      ctx.stroke();
    }
    ctx.strokeStyle = '#E0F2FE';
    ctx.lineWidth = 3;
    // Delta fighter top-down blueprint outline
    ctx.beginPath();
    ctx.moveTo(160, 56);
    ctx.lineTo(180, 130);
    ctx.lineTo(215, 165);
    ctx.lineTo(184, 176);
    ctx.lineTo(276, 286);
    ctx.lineTo(276, 314);
    ctx.lineTo(186, 304);
    ctx.lineTo(178, 336);
    ctx.lineTo(142, 336);
    ctx.lineTo(134, 304);
    ctx.lineTo(44, 314);
    ctx.lineTo(44, 286);
    ctx.lineTo(136, 176);
    ctx.lineTo(105, 165);
    ctx.lineTo(140, 130);
    ctx.closePath();
    ctx.stroke();
    ctx.fillStyle = '#E0F2FE';
    ctx.font = 'bold 18px "JetBrains Mono", monospace';
    ctx.fillText('DELTA SLR · 5.4V 1F', 42, 382);
  } else if (kind === 'pinball-wpc') {
    ctx.fillStyle = '#18181B';
    ctx.fillRect(0, 0, 320, 420);
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 5;
    ctx.strokeRect(16, 16, 288, 388);
    ctx.fillStyle = '#F59E0B';
    ctx.font = 'bold 28px "JetBrains Mono", monospace';
    ctx.fillText('BALLY 1992', 52, 78);
    ctx.fillStyle = '#EF4444';
    ctx.font = 'bold 24px "JetBrains Mono", monospace';
    ctx.fillText('PINBALL WPC', 54, 114);
    // Stylized glowing bumper circles
    [
      [110, 215, '#F59E0B'],
      [210, 215, '#EF4444'],
      [160, 285, '#10B981'],
    ].forEach(([bx, by, col]) => {
      ctx.beginPath();
      ctx.arc(bx as number, by as number, 34, 0, Math.PI * 2);
      ctx.fillStyle = col as string;
      ctx.fill();
      ctx.strokeStyle = '#FEFCE8';
      ctx.lineWidth = 4;
      ctx.stroke();
    });
    ctx.fillStyle = '#E4E4E7';
    ctx.font = '15px "JetBrains Mono", monospace';
    ctx.fillText('SCHEMATICS & REWORK', 52, 376);
  } else if (kind === 'radiohead') {
    // Iconic Radiohead Minimalist Graphic Poster (Kid A jagged peaks + In Rainbows spectral stripes!)
    const bg = ctx.createLinearGradient(0, 0, 0, 420);
    bg.addColorStop(0, '#090D16');
    bg.addColorStop(0.55, '#131C2E');
    bg.addColorStop(1, '#1E1B24');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 320, 420);

    // Subtle starry cold sky dots
    ctx.fillStyle = 'rgba(226,232,240,0.45)';
    for (let s = 0; s < 28; s++) {
      ctx.fillRect((s * 73) % 296 + 12, (s * 41) % 150 + 18, 2.5, 2.5);
    }

    // Crimson / amber horizon glow behind jagged peaks
    const glow = ctx.createRadialGradient(160, 210, 12, 160, 210, 130);
    glow.addColorStop(0, 'rgba(220, 38, 38, 0.72)');
    glow.addColorStop(0.5, 'rgba(234, 88, 12, 0.28)');
    glow.addColorStop(1, 'rgba(15, 23, 42, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 90, 320, 220);

    // Jagged Kid A style glacial mountain range
    ctx.fillStyle = '#0B0F17';
    ctx.beginPath();
    ctx.moveTo(0, 310);
    ctx.lineTo(44, 215);
    ctx.lineTo(82, 248);
    ctx.lineTo(136, 162);
    ctx.lineTo(174, 224);
    ctx.lineTo(228, 146);
    ctx.lineTo(274, 228);
    ctx.lineTo(320, 192);
    ctx.lineTo(320, 310);
    ctx.closePath();
    ctx.fill();

    // Crisp icy highlight facets on peaks
    ctx.fillStyle = 'rgba(241, 245, 249, 0.85)';
    [
      [136, 162, 118, 198, 148, 192],
      [228, 146, 206, 186, 242, 182],
    ].forEach(([x1, y1, x2, y2, x3, y3]) => {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.lineTo(x3, y3);
      ctx.closePath();
      ctx.fill();
    });

    // Subtle In Rainbows spectral bar strip
    ['#EF4444', '#F97316', '#FACC15', '#10B981', '#38BDF8', '#A855F7'].forEach((col, i) => {
      ctx.fillStyle = col;
      ctx.fillRect(28 + i * 44, 326, 40, 6);
    });

    ctx.fillStyle = '#F8FAFC';
    ctx.font = 'bold 34px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('RADIOHEAD', 160, 376);
    ctx.fillStyle = '#94A3B8';
    ctx.font = '13px "JetBrains Mono", monospace';
    ctx.fillText('OK COMPUTER · KID A · IN RAINBOWS', 160, 400);
    ctx.textAlign = 'left';
  } else {
    // Corkboard with Colorful Sticky Notes & Pinned Sketches!
    ctx.fillStyle = '#B88450';
    ctx.fillRect(0, 0, 320, 420);
    const notes: [number, number, number, number, string, string][] = [
      [24, 28, 110, 100, '#FEF08A', 'STAGE 2026'],
      [162, 36, 128, 118, '#F8FAFC', 'PCB REV 3'],
      [34, 158, 120, 108, '#BAE6FD', 'HB9CV S11'],
      [174, 184, 114, 100, '#FBCFE8', 'DU IA RL'],
      [42, 294, 224, 92, '#DCFCE7', 'AQUASTAT 4-20mA'],
    ];
    notes.forEach(([x, y, nw, nh, col, txt]) => {
      ctx.fillStyle = 'rgba(0,0,0,0.18)';
      ctx.fillRect(x + 4, y + 4, nw, nh);
      ctx.fillStyle = col;
      ctx.fillRect(x, y, nw, nh);
      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.arc(x + nw / 2, y + 10, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 15px "JetBrains Mono", monospace';
      ctx.fillText(txt, x + 10, y + nh / 2 + 6);
    });
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;

  const frame = new THREE.Mesh(
    new RoundedBoxGeometry(w + 0.05, h + 0.05, 0.036, 2, 0.008),
    kind === 'corkboard' ? arch.oakWood : arch.blackSteel
  );
  frame.castShadow = true;
  frame.receiveShadow = true;
  g.add(frame);

  // Lit MeshStandardMaterial so framed wall art responds naturally to the warm central room light!
  const print = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshStandardMaterial({ map: tex, roughness: 0.72, metalness: 0.02 })
  );
  print.position.z = 0.02;
  print.receiveShadow = true;
  g.add(print);

  return g;
}

/** Wraps a poster with an invisible clickable hitbox (zero halo) for personal Easter-egg modals */
export function attachPosterHitbox(
  poster: THREE.Group,
  action: string,
  w: number,
  h: number
): THREE.Mesh {
  const hit = new THREE.Mesh(
    new THREE.BoxGeometry(w + 0.14, h + 0.14, 0.18),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  hit.position.z = 0.06;
  hit.userData = { action };
  poster.add(hit);
  return hit;
}

/* ============================================================================
 * 8. EXTRA WORKSHOP LIFE PROPS (Orange PLA Filament Spool, Coax Reel, Books & Succulent)
 * ========================================================================== */
export function buildPlaSpool(colorHex = 0xea580c): THREE.Group {
  const g = new THREE.Group();
  const hubMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45 });
  const filMat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.35 });

  [-0.055, 0.055].forEach((sy) => {
    const flange = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.014, 24), hubMat);
    flange.position.y = sy;
    g.add(flange);
  });
  const filament = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 0.095, 24), filMat);
  g.add(filament);
  return g;
}

export function buildMiniSucculentPot(): THREE.Group {
  const g = new THREE.Group();
  const pot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.085, 0.065, 0.12, 16),
    new THREE.MeshStandardMaterial({ color: 0xd97745, roughness: 0.78 })
  );
  pot.position.y = 0.06;
  g.add(pot);
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.55 });
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.11, 6), leafMat);
    leaf.position.set(Math.cos(a) * 0.035, 0.14, Math.sin(a) * 0.035);
    leaf.rotation.z = -Math.cos(a) * 0.45;
    leaf.rotation.x = Math.sin(a) * 0.45;
    g.add(leaf);
  }
  return g;
}

/* ============================================================================
 * 9. TRUE 3D PYRAMIDAL RF ANECHOIC ABSORBER FOAM WALL (InstancedMesh — Super Fast!)
 * ========================================================================== */
export function buildAnechoicFoamWall(
  width = 1.9,
  height = 1.6,
  cols = 12,
  rows = 10
): THREE.Group {
  const g = new THREE.Group();

  // Dark matte RF absorber backing board + slim dark aluminum frame
  const backing = new THREE.Mesh(
    new THREE.BoxGeometry(width, height, 0.045),
    new THREE.MeshStandardMaterial({ color: 0x141821, roughness: 0.94, metalness: 0.05 })
  );
  backing.castShadow = true;
  backing.receiveShadow = true;
  g.add(backing);

  const cellW = (width - 0.08) / cols;
  const cellH = (height - 0.08) / rows;
  const pyrRadius = Math.min(cellW, cellH) * 0.68;
  const pyrHeight = 0.13;

  // Classic carbon-loaded dark charcoal-indigo polyurethane RF anechoic foam pyramids
  const pyrGeo = new THREE.ConeGeometry(pyrRadius, pyrHeight, 4);
  pyrGeo.rotateY(Math.PI / 4);
  pyrGeo.rotateX(Math.PI / 2);

  const pyrMat = new THREE.MeshStandardMaterial({
    color: 0x1c2230,
    roughness: 0.92,
    metalness: 0.06,
  });

  const count = cols * rows;
  const inst = new THREE.InstancedMesh(pyrGeo, pyrMat, count);
  const dummy = new THREE.Object3D();
  let idx = 0;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const px = -width / 2 + 0.04 + (c + 0.5) * cellW;
      const py = -height / 2 + 0.04 + (r + 0.5) * cellH;
      dummy.position.set(px, py, 0.022 + pyrHeight / 2);
      dummy.updateMatrix();
      inst.setMatrixAt(idx++, dummy.matrix);
    }
  }
  inst.instanceMatrix.needsUpdate = true;
  g.add(inst);

  return g;
}

/* ============================================================================
 * 10. ULTRA-DETAILED SOLDERING & ELECTRONICS REWORK STATION KIT
 *     (Helping Hands 3ème Main + Magnifier + Helical Iron Cradle + Brass Wool +
 *      Desoldering Pump + Solder Wire Dispenser + Flux Bottle)
 * ========================================================================== */
export function buildDetailedReworkTools(m: StudioMaterials): THREE.Group {
  const g = new THREE.Group();

  // --- A. Helping Hands ("3ème main") with Cast-Iron Base, Twin Alligator Clips & Magnifier ---
  const hh = new THREE.Group();
  hh.position.set(0.0, 0, 0.0);
  g.add(hh);

  const hhBase = new THREE.Mesh(new RoundedBoxGeometry(0.16, 0.032, 0.14, 2, 0.01), m.anodizedDark);
  hhBase.position.y = 0.016;
  hh.add(hhBase);

  const hhPost = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.012, 0.24, 10), m.chromeSteel);
  hhPost.position.set(0, 0.13, -0.02);
  hh.add(hhPost);

  // Horizontal crossbar + twin angled alligator-clip arms holding a mini emerald PCB!
  const crossBar = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.26, 8), m.chromeSteel);
  crossBar.rotation.z = Math.PI / 2;
  crossBar.position.set(0, 0.14, -0.02);
  hh.add(crossBar);

  [-0.1, 0.1].forEach((ax) => {
    const clipArm = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.1, 8), m.chromeSteel);
    clipArm.rotation.x = Math.PI / 2;
    clipArm.position.set(ax, 0.14, 0.03);
    hh.add(clipArm);
    const clipJaw = new THREE.Mesh(new THREE.ConeGeometry(0.014, 0.045, 6), m.chromeSteel);
    clipJaw.rotation.z = ax > 0 ? Math.PI / 2 : -Math.PI / 2;
    clipJaw.position.set(ax * 0.72, 0.14, 0.08);
    hh.add(clipJaw);
  });

  // Mini PCB clamped in the helping hands under rework
  const miniPcb = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.012, 0.09), m.pcbEmerald);
  miniPcb.position.set(0, 0.14, 0.08);
  miniPcb.rotation.x = 0.28;
  hh.add(miniPcb);

  // Overhead Magnifying Glass Lens on chrome ring!
  const magRing = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.009, 10, 28), m.chromeSteel);
  magRing.rotation.x = Math.PI / 2.6;
  magRing.position.set(0, 0.27, 0.05);
  hh.add(magRing);
  const magLens = new THREE.Mesh(
    new THREE.CylinderGeometry(0.072, 0.072, 0.008, 24),
    m.clearGlass
  );
  magLens.rotation.x = 0.35;
  magLens.position.set(0, 0.27, 0.05);
  hh.add(magLens);

  // --- B. Helical Spring Soldering Iron Stand + Brass-Wool Tip Cleaner Dome ---
  const ironStand = new THREE.Group();
  ironStand.position.set(-0.34, 0, 0.08);
  g.add(ironStand);

  const stBase = new THREE.Mesh(new RoundedBoxGeometry(0.18, 0.028, 0.22, 2, 0.008), m.anodizedDark);
  stBase.position.y = 0.014;
  ironStand.add(stBase);

  const springHolder = makeHelixSpring(0.032, 0.14, 7, 0.006, m.chromeSteel);
  springHolder.rotation.z = -Math.PI / 2.8;
  springHolder.position.set(0, 0.09, -0.02);
  ironStand.add(springHolder);

  // Brass-wool tip cleaner cup (gleaming gold dome!)
  const brassCup = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.052, 0.05, 18), m.enigGold);
  brassCup.position.set(0, 0.05, 0.065);
  ironStand.add(brassCup);

  // --- C. Blue/Silver Manual Desoldering Pump ("Pompe à dessouder") + Flux Bottle ---
  const pump = new THREE.Group();
  pump.position.set(0.28, 0.022, 0.12);
  pump.rotation.y = 0.42;
  g.add(pump);

  const pumpTube = new THREE.Mesh(
    new THREE.CylinderGeometry(0.018, 0.018, 0.22, 14),
    new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.32, metalness: 0.55 })
  );
  pumpTube.rotation.z = Math.PI / 2;
  pump.add(pumpTube);
  const pumpTip = new THREE.Mesh(new THREE.ConeGeometry(0.014, 0.045, 10), m.ptfeWhite);
  pumpTip.rotation.z = -Math.PI / 2;
  pumpTip.position.x = 0.13;
  pump.add(pumpTip);

  // Small amber rosin flux / IPA bottle with precision needle cap
  const bottle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.034, 0.034, 0.11, 16),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25, transparent: true, opacity: 0.85 })
  );
  bottle.position.set(0.24, 0.055, -0.06);
  g.add(bottle);
  const bCap = new THREE.Mesh(
    new THREE.ConeGeometry(0.02, 0.045, 12),
    new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.4 })
  );
  bCap.position.set(0.24, 0.13, -0.06);
  g.add(bCap);

  return g;
}

/* ============================================================================
 * 11. CLICKABLE PERSONAL BOOKSHELF (NO HALO!) — ASIMOV ROBOTS + LA MAISON DES FEUILLES
 * ========================================================================== */
export function buildPersonalBookshelf(arch: ArchMaterials): {
  group: THREE.Group;
  hitMesh: THREE.Mesh;
  lampGlowMat: THREE.MeshStandardMaterial;
} {
  const g = new THREE.Group();

  const w = 1.06;
  const h = 1.92;
  const d = 0.44;

  // Warm solid oak bookcase shell (2 side panels, back panel, 4 shelves)
  const back = new THREE.Mesh(new THREE.BoxGeometry(w - 0.04, h - 0.04, 0.03), arch.walnutWood);
  back.position.set(0, h / 2, -d / 2 + 0.015);
  back.receiveShadow = true;
  g.add(back);

  [-w / 2 + 0.025, w / 2 - 0.025].forEach((sx) => {
    const side = new THREE.Mesh(new RoundedBoxGeometry(0.05, h, d, 2, 0.008), arch.oakWood);
    side.position.set(sx, h / 2, 0);
    side.castShadow = true;
    side.receiveShadow = true;
    g.add(side);
  });

  const shelfYs = [0.08, 0.56, 1.04, 1.5, 1.9];
  shelfYs.forEach((sy) => {
    const plank = new THREE.Mesh(new RoundedBoxGeometry(w, 0.045, d, 2, 0.008), arch.oakWood);
    plank.position.set(0, sy, 0);
    plank.castShadow = true;
    plank.receiveShadow = true;
    g.add(plank);
  });

  // --- Shelf 3 (Top Books, y = 1.52): COMPLETE ASIMOV "CYCLE DES ROBOTS" MATCHED COLLECTOR SET! ---
  // 5 Crisp Matched Deep-Navy & Gold Collector Spines + Side Leaning Sci-Fi Volumes
  for (let i = 0; i < 5; i++) {
    const bMat = new THREE.MeshStandardMaterial({
      color: i % 2 === 0 ? 0x1e3a8a : 0x1d4ed8,
      roughness: 0.48,
    });
    const book = new THREE.Mesh(new RoundedBoxGeometry(0.056, 0.31, 0.28, 2, 0.005), bMat);
    book.position.set(-0.38 + i * 0.062, 1.68, 0.02);
    g.add(book);
    // Gold collector band across each Asimov spine!
    const band = new THREE.Mesh(
      new THREE.BoxGeometry(0.058, 0.032, 0.01),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.3, metalness: 0.6 })
    );
    band.position.set(-0.38 + i * 0.062, 1.76, 0.162);
    g.add(band);
  }

  // Iconic Thick Hardcover: "LA MAISON DES FEUILLES" (House of Leaves — Black cover + Iconic BLUE accent band!)
  const holBook = new THREE.Mesh(
    new RoundedBoxGeometry(0.11, 0.34, 0.3, 2, 0.006),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.42 })
  );
  holBook.position.set(0.08, 1.69, 0.03);
  g.add(holBook);
  const holBlueStripe = new THREE.Mesh(
    new THREE.BoxGeometry(0.114, 0.042, 0.01),
    new THREE.MeshBasicMaterial({ color: 0x2563eb }) // Classic blue "maison" nod!
  );
  holBlueStripe.position.set(0.08, 1.73, 0.182);
  g.add(holBlueStripe);
  const holRedStripe = new THREE.Mesh(
    new THREE.BoxGeometry(0.114, 0.014, 0.01),
    new THREE.MeshBasicMaterial({ color: 0xdc2626 })
  );
  holRedStripe.position.set(0.08, 1.68, 0.182);
  g.add(holRedStripe);

  // Additional colorful personal volumes & tilted books on Shelf 2 (y = 1.06) & Shelf 1 (y = 0.58)
  const shelf2Cols = [0xdc2626, 0x0f766e, 0xd97706, 0x334155, 0x7c3aed, 0x0284c7, 0xb91c1c, 0x15803d, 0x475569];
  shelf2Cols.forEach((col, i) => {
    const bh = 0.26 + ((i * 37) % 10) * 0.008;
    const bk = new THREE.Mesh(
      new RoundedBoxGeometry(0.052, bh, 0.26, 2, 0.005),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.65 })
    );
    bk.position.set(-0.4 + i * 0.068, 1.06 + bh / 2, 0.02);
    if (i === shelf2Cols.length - 1) bk.rotation.z = -0.24;
    g.add(bk);
  });

  // Shelf 1: Stacked horizontal reference books + pocket sci-fi novels (NO vinyls!)
  for (let s = 0; s < 3; s++) {
    const flat = new THREE.Mesh(
      new RoundedBoxGeometry(0.32, 0.052, 0.26, 2, 0.005),
      new THREE.MeshStandardMaterial({ color: [0x1e293b, 0x991b1b, 0x065f46][s], roughness: 0.6 })
    );
    flat.position.set(-0.24, 0.61 + s * 0.054, 0.02);
    flat.castShadow = true;
    flat.receiveShadow = true;
    g.add(flat);
  }
  const pocketCols = [0x0f766e, 0xd97706, 0x334155, 0x1d4ed8, 0xb91c1c];
  pocketCols.forEach((col, v) => {
    const bh = 0.24 + (v % 3) * 0.025;
    const pocket = new THREE.Mesh(
      new RoundedBoxGeometry(0.048, bh, 0.22, 2, 0.004),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.58 })
    );
    pocket.position.set(0.06 + v * 0.056, 0.58 + bh / 2, 0.02);
    if (v === pocketCols.length - 1) pocket.rotation.z = -0.18;
    pocket.castShadow = true;
    pocket.receiveShadow = true;
    g.add(pocket);
  });

  // Bottom Shelf: Neat storage box + electronics reference binders
  const binderCols = [0x1d4ed8, 0xdc2626, 0x0f766e, 0xd97706];
  binderCols.forEach((col, i) => {
    const bind = new THREE.Mesh(
      new RoundedBoxGeometry(0.085, 0.36, 0.3, 2, 0.006),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.5 })
    );
    bind.position.set(-0.34 + i * 0.11, 0.29, 0.02);
    g.add(bind);
  });

  // Top of Bookcase: Cozy Warm Mushroom Table Lamp + Mini Succulent!
  const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.18, 16), arch.oakWood);
  lampBase.position.set(-0.24, 2.01, 0.02);
  g.add(lampBase);
  const lampGlowMat = new THREE.MeshStandardMaterial({
    color: 0xfef3c7,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.55,
    roughness: 0.3,
  });
  const lampDome = new THREE.Mesh(
    new THREE.SphereGeometry(0.13, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2),
    lampGlowMat
  );
  lampDome.position.set(-0.24, 2.1, 0.02);
  g.add(lampDome);

  const pot = buildMiniSucculentPot();
  pot.position.set(0.24, 1.925, 0.04);
  g.add(pot);

  // Subtle invisible click hitbox (NO glowing halo on floor — secret personal bookshelf!)
  const hitMesh = new THREE.Mesh(
    new THREE.BoxGeometry(w + 0.14, h + 0.35, d + 0.25),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  hitMesh.position.set(0, h / 2 + 0.1, 0);
  hitMesh.userData = { action: 'bookshelf' };
  g.add(hitMesh);

  return { group: g, hitMesh, lampGlowMat };
}

/* ============================================================================
 * 12. SOFT RADIAL AURA HALO TEXTURE (Replaces Harsh Overhead Cones & Pipes!)
 * ========================================================================== */
export function makeSoftRadialHaloTexture(hexColor: number): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  const col = new THREE.Color(hexColor);
  const r = Math.round(col.r * 255);
  const g = Math.round(col.g * 255);
  const b = Math.round(col.b * 255);

  const grad = ctx.createRadialGradient(128, 128, 6, 128, 128, 126);
  grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.55)`);
  grad.addColorStop(0.45, `rgba(${r}, ${g}, ${b}, 0.22)`);
  grad.addColorStop(0.78, `rgba(${r}, ${g}, ${b}, 0.06)`);
  grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0.0)`);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* ============================================================================
 * 13. RUNNING & MARATHON CORNER (3D Sculpted Pair of Running Shoes + Oak Shoe Mat
 *     + Wall-Mounted Race Medal & "42.195 KM" Marathon Bib Hanger — Clickable!)
 * ========================================================================== */
function buildSingleRunningShoe(isRight: boolean): THREE.Group {
  const shoe = new THREE.Group();
  const foamWhite = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.48, metalness: 0.02 });
  const outsoleDark = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.82 });
  const meshNavy = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.68, metalness: 0.04 });
  const accentVolt = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.4, metalness: 0.08 });
  const collarDark = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.75 });

  // Sculpted chunky marathon carbon-plate midsole profile (length along +Z = toe, -Z = heel)
  const outsole = new THREE.Mesh(new RoundedBoxGeometry(0.145, 0.024, 0.36, 2, 0.01), outsoleDark);
  outsole.position.set(0, 0.012, 0);
  shoe.add(outsole);

  const midsole = new THREE.Mesh(new RoundedBoxGeometry(0.152, 0.056, 0.37, 3, 0.022), foamWhite);
  midsole.position.set(0, 0.048, 0.004);
  shoe.add(midsole);

  // Subtle upward rocker toe tip
  const toeRocker = new THREE.Mesh(new RoundedBoxGeometry(0.132, 0.042, 0.085, 2, 0.018), foamWhite);
  toeRocker.position.set(0, 0.056, 0.162);
  toeRocker.rotation.x = -0.22;
  shoe.add(toeRocker);

  // Sculpted athletic mesh upper: vamp + rounded toebox + padded heel counter
  const heelUpper = new THREE.Mesh(new RoundedBoxGeometry(0.136, 0.112, 0.175, 3, 0.026), meshNavy);
  heelUpper.position.set(0, 0.116, -0.072);
  shoe.add(heelUpper);

  const midfoot = new THREE.Mesh(new RoundedBoxGeometry(0.132, 0.082, 0.14, 3, 0.022), meshNavy);
  midfoot.position.set(0, 0.102, 0.045);
  midfoot.rotation.x = 0.24;
  shoe.add(midfoot);

  const toebox = new THREE.Mesh(new RoundedBoxGeometry(0.126, 0.054, 0.125, 3, 0.022), meshNavy);
  toebox.position.set(0, 0.086, 0.135);
  shoe.add(toebox);

  // Dark inner ankle opening + tongue
  const ankleHole = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.03, 14), collarDark);
  ankleHole.position.set(0, 0.165, -0.078);
  shoe.add(ankleHole);

  const tongue = new THREE.Mesh(new RoundedBoxGeometry(0.084, 0.095, 0.026, 2, 0.01), accentVolt);
  tongue.position.set(0, 0.158, -0.005);
  tongue.rotation.x = -0.45;
  shoe.add(tongue);

  // Dynamic orange racing stripe along outer side + heel pull tab
  const sideSign = isRight ? 1 : -1;
  const stripe = new THREE.Mesh(new RoundedBoxGeometry(0.012, 0.026, 0.19, 2, 0.004), accentVolt);
  stripe.position.set(sideSign * 0.068, 0.102, 0.015);
  stripe.rotation.x = 0.14;
  shoe.add(stripe);

  const heelTab = new THREE.Mesh(new RoundedBoxGeometry(0.032, 0.042, 0.016, 2, 0.005), accentVolt);
  heelTab.position.set(0, 0.178, -0.155);
  heelTab.rotation.x = 0.25;
  shoe.add(heelTab);

  // Crisp white crisscrossing shoelaces on upper vamp
  for (let i = 0; i < 4; i++) {
    const lace = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.01, 0.012), foamWhite);
    lace.position.set(0, 0.138 - i * 0.014, 0.022 + i * 0.024);
    lace.rotation.y = i % 2 === 0 ? 0.18 : -0.18;
    shoe.add(lace);
  }

  return shoe;
}

export function buildRunningCornerProps(arch: ArchMaterials): {
  group: THREE.Group;
  hitMesh: THREE.Mesh;
} {
  const g = new THREE.Group();

  // --- A. Cozy Low Oak Entry Bench / Shoe Mat on Floor with Sculpted 3D Running Shoes ---
  const mat = new THREE.Mesh(
    new RoundedBoxGeometry(0.86, 0.032, 0.56, 2, 0.01),
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.92 })
  );
  mat.position.set(0, 0.016, 0.26);
  g.add(mat);

  // Low slatted oak shoe stand raising the shoes cleanly so they read immediately from wide angle!
  const benchTop = new THREE.Mesh(new RoundedBoxGeometry(0.76, 0.045, 0.44, 2, 0.01), arch.oakWood);
  benchTop.position.set(0, 0.34, 0.24);
  g.add(benchTop);
  [-0.32, 0.32].forEach((lx) => {
    const leg = new THREE.Mesh(new RoundedBoxGeometry(0.048, 0.34, 0.38, 2, 0.008), arch.blackSteel);
    leg.position.set(lx, 0.17, 0.24);
    g.add(leg);
  });

  const leftShoe = buildSingleRunningShoe(false);
  leftShoe.scale.setScalar(1.18);
  leftShoe.position.set(-0.15, 0.365, 0.25);
  leftShoe.rotation.y = 0.24;
  g.add(leftShoe);

  const rightShoe = buildSingleRunningShoe(true);
  rightShoe.scale.setScalar(1.18);
  rightShoe.position.set(0.16, 0.365, 0.28);
  rightShoe.rotation.y = -0.14;
  g.add(rightShoe);

  // Water bottle + sport GPS watch resting neatly on lower mat
  const bottle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.042, 0.042, 0.22, 16),
    new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.3, transparent: true, opacity: 0.86 })
  );
  bottle.position.set(-0.22, 0.14, 0.24);
  g.add(bottle);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.042, 0.045, 14), arch.blackSteel);
  cap.position.set(-0.22, 0.265, 0.24);
  g.add(cap);

  // --- B. Wall-Mounted Marathon Bib Frame ("42.195 KM") + Wooden Medal Hanger Bar ---
  const bibC = document.createElement('canvas');
  bibC.width = 320;
  bibC.height = 240;
  const ctx = bibC.getContext('2d')!;
  ctx.fillStyle = '#F8FAFC';
  ctx.fillRect(0, 0, 320, 240);
  ctx.fillStyle = '#0F172A';
  ctx.fillRect(0, 0, 320, 56);
  ctx.fillStyle = '#F97316';
  ctx.fillRect(0, 56, 320, 10);
  ctx.fillStyle = '#F8FAFC';
  ctx.font = 'bold 24px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('MARATHON · COURSE', 160, 36);
  ctx.fillStyle = '#0F172A';
  ctx.font = 'bold 64px "JetBrains Mono", monospace';
  ctx.fillText('42.195', 160, 148);
  ctx.fillStyle = '#475569';
  ctx.font = 'bold 18px "JetBrains Mono", monospace';
  ctx.fillText('KM · ENDURANCE', 160, 198);
  const bibTex = new THREE.CanvasTexture(bibC);
  bibTex.colorSpace = THREE.SRGBColorSpace;

  const bibFrame = new THREE.Mesh(new RoundedBoxGeometry(0.68, 0.52, 0.032, 2, 0.008), arch.blackSteel);
  bibFrame.position.set(0, 1.98, 0.025);
  g.add(bibFrame);
  const bibPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(0.62, 0.46),
    new THREE.MeshStandardMaterial({ map: bibTex, roughness: 0.7 })
  );
  bibPlane.position.set(0, 1.98, 0.044);
  g.add(bibPlane);

  // Wooden medal hanger bar right below bib with 4 hanging metallic race medals!
  const medalBar = new THREE.Mesh(new RoundedBoxGeometry(0.76, 0.06, 0.042, 2, 0.008), arch.walnutWood);
  medalBar.position.set(0, 1.48, 0.032);
  g.add(medalBar);

  const medals: { x: number; ribCol: number; medCol: number; drop: number }[] = [
    { x: -0.24, ribCol: 0x2563eb, medCol: 0xf59e0b, drop: 0.26 },
    { x: -0.08, ribCol: 0xdc2626, medCol: 0xfbbf24, drop: 0.31 },
    { x: 0.09, ribCol: 0x10b981, medCol: 0xd4d4d8, drop: 0.25 },
    { x: 0.25, ribCol: 0xf97316, medCol: 0xd97706, drop: 0.29 },
  ];
  medals.forEach((md) => {
    const ribbon = new THREE.Mesh(
      new THREE.BoxGeometry(0.032, md.drop, 0.008),
      new THREE.MeshStandardMaterial({ color: md.ribCol, roughness: 0.72 })
    );
    ribbon.position.set(md.x, 1.46 - md.drop / 2, 0.045);
    g.add(ribbon);

    const disc = new THREE.Mesh(
      new THREE.CylinderGeometry(0.042, 0.042, 0.012, 18),
      new THREE.MeshStandardMaterial({ color: md.medCol, roughness: 0.26, metalness: 0.85 })
    );
    disc.rotation.x = Math.PI / 2;
    disc.position.set(md.x, 1.46 - md.drop - 0.025, 0.048);
    g.add(disc);
  });

  // Clean invisible hitbox covering the running shoes bench + medals + bib (ZERO halo!)
  const hitMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.96, 2.38, 0.74),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  hitMesh.position.set(0, 1.19, 0.28);
  hitMesh.userData = { action: 'running' };
  g.add(hitMesh);

  return { group: g, hitMesh };
}

/* ============================================================================
 * 14. DOMAIN-AUTHENTIC RF SHACK LOWER-SHELF GEAR (Replaces Hopper Bins on Zone 02!)
 *     Analog SWR / Power Meter · Handheld VHF Walkie-Talkie · 50Ω Dummy Load · Headset
 * ========================================================================== */
export function buildRfShackGearProps(arch: ArchMaterials, m: StudioMaterials): THREE.Group {
  const g = new THREE.Group();

  // --- A. Analog Cross-Needle SWR / Power Wattmeter ---
  const swr = new THREE.Group();
  swr.position.set(-0.14, 0, 0.06);
  g.add(swr);
  const swrBox = new THREE.Mesh(new RoundedBoxGeometry(0.4, 0.2, 0.26, 2, 0.014), m.anodizedDark);
  swrBox.position.y = 0.1;
  swr.add(swrBox);

  const dialC = document.createElement('canvas');
  dialC.width = 256;
  dialC.height = 144;
  const dctx = dialC.getContext('2d')!;
  dctx.fillStyle = '#FEF3C7';
  dctx.fillRect(0, 0, 256, 144);
  dctx.strokeStyle = '#0F172A';
  dctx.lineWidth = 3;
  dctx.beginPath();
  dctx.arc(64, 150, 96, Math.PI * 1.18, Math.PI * 1.82);
  dctx.stroke();
  dctx.beginPath();
  dctx.arc(192, 150, 96, Math.PI * 1.18, Math.PI * 1.82);
  dctx.stroke();
  // Crossing red SWR needles
  dctx.strokeStyle = '#DC2626';
  dctx.lineWidth = 3.5;
  dctx.beginPath();
  dctx.moveTo(64, 138);
  dctx.lineTo(138, 42);
  dctx.moveTo(192, 138);
  dctx.lineTo(116, 48);
  dctx.stroke();
  dctx.fillStyle = '#0F172A';
  dctx.font = 'bold 18px "JetBrains Mono", monospace';
  dctx.fillText('SWR 1.15 · 50W', 48, 28);
  const dialTex = new THREE.CanvasTexture(dialC);
  dialTex.colorSpace = THREE.SRGBColorSpace;

  const dialFace = new THREE.Mesh(
    new THREE.PlaneGeometry(0.24, 0.13),
    new THREE.MeshBasicMaterial({ map: dialTex })
  );
  dialFace.position.set(-0.04, 0.11, 0.132);
  swr.add(dialFace);

  const swrKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.03, 0.028, 16), m.chromeSteel);
  swrKnob.rotation.x = Math.PI / 2;
  swrKnob.position.set(0.13, 0.09, 0.135);
  swr.add(swrKnob);

  // --- B. Handheld VHF/UHF Walkie-Talkie (HT) in Charging Cradle ---
  const ht = new THREE.Group();
  ht.position.set(0.26, 0, 0.08);
  ht.rotation.y = -0.22;
  g.add(ht);
  const cradle = new THREE.Mesh(new RoundedBoxGeometry(0.15, 0.075, 0.14, 2, 0.01), arch.blackSteel);
  cradle.position.y = 0.038;
  ht.add(cradle);
  const htBody = new THREE.Mesh(new RoundedBoxGeometry(0.11, 0.24, 0.07, 2, 0.012), m.charcoalMatte);
  htBody.position.y = 0.16;
  ht.add(htBody);
  const htScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.076, 0.046),
    new THREE.MeshBasicMaterial({ color: 0xf59e0b })
  );
  htScreen.position.set(0, 0.215, 0.037);
  ht.add(htScreen);
  const htWhip = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.014, 0.28, 10), arch.blackSteel);
  htWhip.position.set(-0.032, 0.4, 0);
  ht.add(htWhip);

  // --- C. Finned Black 50 Ω RF Dummy Load ---
  const dummy = new THREE.Group();
  dummy.position.set(0.54, 0, -0.02);
  g.add(dummy);
  const core = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.22, 16), m.anodizedDark);
  core.position.y = 0.11;
  dummy.add(core);
  for (let f = 0; f < 6; f++) {
    const fin = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.012, 18), m.charcoalMatte);
    fin.position.y = 0.035 + f * 0.032;
    dummy.add(fin);
  }
  const smaTop = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.04, 12), m.enigGold);
  smaTop.position.y = 0.24;
  dummy.add(smaTop);

  // --- D. Over-Ear Radio Operator Headset resting on shelf ---
  const headset = new THREE.Group();
  headset.position.set(0.76, 0.045, 0.14);
  headset.rotation.y = 0.4;
  g.add(headset);
  const band = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.014, 10, 20, Math.PI), arch.blackSteel);
  band.rotation.x = Math.PI / 2;
  headset.add(band);
  [-0.105, 0.105].forEach((ex) => {
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.036, 16), m.charcoalMatte);
    cup.rotation.z = Math.PI / 2;
    cup.position.set(ex, 0.01, 0);
    headset.add(cup);
  });

  return g;
}

/* ============================================================================
 * 15. DOMAIN-AUTHENTIC IOT & ROBOTICS RACK GEAR (Replaces Hopper Bins on Zone 03!)
 *     Bottom Shelf: LiPo Smart Charger + 3S Pack, DIN 24V PSU, Breadboard, LoRa Gateway
 *     Top Crown: Mini STM32 LoRa Weather Station (Animated Anemometer!) + Twin Filament Spools
 * ========================================================================== */
export function buildIotBottomShelfGear(arch: ArchMaterials, m: StudioMaterials): THREE.Group {
  const g = new THREE.Group();

  // --- A. Blue Anodized Smart LiPo Balance Charger + Yellow 3S LiPo Pack ---
  const charger = new THREE.Group();
  charger.position.set(-0.74, 0, 0.06);
  g.add(charger);
  const chBody = new THREE.Mesh(
    new RoundedBoxGeometry(0.32, 0.12, 0.24, 2, 0.014),
    new THREE.MeshStandardMaterial({ color: 0x0369a1, roughness: 0.32, metalness: 0.62 })
  );
  chBody.position.y = 0.06;
  charger.add(chBody);
  const chLcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.16, 0.06),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
  );
  chLcd.rotation.x = -Math.PI / 2;
  chLcd.position.set(-0.04, 0.123, -0.02);
  charger.add(chLcd);
  const lipoPack = new THREE.Mesh(
    new RoundedBoxGeometry(0.22, 0.085, 0.12, 2, 0.012),
    new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.42 })
  );
  lipoPack.position.set(0.3, 0.044, 0.08);
  lipoPack.rotation.y = -0.18;
  charger.add(lipoPack);
  charger.add(
    makeCable(
      [
        [0.14, 0.06, 0.04],
        [0.2, 0.11, 0.07],
        [0.23, 0.06, 0.08],
      ],
      0.008,
      0xef4444
    )
  );

  // --- B. Industrial 24V DIN-Rail Switched Power Supply ---
  const psu = new THREE.Group();
  psu.position.set(-0.12, 0, -0.02);
  g.add(psu);
  const psuBody = new THREE.Mesh(new RoundedBoxGeometry(0.22, 0.34, 0.26, 2, 0.012), arch.brushedAlu);
  psuBody.position.y = 0.17;
  psu.add(psuBody);
  const psuFront = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.24, 0.01), arch.blackSteel);
  psuFront.position.set(0, 0.18, 0.132);
  psu.add(psuFront);
  const psuLed = new THREE.Mesh(new THREE.SphereGeometry(0.014, 10, 10), new THREE.MeshBasicMaterial({ color: 0x10b981 }));
  psuLed.position.set(0.04, 0.25, 0.14);
  psu.add(psuLed);

  // --- C. Prototyping 830-Point Breadboard + ESP32 Module + Arched Jumper Wires ---
  const bb = new THREE.Group();
  bb.position.set(0.34, 0, 0.12);
  bb.rotation.y = 0.12;
  g.add(bb);
  const bbPlate = new THREE.Mesh(
    new RoundedBoxGeometry(0.38, 0.024, 0.18, 2, 0.004),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.5 })
  );
  bbPlate.position.y = 0.012;
  bb.add(bbPlate);
  const espChip = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.026, 0.068), m.pcbEmerald);
  espChip.position.set(-0.08, 0.036, 0);
  bb.add(espChip);
  const espCan = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.018, 0.048), m.chromeSteel);
  espCan.position.set(-0.1, 0.052, 0);
  bb.add(espCan);
  [0xef4444, 0x3b82f6, 0xfacc15, 0x10b981].forEach((col, i) => {
    bb.add(
      makeCable(
        [
          [-0.04 + i * 0.04, 0.025, -0.04],
          [0.0 + i * 0.04, 0.095, 0.0],
          [0.06 + i * 0.035, 0.025, 0.04],
        ],
        0.005,
        col
      )
    );
  });

  // --- D. Twin-Antenna MQTT / LoRa IoT Edge Gateway ---
  const gw = new THREE.Group();
  gw.position.set(0.84, 0, 0.04);
  gw.rotation.y = -0.22;
  g.add(gw);
  const gwCase = new THREE.Mesh(new RoundedBoxGeometry(0.3, 0.09, 0.22, 2, 0.014), arch.blackSteel);
  gwCase.position.y = 0.045;
  gw.add(gwCase);
  [-0.1, 0.1].forEach((ax) => {
    const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.012, 0.34, 10), m.charcoalMatte);
    ant.position.set(ax, 0.22, -0.07);
    ant.rotation.z = ax > 0 ? -0.18 : 0.18;
    gw.add(ant);
  });
  [0x10b981, 0x38bdf8, 0xf59e0b].forEach((c, i) => {
    const led = new THREE.Mesh(new THREE.SphereGeometry(0.01, 8, 8), new THREE.MeshBasicMaterial({ color: c }));
    led.position.set(-0.07 + i * 0.04, 0.05, 0.112);
    gw.add(led);
  });

  return g;
}

export function buildIotTopShelfGear(
  arch: ArchMaterials,
  m: StudioMaterials
): { group: THREE.Group; update: (elapsed: number) => void } {
  const g = new THREE.Group();

  // --- A. Miniature STM32 + LoRa 434 MHz Weather Station (with Spinning 3-Cup Anemometer!) ---
  const wx = new THREE.Group();
  wx.position.set(-0.74, 0, 0.02);
  g.add(wx);
  const wxBase = new THREE.Mesh(new RoundedBoxGeometry(0.32, 0.04, 0.26, 2, 0.008), arch.blackSteel);
  wxBase.position.y = 0.02;
  wx.add(wxBase);
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.56, 12), m.chromeSteel);
  mast.position.set(0, 0.3, 0);
  wx.add(mast);

  // Stacked white Stevenson radiation shield plates
  for (let p = 0; p < 5; p++) {
    const plate = new THREE.Mesh(
      new THREE.CylinderGeometry(0.075, 0.075, 0.012, 16),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.45 })
    );
    plate.position.set(-0.09, 0.2 + p * 0.026, 0.02);
    wx.add(plate);
  }
  // Tilted mini solar cell + 434 MHz LoRa whip
  const miniSolar = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.014, 0.1),
    new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.25, metalness: 0.4 })
  );
  miniSolar.position.set(0.09, 0.34, 0.02);
  miniSolar.rotation.x = 0.45;
  wx.add(miniSolar);
  const loraWhip = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.006, 0.24, 8), arch.blackSteel);
  loraWhip.position.set(0.12, 0.48, -0.02);
  wx.add(loraWhip);

  // Spinning 3-cup anemometer atop mast!
  const rotor = new THREE.Group();
  rotor.position.set(0, 0.58, 0);
  wx.add(rotor);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.008, 0.008), m.chromeSteel);
    arm.position.set(Math.cos(a) * 0.055, 0, Math.sin(a) * 0.055);
    arm.rotation.y = -a;
    rotor.add(arm);
    const cup = new THREE.Mesh(
      new THREE.SphereGeometry(0.026, 10, 10, 0, Math.PI),
      new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.35 })
    );
    cup.position.set(Math.cos(a) * 0.11, 0, Math.sin(a) * 0.11);
    cup.rotation.y = -a + Math.PI / 2;
    rotor.add(cup);
  }

  // --- B. Mini Sensor & OLED Telemetry Dev Case (Center) ---
  const devCase = new THREE.Group();
  devCase.position.set(-0.08, 0, 0.06);
  g.add(devCase);
  const box = new THREE.Mesh(new RoundedBoxGeometry(0.36, 0.18, 0.24, 2, 0.014), m.anodizedDark);
  box.position.y = 0.09;
  devCase.add(box);
  const oled = new THREE.Mesh(
    new THREE.PlaneGeometry(0.22, 0.1),
    new THREE.MeshBasicMaterial({ color: 0x0284c7 })
  );
  oled.position.set(0, 0.1, 0.122);
  devCase.add(oled);

  // --- C. Twin 3D-Printing Filament Spools (Cyan PETG + Orange PLA!) ---
  const spoolBlue = buildPlaSpool(0x0284c7);
  spoolBlue.position.set(0.46, 0.085, 0.04);
  spoolBlue.scale.setScalar(0.96);
  g.add(spoolBlue);

  const spoolOrange = buildPlaSpool(0xea580c);
  spoolOrange.position.set(0.84, 0.085, 0.02);
  spoolOrange.scale.setScalar(1.02);
  g.add(spoolOrange);

  return {
    group: g,
    update: (elapsed) => {
      rotor.rotation.y = elapsed * 2.4;
    },
  };
}

/* ============================================================================
 * 16. LEFT OUTER SIDE-WALL LIFE PROPS (Wall Coiled Bench Cables + Floating Parts Shelf + Warm Sconce)
 * ========================================================================== */
export function buildLeftSideWallDecor(arch: ArchMaterials, m: StudioMaterials): THREE.Group {
  const g = new THREE.Group();

  // Floating oak mini-shelf above Red Tool Cabinet with vintage multimeter + spare servo box
  const miniShelf = new THREE.Mesh(new RoundedBoxGeometry(0.92, 0.044, 0.32, 2, 0.008), arch.oakWood);
  miniShelf.position.set(0, 1.62, 0.16);
  g.add(miniShelf);
  [-0.32, 0.32].forEach((bx) => {
    const br = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.14, 0.24), arch.blackSteel);
    br.position.set(bx, 1.54, 0.12);
    g.add(br);
  });

  // Vintage lab decade resistance box & mini oscilloscope probe case on mini-shelf
  const decBox = new THREE.Mesh(new RoundedBoxGeometry(0.32, 0.18, 0.2, 2, 0.012), m.charcoalMatte);
  decBox.position.set(-0.2, 1.73, 0.16);
  g.add(decBox);
  for (let k = 0; k < 3; k++) {
    const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.02, 14), m.chromeSteel);
    dial.rotation.x = Math.PI / 2;
    dial.position.set(-0.29 + k * 0.09, 1.74, 0.265);
    g.add(dial);
  }

  const miniPlant = buildMiniSucculentPot();
  miniPlant.position.set(0.24, 1.645, 0.16);
  g.add(miniPlant);

  // Coiled black & red bench cables hanging neatly on brushed steel wall hook below right side of mini-shelf
  const hook = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.12, 10), m.chromeSteel);
  hook.rotation.x = Math.PI / 2;
  hook.position.set(0.36, 1.38, 0.06);
  g.add(hook);
  [0x1e293b, 0xdc2626].forEach((col, i) => {
    const coil = new THREE.Mesh(
      new THREE.TorusGeometry(0.115, 0.014, 8, 24),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.6 })
    );
    coil.position.set(0.36, 1.24, 0.08 + i * 0.026);
    g.add(coil);
  });

  return g;
}
