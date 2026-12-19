import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export { RoundedBoxGeometry };

export interface StudioMaterials {
  anodizedDark: THREE.MeshStandardMaterial;
  charcoalMatte: THREE.MeshStandardMaterial;
  enclosureGrey: THREE.MeshStandardMaterial;
  brushedAlu: THREE.MeshStandardMaterial;
  chromeSteel: THREE.MeshStandardMaterial;
  pcbEmerald: THREE.MeshStandardMaterial;
  pcbDarkGreen: THREE.MeshStandardMaterial;
  pcbBlue: THREE.MeshStandardMaterial;
  pcbWhite: THREE.MeshStandardMaterial;
  copper: THREE.MeshStandardMaterial;
  enigGold: THREE.MeshStandardMaterial;
  icEpoxy: THREE.MeshStandardMaterial;
  ceramicCap: THREE.MeshStandardMaterial;
  ptfeWhite: THREE.MeshStandardMaterial;
  rubberBlack: THREE.MeshStandardMaterial;
  smokedGlass: THREE.MeshStandardMaterial;
  clearGlass: THREE.MeshStandardMaterial;
  accentGlow: THREE.MeshStandardMaterial;
  copperGlow: THREE.MeshStandardMaterial;
}

export function createStudioMaterials(accentHex: number): StudioMaterials {
  return {
    anodizedDark: new THREE.MeshStandardMaterial({
      color: 0x161c24,
      roughness: 0.34,
      metalness: 0.72,
    }),
    charcoalMatte: new THREE.MeshStandardMaterial({
      color: 0x1f2733,
      roughness: 0.56,
      metalness: 0.25,
    }),
    enclosureGrey: new THREE.MeshStandardMaterial({
      color: 0xcbd2da,
      roughness: 0.42,
      metalness: 0.08,
    }),
    brushedAlu: new THREE.MeshStandardMaterial({
      color: 0xd7dee6,
      roughness: 0.22,
      metalness: 0.9,
    }),
    chromeSteel: new THREE.MeshStandardMaterial({
      color: 0xe8edf2,
      roughness: 0.14,
      metalness: 0.96,
    }),
    pcbEmerald: new THREE.MeshStandardMaterial({
      color: 0x065540,
      roughness: 0.32,
      metalness: 0.18,
    }),
    pcbDarkGreen: new THREE.MeshStandardMaterial({
      color: 0x043d2e,
      roughness: 0.36,
      metalness: 0.2,
    }),
    pcbBlue: new THREE.MeshStandardMaterial({
      color: 0x104a8e,
      roughness: 0.34,
      metalness: 0.16,
    }),
    pcbWhite: new THREE.MeshStandardMaterial({
      color: 0xf1f3f5,
      roughness: 0.38,
      metalness: 0.06,
    }),
    copper: new THREE.MeshStandardMaterial({
      color: 0xd97706,
      roughness: 0.24,
      metalness: 0.9,
    }),
    enigGold: new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      roughness: 0.16,
      metalness: 0.96,
    }),
    icEpoxy: new THREE.MeshStandardMaterial({
      color: 0x121519,
      roughness: 0.44,
      metalness: 0.14,
    }),
    ceramicCap: new THREE.MeshStandardMaterial({
      color: 0xb6865e,
      roughness: 0.28,
      metalness: 0.12,
    }),
    ptfeWhite: new THREE.MeshStandardMaterial({
      color: 0xf4f4f0,
      roughness: 0.48,
      metalness: 0.02,
    }),
    rubberBlack: new THREE.MeshStandardMaterial({
      color: 0x14171a,
      roughness: 0.85,
      metalness: 0.04,
    }),
    smokedGlass: new THREE.MeshStandardMaterial({
      color: 0x64748b,
      transparent: true,
      opacity: 0.28,
      roughness: 0.08,
      metalness: 0.18,
      envMapIntensity: 1.4,
    }),
    clearGlass: new THREE.MeshStandardMaterial({
      color: 0xdbeafe,
      transparent: true,
      opacity: 0.22,
      roughness: 0.06,
      metalness: 0.12,
      envMapIntensity: 1.35,
    }),
    accentGlow: new THREE.MeshStandardMaterial({
      color: accentHex,
      emissive: accentHex,
      emissiveIntensity: 0.7,
      roughness: 0.25,
      metalness: 0.3,
    }),
    copperGlow: new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xd97706,
      emissiveIntensity: 0.65,
      roughness: 0.25,
      metalness: 0.4,
    }),
  };
}

