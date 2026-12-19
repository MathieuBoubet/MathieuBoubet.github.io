import * as THREE from 'three';
import {
  RoundedBoxGeometry,
  makeCable,
  makeLabelTexture,
  type StudioMaterials,
} from '../core/proceduralKit';
import type { ProceduralArtifact } from './hardwareModels';

/* ============================================================================
 * Helper: Raw Etched Amber-Gold FR4 PCB Texture (Authentic S1 Proteus Board)
 * ========================================================================== */
function makeEtchedFr4Texture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 384;
  const ctx = c.getContext('2d')!;

  // Classic warm amber-gold translucent FR4 substrate
  const grad = ctx.createLinearGradient(0, 0, 512, 384);
  grad.addColorStop(0, '#D4B458');
  grad.addColorStop(0.5, '#C4A045');
  grad.addColorStop(1, '#B38E36');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 384);

  // Subtle fiberglass weave grid
  ctx.strokeStyle = 'rgba(255, 245, 200, 0.14)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 512; i += 10) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 384);
    ctx.stroke();
  }
  for (let j = 0; j < 384; j += 10) {
    ctx.beginPath();
    ctx.moveTo(0, j);
    ctx.lineTo(512, j);
    ctx.stroke();
  }

  // Etched copper underside traces showing through translucent FR4
  ctx.strokeStyle = 'rgba(154, 72, 24, 0.52)';
  ctx.lineWidth = 4;
  const routes: [number, number][][] = [
    [[64, 80], [180, 80], [220, 140], [380, 140]],
    [[64, 190], [150, 190], [200, 240], [380, 240]],
    [[140, 60], [140, 310], [420, 310]],
    [[260, 90], [340, 90], [410, 175], [410, 290]],
    [[85, 310], [240, 310], [290, 260], [430, 260]],
  ];
  routes.forEach((pts) => {
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
    ctx.stroke();
  });

  // Etched copper pads
  ctx.fillStyle = '#B45309';
  [
    [64, 80],
    [64, 190],
    [380, 140],
    [380, 240],
    [420, 310],
    [430, 260],
  ].forEach(([px, py]) => {
    ctx.beginPath();
    ctx.arc(px, py, 7, 0, Math.PI * 2);
    ctx.fill();
  });

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/* ============================================================================
 * Helper: Monocrystalline Solar PV Cell Grid Texture
 * ========================================================================== */
function makeSolarPanelTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 384;
  const ctx = c.getContext('2d')!;

  // Deep silicon solar blue background
  ctx.fillStyle = '#0A1935';
  ctx.fillRect(0, 0, 512, 384);

  const cols = 6;
  const rows = 4;
  const pad = 6;
  const cw = (512 - pad * (cols + 1)) / cols;
  const ch = (384 - pad * (rows + 1)) / rows;

  for (let r = 0; r < rows; r++) {
    for (let col = 0; col < cols; col++) {
      const x = pad + col * (cw + pad);
      const y = pad + r * (ch + pad);
      const grad = ctx.createLinearGradient(x, y, x + cw, y + ch);
      grad.addColorStop(0, '#102C5C');
      grad.addColorStop(0.5, '#0F254E');
      grad.addColorStop(1, '#173A73');
      ctx.fillStyle = grad;
      ctx.fillRect(x, y, cw, ch);

      // Fine silver horizontal collector fingers
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.25)';
      ctx.lineWidth = 1;
      for (let fy = y + 8; fy < y + ch; fy += 9) {
        ctx.beginPath();
        ctx.moveTo(x, fy);
        ctx.lineTo(x + cw, fy);
        ctx.stroke();
      }

      // Twin vertical silver busbars per cell
      ctx.fillStyle = 'rgba(226, 232, 240, 0.72)';
      ctx.fillRect(x + cw * 0.28, y, 2.5, ch);
      ctx.fillRect(x + cw * 0.72, y, 2.5, ch);
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/* ============================================================================
 * Helper: DIP Through-Hole IC Chip (DIP-8 / DIP-14)
 * ========================================================================== */
function addDipChip(
  parent: THREE.Group,
  x: number,
  y: number,
  z: number,
  pinsPerSide: number,
  label: string,
  m: StudioMaterials
) {
  const length = pinsPerSide * 0.085 + 0.06;
  const body = new THREE.Mesh(
    new RoundedBoxGeometry(length, 0.095, 0.22, 2, 0.012),
    m.icEpoxy
  );
  body.position.set(x, y + 0.075, z);
  body.castShadow = true;
  parent.add(body);

  // Pin-1 circular notch
  const notch = new THREE.Mesh(
    new THREE.CylinderGeometry(0.025, 0.025, 0.012, 12),
    m.charcoalMatte
  );
  notch.position.set(x - length / 2 + 0.055, y + 0.125, z);
  parent.add(notch);

  // Top silkscreen chip name
  const topTex = makeLabelTexture({
    bg: '#11161D',
    fg: '#CBD5E1',
    lines: [label],
    width: 192,
    height: 96,
  });
  const topLabel = new THREE.Mesh(
    new THREE.PlaneGeometry(length * 0.72, 0.14),
    new THREE.MeshBasicMaterial({ map: topTex })
  );
  topLabel.rotation.x = -Math.PI / 2;
  topLabel.position.set(x + 0.015, y + 0.125, z);
  parent.add(topLabel);

  // Metallic DIP pins along both sides
  const pinGeo = new THREE.BoxGeometry(0.022, 0.085, 0.018);
  for (let i = 0; i < pinsPerSide; i++) {
    const px = x - ((pinsPerSide - 1) * 0.085) / 2 + i * 0.085;
    [-0.12, 0.12].forEach((pz) => {
      const pin = new THREE.Mesh(pinGeo, m.chromeSteel);
      pin.position.set(px, y + 0.042, z + pz);
      parent.add(pin);
    });
  }
}

/* ============================================================================
 * 12. THERMOMÈTRE DE BAIN ANALOGIQUE (SANS MCU) — Etched FR4 PCB + LM35DZ
 *     Submerged in Warm Glass Water Bath + Live 36°C / 39°C Comparator LEDs
 * ========================================================================== */
export function buildBathThermometerModel(m: StudioMaterials): ProceduralArtifact {
  const group = new THREE.Group();

  // --- LEFT/FRONT: Authentic Raw Etched Amber-Gold FR4 Analog PCB (tdb-real.webp) ---
  const pcbX = -0.34;
  const pcbY = 0.28;
  const pcbZ = 0.12;

  const fr4Mat = new THREE.MeshStandardMaterial({
    map: makeEtchedFr4Texture(),
    roughness: 0.42,
    metalness: 0.08,
  });
  const pcb = new THREE.Mesh(new RoundedBoxGeometry(1.52, 0.052, 1.08, 2, 0.012), fr4Mat);
  pcb.position.set(pcbX, pcbY, pcbZ);
  pcb.castShadow = true;
  pcb.receiveShadow = true;
  group.add(pcb);

  // 4 Brass mounting standoffs under PCB
  [
    [-0.68, -0.46],
    [0.68, -0.46],
    [-0.68, 0.46],
    [0.68, 0.46],
  ].forEach(([sx, sz]) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.16, 6), m.enigGold);
    post.position.set(pcbX + sx, 0.19, pcbZ + sz);
    group.add(post);
  });

  // DIP-14 Quad Comparator (LM324) + DIP-8 Dual Op-Amp (LM358)
  addDipChip(group, pcbX - 0.12, pcbY + 0.026, pcbZ - 0.12, 7, 'LM324N', m);
  addDipChip(group, pcbX - 0.36, pcbY + 0.026, pcbZ + 0.24, 4, 'LM358', m);

  // Twin Blue Multi-Turn Calibration Trimpots (360 mV = 36°C / 390 mV = 39°C)
  [-0.08, 0.16].forEach((px) => {
    const pot = new THREE.Mesh(
      new RoundedBoxGeometry(0.14, 0.14, 0.14, 2, 0.01),
      new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.34 })
    );
    pot.position.set(pcbX + px, pcbY + 0.095, pcbZ + 0.28);
    pot.castShadow = true;
    group.add(pot);
    const screw = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.02, 12), m.enigGold);
    screw.position.set(pcbX + px, pcbY + 0.17, pcbZ + 0.28);
    group.add(screw);
  });

  // Through-hole Axial 1/4W Precision Resistors + Red Film Capacitors
  const resMat = new THREE.MeshStandardMaterial({ color: 0xe6cfa0, roughness: 0.48 });
  const redCapMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.35 });
  for (let i = 0; i < 6; i++) {
    const rx = pcbX - 0.56 + (i % 3) * 0.2;
    const rz = pcbZ - 0.38 + Math.floor(i / 3) * 0.14;
    const res = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.13, 10), resMat);
    res.rotation.z = Math.PI / 2;
    res.position.set(rx, pcbY + 0.052, rz);
    group.add(res);
  }
  [
    [pcbX - 0.58, pcbZ + 0.12],
    [pcbX - 0.58, pcbZ + 0.32],
    [pcbX + 0.26, pcbZ - 0.32],
  ].forEach(([cx, cz]) => {
    const cap = new THREE.Mesh(new RoundedBoxGeometry(0.055, 0.13, 0.09, 2, 0.015), redCapMat);
    cap.position.set(cx, pcbY + 0.09, cz);
    group.add(cap);
  });

  // 3 Iconic Standing 5mm Domed MCL034 Indicator LEDs (Blue <36°C, Emerald 36-39°C, Red >39°C)
  const ledSpecs = [
    { z: pcbZ - 0.28, color: 0x38bdf8, label: '<36°C' },
    { z: pcbZ + 0.0, color: 0x10b981, label: '36-39°C' },
    { z: pcbZ + 0.28, color: 0xf43f5e, label: '>39°C' },
  ];
  const ledMats: THREE.MeshStandardMaterial[] = [];
  const ledHalos: THREE.Mesh[] = [];

  ledSpecs.forEach((ls) => {
    const lx = pcbX + 0.54;
    // Two thin metal leads lifting LED above PCB
    [-0.02, 0.02].forEach((lz) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.12, 8), m.chromeSteel);
      leg.position.set(lx, pcbY + 0.08, ls.z + lz);
      group.add(leg);
    });
    const lMat = new THREE.MeshStandardMaterial({
      color: ls.color,
      emissive: ls.color,
      emissiveIntensity: 0.25,
      roughness: 0.14,
      metalness: 0.08,
      transparent: true,
      opacity: 0.92,
    });
    ledMats.push(lMat);
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.072, 0.13, 18), lMat);
    cyl.position.set(lx, pcbY + 0.19, ls.z);
    group.add(cyl);
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(0.068, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2),
      lMat
    );
    dome.position.set(lx, pcbY + 0.255, ls.z);
    group.add(dome);

    const halo = new THREE.Mesh(
      new THREE.SphereGeometry(0.12, 14, 14),
      new THREE.MeshBasicMaterial({ color: ls.color, transparent: true, opacity: 0.18 })
    );
    halo.position.set(lx, pcbY + 0.22, ls.z);
    group.add(halo);
    ledHalos.push(halo);
  });

  // Compact Angled Reference Plaque Behind PCB ("LM35DZ · 10 mV/°C · ZERO MCU") — nudged left to clear probe leads!
  const plaqueBase = new THREE.Mesh(new RoundedBoxGeometry(1.16, 0.34, 0.045, 2, 0.015), m.anodizedDark);
  plaqueBase.position.set(pcbX - 0.18, 0.56, pcbZ - 0.66);
  plaqueBase.rotation.x = -0.22;
  group.add(plaqueBase);
  const plaqueFace = new THREE.Mesh(
    new THREE.PlaneGeometry(1.08, 0.27),
    new THREE.MeshBasicMaterial({
      map: makeLabelTexture({
        bg: '#0B1220',
        fg: '#F8FAFC',
        accent: '#10B981',
        lines: ['LM35DZ · 10 mV/°C', '36°C / 39°C · 0 MCU'],
        width: 384,
        height: 112,
      }),
    })
  );
  plaqueFace.position.set(pcbX - 0.18, 0.56, pcbZ - 0.635);
  plaqueFace.rotation.x = -0.22;
  group.add(plaqueFace);

  // --- RIGHT SIDE: Clear Glass Warm-Water Bath Beaker + Submerged TO-92 LM35DZ Probe! ---
  const bathX = 0.92;
  const bathZ = -0.02;

  // Beaker base rim
  const beakerBot = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.48, 0.06, 36), m.brushedAlu);
  beakerBot.position.set(bathX, 0.15, bathZ);
  group.add(beakerBot);

  // Translucent Glass Cylinder Wall
  const glassWall = new THREE.Mesh(
    new THREE.CylinderGeometry(0.45, 0.45, 0.88, 36, 1, true),
    m.clearGlass
  );
  glassWall.position.set(bathX, 0.62, bathZ);
  group.add(glassWall);

  // Glass top lip ring
  const lip = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.022, 10, 40), m.clearGlass);
  lip.rotation.x = Math.PI / 2;
  lip.position.set(bathX, 1.06, bathZ);
  group.add(lip);

  // Glowing Translucent Bath Water Column (color shifts subtly blue -> aqua -> warm coral with temperature!)
  const waterMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x064e3b,
    emissiveIntensity: 0.45,
    roughness: 0.1,
    metalness: 0.08,
    transparent: true,
    opacity: 0.56,
  });
  const waterVol = new THREE.Mesh(new THREE.CylinderGeometry(0.415, 0.415, 0.62, 32), waterMat);
  waterVol.position.set(bathX, 0.49, bathZ);
  group.add(waterVol);

  // Animated concentric water surface ripple ring
  const rippleRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.18, 0.012, 10, 32),
    new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.72 })
  );
  rippleRing.rotation.x = Math.PI / 2;
  rippleRing.position.set(bathX, 0.805, bathZ);
  group.add(rippleRing);

  // Submerged TO-92 LM35DZ Temperature Sensor suspended inside the bath water!
  const probeSleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.52, 16), m.charcoalMatte);
  probeSleeve.position.set(bathX - 0.04, 0.86, bathZ);
  group.add(probeSleeve);

  const lm35Head = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.14, 16), m.icEpoxy);
  lm35Head.position.set(bathX - 0.04, 0.54, bathZ);
  group.add(lm35Head);

  // Insulated 3-wire harness arching cleanly from dipped LM35DZ probe back to the PCB input!
  group.add(
    makeCable(
      [
        [bathX - 0.04, 1.12, bathZ],
        [bathX - 0.24, 1.24, bathZ + 0.06],
        [pcbX + 0.52, 0.82, pcbZ - 0.36],
        [pcbX + 0.28, pcbY + 0.05, pcbZ - 0.36],
      ],
      0.018,
      0xef4444
    )
  );
  group.add(
    makeCable(
      [
        [bathX - 0.02, 1.12, bathZ + 0.04],
        [bathX - 0.22, 1.22, bathZ + 0.1],
        [pcbX + 0.54, 0.79, pcbZ - 0.26],
        [pcbX + 0.28, pcbY + 0.05, pcbZ - 0.28],
      ],
      0.016,
      0xf59e0b
    )
  );

  return {
    group,
    update: (elapsed) => {
      // Smoothly cycle simulated bath temperature across the 3 analog comparator windows (<36°C -> 36-39°C -> >39°C)
      const phase = Math.floor((elapsed * 0.42) % 3); // 0 = Cold, 1 = Ideal, 2 = Hot
      ledMats.forEach((mat, i) => {
        const active = i === phase;
        mat.emissiveIntensity = active ? 2.1 + Math.sin(elapsed * 6) * 0.35 : 0.12;
        ledHalos[i].visible = active;
        if (active) {
          ledHalos[i].scale.setScalar(1 + Math.sin(elapsed * 5) * 0.18);
        }
      });

      // Subtle matching bath water tint shift
      const waterTint = phase === 0 ? 0x38bdf8 : phase === 1 ? 0x10b981 : 0xf43f5e;
      waterMat.color.lerp(new THREE.Color(waterTint), 0.05);

      const rp = (elapsed * 0.7) % 1;
      rippleRing.scale.setScalar(0.55 + rp * 1.45);
    },
  };
}

/* ============================================================================
 * 13. SLR — RAFALE MINIATURE (Scale Delta-Wing Rafale + Stacked Dual Proteus
 *     PCBs + Giant 5.4V/1F Supercapacitor + Live NE555P Navigation Strobes)
 * ========================================================================== */
