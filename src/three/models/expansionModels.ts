import * as THREE from 'three';
import {
  RoundedBoxGeometry,
  makeLabelTexture,
  type StudioMaterials,
} from '../core/proceduralKit';
import type { ProceduralArtifact } from './hardwareModels';

/* ============================================================================
 * Helper: Live Smith Chart Screen Texture for Planar TR1300/1 VNA
 * ========================================================================== */
function makeVnaSmithTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 320;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#09111E';
  ctx.fillRect(0, 0, 512, 320);
  ctx.fillStyle = '#132238';
  ctx.fillRect(0, 0, 512, 34);
  ctx.fillStyle = '#10B981';
  ctx.font = 'bold 14px monospace';
  ctx.fillText('PLANAR TR1300/1 · 300 kHz – 1.3 GHz', 14, 22);
  ctx.fillStyle = '#F59E0B';
  ctx.fillText('SOL CAL OK', 410, 22);

  // Left: Smith Chart
  const cx = 148;
  const cy = 176;
  const rad = 112;
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(cx, cy, rad, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx - rad, cy);
  ctx.lineTo(cx + rad, cy);
  ctx.stroke();
  [0.5, 1.0, 2.0].forEach((r) => {
    const rr = rad / (1 + r);
    const rx = cx + (r / (1 + r)) * rad;
    ctx.beginPath();
    ctx.arc(rx, cy, rr, 0, Math.PI * 2);
    ctx.strokeStyle = '#1E293B';
    ctx.stroke();
  });

  // Measured S11 trajectory arc (SMD Cap + Inductor)
  ctx.strokeStyle = '#10B981';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.arc(cx, cy, rad * 0.92, Math.PI * 0.65, Math.PI * 1.38);
  ctx.stroke();

  ctx.strokeStyle = '#F59E0B';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(cx + 38, cy + 12, 54, 0, Math.PI * 1.85);
  ctx.stroke();

  // Center 50 Ohm dot
  ctx.fillStyle = '#38BDF8';
  ctx.beginPath();
  ctx.arc(cx, cy, 5, 0, Math.PI * 2);
  ctx.fill();

  // Right: |Z(f)| log curve + SRF markers
  ctx.fillStyle = '#0F1B2E';
  ctx.fillRect(284, 54, 212, 174);
  ctx.strokeStyle = '#1E293B';
  ctx.strokeRect(284, 54, 212, 174);

  ctx.strokeStyle = '#10B981';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(294, 110);
  ctx.lineTo(368, 212);
  ctx.lineTo(484, 128);
  ctx.stroke();

  ctx.strokeStyle = '#F59E0B';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(294, 206);
  ctx.lineTo(422, 74);
  ctx.lineTo(484, 152);
  ctx.stroke();

  ctx.fillStyle = '#CBD5E1';
  ctx.font = '11px monospace';
  ctx.fillText('SRF CMS : 23.0 MHz', 292, 250);
  ctx.fillText('SRF THT : 13.2 MHz', 292, 270);
  ctx.fillStyle = '#F59E0B';
  ctx.fillText('SRF IND : 242.5 MHz', 292, 290);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/* ============================================================================
 * 16. DUAL ESP32 WI-FI CSI PASSIVE RADAR (PRESENCE & RESPIRATION 2.4 GHz)
 * ========================================================================== */