/** Module-level cache for procedural CanvasTextures so repeated models never redraw canvases */
const proceduralTextureCache = new Map<string, THREE.CanvasTexture>();

function cacheTexture(key: string, tex: THREE.CanvasTexture): THREE.CanvasTexture {
  tex.userData.__cached = true;
  proceduralTextureCache.set(key, tex);
  return tex;
}

/** High-resolution procedural PCB silkscreen + trace + ENIG pad texture */
export function makePcbSurfaceTexture(opts: {
  bg: string;
  trace: string;
  silk: string;
  title: string;
  subtitle: string;
}): THREE.CanvasTexture {
  const key = `pcb|${opts.bg}|${opts.trace}|${opts.silk}|${opts.title}|${opts.subtitle}`;
  const hit = proceduralTextureCache.get(key);
  if (hit) return hit;

  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 768;
  const ctx = c.getContext('2d')!;

  // Solder mask base
  ctx.fillStyle = opts.bg;
  ctx.fillRect(0, 0, c.width, c.height);

  // Subtle hatched ground-pour copper texture under solder mask
  ctx.strokeStyle = 'rgba(255,255,255,0.035)';
  ctx.lineWidth = 1;
  for (let x = 0; x < c.width; x += 24) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, c.height);
    ctx.stroke();
  }
  for (let y = 0; y < c.height; y += 24) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(c.width, y);
    ctx.stroke();
  }

  // Routed 45-degree differential & bus copper traces under mask
  ctx.strokeStyle = opts.trace;
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const routes: [number, number][][] = [
    [[140, 120], [280, 120], [340, 180], [490, 180]],
    [[140, 142], [272, 142], [332, 202], [490, 202]],
    [[140, 164], [264, 164], [324, 224], [490, 224]],
    [[540, 260], [670, 260], [740, 190], [880, 190]],
    [[540, 285], [680, 285], [750, 215], [880, 215]],
    [[520, 480], [640, 480], [700, 540], [920, 540]],
    [[480, 520], [360, 520], [280, 600], [120, 600]],
    [[480, 545], [350, 545], [270, 625], [120, 625]],
    [[210, 320], [210, 470], [310, 570], [450, 570]],
    [[790, 320], [790, 460], [720, 530], [720, 660]],
  ];
  routes.forEach((pts) => {
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
    ctx.stroke();
  });

  // Stitched ENIG gold vias along trace ends & ground perimeter
  const viaPts: [number, number][] = [
    [140, 120], [140, 142], [140, 164], [880, 190], [880, 215], [920, 540],
    [120, 600], [120, 625], [720, 660], [210, 320], [790, 320],
  ];
  for (let gx = 80; gx <= 944; gx += 72) {
    viaPts.push([gx, 46], [gx, 722]);
  }
  viaPts.forEach(([vx, vy]) => {
    ctx.beginPath();
    ctx.arc(vx, vy, 7, 0, Math.PI * 2);
    ctx.fillStyle = '#EAB308';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(vx, vy, 3.2, 0, Math.PI * 2);
    ctx.fillStyle = '#090D14';
    ctx.fill();
  });

  // Crisp silkscreen border + fiducials + engineering legend
  ctx.strokeStyle = opts.silk;
  ctx.lineWidth = 3;
  ctx.strokeRect(24, 24, c.width - 48, c.height - 48);

  // Silkscreen reference markings
  ctx.fillStyle = opts.silk;
  ctx.font = 'bold 26px "JetBrains Mono", monospace';
  ctx.fillText(opts.title, 48, 706);
  ctx.font = '18px "JetBrains Mono", monospace';
  ctx.fillStyle = 'rgba(244,243,238,0.72)';
  ctx.fillText(opts.subtitle, 48, 734);

  const refs = [
    ['U1', 460, 310], ['J1 SMA 50Ω', 830, 515], ['K1 PhotoMOS', 745, 165],
    ['Y1 16MHz', 180, 240], ['TP1 GND', 110, 670], ['REV 3.1', 875, 708],
  ] as const;
  ctx.font = 'bold 15px "JetBrains Mono", monospace';
  refs.forEach(([txt, rx, ry]) => ctx.fillText(txt, rx, ry));

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return cacheTexture(key, tex);
}