export function buildRafaleSlrModel(m: StudioMaterials): ProceduralArtifact {
  const group = new THREE.Group();

  // --- LOWER: Authentic Stacked Dual-Board Proteus Module (95x40 mm + 70x40 mm) ---
  const boardBot = new THREE.Mesh(new RoundedBoxGeometry(1.76, 0.048, 0.86, 2, 0.012), m.pcbEmerald);
  boardBot.position.set(0, 0.24, 0.16);
  boardBot.castShadow = true;
  boardBot.receiveShadow = true;
  group.add(boardBot);

  // Upper stacked sound/strobe PCB (70x40 mm) on 4 brass hex standoffs
  const boardTop = new THREE.Mesh(new RoundedBoxGeometry(1.18, 0.044, 0.72, 2, 0.012), m.pcbDarkGreen);
  boardTop.position.set(-0.18, 0.56, 0.16);
  boardTop.castShadow = true;
  group.add(boardTop);

  [
    [-0.7, -0.14],
    [0.34, -0.14],
    [-0.7, 0.46],
    [0.34, 0.46],
  ].forEach(([sx, sz]) => {
    const standoff = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.3, 6), m.enigGold);
    standoff.position.set(sx, 0.4, sz);
    group.add(standoff);
  });

  // ICONIC Twin-Cell 5.4V / 1F Supercapacitor mounted on right side of bottom PCB!
  const scMat = new THREE.MeshStandardMaterial({
    color: 0x0f766e,
    roughness: 0.26,
    metalness: 0.55,
  });
  [-0.14, 0.14].forEach((cz) => {
    const cell = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.44, 24), scMat);
    cell.position.set(0.64, 0.48, 0.16 + cz);
    cell.castShadow = true;
    group.add(cell);
    const capTop = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.02, 20), m.chromeSteel);
    capTop.position.set(0.64, 0.705, 0.16 + cz);
    group.add(capTop);
  });

  // Crisp 5.4V / 1F supercapacitor wrap plaque
  const scTag = new THREE.Mesh(
    new THREE.PlaneGeometry(0.28, 0.28),
    new THREE.MeshBasicMaterial({
      map: makeLabelTexture({
        bg: '#0D2A2B',
        fg: '#F8FAFC',
        accent: '#F59E0B',
        lines: ['5.4V', '1.0 F', 'SUPERCAP'],
        width: 192,
        height: 192,
      }),
    })
  );
  scTag.position.set(0.64, 0.48, 0.445);
  group.add(scTag);

  // DIP-8 ATtiny45V (PRNG Jet Noise) & NE555P (Strobe Oscillator) on Upper PCB
  addDipChip(group, -0.44, 0.582, 0.02, 4, 'ATtiny45', m);
  addDipChip(group, -0.44, 0.582, 0.34, 4, 'NE555P', m);

  // Circular Black Piezo Acoustic Buzzer Disc emitting animated sound-wave rings
  const piezo = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.1, 24), m.icEpoxy);
  piezo.position.set(0.12, 0.63, 0.18);
  piezo.castShadow = true;
  group.add(piezo);
  const piezoAperture = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.015, 16), m.enigGold);
  piezoAperture.position.set(0.12, 0.684, 0.18);
  group.add(piezoAperture);

  const soundRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.16, 0.012, 10, 36),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.7 })
  );
  soundRing.rotation.x = Math.PI / 2;
  soundRing.position.set(0.12, 0.72, 0.18);
  group.add(soundRing);

  // --- UPPER: Sleek Scale Dassault Rafale Delta-Wing Fighter Jet on Brushed Pylon! ---
  const pylon = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.052, 0.72, 16), m.brushedAlu);
  pylon.position.set(0, 0.88, -0.18);
  pylon.rotation.x = -0.18;
  group.add(pylon);

  const jet = new THREE.Group();
  jet.position.set(0, 1.36, -0.06);
  // Sweeping 3/4 climb-bank tilting the upper delta-wing planform toward the viewer!
  jet.rotation.order = 'YXZ';
  jet.rotation.y = 0.78;
  jet.rotation.x = -0.14;
  jet.rotation.z = 0.44;
  group.add(jet);

  const airframeMat = new THREE.MeshStandardMaterial({
    color: 0x64748b,
    roughness: 0.32,
    metalness: 0.68,
  });
  const radomeMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.36,
    metalness: 0.42,
  });

  // Main streamlined fuselage + pointed radome nose
  const fuselage = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.125, 1.24, 20), airframeMat);
  fuselage.rotation.x = Math.PI / 2;
  fuselage.scale.set(1.12, 1, 0.78);
  fuselage.castShadow = true;
  jet.add(fuselage);

  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.105, 0.56, 20), radomeMat);
  nose.rotation.x = Math.PI / 2;
  nose.scale.set(1.12, 1, 0.78);
  nose.position.set(0, 0, 0.9);
  nose.castShadow = true;
  jet.add(nose);

  // Smoked teardrop bubble canopy cockpit
  const canopy = new THREE.Mesh(
    new THREE.SphereGeometry(0.105, 20, 16),
    new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.06,
      metalness: 0.55,
      envMapIntensity: 1.5,
    })
  );
  canopy.scale.set(0.74, 0.72, 2.35);
  canopy.position.set(0, 0.085, 0.36);
  jet.add(canopy);

  // Signature Swept Delta Main Wings (ExtrudeGeometry)
  const wingShape = new THREE.Shape();
  wingShape.moveTo(0, 0.34);
  wingShape.lineTo(0.84, -0.44);
  wingShape.lineTo(0.84, -0.56);
  wingShape.lineTo(0.12, -0.52);
  wingShape.lineTo(-0.12, -0.52);
  wingShape.lineTo(-0.84, -0.56);
  wingShape.lineTo(-0.84, -0.44);
  wingShape.closePath();

  const wings = new THREE.Mesh(
    new THREE.ExtrudeGeometry(wingShape, { depth: 0.032, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008 }),
    airframeMat
  );
  wings.rotation.x = Math.PI / 2;
  wings.position.set(0, 0.015, 0.02);
  wings.castShadow = true;
  jet.add(wings);

  // Signature Close-Coupled Front Canards!
  const canardShape = new THREE.Shape();
  canardShape.moveTo(0, 0.14);
  canardShape.lineTo(0.32, -0.06);
  canardShape.lineTo(0.32, -0.14);
  canardShape.lineTo(-0.32, -0.14);
  canardShape.lineTo(-0.32, -0.06);
  canardShape.closePath();

  const canards = new THREE.Mesh(
    new THREE.ExtrudeGeometry(canardShape, { depth: 0.022, bevelEnabled: false }),
    airframeMat
  );
  canards.rotation.x = Math.PI / 2;
  canards.position.set(0, 0.032, 0.44);
  jet.add(canards);

  // Swept-Back Single Vertical Tail Fin positioned cleanly at rear fuselage!
  const finShape = new THREE.Shape();
  finShape.moveTo(0, 0);
  finShape.lineTo(0.44, 0);
  finShape.lineTo(0.54, 0.38);
  finShape.lineTo(0.32, 0.38);
  finShape.closePath();
  const fin = new THREE.Mesh(
    new THREE.ExtrudeGeometry(finShape, { depth: 0.026, bevelEnabled: false }),
    airframeMat
  );
  fin.rotation.y = Math.PI / 2;
  fin.position.set(-0.013, 0.06, -0.16);
  fin.castShadow = true;
  jet.add(fin);

  // Twin Afterburner Exhaust Nozzles (Snecma M88 style!)
  const afterburnerMats: THREE.MeshBasicMaterial[] = [];
  [-0.072, 0.072].forEach((nx) => {
    const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.052, 0.18, 16), m.anodizedDark);
    nozzle.rotation.x = Math.PI / 2;
    nozzle.position.set(nx, 0, -0.68);
    jet.add(nozzle);

    const flameMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
    afterburnerMats.push(flameMat);
    const flame = new THREE.Mesh(new THREE.ConeGeometry(0.044, 0.24, 14), flameMat);
    flame.rotation.x = -Math.PI / 2;
    flame.position.set(nx, 0, -0.88);
    jet.add(flame);
  });

  // Live Aerospace Navigation LEDs (Port Red, Starboard Green) + NE555P Dorsal White Strobe!
  const portLed = new THREE.Mesh(
    new THREE.SphereGeometry(0.036, 12, 12),
    new THREE.MeshBasicMaterial({ color: 0xf43f5e })
  );
  portLed.position.set(0.84, 0.01, -0.5);
  jet.add(portLed);

  const stbdLed = new THREE.Mesh(
    new THREE.SphereGeometry(0.036, 12, 12),
    new THREE.MeshBasicMaterial({ color: 0x10b981 })
  );
  stbdLed.position.set(-0.84, 0.01, -0.5);
  jet.add(stbdLed);

  const strobeMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const strobeLed = new THREE.Mesh(new THREE.SphereGeometry(0.044, 14, 14), strobeMat);
  strobeLed.position.set(0, 0.46, -0.62);
  jet.add(strobeLed);
  const strobeHalo = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 14, 14),
    new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.45 })
  );
  strobeHalo.position.set(0, 0.46, -0.62);
  jet.add(strobeHalo);

  return {
    group,
    update: (elapsed) => {
      // Gentle aerial banking hover preserving dramatic 3/4 delta-wing planform
      jet.position.y = 1.36 + Math.sin(elapsed * 2.0) * 0.045;
      jet.rotation.z = 0.44 + Math.sin(elapsed * 1.4) * 0.055;

      // Crisp double-flash aviation strobe driven by NE555P astable oscillator!
      const cycle = elapsed % 1.4;
      const flash = (cycle < 0.09) || (cycle > 0.18 && cycle < 0.27);
      strobeHalo.visible = flash;
      strobeMat.color.setHex(flash ? 0xffffff : 0x334155);

      // Flickering afterburner jet nozzles + acoustic PRNG wave ring expanding from piezo
      afterburnerMats.forEach((fm, idx) => {
        fm.color.setHex(Math.sin(elapsed * 28 + idx * 2) > 0 ? 0xfbbf24 : 0xf97316);
      });
      const sp = (elapsed * 1.15) % 1;
      soundRing.scale.setScalar(0.6 + sp * 2.1);
      soundRing.position.y = 0.72 + sp * 0.32;
    },
  };
}

