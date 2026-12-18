import * as THREE from 'three';
import {
  RoundedBoxGeometry,
  addQfpChip,
  addSmdPart,
  makeCable,
  makeHelixSpring,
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

  // Hinged Crystal-Clear Polycarbonate Inspection Door swung open (-44°) on left hinge so DIN internals stay unobstructed!
  const doorPivot = new THREE.Group();
  doorPivot.position.set(cx - w / 2 + 0.04, cy, gZ + 0.02);
  doorPivot.rotation.y = -0.76;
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

  // --- TOP DIN RAIL: Q1 Diff 10A/30mA + PSU1 24V DC + F1 1A Fuse + PSU2 5V DC + 5V Relay ---
  const breaker = new THREE.Mesh(new RoundedBoxGeometry(0.34, 0.5, 0.3, 2, 0.02), m.ptfeWhite);
  breaker.position.set(-0.78, 1.28, -0.02);
  breaker.castShadow = true;
  group.add(breaker);
  const brkLabel = new THREE.Mesh(
    new THREE.PlaneGeometry(0.3, 0.44),
    new THREE.MeshBasicMaterial({
      map: makeLabelTexture({
        bg: '#F8FAFC',
        fg: '#0F172A',
        accent: '#0284C7',
        lines: ['Q1 C10', '30mA', '230V AC'],
        width: 200,
        height: 240,
      }),
    })
  );
  brkLabel.position.set(-0.78, 1.28, 0.135);
  group.add(brkLabel);
  const brkToggle = new THREE.Mesh(new RoundedBoxGeometry(0.14, 0.065, 0.1, 2, 0.01), m.anodizedDark);
  brkToggle.position.set(-0.78, 1.21, 0.17);
  brkToggle.rotation.x = -0.35;
  group.add(brkToggle);

  // PSU1: 24V DC / 1-2A Industrial DIN Supply
  const psu = new THREE.Mesh(new RoundedBoxGeometry(0.36, 0.5, 0.32, 2, 0.02), m.anodizedDark);
  psu.position.set(-0.38, 1.28, -0.01);
  psu.castShadow = true;
  group.add(psu);
  const psuLabel = new THREE.Mesh(
    new THREE.PlaneGeometry(0.32, 0.44),
    new THREE.MeshBasicMaterial({
      map: makeLabelTexture({
        bg: '#161C24',
        fg: '#F8FAFC',
        accent: '#10B981',
        lines: ['PSU1', '24V DC', '1-2A'],
        width: 200,
        height: 240,
      }),
    })
  );
  psuLabel.position.set(-0.38, 1.28, 0.155);
  group.add(psuLabel);

  // F1: Compact DIN 1A Fast Fuse Holder protecting 24V loop
  const fuseHolder = new THREE.Mesh(new RoundedBoxGeometry(0.14, 0.46, 0.28, 2, 0.015), m.charcoalMatte);
  fuseHolder.position.set(-0.1, 1.28, -0.02);
  fuseHolder.castShadow = true;
  group.add(fuseHolder);
  const fuseTab = new THREE.Mesh(
    new RoundedBoxGeometry(0.1, 0.18, 0.08, 2, 0.01),
    new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.4 })
  );
  fuseTab.position.set(-0.1, 1.32, 0.13);
  group.add(fuseTab);

  // PSU2: Dedicated 5V DC / 1-2A Supply for ESP32 & Relay Coil
  const psu5v = new THREE.Mesh(new RoundedBoxGeometry(0.28, 0.48, 0.3, 2, 0.02), m.anodizedDark);
  psu5v.position.set(0.14, 1.28, -0.02);
  psu5v.castShadow = true;
  group.add(psu5v);
  const psu5Label = new THREE.Mesh(
    new THREE.PlaneGeometry(0.24, 0.42),
    new THREE.MeshBasicMaterial({
      map: makeLabelTexture({
        bg: '#161C24',
        fg: '#F8FAFC',
        accent: '#38BDF8',
        lines: ['PSU2', '5V DC', '1-2A'],
        width: 180,
        height: 240,
      }),
    })
  );
  psu5Label.position.set(0.14, 1.28, 0.135);
  group.add(psu5Label);

  // 5V Optocoupled Relay Module switching 230V AC Solenoid Valve (COM -> NO)
  const relayPcb = new THREE.Mesh(new RoundedBoxGeometry(0.32, 0.44, 0.04, 2, 0.01), m.pcbBlue);
  relayPcb.position.set(0.46, 1.28, -0.11);
  group.add(relayPcb);
  const relayCube = new THREE.Mesh(
    new RoundedBoxGeometry(0.22, 0.22, 0.2, 2, 0.015),
    new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.28, metalness: 0.1 })
  );
  relayCube.position.set(0.46, 1.32, 0.01);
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
        bg: '#1E293B',
        fg: '#F8FAFC',
        accent: '#38BDF8',
        lines: ['ESP32', 'WROOM-32', 'WiFi/SPA'],
        width: 220,
        height: 180,
      }),
    })
  );
  espTag.position.set(-0.62, 0.62, 0.005);
  group.add(espTag);

  const espLedMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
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

  // Curved Color-Coded Internal Wiring Harness matching real electrical topology!
  group.add(makeCable([[-0.78, 1.02, 0.04], [-0.58, 0.94, 0.08], [-0.38, 1.02, 0.05]], 0.022, 0x92400e)); // 230V L -> PSU1
  group.add(makeCable([[-0.22, 1.02, 0.05], [-0.1, 0.96, 0.07], [0.2, 0.82, 0.0]], 0.02, 0xef4444)); // 24V + -> F1 -> HW-685
  group.add(makeCable([[0.04, 0.62, 0.0], [-0.14, 0.52, 0.05], [-0.28, 0.62, -0.04]], 0.02, 0x10b981)); // HW-685 VOUT -> GPIO 34
  group.add(makeCable([[-0.28, 0.78, -0.03], [0.1, 0.96, 0.06], [0.46, 1.06, 0.02]], 0.02, 0xf59e0b)); // GPIO 25 -> Relay IN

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
      espLedMat.color.setHex(Math.sin(elapsed * 4) > 0 ? 0xf8fafc : 0x334155);
      const s = 0.9 + ((elapsed * 0.75) % 1) * 0.8;
      waveRing.scale.setScalar(s);
    },
  };
}