export function buildWifiCsiRadarModel(m: StudioMaterials): ProceduralArtifact {
  const group = new THREE.Group();

  // Helper to build an ESP32 DevKit node with metallic RF shield & PCB meander antenna
  const buildEspNode = (xPos: number, tag: string, ledColor: number) => {
    const node = new THREE.Group();
    node.position.set(xPos, 0.34, 0);
    node.rotation.y = xPos < 0 ? 0.25 : -0.25;

    // Angled acrylic stand
    const stand = new THREE.Mesh(new RoundedBoxGeometry(0.42, 0.14, 0.68, 3, 0.02), m.anodizedDark);
    stand.position.y = -0.15;
    stand.castShadow = true;
    node.add(stand);

    // Dark matte ESP32 PCB
    const pcb = new THREE.Mesh(new RoundedBoxGeometry(0.46, 0.04, 0.96, 2, 0.01), m.charcoalMatte);
    pcb.castShadow = true;
    node.add(pcb);

    // Brushed aluminum ESP-WROOM-32 RF shield can
    const shield = new THREE.Mesh(new RoundedBoxGeometry(0.32, 0.07, 0.36, 2, 0.01), m.brushedAlu);
    shield.position.set(0, 0.055, -0.16);
    shield.castShadow = true;
    node.add(shield);

    // Gold PCB meander 2.4 GHz antenna traces at front tip
    for (let i = 0; i < 4; i++) {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.012, 0.028), m.enigGold);
      strip.position.set(0, 0.025, -0.4 + i * 0.045);
      node.add(strip);
    }

    // Dual pin header rows
    [-0.19, 0.19].forEach((px) => {
      const hdr = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.08, 0.72), m.icEpoxy);
      hdr.position.set(px, 0.04, 0.06);
      node.add(hdr);
    });

    // USB-C port & status LED
    const usb = new THREE.Mesh(new RoundedBoxGeometry(0.14, 0.05, 0.1, 2, 0.01), m.chromeSteel);
    usb.position.set(0, 0.04, 0.46);
    node.add(usb);

    const ledMat = new THREE.MeshStandardMaterial({
      color: ledColor,
      emissive: ledColor,
      emissiveIntensity: 1.4,
    });
    const led = new THREE.Mesh(new THREE.SphereGeometry(0.026, 12, 12), ledMat);
    led.position.set(0.11, 0.04, 0.34);
    node.add(led);

    // Crisp silkscreen badge
    const badge = new THREE.Mesh(
      new THREE.PlaneGeometry(0.44, 0.16),
      new THREE.MeshBasicMaterial({
        map: makeLabelTexture({
          bg: '#0B1220',
          fg: '#F8FAFC',
          accent: xPos < 0 ? '#10B981' : '#F59E0B',
          lines: [tag, '2.4 GHz CSI'],
          width: 256,
          height: 96,
        }),
      })
    );
    badge.position.set(0, 0.32, 0);
    badge.rotation.y = xPos < 0 ? -0.25 : 0.25;
    node.add(badge);

    // Vertical monopole / dipole stub for clear visual silhouette
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.42, 12), m.copper);
    mast.position.set(0, 0.24, -0.38);
    node.add(mast);

    return { node, ledMat };
  };

  const tx = buildEspNode(-1.12, 'ESP32 TX · 50 Hz', 0x10b981);
  const rx = buildEspNode(1.12, 'ESP32 RX · 64 SC', 0xf59e0b);
  group.add(tx.node, rx.node);

  // Center holographic chest-respiration Fresnel target orb
  const targetCore = new THREE.Mesh(
    new THREE.SphereGeometry(0.22, 24, 24),
    new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x059669,
      emissiveIntensity: 0.7,
      roughness: 0.22,
      metalness: 0.3,
      transparent: true,
      opacity: 0.82,
    })
  );
  targetCore.position.set(0, 0.88, 0);
  group.add(targetCore);

  // Traveling 2.4 GHz Fresnel RF wave rings between TX and RX
  const rings: { mesh: THREE.Mesh; phase: number }[] = [];
  for (let i = 0; i < 6; i++) {
    const rMesh = new THREE.Mesh(
      new THREE.TorusGeometry(0.32, 0.012, 10, 48),
      new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0x10b981 : 0x38bdf8,
        transparent: true,
        opacity: 0.55,
      })
    );
    rMesh.rotation.y = Math.PI / 2;
    group.add(rMesh);
    rings.push({ mesh: rMesh, phase: i / 6 });
  }

  // 3D floating respiration sine wave ribbon above the Fresnel zone
  const waveDots: THREE.Mesh[] = [];
  const dotGeo = new THREE.SphereGeometry(0.022, 8, 8);
  const dotMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24 });
  for (let i = 0; i < 24; i++) {
    const d = new THREE.Mesh(dotGeo, dotMat);
    d.position.set(-0.92 + (i / 23) * 1.84, 1.48, 0);
    group.add(d);
    waveDots.push(d);
  }

  return {
    group,
    update: (elapsed) => {
      // Smooth 15.6 BPM breathing pulsation (~0.26 Hz scaled visually)
      const breath = Math.sin(elapsed * 2.0);
      targetCore.scale.setScalar(1 + breath * 0.14);

      rings.forEach((r) => {
        const t = (elapsed * 0.45 + r.phase) % 1;
        r.mesh.position.set(-0.96 + t * 1.92, 0.82, 0);
        const env = Math.sin(t * Math.PI);
        const s = 0.45 + env * 0.95 + breath * 0.08 * env;
        r.mesh.scale.setScalar(s);
        (r.mesh.material as THREE.MeshBasicMaterial).opacity = env * 0.72;
      });

      waveDots.forEach((d, idx) => {
        const u = idx / 23;
        d.position.y = 1.44 + Math.sin(u * Math.PI * 4 - elapsed * 2.6) * 0.12;
      });

      tx.ledMat.emissiveIntensity = 0.8 + Math.abs(Math.sin(elapsed * 8)) * 1.2;
      rx.ledMat.emissiveIntensity = 0.8 + Math.abs(Math.cos(elapsed * 8)) * 1.2;
    },
  };
}

