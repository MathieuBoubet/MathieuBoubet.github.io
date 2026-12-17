import * as THREE from 'three';
import {
  RoundedBoxGeometry,
  addQfpChip,
  addSmaConnector,
  addSmdPart,
  makeCable,
  makeHelixSpring,
  makeInstrumentScreenTexture,
  makeLabelTexture,
  type StudioMaterials,
} from '../core/proceduralKit';
import type { ProceduralArtifact } from './hardwareModels';

/* ============================================================================
 * 5. AQUASTAT ESP32 — Industrial IP67 DIN-Rail Cabinet + TL-136 4–20 mA Probe
 * ========================================================================== */
export function buildAquaStatCabinetModel(m: StudioMaterials): ProceduralArtifact {
  const group = new THREE.Group();

  // True Hollow 5-Wall Industrial IP67 Polycarbonate Enclosure (Open front revealing DIN-rail internals!)
  const cx = -0.22;
  const cy = 0.94;
  const w = 1.88;
  const h = 1.56;
  const d = 0.62;
  const t = 0.08;

  // Back wall
  const backWall = new THREE.Mesh(new RoundedBoxGeometry(w, h, t, 3, 0.02), m.enclosureGrey);
  backWall.position.set(cx, cy, -0.28);
  backWall.receiveShadow = true;
  group.add(backWall);

  // Dark inner mounting backplate
  const backplate = new THREE.Mesh(new THREE.BoxGeometry(w - 0.18, h - 0.18, 0.03), m.charcoalMatte);
  backplate.position.set(cx, cy, -0.22);
  backplate.receiveShadow = true;
  group.add(backplate);

  // Top & Bottom enclosure walls
  [cy + h / 2 - t / 2, cy - h / 2 + t / 2].forEach((wy) => {
    const wall = new THREE.Mesh(new RoundedBoxGeometry(w, t, d, 3, 0.02), m.enclosureGrey);
    wall.position.set(cx, wy, -0.28 + d / 2 - t / 2);
    wall.castShadow = true;
    wall.receiveShadow = true;
    group.add(wall);
  });

  // Left & Right enclosure walls
  [cx - w / 2 + t / 2, cx + w / 2 - t / 2].forEach((wx) => {
    const wall = new THREE.Mesh(new RoundedBoxGeometry(t, h, d, 3, 0.02), m.enclosureGrey);
    wall.position.set(wx, cy, -0.28 + d / 2 - t / 2);
    wall.castShadow = true;
    wall.receiveShadow = true;
    group.add(wall);
  });

  // Rubber IP67 perimeter door gasket frame (4 thin strips)
  const gZ = 0.275;
  const gTop = new THREE.Mesh(new THREE.BoxGeometry(w - 0.06, 0.035, 0.03), m.rubberBlack);
  gTop.position.set(cx, cy + h / 2 - 0.04, gZ);
  group.add(gTop);
  const gBot = gTop.clone();
  gBot.position.y = cy - h / 2 + 0.04;
  group.add(gBot);
  const gLeft = new THREE.Mesh(new THREE.BoxGeometry(0.035, h - 0.06, 0.03), m.rubberBlack);
  gLeft.position.set(cx - w / 2 + 0.04, cy, gZ);
  group.add(gLeft);
  const gRight = gLeft.clone();
  gRight.position.x = cx + w / 2 - 0.04;
  group.add(gRight);

  // Hinged Crystal-Clear Polycarbonate Inspection Door swung slightly open (-28°) on left hinge!
  const doorPivot = new THREE.Group();
  doorPivot.position.set(cx - w / 2 + 0.04, cy, gZ + 0.02);
  doorPivot.rotation.y = -0.42;
  group.add(doorPivot);

  const doorGlass = new THREE.Mesh(
    new RoundedBoxGeometry(w - 0.08, h - 0.08, 0.028, 2, 0.015),
    new THREE.MeshPhysicalMaterial({
      color: 0xdbeafe,
      transparent: true,
      opacity: 0.14,
      roughness: 0.05,
      metalness: 0.05,
    })
  );
  doorGlass.position.set((w - 0.08) / 2, 0, 0);
  doorPivot.add(doorGlass);

  const doorFrameEdges = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(w - 0.08, h - 0.08, 0.03)),
    new THREE.LineBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.65 })
  );
  doorFrameEdges.position.set((w - 0.08) / 2, 0, 0);
  doorPivot.add(doorFrameEdges);

  // Stainless latches on the swinging door edge
  [-0.38, 0.38].forEach((ly) => {
    const latch = new THREE.Mesh(new RoundedBoxGeometry(0.07, 0.18, 0.08, 2, 0.015), m.chromeSteel);
    latch.position.set(w - 0.09, ly, 0.02);
    doorPivot.add(latch);
  });

  // Top & Bottom Metallic 35mm DIN Rails mounted on backplate
  [1.28, 0.62].forEach((ry) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.11, 0.04), m.brushedAlu);
    rail.position.set(cx, ry, -0.18);
    group.add(rail);
  });

  // --- TOP DIN RAIL: 10A/30mA Differential Circuit Breaker + 24V DC PSU + 5V Relay ---
  const breaker = new THREE.Mesh(new RoundedBoxGeometry(0.4, 0.5, 0.3, 2, 0.02), m.ptfeWhite);
  breaker.position.set(-0.74, 1.28, -0.02);
  breaker.castShadow = true;
  group.add(breaker);
  const brkLabel = new THREE.Mesh(
    new THREE.PlaneGeometry(0.35, 0.44),
    new THREE.MeshBasicMaterial({
      map: makeLabelTexture({
        bg: '#F8FAFC',
        fg: '#0F172A',
        accent: '#0284C7',
        lines: ['C10 30mA', '230V AC', 'DIFF'],
        width: 200,
        height: 240,
      }),
    })
  );
  brkLabel.position.set(-0.74, 1.28, 0.135);
  group.add(brkLabel);
  const brkToggle = new THREE.Mesh(new RoundedBoxGeometry(0.15, 0.07, 0.1, 2, 0.01), m.anodizedDark);
  brkToggle.position.set(-0.74, 1.22, 0.17);
  brkToggle.rotation.x = -0.35;
  group.add(brkToggle);

  const psu = new THREE.Mesh(new RoundedBoxGeometry(0.48, 0.5, 0.32, 2, 0.02), m.anodizedDark);
  psu.position.set(-0.22, 1.28, -0.01);
  psu.castShadow = true;
  group.add(psu);
  const psuLabel = new THREE.Mesh(
    new THREE.PlaneGeometry(0.42, 0.44),
    new THREE.MeshBasicMaterial({
      map: makeLabelTexture({
        bg: '#161C24',
        fg: '#F8FAFC',
        accent: '#10B981',
        lines: ['24V DC', 'PSU 2.5A', 'DC OK'],
        width: 220,
        height: 240,
      }),
    })
  );
  psuLabel.position.set(-0.22, 1.28, 0.155);
  group.add(psuLabel);

  const relayPcb = new THREE.Mesh(new RoundedBoxGeometry(0.42, 0.44, 0.04, 2, 0.01), m.pcbBlue);
  relayPcb.position.set(0.3, 1.28, -0.11);
  group.add(relayPcb);
  const relayCube = new THREE.Mesh(
    new RoundedBoxGeometry(0.26, 0.22, 0.2, 2, 0.015),
    new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.28, metalness: 0.1 })
  );
  relayCube.position.set(0.3, 1.32, 0.01);
  relayCube.castShadow = true;
  group.add(relayCube);

  // --- BOTTOM DIN RAIL: Labeled ESP32-WROOM-32 DevKit + HW-685 4-20mA Converter ---
  const espPcb = new THREE.Mesh(new RoundedBoxGeometry(0.72, 0.4, 0.04, 2, 0.01), m.anodizedDark);
  espPcb.position.set(-0.56, 0.62, -0.1);
  group.add(espPcb);

  const espCan = new THREE.Mesh(new RoundedBoxGeometry(0.36, 0.3, 0.08, 2, 0.01), m.chromeSteel);
  espCan.position.set(-0.62, 0.62, -0.04);
  espCan.castShadow = true;
  group.add(espCan);
  const espTag = new THREE.Mesh(
    new THREE.PlaneGeometry(0.32, 0.24),
    new THREE.MeshBasicMaterial({
      map: makeLabelTexture({
        bg: '#CBD5E1',
        fg: '#0F172A',
        lines: ['ESP32', 'WROOM-32', 'WiFi/SPA'],
        width: 220,
        height: 180,
      }),
    })
  );
  espTag.position.set(-0.62, 0.62, 0.005);
  group.add(espTag);

  const espLedMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
  const espLed = new THREE.Mesh(new THREE.SphereGeometry(0.028, 12, 12), espLedMat);
  espLed.position.set(-0.3, 0.72, -0.05);
  group.add(espLed);

  // HW-685 4-20mA -> 0-3.3V Converter PCB with Twin Blue Precision Trimpots (ZERO / SPAN)
  const hwPcb = new THREE.Mesh(new RoundedBoxGeometry(0.6, 0.38, 0.04, 2, 0.01), m.pcbBlue);
  hwPcb.position.set(0.2, 0.62, -0.1);
  group.add(hwPcb);

  [-0.09, 0.13].forEach((px) => {
    const pot = new THREE.Mesh(
      new RoundedBoxGeometry(0.13, 0.13, 0.14, 2, 0.01),
      new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.32 })
    );
    pot.position.set(0.2 + px, 0.66, -0.01);
    group.add(pot);
    const screw = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.024, 12), m.enigGold);
    screw.rotation.x = Math.PI / 2;
    screw.position.set(0.2 + px, 0.66, 0.068);
    group.add(screw);
  });

  // Curved Color-Coded Internal Wiring Harness (clearly visible inside open cavity!)
  group.add(makeCable([[-0.74, 1.02, 0.04], [-0.48, 0.94, 0.08], [-0.22, 1.02, 0.05]], 0.024, 0x92400e));
  group.add(makeCable([[-0.14, 1.02, 0.05], [0.06, 0.92, 0.08], [0.2, 0.82, 0.0]], 0.022, 0xef4444));
  group.add(makeCable([[0.04, 0.62, 0.0], [-0.14, 0.52, 0.05], [-0.28, 0.62, -0.04]], 0.02, 0x10b981));
  group.add(makeCable([[-0.28, 0.78, -0.03], [0.04, 0.98, 0.06], [0.3, 1.06, 0.02]], 0.02, 0xf59e0b));

  // Subtle internal cabinet worklight so DIN components gleam crisply
  const cabLight = new THREE.PointLight(0xffffff, 1.4, 3.0);
  cabLight.position.set(cx, 1.05, 0.42);
  group.add(cabLight);

  // 4 Bottom IP68 Nylon Cable Glands (PG11)
  [-0.78, -0.4, -0.02, 0.36].forEach((gx) => {
    const gland = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.082, 0.16, 12), m.charcoalMatte);
    gland.position.set(gx, 0.12, 0.02);
    group.add(gland);
  });

  // Submersible Stainless-Steel Hydrostatic Probe TL-136 (4-20 mA) standing beside cabinet
  const probeGroup = new THREE.Group();
  probeGroup.position.set(1.16, 0.14, 0.18);
  group.add(probeGroup);

  const probeBody = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.72, 28), m.chromeSteel);
  probeBody.position.y = 0.42;
  probeBody.castShadow = true;
  probeGroup.add(probeBody);

  const probeTip = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.085, 0.16, 24), m.anodizedDark);
  probeTip.position.y = 0.06;
  probeGroup.add(probeTip);

  const probeCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.18, 20), m.brushedAlu);
  probeCollar.position.y = 0.86;
  probeGroup.add(probeCollar);

  // Subtle animated hydrostatic pressure ripple ring around probe base
  const waveRing = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.012, 10, 36), m.accentGlow);
  waveRing.rotation.x = Math.PI / 2;
  waveRing.position.y = 0.14;
  probeGroup.add(waveRing);

  // Armored waterproof 4-20mA probe cable looping cleanly into bottom gland
  group.add(
    makeCable(
      [
        [1.16, 1.08, 0.18],
        [1.12, 1.38, 0.02],
        [0.86, 0.56, -0.2],
        [0.36, 0.06, 0.02],
      ],
      0.026,
      0x111827
    )
  );

  return {
    group,
    update: (elapsed) => {
      espLedMat.color.setHex(Math.sin(elapsed * 4) > 0 ? 0x38bdf8 : 0x0c4a6e);
      const s = 0.9 + ((elapsed * 0.75) % 1) * 0.8;
      waveRing.scale.setScalar(s);
    },
  };
}