/** Crisp laser-etched IC or industrial component nameplate texture */
export function makeLabelTexture(opts: {
  bg: string;
  fg: string;
  accent?: string;
  lines: string[];
  width?: number;
  height?: number;
}): THREE.CanvasTexture {
  const w = opts.width ?? 512;
  const h = opts.height ?? 256;
  const key = `lbl|${opts.bg}|${opts.fg}|${opts.accent ?? ''}|${w}x${h}|${opts.lines.join('\n')}`;
  const hit = proceduralTextureCache.get(key);
  if (hit) return hit;

  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = opts.bg;
  ctx.fillRect(0, 0, c.width, c.height);

  if (opts.accent) {
    ctx.fillStyle = opts.accent;
    ctx.fillRect(0, 0, c.width, 16);
  }

  ctx.strokeStyle = 'rgba(255,255,255,0.14)';
  ctx.lineWidth = 4;
  ctx.strokeRect(10, 10, c.width - 20, c.height - 20);

  ctx.fillStyle = opts.fg;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const count = opts.lines.length;
  opts.lines.forEach((line, idx) => {
    const fontSize = idx === 0 ? Math.min(44, c.height / (count + 1.2)) : Math.min(28, c.height / (count + 2.2));
    ctx.font = `${idx === 0 ? 'bold' : '500'} ${Math.round(fontSize)}px "JetBrains Mono", monospace`;
    const y = (c.height / (count + 1)) * (idx + 1) + (opts.accent ? 6 : 0);
    ctx.fillText(line, c.width / 2, y);
  });

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return cacheTexture(key, tex);
}