/* ============================================================================
 * 17. PLANAR TR1300/1 VECTOR NETWORK ANALYZER + DUT FIXTURE (.s1p RF)
 * ========================================================================== */
export function buildVnaAnalyzerModel(m: StudioMaterials): ProceduralArtifact {
  const group = new THREE.Group();

  // Main benchtop VNA instrument chassis
  const chassis = new THREE.Mesh(new RoundedBoxGeometry(2.1, 0.94, 1.12, 4, 0.04), m.anodizedDark);
  chassis.position.set(0, 0.62, -0.18);
  chassis.castShadow = true;
  chassis.receiveShadow = true;
  group.add(chassis);

  // Brushed aluminum front bezel
  const bezel = new THREE.Mesh(new RoundedBoxGeometry(2.02, 0.84, 0.06, 3, 0.025), m.brushedAlu);
  bezel.position.set(0, 0.62, 0.37);
  group.add(bezel);

  // Live Smith Chart & |Z(f)| display
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(1.36, 0.74),
    new THREE.MeshBasicMaterial({ map: makeVnaSmithTexture() })
  );
  screen.position.set(-0.24, 0.63, 0.405);
  group.add(screen);

  // Right control knobs & golden SMA Port 1 connector
  for (let i = 0; i < 2; i++) {
    const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 0.08, 24), m.chromeSteel);
    knob.rotation.x = Math.PI / 2;
    knob.position.set(0.72, 0.82 - i * 0.24, 0.43);
    group.add(knob);
  }

  const smaPort = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.14, 16), m.enigGold);
  smaPort.rotation.x = Math.PI / 2;
  smaPort.position.set(0.72, 0.34, 0.45);
  group.add(smaPort);

  // Front RF DUT Characterization Fixture PCB with SMD Cap / Inductor / SOL Standards
  const dutPcb = new THREE.Mesh(new RoundedBoxGeometry(0.96, 0.05, 0.56, 2, 0.015), m.pcbEmerald);
  dutPcb.position.set(0.32, 0.17, 0.94);
  dutPcb.castShadow = true;
  group.add(dutPcb);

  // Gold 50-ohm microstrip line + SMD DUT capacitor + copper inductor coil
  const microstrip = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.012, 0.06), m.enigGold);
  microstrip.position.set(0.32, 0.202, 0.94);
  group.add(microstrip);

  const dutComp = new THREE.Mesh(new RoundedBoxGeometry(0.14, 0.07, 0.09, 2, 0.01), m.ceramicCap);
  dutComp.position.set(0.32, 0.235, 0.94);
  group.add(dutComp);

  // Sweeping coaxial cable from SMA Port 1 to DUT fixture
  const coaxCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.72, 0.34, 0.51),
    new THREE.Vector3(0.95, 0.34, 0.78),
    new THREE.Vector3(0.76, 0.22, 0.94),
  ]);
  const coax = new THREE.Mesh(new THREE.TubeGeometry(coaxCurve, 24, 0.024, 10, false), m.rubberBlack);
  group.add(coax);

  // Animated frequency-sweep marker dot traveling along the cable
  const pulse = new THREE.Mesh(
    new THREE.SphereGeometry(0.04, 12, 12),
    new THREE.MeshBasicMaterial({ color: 0x10b981 })
  );
  group.add(pulse);

  // Floating 3D holographic Smith Ring above the instrument
  const smithHalo = new THREE.Mesh(
    new THREE.TorusGeometry(0.38, 0.016, 12, 48),
    m.accentGlow
  );
  smithHalo.position.set(0, 1.48, -0.18);
  group.add(smithHalo);

  return {
    group,
    update: (elapsed) => {
      const t = (elapsed * 0.65) % 1;
      coaxCurve.getPointAt(t, pulse.position);
      smithHalo.rotation.y = elapsed * 0.7;
      smithHalo.rotation.x = Math.sin(elapsed * 0.9) * 0.28;
    },
  };
}