/* ============================================================================
 * 6. RADIOGONIOMÈTRE 144 MHz — Handheld HB9CV Rig + Surface GNU Radio + RTL-SDR
 * ========================================================================== */
export function buildHb9cvAntennaModel(m: StudioMaterials): ProceduralArtifact {
  const group = new THREE.Group();

  // Balanced Matte Carbon Rifle-Style Handle & Central Mast
  const stock = new THREE.Mesh(new RoundedBoxGeometry(0.14, 0.18, 1.25, 3, 0.03), m.anodizedDark);
  stock.position.set(0, 0.34, -0.2);
  stock.castShadow = true;
  group.add(stock);

  const grip = new THREE.Mesh(new RoundedBoxGeometry(0.13, 0.42, 0.18, 3, 0.03), m.rubberBlack);
  grip.position.set(0, 0.24, -0.58);
  grip.rotation.x = 0.22;
  group.add(grip);

  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.044, 0.76, 18), m.anodizedDark);
  mast.position.set(0, 0.74, 0.12);
  group.add(mast);

  // Main Tubular Aluminum Boom (26 cm phased spacing)
  const boom = new THREE.Mesh(new RoundedBoxGeometry(0.08, 0.08, 1.15, 2, 0.015), m.brushedAlu);
  boom.position.set(0, 1.12, 0.12);
  boom.castShadow = true;
  group.add(boom);

  // Twin Phased Aluminum Dipole Elements (Reflector rear 1.042m ratio + Driven front)
  const elements: [number, number][] = [
    [-0.36, 2.55],
    [0.6, 2.32],
  ];
  elements.forEach(([ez, len]) => {
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, len, 16), m.chromeSteel);
    tube.rotation.z = Math.PI / 2;
    tube.position.set(0, 1.12, ez);
    tube.castShadow = true;
    group.add(tube);

    // Clamping block with M4 hex bolts
    const clamp = new THREE.Mesh(new RoundedBoxGeometry(0.18, 0.13, 0.14, 2, 0.015), m.anodizedDark);
    clamp.position.set(0, 1.12, ez);
    group.add(clamp);

    // Black rubber end caps
    [-len / 2, len / 2].forEach((ex) => {
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.06, 12), m.rubberBlack);
      cap.rotation.z = Math.PI / 2;
      cap.position.set(ex, 1.12, ez);
      group.add(cap);
    });
  });

  // Copper Gamma-Match & Phasing Line Bars + PTFE Standoff Insulators
  const phaseBar = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.98, 12), m.copper);
  phaseBar.rotation.x = Math.PI / 2;
  phaseBar.position.set(0.22, 1.2, 0.12);
  group.add(phaseBar);

  [-0.36, 0.6].forEach((pz) => {
    const ins = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.1, 12), m.ptfeWhite);
    ins.position.set(0.22, 1.15, pz);
    group.add(ins);
  });

  // Angled 10" Surface Tablet displaying Live GNU Radio FFT Screen
  const tabletGroup = new THREE.Group();
  tabletGroup.position.set(0, 0.62, -0.46);
  tabletGroup.rotation.x = -0.58;
  group.add(tabletGroup);

  const tabChassis = new THREE.Mesh(new RoundedBoxGeometry(0.92, 0.62, 0.05, 3, 0.02), m.anodizedDark);
  tabChassis.castShadow = true;
  tabletGroup.add(tabChassis);

  const gnuScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.84, 0.52),
    new THREE.MeshBasicMaterial({ map: makeInstrumentScreenTexture('gnuradio') })
  );
  gnuScreen.position.z = 0.028;
  tabletGroup.add(gnuScreen);

  // Metallic Blue RTL-SDR Blog V4 Dongle mounted along stock + Curved RG-316 Coax
  const rtlsdr = new THREE.Mesh(
    new RoundedBoxGeometry(0.14, 0.08, 0.38, 2, 0.015),
    new THREE.MeshStandardMaterial({ color: 0x0369a1, roughness: 0.28, metalness: 0.82 })
  );
  rtlsdr.position.set(0.18, 0.4, 0.05);
  group.add(rtlsdr);
  addSmaConnector(group, 0.18, 0.4, 0.28, -Math.PI / 2, m);

  group.add(
    makeCable(
      [
        [0.18, 0.4, 0.56],
        [0.24, 0.72, 0.64],
        [0.14, 1.1, 0.6],
      ],
      0.018,
      0x1e293b
    )
  );

  // Refined Volumetric Multi-Ring Cardioid Radiation Pattern (Forward +Z)
  const lobeGroup = new THREE.Group();
  lobeGroup.position.set(0, 1.12, 0.92);
  group.add(lobeGroup);

  const lobeShellGeo = new THREE.SphereGeometry(0.68, 32, 24);
  lobeShellGeo.scale(0.85, 0.56, 1.25);
  const lobeShell = new THREE.Mesh(
    lobeShellGeo,
    new THREE.MeshPhysicalMaterial({
      color: 0xf59e0b,
      emissive: 0xd97706,
      emissiveIntensity: 0.25,
      transparent: true,
      opacity: 0.14,
      roughness: 0.2,
    })
  );
  lobeGroup.add(lobeShell);

  const lobeRing1 = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.012, 10, 48), m.copperGlow);
  lobeRing1.rotation.x = Math.PI / 2;
  lobeRing1.scale.set(0.92, 1.32, 1);
  lobeGroup.add(lobeRing1);

  const lobeRing2 = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.009, 10, 42), m.accentGlow);
  lobeRing2.rotation.y = Math.PI / 2;
  lobeRing2.scale.set(1.25, 0.82, 1);
  lobeGroup.add(lobeRing2);

  return {
    group,
    update: (elapsed) => {
      const breathe = 1 + Math.sin(elapsed * 2.1) * 0.04;
      lobeGroup.scale.setScalar(breathe);
    },
  };
}