/** Realistic dark OLED / SDR / Instrument screen CanvasTexture */
export function makeInstrumentScreenTexture(
  kind: 'ic705' | 'thermal' | 'gnuradio' | 'vision' | 'cloud'
): THREE.CanvasTexture {
  const key = `scr|${kind}`;
  const hit = proceduralTextureCache.get(key);
  if (hit) return hit;

  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 320;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#060B12';
  ctx.fillRect(0, 0, 512, 320);

  if (kind === 'ic705') {
    // Icom IC-705 live frequency + GRAVES 143.050 MHz Doppler waterfall
    ctx.fillStyle = '#0E1A2B';
    ctx.fillRect(0, 0, 512, 76);
    ctx.fillStyle = '#38BDF8';
    ctx.font = 'bold 16px monospace';
    ctx.fillText('CW-R   FIL1   SPAN ±2.5kHz   CI-V 0xA4', 18, 24);
    ctx.fillStyle = '#F8FAFC';
    ctx.font = 'bold 42px monospace';
    ctx.fillText('143.050.00', 18, 64);
    ctx.fillStyle = '#34D399';
    ctx.font = 'bold 18px monospace';
    ctx.fillText('MHz', 284, 62);
    ctx.fillStyle = '#FBBF24';
    ctx.fillText('S9 +12dB', 385, 62);

    // Spectrum trace
    ctx.fillStyle = '#07111E';
    ctx.fillRect(14, 86, 484, 82);
    ctx.strokeStyle = '#38BDF8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 14; x <= 498; x += 4) {
      const dist = Math.abs(x - 256);
      const peak = dist < 24 ? Math.exp(-(dist * dist) / 90) * 58 : 0;
      const noise = Math.sin(x * 0.37) * 5 + Math.cos(x * 0.9) * 3;
      const y = 158 - peak - Math.abs(noise);
      if (x === 14) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Waterfall with glowing meteor Doppler echoes
    for (let row = 0; row < 130; row += 3) {
      const y = 176 + row;
      ctx.fillStyle = `rgba(14, 42, 78, ${0.45 + (row % 9) * 0.04})`;
      ctx.fillRect(14, y, 484, 3);
    }
    // Bright meteor streaks
    const streaks = [
      [252, 198, 12, 42, '#FBBF24'],
      [255, 204, 6, 32, '#FFFFFF'],
      [310, 248, 22, 12, '#34D399'],
      [188, 272, 16, 18, '#38BDF8'],
    ] as const;
    streaks.forEach(([sx, sy, sw, sh, col]) => {
      ctx.fillStyle = col;
      ctx.fillRect(sx, sy, sw, sh);
    });
  } else if (kind === 'thermal') {
    ctx.fillStyle = '#111827';
    ctx.fillRect(0, 0, 512, 320);
    ctx.fillStyle = '#F59E0B';
    ctx.font = 'bold 20px monospace';
    ctx.fillText('VRT THERMAL CHAMBER · IMS LAB', 22, 36);
    ctx.fillStyle = '#38BDF8';
    ctx.font = 'bold 54px monospace';
    ctx.fillText('-55°C ↔ +180°C', 22, 114);
    ctx.fillStyle = '#34D399';
    ctx.font = 'bold 24px monospace';
    ctx.fillText('75 Hz / 22 kΩ · BUS 94.3%', 22, 178);
    ctx.fillStyle = '#E2E8F0';
    ctx.font = '20px monospace';
    ctx.fillText('CH: 72 CAP + 120 DC   CROSSTALK: 0.000%', 22, 232);
    ctx.fillStyle = '#FBBF24';
    ctx.fillText('CYCLE 1,482 / 3,000   [LOGGING FSYNC]', 22, 280);
  } else if (kind === 'gnuradio') {
    ctx.fillStyle = '#09131F';
    ctx.fillRect(0, 0, 512, 320);
    ctx.strokeStyle = 'rgba(148,163,184,0.22)';
    for (let i = 1; i < 6; i++) {
      ctx.beginPath();
      ctx.moveTo(0, i * 52);
      ctx.lineTo(512, i * 52);
      ctx.stroke();
    }
    ctx.fillStyle = '#34D399';
    ctx.font = 'bold 20px monospace';
    ctx.fillText('GNU RADIO · HB9CV 143.8 MHz', 18, 32);
    ctx.fillStyle = '#FBBF24';
    ctx.fillText('S11: -14.2 dB  GAIN: +4.57 dBi', 18, 60);
    ctx.strokeStyle = '#10B981';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let x = 16; x <= 496; x += 6) {
      const d = Math.abs(x - 260);
      const y = 265 - Math.exp(-(d * d) / 420) * 165 - Math.sin(x * 0.25) * 6;
      if (x === 16) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  } else if (kind === 'vision') {
    // AI Vision YOLO + CLIP bounding box preview frame
    ctx.fillStyle = '#0B1220';
    ctx.fillRect(0, 0, 512, 320);
    ctx.strokeStyle = 'rgba(56,189,248,0.18)';
    for (let x = 0; x < 512; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 320);
      ctx.stroke();
    }
    ctx.strokeStyle = '#10B981';
    ctx.lineWidth = 4;
    ctx.strokeRect(72, 68, 220, 175);
    ctx.fillStyle = '#10B981';
    ctx.fillRect(72, 42, 185, 26);
    ctx.fillStyle = '#051014';
    ctx.font = 'bold 15px monospace';
    ctx.fillText('YOLOv8m · CONF 0.96', 80, 60);

    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 3;
    ctx.strokeRect(320, 110, 140, 130);
    ctx.fillStyle = '#F59E0B';
    ctx.fillRect(320, 86, 140, 24);
    ctx.fillStyle = '#0B0F14';
    ctx.fillText('CLIP -98.48%', 328, 103);

    ctx.fillStyle = '#94A3B8';
    ctx.font = '15px monospace';
    ctx.fillText('LAPLACIAN KEYFRAME -> GEMMA 4 VLM (LOCAL)', 22, 296);
  } else {
    // Cloud Clean Architecture Telemetry
    ctx.fillStyle = '#09101A';
    ctx.fillRect(0, 0, 512, 320);
    ctx.fillStyle = '#34D399';
    ctx.font = 'bold 22px monospace';
    ctx.fillText('.NET 10 · CLEAN ARCHITECTURE', 24, 46);
    ctx.fillStyle = '#F8FAFC';
    ctx.font = 'bold 38px monospace';
    ctx.fillText('2,996 TESTS PASS', 24, 118);
    ctx.fillStyle = '#FBBF24';
    ctx.font = 'bold 20px monospace';
    ctx.fillText('GEMINI SSE · 0 PII · RGPD ART.28', 24, 176);
    ctx.fillStyle = '#38BDF8';
    ctx.font = '18px monospace';
    ctx.fillText('SQL SERVER · STRIPE · 487 PRACTITIONERS', 24, 232);
    ctx.fillStyle = '#34D399';
    ctx.fillText('0 WARNINGS · 0 VULNERABILITIES', 24, 280);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return cacheTexture(key, tex);
}