/* ============================================================================
 * 14. KART À HÉLICE — Faithful Ducted-Propeller Chassis (kart-helice.webp)
 *     + Handheld 38 kHz Infrared Remote Firing Animated Telemetry Waves
 * ========================================================================== */
export function buildPropellerKartModel(m: StudioMaterials): ProceduralArtifact {
  const group = new THREE.Group();

  // --- MAIN HERO: Ducted-Propeller Kart Chassis (matches kart-helice.webp!) ---
  const kart = new THREE.Group();
  kart.position.set(0.24, 0.14, 0.04);
  kart.rotation.y = -0.34;
  group.add(kart);

  const chassisMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    roughness: 0.46,
    metalness: 0.42,
  });

  // Main flat chassis floorplate + interlocking side battery pods
  const deck = new THREE.Mesh(new RoundedBoxGeometry(1.1, 0.1, 1.56, 2, 0.02), chassisMat);
  deck.position.set(0, 0.22, 0);
  deck.castShadow = true;
  deck.receiveShadow = true;
  kart.add(deck);

  [-0.46, 0.46].forEach((px) => {
    const pod = new THREE.Mesh(new RoundedBoxGeometry(0.26, 0.18, 0.86, 2, 0.02), chassisMat);
    pod.position.set(px, 0.3, -0.05);
    pod.castShadow = true;
    kart.add(pod);
  });

  // Front Bumper + Sloped Aerodynamic Nose Cowling (faithful to CAD!)
  const bumper = new THREE.Mesh(new RoundedBoxGeometry(1.16, 0.16, 0.22, 2, 0.02), chassisMat);
  bumper.position.set(0, 0.24, 0.78);
  bumper.castShadow = true;
  kart.add(bumper);

  const noseCowl = new THREE.Mesh(new RoundedBoxGeometry(0.54, 0.05, 0.62, 2, 0.012), chassisMat);
  noseCowl.position.set(0, 0.42, 0.48);
  noseCowl.rotation.x = 0.42;
  noseCowl.castShadow = true;
  kart.add(noseCowl);

  // Angled Cockpit Seat Backrest + Steering Wheel
  const seat = new THREE.Mesh(new RoundedBoxGeometry(0.46, 0.46, 0.06, 2, 0.015), chassisMat);
  seat.position.set(0, 0.48, -0.14);
  seat.rotation.x = -0.32;
  seat.castShadow = true;
  kart.add(seat);

  const steeringWheel = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.02, 10, 24), m.rubberBlack);
  steeringWheel.position.set(0, 0.48, 0.26);
  steeringWheel.rotation.x = 0.55;
  kart.add(steeringWheel);

  // 4 Wide Slick Rubber Racing Wheels + Spoked Aluminum Rims
  const wheelCoords: [number, number][] = [
    [-0.64, 0.52],
    [0.64, 0.52],
    [-0.68, -0.52],
    [0.68, -0.52],
  ];
  const wheels: THREE.Group[] = [];
  wheelCoords.forEach(([wx, wz], idx) => {
    const wg = new THREE.Group();
    wg.position.set(wx, 0.22, wz);
    kart.add(wg);
    wheels.push(wg);

    const r = idx >= 2 ? 0.25 : 0.21;
    const w = idx >= 2 ? 0.26 : 0.22;
    const tire = new THREE.Mesh(new THREE.CylinderGeometry(r, r, w, 28), m.rubberBlack);
    tire.rotation.z = Math.PI / 2;
    tire.castShadow = true;
    wg.add(tire);

    const rim = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.65, r * 0.65, w + 0.015, 20), m.brushedAlu);
    rim.rotation.z = Math.PI / 2;
    wg.add(rim);

    const hub = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.26, r * 0.26, w + 0.03, 6), m.copper);
    hub.rotation.z = Math.PI / 2;
    wg.add(hub);
  });

  // Onboard Green IR Receiver PCB + Front 38 kHz TSOP IR Sensor Dome
  const rxPcb = new THREE.Mesh(new RoundedBoxGeometry(0.42, 0.035, 0.34, 2, 0.008), m.pcbEmerald);
  rxPcb.position.set(0, 0.31, -0.44);
  kart.add(rxPcb);
  const tsopDome = new THREE.Mesh(new THREE.SphereGeometry(0.055, 14, 14), m.icEpoxy);
  tsopDome.position.set(0, 0.58, 0.42);
  kart.add(tsopDome);

  // --- ICONIC REAR CIRCULAR DUCTED PROPELLER SHROUD + FAST-SPINNING PROP! ---
  const shroudY = 0.78;
  const shroudZ = -0.66;

  // Smooth Machined Protective Duct Ring around the propeller!
  const shroudRing = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.066, 16, 42), chassisMat);
  shroudRing.position.set(0, shroudY, shroudZ);
  shroudRing.castShadow = true;
  kart.add(shroudRing);

  // 3 Radial Stator Struts holding central brushed motor pod
  for (let s = 0; s < 3; s++) {
    const a = (s / 3) * Math.PI * 2 + Math.PI / 6;
    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.44, 0.045), chassisMat);
    strut.position.set(Math.cos(a) * 0.22, shroudY + Math.sin(a) * 0.22, shroudZ - 0.02);
    strut.rotation.z = a - Math.PI / 2;
    kart.add(strut);
  }

  // Central Brushed DC Motor Can
  const motorCan = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.24, 20), m.chromeSteel);
  motorCan.rotation.x = Math.PI / 2;
  motorCan.position.set(0, shroudY, shroudZ);
  kart.add(motorCan);

  // Spinning 2-Blade Aviation Propeller with Amber Safety Tips!
  const propHub = new THREE.Group();
  propHub.position.set(0, shroudY, shroudZ - 0.11);
  kart.add(propHub);

  const spinner = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.14, 16), m.copper);
  spinner.rotation.x = -Math.PI / 2;
  spinner.position.z = -0.05;
  propHub.add(spinner);

  const bladeMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.3, metalness: 0.3 });
  const tipMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.35 });
  [-1, 1].forEach((dir) => {
    const blade = new THREE.Mesh(new RoundedBoxGeometry(0.095, 0.38, 0.018, 2, 0.006), bladeMat);
    blade.position.y = dir * 0.2;
    blade.rotation.y = dir * 0.28;
    propHub.add(blade);

    const tip = new THREE.Mesh(new RoundedBoxGeometry(0.095, 0.06, 0.02, 2, 0.005), tipMat);
    tip.position.y = dir * 0.37;
    tip.rotation.y = dir * 0.28;
    propHub.add(tip);
  });

  // Animated Air-Wash Thrust Rings streaming behind propeller
  const washRings: THREE.Mesh[] = [];
  for (let r = 0; r < 2; r++) {
    const wr = new THREE.Mesh(
      new THREE.TorusGeometry(0.32, 0.01, 8, 32),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.45 })
    );
    wr.position.set(0, shroudY, shroudZ - 0.26);
    kart.add(wr);
    washRings.push(wr);
  }

  // --- FRONT-LEFT: Handheld 38 kHz Infrared Remote Aimed Directly Toward Kart IR Receiver! ---
  const remote = new THREE.Group();
  remote.position.set(-1.12, 0.34, 0.62);
  remote.rotation.order = 'YXZ';
  remote.rotation.y = -1.16;
  remote.rotation.x = 0.08;
  group.add(remote);

  const remBody = new THREE.Mesh(new RoundedBoxGeometry(0.46, 0.12, 0.78, 3, 0.025), m.anodizedDark);
  remBody.castShadow = true;
  remote.add(remBody);

  const remPcb = new THREE.Mesh(new RoundedBoxGeometry(0.38, 0.02, 0.68, 2, 0.008), m.pcbEmerald);
  remPcb.position.y = 0.064;
  remote.add(remPcb);

  // 4 Directional Tactile Buttons
  [
    [0, -0.16],
    [0, 0.04],
    [-0.1, -0.06],
    [0.1, -0.06],
  ].forEach(([bx, bz]) => {
    const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.038, 12), m.copper);
    btn.position.set(bx, 0.085, bz);
    remote.add(btn);
  });

  // Front 38 kHz Infrared Emitter LED (Glowing Crimson/Amber IR Dome)
  const irLed = new THREE.Mesh(
    new THREE.SphereGeometry(0.042, 14, 14),
    new THREE.MeshBasicMaterial({ color: 0xf43f5e })
  );
  irLed.position.set(0, 0.04, -0.4);
  remote.add(irLed);

  // Animated 38 kHz Infrared Telemetry Wave Rings shooting directly along -Z from Remote -> Kart TSOP!
  const irArcs: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i++) {
    const arc = new THREE.Mesh(
      new THREE.TorusGeometry(0.11, 0.013, 10, 28),
      new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.85 })
    );
    remote.add(arc);
    irArcs.push(arc);
  }

  return {
    group,
    update: (elapsed) => {
      // High-speed propeller rotation + subtle wheel roll
      propHub.rotation.z = elapsed * 24;
      wheels.forEach((w) => {
        w.rotation.x = elapsed * 2.2;
      });

      // Prop-wash airflow rings expanding backward
      washRings.forEach((wr, idx) => {
        const t = (elapsed * 1.4 + idx * 0.5) % 1;
        wr.position.z = shroudZ - 0.24 - t * 0.55;
        wr.scale.setScalar(0.85 + t * 0.55);
      });

      // 38 kHz IR wave pulses traveling cleanly from emitter LED straight into kart TSOP dome!
      irArcs.forEach((arc, idx) => {
        const t = (elapsed * 1.5 + idx * 0.33) % 1;
        arc.position.set(0, 0.05 + t * 0.14, -0.46 - t * 0.78);
        arc.scale.setScalar(0.45 + t * 1.15);
      });
    },
  };
}