/* ============================================================================
 * 18. MICRO-SOLDERING REWORK BENCH + ESP32 1.8V SPI FLASH PROGRAMMER
 * ========================================================================== */
export function buildRepairBenchModel(m: StudioMaterials): ProceduralArtifact {
  const group = new THREE.Group();

  // Blue ESD Silicone Soldering Mat on turntable
  const esdMat = new THREE.Mesh(
    new RoundedBoxGeometry(2.3, 0.04, 1.56, 3, 0.015),
    new THREE.MeshStandardMaterial({ color: 0x0e4d7a, roughness: 0.72, metalness: 0.05 })
  );
  esdMat.position.set(0, 0.14, 0);
  esdMat.receiveShadow = true;
  group.add(esdMat);

  // Target GPU PCB being diagnosed (GTX 1650/1050 Ti)
  const gpuPcb = new THREE.Mesh(new RoundedBoxGeometry(1.18, 0.045, 0.76, 2, 0.012), m.charcoalMatte);
  gpuPcb.position.set(0.34, 0.19, 0.12);
  gpuPcb.castShadow = true;
  group.add(gpuPcb);

  // Silicon GPU Die + VRM chokes + SOIC-8 1.8V VBIOS Flash chip
  const gpuDie = new THREE.Mesh(new RoundedBoxGeometry(0.28, 0.05, 0.28, 2, 0.01), m.chromeSteel);
  gpuDie.position.set(0.34, 0.23, 0.12);
  group.add(gpuDie);

  for (let i = 0; i < 4; i++) {
    const vram = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.03, 0.14), m.icEpoxy);
    vram.position.set(0.1 + i * 0.16, 0.225, -0.11);
    group.add(vram);
  }

  // Highlighted SOIC-8 1.8V VBIOS chip with glowing copper clip
  const vbios = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.035, 0.1), m.icEpoxy);
  vbios.position.set(-0.08, 0.225, 0.32);
  group.add(vbios);

  const clip = new THREE.Mesh(new RoundedBoxGeometry(0.16, 0.18, 0.13, 2, 0.015), m.copperGlow);
  clip.position.set(-0.08, 0.32, 0.32);
  group.add(clip);

  // Left: ESP32 1.8V SPI Flash Programmer + resistor divider breadboard
  const espBoard = new THREE.Mesh(new RoundedBoxGeometry(0.54, 0.05, 0.84, 2, 0.012), m.pcbEmerald);
  espBoard.position.set(-0.74, 0.19, 0.18);
  espBoard.castShadow = true;
  group.add(espBoard);

  const espCan = new THREE.Mesh(new RoundedBoxGeometry(0.28, 0.06, 0.3, 2, 0.01), m.brushedAlu);
  espCan.position.set(-0.74, 0.24, 0.04);
  group.add(espCan);

  // 3 Jumper wires carrying 1.8V SPI (CS#, CLK, MOSI) from ESP32 divider to SOIC-8 clip
  const wireColors = [0x10b981, 0xf59e0b, 0x38bdf8];
  const spiCurves: THREE.CatmullRomCurve3[] = [];
  wireColors.forEach((col, i) => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.56, 0.24, 0.12 + i * 0.12),
      new THREE.Vector3(-0.34, 0.56 + i * 0.04, 0.22 + i * 0.06),
      new THREE.Vector3(-0.08, 0.4, 0.28 + i * 0.04),
    ]);
    spiCurves.push(curve);
    const wire = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 20, 0.014, 8, false),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.45 })
    );
    group.add(wire);
  });

  // Rear: Hot-Air Rework Station + digital temp display (380°C)
  const station = new THREE.Mesh(new RoundedBoxGeometry(0.86, 0.56, 0.48, 3, 0.03), m.anodizedDark);
  station.position.set(-0.42, 0.44, -0.46);
  station.castShadow = true;
  group.add(station);

  const tempDisplay = new THREE.Mesh(
    new THREE.PlaneGeometry(0.68, 0.26),
    new THREE.MeshBasicMaterial({
      map: makeLabelTexture({
        bg: '#090D14',
        fg: '#34D399',
        accent: '#F59E0B',
        lines: ['380 °C · AIR 45%', 'SPI 1.8V · OK'],
        width: 320,
        height: 120,
      }),
    })
  );
  tempDisplay.position.set(-0.42, 0.52, -0.215);
  group.add(tempDisplay);

  // Hot-air wand hovering gently over GPU rework zone
  const wand = new THREE.Group();
  wand.position.set(0.52, 0.88, -0.18);
  wand.rotation.set(0.35, 0, -0.45);
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.05, 0.62, 16), m.rubberBlack);
  const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.045, 0.26, 16), m.chromeSteel);
  nozzle.position.y = -0.42;
  const heatGlow = new THREE.Mesh(
    new THREE.SphereGeometry(0.045, 12, 12),
    new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.75 })
  );
  heatGlow.position.y = -0.56;
  wand.add(handle, nozzle, heatGlow);
  group.add(wand);

  // Data packet racing on SPI bus
  const spiBit = new THREE.Mesh(
    new THREE.SphereGeometry(0.03, 10, 10),
    new THREE.MeshBasicMaterial({ color: 0x34d399 })
  );
  group.add(spiBit);

  return {
    group,
    update: (elapsed) => {
      const t = (elapsed * 0.9) % 1;
      spiCurves[0].getPointAt(t, spiBit.position);
      wand.position.y = 0.88 + Math.sin(elapsed * 1.8) * 0.04;
      heatGlow.scale.setScalar(0.85 + Math.sin(elapsed * 6) * 0.25);
    },
  };
}