/** Enameled copper coil winding texture */
export function makeCoilWindingTexture(): THREE.CanvasTexture {
  const key = 'coil-winding';
  const hit = proceduralTextureCache.get(key);
  if (hit) return hit;

  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  for (let y = 0; y < 256; y += 6) {
    const grad = ctx.createLinearGradient(0, y, 0, y + 6);
    grad.addColorStop(0, '#78350F');
    grad.addColorStop(0.45, '#F59E0B');
    grad.addColorStop(1, '#92400E');
    ctx.fillStyle = grad;
    ctx.fillRect(0, y, 256, 6);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return cacheTexture(key, tex);
}

/** Smooth curved 3D cable harness tube */
export function makeCable(
  points: [number, number, number][],
  radius: number,
  color: number
): THREE.Mesh {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
  const geo = new THREE.TubeGeometry(curve, 28, radius, 10, false);
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.08 });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  return mesh;
}

/** Precision helical metal spring */
export function makeHelixSpring(
  radius: number,
  length: number,
  turns: number,
  wireRadius: number,
  mat: THREE.Material
): THREE.Mesh {
  const pts: THREE.Vector3[] = [];
  const steps = turns * 18;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const angle = t * turns * Math.PI * 2;
    pts.push(new THREE.Vector3((t - 0.5) * length, Math.cos(angle) * radius, Math.sin(angle) * radius));
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  const geo = new THREE.TubeGeometry(curve, steps, wireRadius, 8, false);
  return new THREE.Mesh(geo, mat);
}

/** Reusable realistic SMD capacitor / resistor with silver end terminations */
export function addSmdPart(
  parent: THREE.Object3D,
  x: number,
  y: number,
  z: number,
  matBody: THREE.Material,
  matSilver: THREE.Material,
  scale = 1,
  rotY = 0
) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = rotY;
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.085 * scale, 0.036 * scale, 0.048 * scale), matBody);
  g.add(body);
  [-0.04 * scale, 0.04 * scale].forEach((ex) => {
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.022 * scale, 0.038 * scale, 0.05 * scale), matSilver);
    cap.position.x = ex;
    g.add(cap);
  });
  parent.add(g);
}