/* ============================================================================
 * Helpers for IoT Green IT:
 *  - Sculpted 9-Blade Ringed RTX Founders Edition Axial-Tech Fan
 *  - True 3D Radiant Sun (with 12 Rays) & Sculpted 3D Crescent Moon
 *  - Live Dynamic Day/Night Solar Telemetry CanvasTexture
 * ========================================================================== */
function makeFoundersFanAssembly(
  radius: number,
  m: StudioMaterials,
  greenRingMat: THREE.MeshStandardMaterial
): THREE.Group {
  const fanGroup = new THREE.Group();

  // Machined brushed-titanium central hub + recessed dark cap + thin green inner accent
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.3, radius * 0.3, 0.042, 28), m.anodizedDark);
  hub.rotation.x = Math.PI / 2;
  fanGroup.add(hub);

  const hubCap = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.24, radius * 0.24, 0.046, 24), m.brushedAlu);
  hubCap.rotation.x = Math.PI / 2;
  fanGroup.add(hubCap);

  const hubGreenRing = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.25, 0.008, 8, 28), greenRingMat);
  hubGreenRing.position.z = 0.022;
  fanGroup.add(hubGreenRing);

  // Outer Axial-Tech Stabilizer Blade Shroud Ring (connects all 9 blade tips just like real RTX FE!)
  const tipRing = new THREE.Mesh(
    new THREE.TorusGeometry(radius * 0.94, 0.014, 10, 36),
    new THREE.MeshStandardMaterial({ color: 0x11161f, roughness: 0.32, metalness: 0.45 })
  );
  fanGroup.add(tipRing);

  // 9 Sculpted Curved Airfoil Blades (ExtrudeGeometry) swept cleanly from hub to outer stabilizer ring
  const bladeShape = new THREE.Shape();
  bladeShape.moveTo(0, radius * 0.25);
  bladeShape.quadraticCurveTo(radius * 0.22, radius * 0.56, radius * 0.14, radius * 0.93);
  bladeShape.lineTo(radius * 0.01, radius * 0.94);
  bladeShape.quadraticCurveTo(radius * 0.06, radius * 0.58, -radius * 0.06, radius * 0.27);
  bladeShape.closePath();

  const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, {
    depth: 0.011,
    bevelEnabled: true,
    bevelSize: 0.002,
    bevelThickness: 0.002,
    bevelSegments: 1,
  });
  bladeGeo.translate(0, 0, -0.0055);

  const bladeMat = new THREE.MeshStandardMaterial({
    color: 0x171d27,
    roughness: 0.28,
    metalness: 0.52,
  });

  const numBlades = 9;
  for (let b = 0; b < numBlades; b++) {
    const bladeHolder = new THREE.Group();
    bladeHolder.rotation.z = (b / numBlades) * Math.PI * 2;
    const bladeMesh = new THREE.Mesh(bladeGeo, bladeMat);
    // Aerodynamic pitch twist so blades catch studio rim light realistically!
    bladeMesh.rotation.y = 0.42;
    bladeHolder.add(bladeMesh);
    fanGroup.add(bladeHolder);
  }

  return fanGroup;
}

function makeRadiantSun3D(): {
  group: THREE.Group;
  coreMat: THREE.MeshStandardMaterial;
  rayMat: THREE.MeshStandardMaterial;
  haloMat: THREE.MeshBasicMaterial;
} {
  const group = new THREE.Group();

  const coreMat = new THREE.MeshStandardMaterial({
    color: 0xfde047,
    emissive: 0xf59e0b,
    emissiveIntensity: 1.5,
    roughness: 0.2,
    metalness: 0.05,
  });
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.135, 24, 24), coreMat);
  group.add(core);

  // 12 Crisp Sculpted Golden Sun Rays radiating outward (classic unmistakable Sun!)
  const rayMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0xf59e0b,
    emissiveIntensity: 1.15,
    roughness: 0.25,
  });
  const longRayGeo = new THREE.ConeGeometry(0.032, 0.135, 4);
  const shortRayGeo = new THREE.ConeGeometry(0.024, 0.09, 4);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const isLong = i % 2 === 0;
    const ray = new THREE.Mesh(isLong ? longRayGeo : shortRayGeo, rayMat);
    const dist = isLong ? 0.205 : 0.185;
    ray.position.set(Math.cos(a) * dist, Math.sin(a) * dist, 0);
    ray.rotation.z = a - Math.PI / 2;
    group.add(ray);
  }

  const haloMat = new THREE.MeshBasicMaterial({
    color: 0xfde68a,
    transparent: true,
    opacity: 0.22,
  });
  const halo = new THREE.Mesh(new THREE.SphereGeometry(0.24, 18, 18), haloMat);
  group.add(halo);

  return { group, coreMat, rayMat, haloMat };
}

function makeCrescentMoon3D(): {
  group: THREE.Group;
  moonMat: THREE.MeshStandardMaterial;
  starMat: THREE.MeshBasicMaterial;
} {
  const group = new THREE.Group();

  // True 3D Sculpted Crescent Moon via outer arc + offset inner cutout arc
  const R = 0.15;
  const crescent = new THREE.Shape();
  crescent.absarc(0, 0, R, Math.PI * 0.28, Math.PI * 1.72, false);
  crescent.absarc(0.068, 0, R * 0.84, Math.PI * 1.56, Math.PI * 0.44, true);
  crescent.closePath();

  const moonGeo = new THREE.ExtrudeGeometry(crescent, {
    depth: 0.048,
    bevelEnabled: true,
    bevelThickness: 0.014,
    bevelSize: 0.012,
    bevelSegments: 3,
    curveSegments: 28,
  });
  moonGeo.center();

  const moonMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    emissive: 0x60a5fa,
    emissiveIntensity: 0.65,
    roughness: 0.28,
    metalness: 0.22,
  });
  const moonMesh = new THREE.Mesh(moonGeo, moonMat);
  moonMesh.rotation.z = 0.32;
  group.add(moonMesh);

  // Two tiny twinkling silver night stars nestled beside the crescent
  const starMat = new THREE.MeshBasicMaterial({ color: 0xbfdbfe, transparent: true, opacity: 0.85 });
  const starA = new THREE.Mesh(new THREE.OctahedronGeometry(0.024, 0), starMat);
  starA.position.set(0.11, 0.08, 0.02);
  group.add(starA);

  const starB = new THREE.Mesh(new THREE.OctahedronGeometry(0.016, 0), starMat);
  starB.position.set(0.16, -0.02, 0.02);
  group.add(starB);

  return { group, moonMat, starMat };
}