/* ============================================================================
 * 7. SDR ICOM IC-705 & GRAVES 143.050 MHz — Faithful Transceiver + Meteor Arc
 * ========================================================================== */
export function buildSdrGravesModel(m: StudioMaterials): ProceduralArtifact {
  const group = new THREE.Group();

  // Authentic Icom IC-705 Compact Angled Matte-Black Aluminum Transceiver
  const body = new THREE.Mesh(new RoundedBoxGeometry(2.05, 0.94, 0.92, 4, 0.05), m.anodizedDark);
  body.position.set(0, 0.62, 0.05);
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  // Rubber side bumper rails
  [-1.02, 1.02].forEach((rx) => {
    const bumper = new THREE.Mesh(new RoundedBoxGeometry(0.08, 0.96, 0.96, 3, 0.03), m.rubberBlack);
    bumper.position.set(rx, 0.62, 0.05);
    group.add(bumper);
  });

  // Recessed High-Res Live GRAVES 143.050 MHz Waterfall Touchscreen
  const bezel = new THREE.Mesh(new RoundedBoxGeometry(1.16, 0.72, 0.06, 3, 0.02), m.rubberBlack);
  bezel.position.set(-0.34, 0.64, 0.5);
  group.add(bezel);

  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(1.06, 0.64),
    new THREE.MeshBasicMaterial({ map: makeInstrumentScreenTexture('ic705') })
  );
  screen.position.set(-0.34, 0.64, 0.534);
  group.add(screen);

  // Knurled Anodized Main VFO Tuning Dial with Chrome Rim & Finger Dimple
  const dialRing = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.25, 0.14, 36), m.charcoalMatte);
  dialRing.rotation.x = Math.PI / 2;
  dialRing.position.set(0.56, 0.52, 0.54);
  group.add(dialRing);

  const dialFace = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.16, 32), m.anodizedDark);
  dialFace.rotation.x = Math.PI / 2;
  dialFace.position.set(0.56, 0.52, 0.55);
  group.add(dialFace);

  const dialTrim = new THREE.Mesh(new THREE.TorusGeometry(0.225, 0.012, 10, 36), m.chromeSteel);
  dialTrim.position.set(0.56, 0.52, 0.61);
  group.add(dialTrim);

  // 3 Machined Auxiliary Rotary Knobs (AF/RF/MULTI)
  [0.36, 0.56, 0.76].forEach((kx) => {
    const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.072, 0.12, 20), m.chromeSteel);
    knob.rotation.x = Math.PI / 2;
    knob.position.set(kx, 0.9, 0.54);
    group.add(knob);
  });

  // Backlit Side Tactile Control Keys
  for (let i = 0; i < 4; i++) {
    const btn = new THREE.Mesh(
      new RoundedBoxGeometry(0.11, 0.055, 0.05, 2, 0.01),
      i === 0 ? m.accentGlow : m.charcoalMatte
    );
    btn.position.set(0.88, 0.76 - i * 0.12, 0.52);
    group.add(btn);
  }

  // Side BNC Connector + Telescopic Chrome VHF Antenna Whip
  addSmaConnector(group, 1.06, 0.8, -0.08, 0, m);
  const whip = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.024, 1.25, 14), m.chromeSteel);
  whip.position.set(1.26, 1.4, -0.08);
  group.add(whip);
  const whipTip = new THREE.Mesh(new THREE.SphereGeometry(0.028, 12, 12), m.enigGold);
  whipTip.position.set(1.26, 2.02, -0.08);
  group.add(whipTip);

  // Ionospheric GRAVES Meteor Echo Orbital Trajectory Arc + Glowing Meteoroid
  const arc = new THREE.Mesh(
    new THREE.TorusGeometry(1.38, 0.012, 10, 64, Math.PI * 0.78),
    m.copperGlow
  );
  arc.position.set(-0.08, 0.96, -0.28);
  arc.rotation.z = 0.34;
  group.add(arc);

  const meteor = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 16), m.accentGlow);
  group.add(meteor);

  const meteorTrail = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 14), m.clearGlass);
  group.add(meteorTrail);

  return {
    group,
    update: (elapsed) => {
      const a = 0.34 + ((elapsed * 0.72) % (Math.PI * 0.78));
      const mx = -0.08 + Math.cos(a) * 1.38;
      const my = 0.96 + Math.sin(a) * 1.38;
      meteor.position.set(mx, my, -0.28);
      meteorTrail.position.set(mx, my, -0.28);
    },
  };
}