/** Reusable realistic QFP / TQFP IC with gull-wing pins and laser-etched top */
export function addQfpChip(
  parent: THREE.Object3D,
  opts: {
    x: number;
    y: number;
    z: number;
    size: number;
    pinsPerSide: number;
    labelLines: string[];
    rotY?: number;
    m: StudioMaterials;
  }
) {
  const g = new THREE.Group();
  g.position.set(opts.x, opts.y, opts.z);
  g.rotation.y = opts.rotY ?? 0;

  const body = new THREE.Mesh(
    new RoundedBoxGeometry(opts.size, 0.075, opts.size, 3, 0.012),
    opts.m.icEpoxy
  );
  body.position.y = 0.045;
  body.castShadow = true;
  g.add(body);

  // Laser-etched top faceplate
  const labelTex = makeLabelTexture({
    bg: '#121519',
    fg: '#CBD5E1',
    lines: opts.labelLines,
    width: 256,
    height: 256,
  });
  const topFace = new THREE.Mesh(
    new THREE.PlaneGeometry(opts.size * 0.84, opts.size * 0.84),
    new THREE.MeshBasicMaterial({ map: labelTex })
  );
  topFace.rotation.x = -Math.PI / 2;
  topFace.position.y = 0.084;
  g.add(topFace);

  // Pin-1 indent dot
  const dot = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.006, 12), opts.m.enigGold);
  dot.position.set(-opts.size * 0.34, 0.084, -opts.size * 0.34);
  g.add(dot);

  // Gull-wing silver pins
  const span = opts.size * 0.78;
  const pinLen = 0.09;
  const pinGeo = new THREE.BoxGeometry(0.016, 0.014, pinLen);
  const footPos = opts.size / 2 + pinLen / 2 - 0.01;
  for (let i = 0; i < opts.pinsPerSide; i++) {
    const off = -span / 2 + (i / Math.max(opts.pinsPerSide - 1, 1)) * span;
    const pN = new THREE.Mesh(pinGeo, opts.m.chromeSteel);
    pN.position.set(off, 0.014, -footPos);
    g.add(pN);
    const pS = new THREE.Mesh(pinGeo, opts.m.chromeSteel);
    pS.position.set(off, 0.014, footPos);
    g.add(pS);
    const pE = new THREE.Mesh(pinGeo, opts.m.chromeSteel);
    pE.rotation.y = Math.PI / 2;
    pE.position.set(footPos, 0.014, off);
    g.add(pE);
    const pW = new THREE.Mesh(pinGeo, opts.m.chromeSteel);
    pW.rotation.y = Math.PI / 2;
    pW.position.set(-footPos, 0.014, off);
    g.add(pW);
  }

  parent.add(g);
}

/** Precision Gold RF SMA Coaxial Connector with white PTFE dielectric & center pin */
export function addSmaConnector(
  parent: THREE.Object3D,
  x: number,
  y: number,
  z: number,
  rotY: number,
  m: StudioMaterials
) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = rotY;

  const base = new THREE.Mesh(new RoundedBoxGeometry(0.18, 0.16, 0.18, 2, 0.015), m.enigGold);
  g.add(base);

  const hex = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.082, 0.07, 6), m.enigGold);
  hex.rotation.z = Math.PI / 2;
  hex.position.x = 0.11;
  g.add(hex);

  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.22, 20), m.enigGold);
  barrel.rotation.z = Math.PI / 2;
  barrel.position.x = 0.24;
  g.add(barrel);

  const ptfe = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.02, 16), m.ptfeWhite);
  ptfe.rotation.z = Math.PI / 2;
  ptfe.position.x = 0.345;
  g.add(ptfe);

  const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.1, 10), m.enigGold);
  pin.rotation.z = Math.PI / 2;
  pin.position.x = 0.35;
  g.add(pin);

  parent.add(g);
}