/* ============================================================================
 * 6. RADIOGONIOMÈTRE 144 MHz — Photo-Faithful HB9CV (T-Slot Boom, Tape Measure
 *    Elements, Cross-Phasing Copper Wire, Front Matching PCB & Orange Tablet Mount)
 * ========================================================================== */
function makeTapeMeasureTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 128;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#EAB308';
  ctx.fillRect(0, 0, c.width, c.height);

  // Subtle metallic highlight stripe down center
  const grad = ctx.createLinearGradient(0, 0, 0, c.height);
  grad.addColorStop(0, 'rgba(255,255,255,0.22)');
  grad.addColorStop(0.5, 'rgba(255,255,255,0.0)');
  grad.addColorStop(1, 'rgba(0,0,0,0.16)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, c.width, c.height);

  // Ruler graduation ticks & centimeter numbers
  ctx.fillStyle = '#111827';
  ctx.font = 'bold 28px monospace';
  for (let x = 0; x < c.width; x += 8) {
    const cm = x % 40 === 0;
    const half = x % 20 === 0;
    const h = cm ? 36 : half ? 24 : 14;
    ctx.fillRect(x, 0, cm ? 3 : 1.5, h);
    ctx.fillRect(x, c.height - h, cm ? 3 : 1.5, h);
    if (cm && x > 0) {
      const num = Math.round(x / 40);
      ctx.fillStyle = num % 10 === 0 ? '#DC2626' : '#111827';
      ctx.fillText(String(num), x + 5, 74);
      ctx.fillStyle = '#111827';
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}

export function buildHb9cvAntennaModel(m: StudioMaterials): ProceduralArtifact {
  const root = new THREE.Group();
  const group = new THREE.Group();
  // Default 3/4 hero presentation angle showcasing full boom length, both yellow tape elements, copper phasing wire & tablet!
  group.rotation.y = 0.54;
  root.add(group);

  // Continuous Horizontal 20x20mm Extruded Aluminum T-Slot Boom (exact real geometry!)
  // Runs from front matching PCB (z = +1.06) through front driven element (z = +0.86),
  // rear reflector element (z = -0.06), straight back into the Surface tablet tray (z = -0.92).
  const boomY = 0.86;
  const boomLen = 2.04;
  const boomZCenter = 0.04;

  const boomCore = new THREE.Mesh(
    new RoundedBoxGeometry(0.095, 0.095, boomLen, 2, 0.01),
    m.brushedAlu
  );
  boomCore.position.set(0, boomY, boomZCenter);
  boomCore.castShadow = true;
  boomCore.receiveShadow = true;
  group.add(boomCore);

  // Dark longitudinal T-slot grooves along all 4 sides of the extruded aluminum boom
  const slotMat = m.anodizedDark;
  const sideSlotGeo = new THREE.BoxGeometry(0.102, 0.024, boomLen - 0.02);
  const topSlotGeo = new THREE.BoxGeometry(0.024, 0.102, boomLen - 0.02);
  const sideSlot = new THREE.Mesh(sideSlotGeo, slotMat);
  sideSlot.position.set(0, boomY, boomZCenter);
  group.add(sideSlot);
  const topSlot = new THREE.Mesh(topSlotGeo, slotMat);
  topSlot.position.set(0, boomY, boomZCenter);
  group.add(topSlot);

  // Vertical Aluminum T-Slot Handle / Stand Post descending cleanly below front of tablet plate
  const handlePost = new THREE.Mesh(
    new RoundedBoxGeometry(0.09, 0.72, 0.09, 2, 0.01),
    m.brushedAlu
  );
  handlePost.position.set(0, 0.48, -0.52);
  handlePost.castShadow = true;
  group.add(handlePost);
  const postSlot = new THREE.Mesh(new THREE.BoxGeometry(0.096, 0.7, 0.022), slotMat);
  postSlot.position.set(0, 0.48, -0.52);
  group.add(postSlot);

  // Corner L-gusset joining vertical post to horizontal boom
  const gusset = new THREE.Mesh(new RoundedBoxGeometry(0.11, 0.14, 0.18, 2, 0.015), m.charcoalMatte);
  gusset.position.set(0, 0.78, -0.52);
  group.add(gusset);

  // --- TWO YELLOW STEEL TAPE-MEASURE RADIATING ELEMENTS (HB9CV Phased Dipole Pair) ---
  const tapeTex = makeTapeMeasureTexture();
  const tapeMat = new THREE.MeshStandardMaterial({
    map: tapeTex,
    roughness: 0.34,
    metalness: 0.42,
  });

  // Front driven element (shorter, z = +0.86) & Rear reflector element (longer, z = -0.06)
  const elemSpecs: [number, number][] = [
    [0.86, 2.32],
    [-0.06, 2.66],
  ];
  elemSpecs.forEach(([ez, len]) => {
    const blade = new THREE.Mesh(new THREE.BoxGeometry(len, 0.014, 0.092), tapeMat);
    blade.position.set(0, boomY + 0.058, ez);
    blade.castShadow = true;
    group.add(blade);

    // Bolted aluminum mounting clamp strap + twin M4 hex nuts atop the blade
    const strap = new THREE.Mesh(new RoundedBoxGeometry(0.16, 0.028, 0.12, 2, 0.005), m.chromeSteel);
    strap.position.set(0, boomY + 0.072, ez);
    group.add(strap);
    [-0.05, 0.05].forEach((nx) => {
      const nut = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.024, 6), m.chromeSteel);
      nut.position.set(nx, boomY + 0.092, ez);
      group.add(nut);
    });

    // Black protective end-caps on tape-measure tips
    [-len / 2, len / 2].forEach((ex) => {
      const cap = new THREE.Mesh(new RoundedBoxGeometry(0.05, 0.024, 0.098, 2, 0.006), m.rubberBlack);
      cap.position.set(ex, boomY + 0.058, ez);
      group.add(cap);
    });
  });

  // --- SIGNATURE HB9CV CROSS-PHASED RIGID COPPER WIRE (Gamma/Phasing Line) ---
  // Bolts on left side of front element (-0.28, z=+0.86) -> rises & crosses over boom -> bolts on right side of rear element (+0.28, z=-0.06)
  group.add(
    makeCable(
      [
        [-0.26, boomY + 0.07, 0.86],
        [-0.26, boomY + 0.17, 0.86],
        [-0.12, boomY + 0.16, 0.45],
        [0.14, boomY + 0.16, 0.16],
        [0.26, boomY + 0.17, -0.06],
        [0.26, boomY + 0.07, -0.06],
      ],
      0.016,
      0xd97706
    )
  );
  // Second phasing bridge stub at the front matching feed point
  group.add(
    makeCable(
      [
        [0.02, boomY + 0.08, 1.04],
        [0.18, boomY + 0.14, 0.94],
        [0.24, boomY + 0.07, 0.86],
      ],
      0.014,
      0xd97706
    )
  );
  // Solder/bolt terminals where copper wire meets the yellow tape blades
  [[-0.26, 0.86], [0.24, 0.86], [0.26, -0.06]].forEach(([bx, bz]) => {
    const lug = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.03, 10), m.chromeSteel);
    lug.position.set(bx, boomY + 0.075, bz);
    group.add(lug);
  });

  // --- FRONT VERTICAL GREEN RF MATCHING PCB + SIDE-MOUNTED GOLD SMA FEED (Faithful to radiogonio-hw1.webp!) ---
  const matchPcb = new THREE.Mesh(new RoundedBoxGeometry(0.26, 0.22, 0.03, 2, 0.008), m.pcbEmerald);
  matchPcb.position.set(0, boomY + 0.01, 1.07);
  matchPcb.castShadow = true;
  group.add(matchPcb);

  // Clean front matching SMD L/C pads (zero dangling front connectors!)
  const matchCap = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.026, 0.018), m.enigGold);
  matchCap.position.set(-0.04, boomY + 0.03, 1.088);
  group.add(matchCap);
  const matchInd = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.026, 0.018), m.copper);
  matchInd.position.set(0.045, boomY + 0.03, 1.088);
  group.add(matchInd);

  // Single Realistic Side/Bottom-Edge Gold SMA Connector mounted on the RIGHT flank of the PCB,
  // with the black coax feedline plugged STRAIGHT into it and tied under the boom!
  const smaBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.085, 12), m.enigGold);
  smaBarrel.rotation.z = Math.PI / 2;
  smaBarrel.position.set(0.155, boomY - 0.055, 1.06);
  group.add(smaBarrel);
  const smaNut = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.03, 6), m.enigGold);
  smaNut.rotation.z = Math.PI / 2;
  smaNut.position.set(0.185, boomY - 0.055, 1.06);
  group.add(smaNut);

  // Coaxial cable + white zip-tie collar running directly from side SMA connector along underside of boom to RTL-SDR
  const zipTie = new THREE.Mesh(new THREE.TorusGeometry(0.078, 0.01, 8, 20), m.ptfeWhite);
  zipTie.position.set(0, boomY, 0.68);
  group.add(zipTie);

  // Metallic Blue RTL-SDR Dongle clipped beneath the boom + Coax Feedline plugged into side SMA!
  const rtlsdr = new THREE.Mesh(
    new RoundedBoxGeometry(0.12, 0.07, 0.34, 2, 0.015),
    new THREE.MeshStandardMaterial({ color: 0x0369a1, roughness: 0.28, metalness: 0.82 })
  );
  rtlsdr.position.set(0.09, boomY - 0.08, -0.34);
  group.add(rtlsdr);

  group.add(
    makeCable(
      [
        [0.195, boomY - 0.055, 1.06],
        [0.24, boomY - 0.085, 0.94],
        [0.14, boomY - 0.095, 0.68],
        [0.11, boomY - 0.085, 0.2],
        [0.09, boomY - 0.08, -0.18],
      ],
      0.016,
      0x1e293b
    )
  );

  // --- REAR SURFACE 10" TABLET ON MDF TRAY WITH 4 BRIGHT ORANGE 3D-PRINTED CORNER CLIPS ---
  const trayGroup = new THREE.Group();
  trayGroup.position.set(0, boomY + 0.06, -0.82);
  trayGroup.rotation.x = 0.22;
  group.add(trayGroup);

  // MDF laser-cut wooden tray plate
  const mdfPlate = new THREE.Mesh(
    new RoundedBoxGeometry(0.92, 0.036, 0.68, 2, 0.01),
    new THREE.MeshStandardMaterial({ color: 0x9a7144, roughness: 0.72, metalness: 0.04 })
  );
  mdfPlate.castShadow = true;
  trayGroup.add(mdfPlate);

  // Surface 10" Aluminum-bezel Tablet resting flat on tray
  const tabBody = new THREE.Mesh(new RoundedBoxGeometry(0.86, 0.042, 0.62, 3, 0.015), m.anodizedDark);
  tabBody.position.y = 0.04;
  tabBody.castShadow = true;
  trayGroup.add(tabBody);

  // Live Animated GNU Radio 144 MHz FFT & Waterfall Touchscreen on the Surface Tablet!
  const gnuCanvas = document.createElement('canvas');
  gnuCanvas.width = 320;
  gnuCanvas.height = 200;
  const gCtx = gnuCanvas.getContext('2d')!;
  gCtx.fillStyle = '#070E17';
  gCtx.fillRect(0, 0, 320, 200);
  const gnuTex = new THREE.CanvasTexture(gnuCanvas);
  gnuTex.colorSpace = THREE.SRGBColorSpace;

  const gnuScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.78, 0.54),
    new THREE.MeshBasicMaterial({ map: gnuTex })
  );
  gnuScreen.rotation.x = -Math.PI / 2;
  gnuScreen.position.y = 0.064;
  trayGroup.add(gnuScreen);

  // 4 Iconic Orange 3D-Printed PLA Corner Retention Brackets!
  const orangePla = new THREE.MeshStandardMaterial({
    color: 0xea580c,
    roughness: 0.42,
    metalness: 0.05,
  });
  [
    [-0.43, -0.31],
    [0.43, -0.31],
    [-0.43, 0.31],
    [0.43, 0.31],
  ].forEach(([cx, cz]) => {
    const clip = new THREE.Mesh(new RoundedBoxGeometry(0.11, 0.095, 0.11, 2, 0.015), orangePla);
    clip.position.set(cx, 0.045, cz);
    trayGroup.add(clip);
  });

  // --- REAL ANIMATED DIRECTIONAL 144 MHz RF WAVEFRONT SWEEP (+Z MAIN LOBE) ---
  // 4 Expanding Curved E-Field Wavefront Arcs propagating smoothly forward from the front driven element!
  const waveArcs: { hArc: THREE.Mesh; vArc: THREE.Mesh; mat: THREE.MeshBasicMaterial }[] = [];
  for (let i = 0; i < 4; i++) {
    const mat = new THREE.MeshBasicMaterial({
      color: i % 2 === 0 ? 0xf59e0b : 0x34d399,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
    });
    // Horizontal azimuth wavefront arc curving forward in +Z
    const hArc = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.011, 8, 36, Math.PI * 0.68), mat);
    hArc.rotation.x = Math.PI / 2;
    hArc.rotation.z = Math.PI * 0.16;
    hArc.position.set(0, boomY + 0.05, 0.96);
    group.add(hArc);

    // Subtle orthogonal E-plane elevation wavefront arc
    const vArc = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.008, 8, 28, Math.PI * 0.56), mat);
    vArc.rotation.y = Math.PI / 2;
    vArc.rotation.z = -Math.PI * 0.28;
    vArc.position.set(0, boomY + 0.05, 0.96);
    group.add(vArc);

    waveArcs.push({ hArc, vArc, mat });
  }

  // Subtle translucent cardioid main-lobe outline showing HB9CV front-to-back directivity
  const lobePts: THREE.Vector3[] = [];
  for (let a = 0; a <= 48; a++) {
    const theta = (a / 48) * Math.PI * 2;
    const r = 0.22 + 0.66 * Math.pow((1 + Math.cos(theta)) / 2, 1.3);
    lobePts.push(new THREE.Vector3(Math.sin(theta) * r * 0.72, boomY + 0.05, 0.86 + Math.cos(theta) * r));
  }
  const lobeOutline = new THREE.LineLoop(
    new THREE.BufferGeometry().setFromPoints(lobePts),
    new THREE.LineBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.35 })
  );
  group.add(lobeOutline);

  let lastGnuDraw = -1;

  return {
    group: root,
    update: (elapsed) => {
      // Smooth continuous forward-propagating 144 MHz electromagnetic wavefronts!
      waveArcs.forEach((w, idx) => {
        const phase = (elapsed * 0.58 + idx / waveArcs.length) % 1;
        const scale = 0.42 + phase * 1.45;
        const zOff = 0.96 + phase * 0.62;
        w.hArc.position.z = zOff;
        w.vArc.position.z = zOff;
        w.hArc.scale.setScalar(scale);
        w.vArc.scale.setScalar(scale * 0.85);
        // Fade cleanly in near driven element and smoothly out at far field
        w.mat.opacity = Math.sin(phase * Math.PI) * 0.72;
      });

      // Live ~15 Hz GNU Radio FFT Frequency Sweep update on Surface tablet
      if (elapsed - lastGnuDraw > 0.07) {
        lastGnuDraw = elapsed;
        gCtx.fillStyle = '#070E17';
        gCtx.fillRect(0, 0, 320, 118);

        // Grid
        gCtx.strokeStyle = 'rgba(56,189,248,0.16)';
        gCtx.lineWidth = 1;
        for (let gx = 0; gx <= 320; gx += 40) {
          gCtx.beginPath();
          gCtx.moveTo(gx, 22);
          gCtx.lineTo(gx, 118);
          gCtx.stroke();
        }
        // Header
        gCtx.fillStyle = '#F59E0B';
        gCtx.font = 'bold 12px monospace';
        gCtx.fillText('143.800 MHz · HB9CV FFT', 10, 15);

        // Live FFT trace + moving sweep cursor + 144 MHz beacon peak
        const sweepX = ((elapsed * 95) % 300) + 10;
        gCtx.strokeStyle = '#34D399';
        gCtx.lineWidth = 2;
        gCtx.beginPath();
        for (let x = 0; x <= 320; x += 4) {
          const dist = Math.abs(x - 168);
          const peak = Math.exp(-(dist * dist) / 90) * (62 + Math.sin(elapsed * 5) * 6);
          const noise = Math.sin(x * 0.7 + elapsed * 14) * 4 + Math.cos(x * 0.35 - elapsed * 9) * 3;
          const y = 104 - peak - noise;
          if (x === 0) gCtx.moveTo(x, y);
          else gCtx.lineTo(x, y);
        }
        gCtx.stroke();

        // Subtle sweeping frequency marker bar
        gCtx.strokeStyle = 'rgba(245, 158, 11, 0.55)';
        gCtx.lineWidth = 1.5;
        gCtx.beginPath();
        gCtx.moveTo(sweepX, 22);
        gCtx.lineTo(sweepX, 118);
        gCtx.stroke();

        // Scroll lower waterfall down by 3px and paint fresh RF row
        gCtx.drawImage(gnuCanvas, 0, 120, 320, 77, 0, 123, 320, 77);
        for (let x = 0; x < 320; x += 4) {
          const dist = Math.abs(x - 168);
          const p = Math.exp(-(dist * dist) / 85);
          gCtx.fillStyle = p > 0.55 ? '#F59E0B' : p > 0.2 ? '#10B981' : '#0D2138';
          gCtx.fillRect(x, 120, 4, 3);
        }
        gnuTex.needsUpdate = true;
      }
    },
  };
}