/* ============================================================================
 * 19. 3D REINFORCEMENT LEARNING / 2048 & SNAKE Q-VALUE MATRIX
 * ========================================================================== */
export function buildRlGridModel(m: StudioMaterials): ProceduralArtifact {
  const group = new THREE.Group();

  // Base 4x4 illuminated policy board
  const board = new THREE.Mesh(new RoundedBoxGeometry(1.92, 0.14, 1.92, 4, 0.04), m.anodizedDark);
  board.position.y = 0.22;
  board.castShadow = true;
  board.receiveShadow = true;
  group.add(board);

  const tiles: { mesh: THREE.Mesh; baseH: number; phase: number }[] = [];
  const palette = [0x1e293b, 0x0f766e, 0x10b981, 0x38bdf8, 0xd97706, 0xf59e0b];

  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const tier = (r + c) % palette.length;
      const baseH = 0.12 + tier * 0.13;
      const col = palette[tier];
      const tile = new THREE.Mesh(
        new RoundedBoxGeometry(0.36, baseH, 0.36, 3, 0.025),
        new THREE.MeshStandardMaterial({
          color: col,
          emissive: col,
          emissiveIntensity: tier >= 4 ? 0.55 : 0.22,
          roughness: 0.24,
          metalness: 0.45,
        })
      );
      tile.position.set(-0.63 + c * 0.42, 0.29 + baseH / 2, -0.63 + r * 0.42);
      tile.castShadow = true;
      group.add(tile);
      tiles.push({ mesh: tile, baseH, phase: r * 0.7 + c * 0.5 });
    }
  }

  // Orbiting RL Agent Orb evaluating highest Q-value tile
  const agent = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.14, 0),
    m.copperGlow
  );
  agent.position.set(0, 1.42, 0);
  group.add(agent);

  const policyRing = new THREE.Mesh(new THREE.TorusGeometry(0.74, 0.015, 10, 56), m.accentGlow);
  policyRing.rotation.x = Math.PI / 2;
  policyRing.position.y = 1.18;
  group.add(policyRing);

  return {
    group,
    update: (elapsed) => {
      tiles.forEach((tile) => {
        const s = 1 + Math.sin(elapsed * 2.1 + tile.phase) * 0.18;
        tile.mesh.scale.y = s;
        tile.mesh.position.y = 0.29 + (tile.baseH * s) / 2;
      });
      agent.position.x = Math.cos(elapsed * 1.1) * 0.58;
      agent.position.z = Math.sin(elapsed * 1.1) * 0.58;
      agent.position.y = 1.38 + Math.sin(elapsed * 2.6) * 0.08;
      agent.rotation.y = elapsed * 1.8;
      policyRing.rotation.z = elapsed * 0.4;
    },
  };
}