function createDynamicSolarHud(): {
  texture: THREE.CanvasTexture;
  draw: (mode: 'day' | 'night', watts: number, gpuPct: number) => void;
} {
  const c = document.createElement('canvas');
  c.width = 448;
  c.height = 160;
  const ctx = c.getContext('2d')!;
  const texture = new THREE.CanvasTexture(c);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;

  let lastKey = '';

  const draw = (mode: 'day' | 'night', watts: number, gpuPct: number) => {
    const key = `${mode}-${Math.round(watts / 40)}-${Math.round(gpuPct / 5)}`;
    if (key === lastKey) return;
    lastKey = key;

    const isDay = mode === 'day';
    ctx.fillStyle = isDay ? '#081410' : '#0B101A';
    ctx.fillRect(0, 0, c.width, c.height);

    // Top accent bar (bright NVIDIA/solar green by day, muted night slate/blue by night)
    ctx.fillStyle = isDay ? '#76B900' : '#475569';
    ctx.fillRect(0, 0, c.width, 10);

    // Crisp subtle border
    ctx.strokeStyle = isDay ? 'rgba(118,185,0,0.55)' : 'rgba(148,163,184,0.28)';
    ctx.lineWidth = 3;
    ctx.strokeRect(4, 14, c.width - 8, c.height - 18);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    if (isDay) {
      ctx.fillStyle = '#FDE047';
      ctx.font = 'bold 34px "JetBrains Mono", monospace';
      ctx.fillText(`SOLEIL · +${Math.round(watts)} W`, c.width / 2, 58);

      ctx.fillStyle = '#76B900';
      ctx.font = 'bold 26px "JetBrains Mono", monospace';
      ctx.fillText(`RTX ON · PL ${Math.round(gpuPct)}% · COURANT OK`, c.width / 2, 114);
    } else {
      ctx.fillStyle = '#93C5FD';
      ctx.font = 'bold 34px "JetBrains Mono", monospace';
      ctx.fillText('LUNE · 0 W SOLAIRE', c.width / 2, 58);

      ctx.fillStyle = '#94A3B8';
      ctx.font = 'bold 26px "JetBrains Mono", monospace';
      ctx.fillText('RTX STOP · 0 RPM · 0 COURANT', c.width / 2, 114);
    }

    texture.needsUpdate = true;
  };

  draw('day', 1800, 100);
  return { texture, draw };
}

/* ============================================================================
 * 15. IOT GREEN IT — ENPHASE SOLAR PV (SUN/MOON CYCLE) ↔ RTX FOUNDERS EDITION
 *     Opposing Sun & Crescent Moon Orbit -> Live Current Cut -> RTX Green Glow &
 *     Unidirectional Axial-Tech Fans Spinning Down to Complete Stop at Night!
 * ========================================================================== */