/* ============================================================================
 * 8. STATION MÉTÉO STM32 / LORA — White NUCLEO + Gold-Mesh SCD30 CO₂ + RFM95
 * ========================================================================== */
export function buildLoRaStationModel(m: StudioMaterials): ProceduralArtifact {
  const group = new THREE.Group();

  // Matte Aluminum Carrier Baseplate
  const base = new THREE.Mesh(new RoundedBoxGeometry(2.38, 0.08, 1.56, 3, 0.025), m.anodizedDark);
  base.position.y = 0.18;
  base.castShadow = true;
  base.receiveShadow = true;
  group.add(base);

  // Authentic White STMicroelectronics NUCLEO-F042K6 Board
  const nucleo = new THREE.Mesh(new RoundedBoxGeometry(1.15, 0.055, 0.52, 2, 0.012), m.pcbWhite);
  nucleo.position.set(-0.48, 0.3, -0.34);
  nucleo.castShadow = true;
  group.add(nucleo);

  addQfpChip(group, {
    x: -0.36,
    y: 0.33,
    z: -0.34,
    size: 0.24,
    pinsPerSide: 6,
    labelLines: ['STM32', 'F042K6'],
    rotY: Math.PI / 4,
    m,
  });

  // Dual Nano Header Pin Rows
  [-0.55, -0.13].forEach((hz) => {
    for (let i = 0; i < 12; i++) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.14, 0.018), m.enigGold);
      p.position.set(-0.92 + i * 0.082, 0.36, hz);
      group.add(p);
    }
  });

  // Sensirion SCD30 NDIR Optical CO₂ Sensor (Signature Gold Perforated Optical Chamber!)
  const scdPcb = new THREE.Mesh(new RoundedBoxGeometry(0.72, 0.05, 0.56, 2, 0.012), m.pcbDarkGreen);
  scdPcb.position.set(-0.62, 0.3, 0.38);
  group.add(scdPcb);

  const scdChamber = new THREE.Mesh(new RoundedBoxGeometry(0.46, 0.18, 0.36, 3, 0.02), m.enigGold);
  scdChamber.position.set(-0.62, 0.41, 0.38);
  scdChamber.castShadow = true;
  group.add(scdChamber);

  const scdLabel = new THREE.Mesh(
    new THREE.PlaneGeometry(0.38, 0.26),
    new THREE.MeshBasicMaterial({
      map: makeLabelTexture({
        bg: '#D97706',
        fg: '#0B0F14',
        lines: ['SCD30', 'NDIR CO2', 'CRC-8'],
        width: 220,
        height: 150,
      }),
    })
  );
  scdLabel.rotation.x = -Math.PI / 2;
  scdLabel.position.set(-0.62, 0.504, 0.38);
  group.add(scdLabel);

  // Bosch BME280 Metallic Sensor Breakout
  const bmePcb = new THREE.Mesh(new RoundedBoxGeometry(0.36, 0.045, 0.36, 2, 0.01), m.pcbBlue);
  bmePcb.position.set(0.08, 0.3, 0.38);
  group.add(bmePcb);
  const bmeCan = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.05, 0.14), m.chromeSteel);
  bmeCan.position.set(0.08, 0.345, 0.38);
  group.add(bmeCan);

  // LoRa RFM95 / SX1276 434 MHz Transceiver Module + Brass Helical Spring Antenna
  const loraPcb = new THREE.Mesh(new RoundedBoxGeometry(0.76, 0.055, 0.96, 2, 0.015), m.pcbEmerald);
  loraPcb.position.set(0.68, 0.3, 0.02);
  group.add(loraPcb);

  const sxShield = new THREE.Mesh(new RoundedBoxGeometry(0.44, 0.11, 0.46, 2, 0.015), m.chromeSteel);
  sxShield.position.set(0.62, 0.38, 0.12);
  sxShield.castShadow = true;
  group.add(sxShield);
  const sxLabel = new THREE.Mesh(
    new THREE.PlaneGeometry(0.36, 0.36),
    new THREE.MeshBasicMaterial({
      map: makeLabelTexture({
        bg: '#CBD5E1',
        fg: '#0F172A',
        lines: ['RFM95', 'SX1276', '434 MHz'],
        width: 220,
        height: 220,
      }),
    })
  );
  sxLabel.rotation.x = -Math.PI / 2;
  sxLabel.position.set(0.62, 0.438, 0.12);
  group.add(sxLabel);

  // Coiled Brass 434 MHz Helical Antenna
  const helixAnt = makeHelixSpring(0.075, 0.65, 9, 0.016, m.enigGold);
  helixAnt.rotation.z = Math.PI / 2;
  helixAnt.position.set(0.84, 0.68, -0.32);
  group.add(helixAnt);

  // Animated 434 MHz Beacon Wave Rings
  const beaconRing = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.014, 10, 36), m.accentGlow);
  beaconRing.rotation.x = Math.PI / 2;
  beaconRing.position.set(0.84, 0.96, -0.32);
  group.add(beaconRing);

  // Curved I2C & SPI Jumper Wire Bundles
  group.add(makeCable([[-0.56, 0.34, -0.14], [-0.56, 0.46, 0.1], [-0.56, 0.34, 0.18]], 0.016, 0xf59e0b));
  group.add(makeCable([[-0.46, 0.34, -0.14], [-0.22, 0.46, 0.14], [0.06, 0.34, 0.24]], 0.016, 0x38bdf8));
  group.add(makeCable([[-0.04, 0.34, -0.26], [0.18, 0.48, -0.16], [0.36, 0.34, -0.06]], 0.016, 0x10b981));

  return {
    group,
    update: (elapsed) => {
      const p = (elapsed * 0.85) % 1;
      beaconRing.scale.setScalar(0.65 + p * 2.2);
      beaconRing.position.y = 0.88 + p * 0.45;
    },
  };
}