/* ============================================================================
 * 20. REAL-TIME API MARKET ARBITRAGE & SPREAD TERMINAL
 * ========================================================================== */
export function buildMarketTickerModel(m: StudioMaterials): ProceduralArtifact {
  const group = new THREE.Group();

  // Machined terminal plinth
  const base = new THREE.Mesh(new RoundedBoxGeometry(2.26, 0.14, 1.36, 4, 0.04), m.anodizedDark);
  base.position.y = 0.22;
  base.castShadow = true;
  base.receiveShadow = true;
  group.add(base);

  // Back glass reference grid plane
  const backdrop = new THREE.Mesh(new RoundedBoxGeometry(2.12, 1.24, 0.04, 3, 0.02), m.smokedGlass);
  backdrop.position.set(0, 0.9, -0.52);
  group.add(backdrop);

  // 10 Dynamic 3D Market Volume & Arbitrage Spread Bars
  const bars: { mesh: THREE.Mesh; baseH: number; phase: number }[] = [];
  const heights = [0.42, 0.68, 0.52, 0.94, 0.78, 1.12, 0.64, 1.22, 0.88, 1.06];
  heights.forEach((h, i) => {
    const bullish = i % 3 !== 2;
    const col = bullish ? 0x10b981 : 0xf59e0b;
    const bar = new THREE.Mesh(
      new RoundedBoxGeometry(0.14, h, 0.18, 2, 0.015),
      new THREE.MeshStandardMaterial({
        color: col,
        emissive: col,
        emissiveIntensity: 0.42,
        roughness: 0.22,
        metalness: 0.5,
      })
    );
    bar.position.set(-0.9 + i * 0.2, 0.29 + h / 2, 0.05);
    bar.castShadow = true;
    group.add(bar);
    bars.push({ mesh: bar, baseH: h, phase: i * 0.55 });
  });

  // Glowing moving-average trend line ribbon
  const trendPts = heights.map((h, i) => new THREE.Vector3(-0.9 + i * 0.2, 0.45 + h, 0.22));
  const trendCurve = new THREE.CatmullRomCurve3(trendPts);
  const trendTube = new THREE.Mesh(
    new THREE.TubeGeometry(trendCurve, 40, 0.018, 8, false),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
  );
  group.add(trendTube);

  const cursor = new THREE.Mesh(
    new THREE.SphereGeometry(0.05, 14, 14),
    m.copperGlow
  );
  group.add(cursor);

  return {
    group,
    update: (elapsed) => {
      bars.forEach((b) => {
        const s = 0.88 + Math.sin(elapsed * 2.2 + b.phase) * 0.16;
        b.mesh.scale.y = s;
        b.mesh.position.y = 0.29 + (b.baseH * s) / 2;
      });
      const t = (elapsed * 0.32) % 1;
      trendCurve.getPointAt(t, cursor.position);
    },
  };
}