/* ============================================================================
 * 7. SDR ICOM IC-705 & GRAVES 143.050 MHz — Live Frequency Sweep Waterfall + Echoes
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

  // Recessed High-Res LIVE Animated GRAVES 143.050 MHz Spectrum Sweep & Waterfall Touchscreen!
  const bezel = new THREE.Mesh(new RoundedBoxGeometry(1.16, 0.72, 0.06, 3, 0.02), m.rubberBlack);
  bezel.position.set(-0.34, 0.64, 0.5);
  group.add(bezel);

  const sdrCanvas = document.createElement('canvas');
  sdrCanvas.width = 360;
  sdrCanvas.height = 220;
  const sCtx = sdrCanvas.getContext('2d')!;
  sCtx.fillStyle = '#060C16';
  sCtx.fillRect(0, 0, 360, 220);
  const sdrTex = new THREE.CanvasTexture(sdrCanvas);
  sdrTex.colorSpace = THREE.SRGBColorSpace;

  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(1.06, 0.64),
    new THREE.MeshBasicMaterial({ map: sdrTex })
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

  // --- AUTHENTIC IC-705 SIDE BNC JACK + 90° CHROME BNC ELBOW + TELESCOPIC VHF WHIP ---
  // 1. Chassis bulkhead BNC female socket seated flush on right flank of IC-705
  const bncBase = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.06, 0.055, 18), m.chromeSteel);
  bncBase.rotation.z = Math.PI / 2;
  bncBase.position.set(1.075, 0.8, -0.08);
  group.add(bncBase);

  // 2. Knurled BNC male locking collar + 90° Right-Angle Elbow turning smoothly upward!
  const bncCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.09, 18), m.brushedAlu);
  bncCollar.rotation.z = Math.PI / 2;
  bncCollar.position.set(1.145, 0.8, -0.08);
  group.add(bncCollar);

  const bncElbowCorner = new THREE.Mesh(new THREE.SphereGeometry(0.054, 16, 16), m.chromeSteel);
  bncElbowCorner.position.set(1.22, 0.8, -0.08);
  group.add(bncElbowCorner);

  const bncUpNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.05, 0.12, 16), m.chromeSteel);
  bncUpNeck.position.set(1.22, 0.86, -0.08);
  group.add(bncUpNeck);

  // 3. Black VHF Impedance-Matching Loading Base Coil + Stepped Telescopic Chrome Whip straight on axis!
  const whipBase = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.052, 0.18, 18), m.rubberBlack);
  whipBase.position.set(1.22, 1.0, -0.08);
  group.add(whipBase);

  const whipLower = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.028, 0.44, 14), m.chromeSteel);
  whipLower.position.set(1.22, 1.3, -0.08);
  group.add(whipLower);

  const whipUpper = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.019, 0.54, 12), m.chromeSteel);
  whipUpper.position.set(1.22, 1.76, -0.08);
  group.add(whipUpper);

  const whipTip = new THREE.Mesh(new THREE.SphereGeometry(0.026, 12, 12), m.enigGold);
  whipTip.position.set(1.22, 2.04, -0.08);
  group.add(whipTip);

  // --- IMPROVED 3D RF FREQUENCY SWEEP RINGS AROUND ANTENNA WHIP + GRAVES METEOR ECHOES ---
  const rxRings: { mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial }[] = [];
  for (let i = 0; i < 3; i++) {
    const rMat = new THREE.MeshBasicMaterial({
      color: i === 1 ? 0xf59e0b : 0x38bdf8,
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
    });
    const rMesh = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.01, 8, 36), rMat);
    rMesh.rotation.x = Math.PI / 2;
    rMesh.position.set(1.22, 1.85, -0.08);
    group.add(rMesh);
    rxRings.push({ mesh: rMesh, mat: rMat });
  }

  // Ionospheric GRAVES Meteor Trajectory Arc + Multi-Stage Glowing Meteor Tail (generous top headroom!)
  const arcRadius = 1.14;
  const arcY = 0.88;
  const arc = new THREE.Mesh(
    new THREE.TorusGeometry(arcRadius, 0.01, 10, 64, Math.PI * 0.78),
    new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.45 })
  );
  arc.position.set(-0.08, arcY, -0.28);
  arc.rotation.z = 0.34;
  group.add(arc);

  const meteor = new THREE.Mesh(new THREE.SphereGeometry(0.058, 16, 16), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
  group.add(meteor);

  const tailBeads: THREE.Mesh[] = [];
  for (let b = 0; b < 4; b++) {
    const bead = new THREE.Mesh(
      new THREE.SphereGeometry(0.042 - b * 0.008, 10, 10),
      new THREE.MeshBasicMaterial({
        color: b < 2 ? 0xf59e0b : 0x38bdf8,
        transparent: true,
        opacity: 0.7 - b * 0.16,
      })
    );
    group.add(bead);
    tailBeads.push(bead);
  }

  // Live RF Doppler Echo Beam flashing from meteor overhead down to IC-705 whip tip!
  const echoBeamGeo = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(0, 2, -0.28),
    new THREE.Vector3(1.22, 2.04, -0.08),
  ]);
  const echoBeamMat = new THREE.LineBasicMaterial({
    color: 0x34d399,
    transparent: true,
    opacity: 0.0,
  });
  const echoBeam = new THREE.Line(echoBeamGeo, echoBeamMat);
  group.add(echoBeam);

  let lastSdrDraw = -1;

  return {
    group,
    update: (elapsed) => {
      const cycle = (elapsed * 0.22) % 1;
      const a = 0.34 + cycle * (Math.PI * 0.78);
      const mx = -0.08 + Math.cos(a) * arcRadius;
      const my = arcY + Math.sin(a) * arcRadius;
      meteor.position.set(mx, my, -0.28);

      // Trailing luminous meteor ionization beads behind the meteoroid
      tailBeads.forEach((bead, bi) => {
        const ta = Math.max(0.34, a - (bi + 1) * 0.085);
        bead.position.set(-0.08 + Math.cos(ta) * arcRadius, arcY + Math.sin(ta) * arcRadius, -0.28);
      });

      // Meteor Doppler ping peaks when meteor crosses middle of radar zone (cycle 0.32..0.68)
      const pingStrength = Math.exp(-Math.pow((cycle - 0.5) / 0.16, 2));

      // Update RF echo beam straight from meteor to whip antenna tip
      const posArr = echoBeam.geometry.attributes.position as THREE.BufferAttribute;
      posArr.setXYZ(0, mx, my, -0.28);
      posArr.needsUpdate = true;
      echoBeamMat.opacity = pingStrength * 0.85;

      // Concentric VHF frequency sweep rings expanding cleanly off the whip antenna!
      rxRings.forEach((r, idx) => {
        const rp = (elapsed * 0.75 + idx / rxRings.length) % 1;
        r.mesh.scale.setScalar(0.35 + rp * 1.75);
        r.mesh.position.y = 1.98 - rp * 0.35;
        r.mat.opacity = Math.sin(rp * Math.PI) * (0.35 + pingStrength * 0.55);
      });

      // Live ~18 FPS IC-705 Spectrum Scope & Cascading Waterfall Update!
      if (elapsed - lastSdrDraw > 0.055) {
        lastSdrDraw = elapsed;

        // Top frequency bar + spectrum area
        sCtx.fillStyle = '#060C16';
        sCtx.fillRect(0, 0, 360, 120);

        sCtx.fillStyle = '#0F1B2E';
        sCtx.fillRect(0, 0, 360, 32);
        sCtx.fillStyle = '#F8FAFC';
        sCtx.font = 'bold 18px "JetBrains Mono", monospace';
        sCtx.fillText('143.050.00', 12, 22);
        sCtx.fillStyle = '#38BDF8';
        sCtx.font = 'bold 12px "JetBrains Mono", monospace';
        sCtx.fillText('USB-D  CI-V', 160, 21);
        sCtx.fillStyle = pingStrength > 0.45 ? '#F59E0B' : '#34D399';
        sCtx.fillText(pingStrength > 0.45 ? 'ECHO!' : 'RX 25FPS', 278, 21);

        // Spectrum Grid
        sCtx.strokeStyle = 'rgba(56,189,248,0.16)';
        sCtx.lineWidth = 1;
        for (let gx = 0; gx <= 360; gx += 45) {
          sCtx.beginPath();
          sCtx.moveTo(gx, 34);
          sCtx.lineTo(gx, 118);
          sCtx.stroke();
        }

        // Animated Frequency Sweep Trace with Live Doppler Meteor Spike!
        const dopplerShiftX = 180 + (cycle - 0.5) * 90;
        const sweepCursor = ((elapsed * 130) % 344) + 8;

        sCtx.beginPath();
        sCtx.moveTo(0, 118);
        for (let x = 0; x <= 360; x += 4) {
          const d = Math.abs(x - dopplerShiftX);
          const spike = Math.exp(-(d * d) / 48) * pingStrength * 66;
          const carrier = Math.exp(-Math.pow((x - 180) / 8, 2)) * 24;
          const noise = Math.sin(x * 0.8 + elapsed * 18) * 3.5 + Math.cos(x * 0.4 - elapsed * 11) * 2.5;
          const y = 108 - spike - carrier - Math.abs(noise);
          sCtx.lineTo(x, y);
        }
        sCtx.lineTo(360, 118);
        sCtx.closePath();
        sCtx.fillStyle = 'rgba(56, 189, 248, 0.24)';
        sCtx.fill();
        sCtx.strokeStyle = '#38BDF8';
        sCtx.lineWidth = 2;
        sCtx.stroke();

        // Moving golden VFO frequency sweep line
        sCtx.strokeStyle = 'rgba(245, 158, 11, 0.72)';
        sCtx.lineWidth = 1.5;
        sCtx.beginPath();
        sCtx.moveTo(sweepCursor, 34);
        sCtx.lineTo(sweepCursor, 118);
        sCtx.stroke();

        // Cascading Waterfall (scroll down 3px + paint live row!)
        sCtx.drawImage(sdrCanvas, 0, 122, 360, 95, 0, 125, 360, 95);
        for (let x = 0; x < 360; x += 4) {
          const d = Math.abs(x - dopplerShiftX);
          const p = Math.exp(-(d * d) / 45) * pingStrength;
          const cPeak = Math.exp(-Math.pow((x - 180) / 7, 2)) * 0.5;
          const val = Math.max(p, cPeak);
          sCtx.fillStyle =
            val > 0.65 ? '#FDE047' : val > 0.35 ? '#F59E0B' : val > 0.16 ? '#0EA5E9' : '#091A30';
          sCtx.fillRect(x, 122, 4, 3);
        }
        sdrTex.needsUpdate = true;
      }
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