export function buildSolarGpuControlModel(m: StudioMaterials): ProceduralArtifact {
  const group = new THREE.Group();

  // --- 1. LEFT-REAR: Monocrystalline Solar PV Panel + Enphase Envoy Gateway ---
  const solarX = -0.82;
  const solarZ = -0.22;

  const solarGroup = new THREE.Group();
  solarGroup.position.set(solarX, 0.56, solarZ);
  solarGroup.rotation.y = 0.36;
  group.add(solarGroup);

  // Brushed aluminum roof mounting legs resting cleanly on turntable
  [-0.38, 0.38].forEach((lx) => {
    const legFront = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.3, 0.045), m.brushedAlu);
    legFront.position.set(lx, -0.28, 0.24);
    solarGroup.add(legFront);
    const legRear = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.62, 0.045), m.brushedAlu);
    legRear.position.set(lx, -0.12, -0.24);
    solarGroup.add(legRear);
  });

  // Tilted PV Panel Aluminum Frame + Silicon Cell Grid Face
  const panelPivot = new THREE.Group();
  panelPivot.rotation.x = 0.48;
  solarGroup.add(panelPivot);

  const pvFrame = new THREE.Mesh(new RoundedBoxGeometry(1.22, 0.05, 0.86, 2, 0.015), m.brushedAlu);
  pvFrame.castShadow = true;
  panelPivot.add(pvFrame);

  const pvSurfaceMat = new THREE.MeshStandardMaterial({
    map: makeSolarPanelTexture(),
    emissive: 0x0c2d5c,
    emissiveIntensity: 0.2,
    roughness: 0.14,
    metalness: 0.48,
  });
  const pvSurface = new THREE.Mesh(new THREE.PlaneGeometry(1.12, 0.76), pvSurfaceMat);
  pvSurface.rotation.x = -Math.PI / 2;
  pvSurface.position.y = 0.028;
  panelPivot.add(pvSurface);

  // Matte-Black Enphase Envoy Micro-Inverter Gateway in front of the Solar Array
  const envoy = new THREE.Mesh(new RoundedBoxGeometry(0.64, 0.16, 0.4, 2, 0.02), m.anodizedDark);
  envoy.position.set(solarX + 0.08, 0.22, solarZ + 0.52);
  envoy.rotation.y = 0.36;
  envoy.castShadow = true;
  group.add(envoy);

  const envoyLedMat = new THREE.MeshBasicMaterial({ color: 0x76b900 });
  const envoyLed = new THREE.Mesh(new THREE.SphereGeometry(0.028, 12, 12), envoyLedMat);
  envoyLed.position.set(solarX + 0.34, 0.25, solarZ + 0.62);
  group.add(envoyLed);

  const envoyTag = new THREE.Mesh(
    new THREE.PlaneGeometry(0.5, 0.11),
    new THREE.MeshBasicMaterial({
      map: makeLabelTexture({
        bg: '#0E1520',
        fg: '#F8FAFC',
        accent: '#76B900',
        lines: ['ENPHASE ENVOY'],
        width: 256,
        height: 64,
      }),
    })
  );
  envoyTag.position.set(solarX + 0.14, 0.22, solarZ + 0.72);
  envoyTag.rotation.y = 0.36;
  group.add(envoyTag);

  // --- 2. OPPOSING SUN & CRESCENT MOON SLOW CELESTIAL ORBIT ABOVE SOLAR PANEL ---
  const orbitCenter = new THREE.Vector3(solarX, 1.38, solarZ - 0.04);
  const orbitRadius = 0.42;

  const skyWheel = new THREE.Group();
  skyWheel.position.copy(orbitCenter);
  skyWheel.rotation.y = 0.32;
  group.add(skyWheel);

  // Subtle translucent orbital track ring showing the Sun <-> Moon opposing path
  const orbitTrack = new THREE.Mesh(
    new THREE.TorusGeometry(orbitRadius, 0.006, 8, 56),
    new THREE.MeshBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.18 })
  );
  skyWheel.add(orbitTrack);

  // Real Radiant Sun (with 12 golden sunbeams — NO planet ring!)
  const sunObj = makeRadiantSun3D();
  skyWheel.add(sunObj.group);

  // Real Sculpted Crescent Moon + twinkling stars strictly 180° opposite!
  const moonObj = makeCrescentMoon3D();
  skyWheel.add(moonObj.group);

  // Dedicated dynamic sky lights casting real warm sunlight or cool moonlight onto the PV panel!
  const sunLight = new THREE.PointLight(0xfbbf24, 3.2, 4.5);
  sunLight.position.set(solarX, 1.75, solarZ + 0.15);
  group.add(sunLight);

  const moonLight = new THREE.PointLight(0x60a5fa, 0.0, 4.2);
  moonLight.position.set(solarX, 1.75, solarZ + 0.15);
  group.add(moonLight);

  // --- 3. RIGHT-FRONT: AUTHENTIC NVIDIA RTX FOUNDERS EDITION 3D GPU ---
  const gpu = new THREE.Group();
  gpu.position.set(0.68, 0.64, 0.24);
  gpu.rotation.y = -0.44;
  group.add(gpu);

  // PCIe x16 Slot Riser Dock + ENIG Gold Fingers
  const riserDock = new THREE.Mesh(new RoundedBoxGeometry(1.36, 0.11, 0.36, 2, 0.02), m.charcoalMatte);
  riserDock.position.set(0, -0.44, 0);
  riserDock.castShadow = true;
  gpu.add(riserDock);

  const pcieFingers = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.075, 0.028), m.enigGold);
  pcieFingers.position.set(-0.1, -0.36, 0);
  gpu.add(pcieFingers);

  // Founders Edition Titanium-Grey Brushed Aluminum Exoskeleton Material & Matte Black Core
  const titaniumMat = new THREE.MeshStandardMaterial({
    color: 0x8f9aa8,
    roughness: 0.26,
    metalness: 0.86,
  });
  const gunmetalMat = new THREE.MeshStandardMaterial({
    color: 0x161b23,
    roughness: 0.38,
    metalness: 0.62,
  });

  // Dynamic Founders Edition NVIDIA Green Glow Material (blazing neon green by day, OFF at night!)
  const rtxGreenMat = new THREE.MeshStandardMaterial({
    color: 0x76b900,
    emissive: 0x4ade80,
    emissiveIntensity: 1.9,
    roughness: 0.18,
    metalness: 0.1,
  });

  // Inner Matte-Black Chassis Block (recessed behind the titanium exoskeleton)
  const innerCore = new THREE.Mesh(new RoundedBoxGeometry(1.54, 0.62, 0.24, 3, 0.02), gunmetalMat);
  innerCore.castShadow = true;
  innerCore.receiveShadow = true;
  gpu.add(innerCore);

  // Dense Vertical Matte-Black Founders Edition Heatsink Fin Stack (visible across open V-cavities & top!)
  const finMat = new THREE.MeshStandardMaterial({ color: 0x202733, roughness: 0.42, metalness: 0.72 });
  for (let f = 0; f < 24; f++) {
    const fx = -0.68 + f * 0.059;
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.65, 0.255), finMat);
    fin.position.set(fx, 0, 0);
    gpu.add(fin);
  }

  // ICONIC CNC-Machined Titanium Perimeter Frame (Top, Bottom, Left, Right chamfered bevel rails)
  const topRail = new THREE.Mesh(new RoundedBoxGeometry(1.62, 0.058, 0.285, 3, 0.018), titaniumMat);
  topRail.position.set(0, 0.325, 0);
  topRail.castShadow = true;
  gpu.add(topRail);

  const botRail = new THREE.Mesh(new RoundedBoxGeometry(1.62, 0.058, 0.285, 3, 0.018), titaniumMat);
  botRail.position.set(0, -0.325, 0);
  gpu.add(botRail);

  [-0.785, 0.785].forEach((rx) => {
    const endRail = new THREE.Mesh(new RoundedBoxGeometry(0.058, 0.68, 0.285, 3, 0.018), titaniumMat);
    endRail.position.set(rx, 0, 0);
    endRail.castShadow = true;
    gpu.add(endRail);
  });

  // ICONIC FOUNDERS EDITION HOURGLASS "X" TITANIUM EXOSKELETON RIBS + GLOWING GREEN V-LIGHTPIPES!
  [0.64, -0.64].forEach((angle) => {
    // Front brushed titanium diagonal rib
    const xRib = new THREE.Mesh(new RoundedBoxGeometry(0.84, 0.054, 0.04, 2, 0.012), titaniumMat);
    xRib.position.set(0, 0, 0.132);
    xRib.rotation.z = angle;
    gpu.add(xRib);

    // Rear matching backplate X-rib
    const backRib = new THREE.Mesh(new RoundedBoxGeometry(0.84, 0.054, 0.032, 2, 0.012), titaniumMat);
    backRib.position.set(0, 0, -0.132);
    backRib.rotation.z = angle;
    gpu.add(backRib);

    // Signature Illuminated NVIDIA Green V-Lightpipe tucked right along each X-frame rib!
    const ledPipe = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.018, 0.016), rtxGreenMat);
    ledPipe.position.set(0, 0, 0.15);
    ledPipe.rotation.z = angle;
    gpu.add(ledPipe);
  });

  // Center brushed titanium X-junction emblem plate
  const xCenter = new THREE.Mesh(new RoundedBoxGeometry(0.16, 0.12, 0.048, 2, 0.015), titaniumMat);
  xCenter.position.set(0, 0, 0.134);
  gpu.add(xCenter);

  // Illuminated Top-Edge "GEFORCE RTX" Badge (glows vivid green in the dark by day, switches OFF at night!)
  const rtxBadgeTex = makeLabelTexture({
    bg: '#0C1117',
    fg: '#76B900',
    lines: ['GEFORCE RTX'],
    width: 320,
    height: 64,
  });
  const rtxBadgeMat = new THREE.MeshStandardMaterial({
    map: rtxBadgeTex,
    emissiveMap: rtxBadgeTex,
    emissive: 0x4ade80,
    emissiveIntensity: 1.8,
    roughness: 0.25,
  });
  const rtxBadgeFront = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 0.092), rtxBadgeMat);
  rtxBadgeFront.position.set(-0.08, 0.326, 0.145);
  gpu.add(rtxBadgeFront);

  const rtxBadgeTop = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 0.092), rtxBadgeMat);
  rtxBadgeTop.rotation.x = -Math.PI / 2;
  rtxBadgeTop.position.set(-0.08, 0.356, 0);
  gpu.add(rtxBadgeTop);

  // Dual-Slot Chrome I/O Bracket (Left) + DisplayPort/HDMI Cutouts + Angled 12VHPWR Power Header (Top-Right)
  const ioBracket = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.78, 0.295), m.chromeSteel);
  ioBracket.position.set(-0.825, -0.02, 0);
  gpu.add(ioBracket);

  for (let p = 0; p < 4; p++) {
    const port = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.045, 0.11), m.icEpoxy);
    port.position.set(-0.825, -0.22 + p * 0.13, 0.02);
    gpu.add(port);
  }

  // Straight, Flush Top-Mounted 12VHPWR Power Connector + Plugged Cable Collar (Zero Tilt!)
  const pwr12v = new THREE.Mesh(new RoundedBoxGeometry(0.18, 0.072, 0.11, 2, 0.012), m.icEpoxy);
  pwr12v.position.set(0.48, 0.382, 0);
  gpu.add(pwr12v);

  const pwrPlugHead = new THREE.Mesh(new RoundedBoxGeometry(0.14, 0.06, 0.09, 2, 0.01), m.anodizedDark);
  pwrPlugHead.position.set(0.48, 0.435, 0);
  gpu.add(pwrPlugHead);

  // Subtle green power-sense accent strip on the straight 12VHPWR plug
  const pwrLedStrip = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.014, 0.096), rtxGreenMat);
  pwrLedStrip.position.set(0.48, 0.435, 0);
  gpu.add(pwrLedStrip);

  // Twin Recessed Deep Circular Shrouds + Properly Engineered 9-Blade Ringed Axial-Tech Fans!
  const gpuFans: THREE.Group[] = [];
  [-0.43, 0.43].forEach((fx) => {
    // Deep recessed dark circular fan well
    const fanWell = new THREE.Mesh(new THREE.CylinderGeometry(0.265, 0.265, 0.03, 36), m.icEpoxy);
    fanWell.rotation.x = Math.PI / 2;
    fanWell.position.set(fx, 0, 0.122);
    gpu.add(fanWell);

    // Chamfered CNC titanium circular intake bezel framing the fan
    const bezel = new THREE.Mesh(new THREE.TorusGeometry(0.272, 0.024, 12, 42), titaniumMat);
    bezel.position.set(fx, 0, 0.138);
    gpu.add(bezel);

    // Subtle green inner halo ring right inside the bezel (glows in dark when powered!)
    const fanGlowRing = new THREE.Mesh(new THREE.TorusGeometry(0.252, 0.008, 8, 36), rtxGreenMat);
    fanGlowRing.position.set(fx, 0, 0.142);
    gpu.add(fanGlowRing);

    const fan = makeFoundersFanAssembly(0.25, m, rtxGreenMat);
    fan.position.set(fx, 0, 0.138);
    gpu.add(fan);
    gpuFans.push(fan);
  });

  // Real Green Glow PointLight illuminating the RTX Founders Edition shroud in the dark!
  const gpuGreenLight = new THREE.PointLight(0x4ade80, 2.6, 2.8);
  gpuGreenLight.position.set(0, 0.18, 0.48);
  gpu.add(gpuGreenLight);

  // --- 4. LIVE SOLAR POWER CONDUIT (SOLAR PANEL -> ENPHASE ENVOY -> STRAIGHT TOP 12VHPWR CONNECTOR!) ---
  gpu.updateMatrixWorld(true);
  const pwrTopWorld = new THREE.Vector3(0.48, 0.46, 0).applyMatrix4(gpu.matrixWorld);

  const flowCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(solarX + 0.06, 0.48, solarZ - 0.08),
    new THREE.Vector3(solarX + 0.28, 0.24, solarZ + 0.32),
    new THREE.Vector3(-0.08, 0.62, -0.16),
    new THREE.Vector3(0.68, 1.22, -0.02),
    new THREE.Vector3(pwrTopWorld.x, pwrTopWorld.y + 0.18, pwrTopWorld.z - 0.02),
    pwrTopWorld,
  ]);
  const flowTubeMat = new THREE.MeshBasicMaterial({
    color: 0x76b900,
    transparent: true,
    opacity: 0.65,
  });
  const flowTube = new THREE.Mesh(new THREE.TubeGeometry(flowCurve, 32, 0.017, 8, false), flowTubeMat);
  group.add(flowTube);

  const flowPackets: THREE.Mesh[] = [];
  const pktGeo = new THREE.SphereGeometry(0.044, 12, 12);
  for (let i = 0; i < 5; i++) {
    const pkt = new THREE.Mesh(
      pktGeo,
      new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xfde047 : 0x4ade80 })
    );
    group.add(pkt);
    flowPackets.push(pkt);
  }

  // Dynamic Floating Telemetry Display updating live between Day (Sun + Current) & Night (Moon + 0W)!
  const hud = createDynamicSolarHud();
  const hudCard = new THREE.Group();
  hudCard.position.set(0.32, 1.54, -0.34);
  hudCard.rotation.y = -0.18;
  group.add(hudCard);

  const hudShell = new THREE.Mesh(new RoundedBoxGeometry(1.16, 0.44, 0.06, 3, 0.025), m.anodizedDark);
  hudShell.castShadow = true;
  hudCard.add(hudShell);

  const hudFace = new THREE.Mesh(
    new THREE.PlaneGeometry(1.08, 0.36),
    new THREE.MeshBasicMaterial({ map: hud.texture })
  );
  hudFace.position.z = 0.032;
  hudCard.add(hudFace);

  // --- 5. STATEFUL UNIDIRECTIONAL FAN PHYSICS + SLOW DAY/NIGHT SOLAR COUPLING ---
  let lastElapsed = -1;
  let fanAngle = 0;
  let currentFanSpeed = 3.8; // rad/s (starts spinning smoothly at solar noon!)
  let packetPhase = 0;

  return {
    group,
    update: (elapsed) => {
      const dt = lastElapsed < 0 ? 0.016 : Math.min(0.05, Math.max(0, elapsed - lastElapsed));
      lastElapsed = elapsed;

      // Slow celestial orbit (~18s full Day/Night cycle), starting near sunny peak so user sees Day -> Night -> Day!
      const orbitAngle = Math.PI / 2 - 0.32 + elapsed * 0.36;

      // Position Sun at orbitAngle and Crescent Moon strictly 180° opposite (orbitAngle + PI)
      const sunX = Math.cos(orbitAngle) * orbitRadius;
      const sunY = Math.sin(orbitAngle) * orbitRadius;
      sunObj.group.position.set(sunX, sunY, 0);
      sunObj.group.rotation.z = -orbitAngle * 0.35; // gentle solar ray shimmer

      const moonAngle = orbitAngle + Math.PI;
      const moonX = Math.cos(moonAngle) * orbitRadius;
      const moonY = Math.sin(moonAngle) * orbitRadius;
      moonObj.group.position.set(moonX, moonY, 0);
      moonObj.group.rotation.z = 0; // keep crescent moon cleanly upright

      // Normalized elevation (+1 = overhead above solar panel, -1 = nadir below)
      const sunElev = Math.sin(orbitAngle);
      const moonElev = -sunElev;

      // Real solar generation curve: strictly 0 when Moon is overhead (sunElev <= 0.05), smooth ramp during Sun pass!
      const solarPower = Math.max(0, Math.min(1, (sunElev - 0.05) / 0.85));
      const isDayPower = solarPower > 0.06;

      // Emphasize whichever celestial body is currently passing overhead
      const sunVis = 0.35 + Math.max(0, sunElev) * 0.65;
      sunObj.group.scale.setScalar(0.76 + Math.max(0, sunElev) * 0.32);
      sunObj.coreMat.emissiveIntensity = 0.3 + solarPower * 1.5;
      sunObj.rayMat.emissiveIntensity = 0.2 + solarPower * 1.1;
      sunObj.haloMat.opacity = 0.04 + solarPower * 0.24;
      sunLight.intensity = solarPower * 3.8;

      const moonVis = Math.max(0, moonElev);
      moonObj.group.scale.setScalar(0.76 + moonVis * 0.34);
      moonObj.moonMat.emissiveIntensity = 0.15 + moonVis * 0.95;
      moonObj.starMat.opacity = 0.15 + moonVis * 0.85;
      moonLight.intensity = moonVis * 2.2;

      // PV panel catches warm sheen when illuminated by Sun
      pvSurfaceMat.emissiveIntensity = 0.06 + solarPower * 0.32;

      // Enphase Envoy status LED: bright green when exporting solar, dark off when Moon passes
      envoyLedMat.color.setHex(isDayPower ? 0x76b900 : 0x1e293b);

      // Power Conduit & Current Packets: ACTIVE under Sun, COMPLETELY OFF (0 current) under Moon!
      flowTubeMat.color.setHex(isDayPower ? 0x76b900 : 0x334155);
      flowTubeMat.opacity = isDayPower ? 0.32 + solarPower * 0.55 : 0.14;

      if (isDayPower) {
        packetPhase = (packetPhase + dt * (0.42 + solarPower * 0.55)) % 1;
      }
      flowPackets.forEach((pkt, i) => {
        pkt.visible = isDayPower;
        if (isDayPower) {
          const t = (packetPhase + i / flowPackets.length) % 1;
          flowCurve.getPointAt(t, pkt.position);
        }
      });

      // RTX FOUNDERS EDITION GREEN GLOW: glows brightly in the dark under Sun, shuts completely OFF under Moon!
      rtxGreenMat.emissiveIntensity = isDayPower ? 0.5 + solarPower * 1.85 : 0.0;
      rtxGreenMat.color.setHex(isDayPower ? 0x76b900 : 0x1f2937);
      rtxBadgeMat.color.setHex(isDayPower ? 0xffffff : 0x262e3a);
      rtxBadgeMat.emissiveIntensity = isDayPower ? 0.4 + solarPower * 1.7 : 0.0;
      gpuGreenLight.intensity = isDayPower ? 0.6 + solarPower * 2.4 : 0.0;

      // STRICTLY UNIDIRECTIONAL FAN ROTATION (NEVER reverses, sub-Nyquist speed, coasts smoothly to 0 RPM at night!)
      const targetFanSpeed = isDayPower ? 1.6 + solarPower * 3.0 : 0.0; // max 4.6 rad/s (~0.076 rad/frame -> zero wagon-wheel!)
      const accelRate = isDayPower ? 2.6 : 2.2;
      currentFanSpeed += (targetFanSpeed - currentFanSpeed) * Math.min(1, dt * accelRate);
      if (!isDayPower && currentFanSpeed < 0.04) currentFanSpeed = 0;

      // Advance strictly in ONE direction (-Z clockwise)
      fanAngle -= currentFanSpeed * dt;
      gpuFans.forEach((f) => {
        f.rotation.z = fanAngle;
      });

      // Update live telemetry screen cleanly between Sun (+W / RTX ON) and Moon (0W / RTX STOP)
      hud.draw(
        isDayPower ? 'day' : 'night',
        solarPower * 1840,
        isDayPower ? 35 + solarPower * 65 : 0
      );
      hudCard.position.y = 1.54 + Math.sin(elapsed * 1.6) * 0.025;
      void sunVis;
    },
  };
}