/* ============================================================================
 * 9. ROBOT SUMO AUTONOME — CNC Chassis, Brushed Steel Plow, KiCad Shield & HC-SR04
 * ========================================================================== */
export function buildSumoRobotModel(m: StudioMaterials): ProceduralArtifact {
  const group = new THREE.Group();

  // CNC-Milled Black Anodized Sumo Chassis
  const chassis = new THREE.Mesh(new RoundedBoxGeometry(1.56, 0.42, 1.42, 4, 0.05), m.anodizedDark);
  chassis.position.set(0, 0.42, -0.12);
  chassis.castShadow = true;
  chassis.receiveShadow = true;
  group.add(chassis);

  // Chamfered Brushed Stainless Steel Front Attack Plow Blade + Countersunk Bolts
  const plow = new THREE.Mesh(new RoundedBoxGeometry(1.68, 0.065, 0.72, 3, 0.015), m.chromeSteel);
  plow.rotation.x = 0.48;
  plow.position.set(0, 0.29, 0.84);
  plow.castShadow = true;
  group.add(plow);

  [-0.55, 0, 0.55].forEach((bx) => {
    const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.04, 6), m.anodizedDark);
    bolt.position.set(bx, 0.44, 0.62);
    bolt.rotation.x = 0.48;
    group.add(bolt);
  });

  // Twin High-Grip Ribbed Rubber Wheels + Anodized Copper Aluminum Hubs
  [-0.92, 0.92].forEach((wx) => {
    const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.28, 32), m.rubberBlack);
    tire.rotation.z = Math.PI / 2;
    tire.position.set(wx, 0.38, -0.16);
    tire.castShadow = true;
    group.add(tire);

    const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.3, 24), m.brushedAlu);
    rim.rotation.z = Math.PI / 2;
    rim.position.set(wx, 0.38, -0.16);
    group.add(rim);

    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.32, 6), m.copper);
    hub.rotation.z = Math.PI / 2;
    hub.position.set(wx, 0.38, -0.16);
    group.add(hub);
  });

  // Mounted Custom KiCad Control Shield (ATmega328P + Finned H-Bridge Heatsink)
  const shield = new THREE.Mesh(new RoundedBoxGeometry(1.24, 0.055, 1.06, 2, 0.015), m.pcbEmerald);
  shield.position.set(0, 0.69, -0.14);
  shield.castShadow = true;
  group.add(shield);

  addQfpChip(group, {
    x: -0.22,
    y: 0.72,
    z: -0.12,
    size: 0.34,
    pinsPerSide: 7,
    labelLines: ['ATMEGA', '328P'],
    m,
  });

  // Finned H-Bridge Motor Driver Heatsink
  for (let f = 0; f < 5; f++) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.24, 0.38), m.brushedAlu);
    fin.position.set(0.26 + f * 0.06, 0.84, -0.24);
    group.add(fin);
  }

  // Yellow XT60 Battery Connector + Power Leads
  const xt60 = new THREE.Mesh(
    new RoundedBoxGeometry(0.22, 0.12, 0.16, 2, 0.02),
    new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.35 })
  );
  xt60.position.set(-0.36, 0.76, -0.52);
  group.add(xt60);
  group.add(makeCable([[-0.36, 0.78, -0.44], [-0.1, 0.9, -0.42], [0.22, 0.8, -0.36]], 0.022, 0xef4444));

  // Front HC-SR04 Ultrasonic Module (Blue PCB + Twin Chrome Acoustic Mesh Cylinders)
  const usPcb = new THREE.Mesh(new RoundedBoxGeometry(0.84, 0.34, 0.04, 2, 0.01), m.pcbBlue);
  usPcb.position.set(0, 0.84, 0.42);
  group.add(usPcb);

  [-0.24, 0.24].forEach((ex) => {
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.135, 0.16, 24), m.chromeSteel);
    cyl.rotation.x = Math.PI / 2;
    cyl.position.set(ex, 0.84, 0.51);
    cyl.castShadow = true;
    group.add(cyl);
    const meshCore = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.17, 20), m.anodizedDark);
    meshCore.rotation.x = Math.PI / 2;
    meshCore.position.set(ex, 0.84, 0.512);
    group.add(meshCore);
  });

  // Animated Ultrasonic Sonar Pulse Ring
  const sonar = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.014, 10, 36), m.accentGlow);
  sonar.position.set(0, 0.84, 0.68);
  group.add(sonar);

  // SMD capacitors on shield
  addSmdPart(group, 0.32, 0.735, 0.16, m.ceramicCap, m.chromeSteel, 1.3);
  addSmdPart(group, 0.14, 0.735, 0.16, m.ceramicCap, m.chromeSteel, 1.3);

  return {
    group,
    update: (elapsed) => {
      const p = (elapsed * 0.95) % 1;
      sonar.position.z = 0.62 + p * 0.88;
      sonar.scale.setScalar(0.65 + p * 1.45);
    },
  };
}
