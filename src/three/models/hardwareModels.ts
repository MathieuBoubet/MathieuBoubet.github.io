import * as THREE from 'three';
import {
  RoundedBoxGeometry,
  addQfpChip,
  addSmaConnector,
  addSmdPart,
  makeCable,
  makeCoilWindingTexture,
  makeHelixSpring,
  makeInstrumentScreenTexture,
  makeLabelTexture,
  makePcbSurfaceTexture,
  type StudioMaterials,
} from '../core/proceduralKit';

export interface ProceduralArtifact {
  group: THREE.Group;
  update: (elapsed: number) => void;
}

/* ============================================================================
 * 1. STAGE UTOKYO — 4-Layer Bioelectronic TFT Acquisition PCB (V3.1 PhotoMOS)
 * ========================================================================== */
export function buildBioelectronicPcbModel(m: StudioMaterials): ProceduralArtifact {
  const group = new THREE.Group();

  // 4 Brass Hex Standoffs elevating the PCB off the turntable
  const standGeo = new THREE.CylinderGeometry(0.065, 0.065, 0.24, 6);
  const screwGeo = new THREE.CylinderGeometry(0.042, 0.042, 0.03, 12);
  const corners: [number, number][] = [
    [-1.12, -0.82],
    [1.12, -0.82],
    [-1.12, 0.82],
    [1.12, 0.82],
  ];
  corners.forEach(([cx, cz]) => {
    const st = new THREE.Mesh(standGeo, m.enigGold);
    st.position.set(cx, 0.19, cz);
    st.castShadow = true;
    group.add(st);
    const nut = new THREE.Mesh(screwGeo, m.chromeSteel);
    nut.position.set(cx, 0.365, cz);
    group.add(nut);
  });

  // 4-Layer PCB Substrate with crisp procedural KiCad silkscreen & copper tracks
  const pcbTex = makePcbSurfaceTexture({
    bg: '#054434',
    trace: '#0E7A5D',
    silk: '#F1F5F9',
    title: 'UTOKYO IIS · MEA-TFT V3.1',
    subtitle: '4-LAYER ENIG · PHOTOMOS AQY212EH · DIFF AC',
  });
  const topMat = new THREE.MeshStandardMaterial({ map: pcbTex, roughness: 0.32, metalness: 0.16 });
  const board = new THREE.Mesh(new RoundedBoxGeometry(2.58, 0.065, 1.92, 3, 0.015), [
    m.copper,
    m.copper,
    topMat,
    m.pcbDarkGreen,
    m.copper,
    m.copper,
  ]);
  board.position.y = 0.32;
  board.castShadow = true;
  board.receiveShadow = true;
  group.add(board);

  // Central Bioelectronic TFT Carrier + PDMS Transparent Microfluidic Saline Well
  const carrier = new THREE.Mesh(new RoundedBoxGeometry(0.96, 0.1, 0.96, 3, 0.02), m.anodizedDark);
  carrier.position.set(-0.34, 0.4, 0);
  carrier.castShadow = true;
  group.add(carrier);

  // Glass chip die inside carrier
  const glassDie = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.03, 0.72), m.smokedGlass);
  glassDie.position.set(-0.34, 0.46, 0);
  group.add(glassDie);

  // 4x4 Gold ITO Micro-electrode Array + Fanout traces
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const pad = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.012, 0.055), m.enigGold);
      pad.position.set(-0.52 + c * 0.12, 0.476, -0.18 + r * 0.12);
      group.add(pad);
    }
  }

  // Translucent cylindrical PDMS saline chamber wall + shimmering fluid meniscus
  const wellWall = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.34, 0.2, 32, 1, true),
    m.clearGlass
  );
  wellWall.position.set(-0.34, 0.56, 0);
  group.add(wellWall);

  const meniscus = new THREE.Mesh(
    new THREE.CylinderGeometry(0.3, 0.3, 0.04, 32),
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.34,
      roughness: 0.08,
      metalness: 0.12,
    })
  );
  meniscus.position.set(-0.34, 0.54, 0);
  group.add(meniscus);

  // Glowing AC impedance probe ring
  const probeRing = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.014, 12, 42), m.accentGlow);
  probeRing.rotation.x = Math.PI / 2;
  probeRing.position.set(-0.34, 0.66, 0);
  group.add(probeRing);

  // TMUX6209PWR Analog Multiplexer IC
  addQfpChip(group, {
    x: 0.48,
    y: 0.355,
    z: 0.34,
    size: 0.38,
    pinsPerSide: 6,
    labelLines: ['TMUX6209', 'PWR MUX'],
    m,
  });

  // AQY212EH PhotoMOS Opto-Isolated Safety Relays (x2) with PCB isolation guard bar
  const isoSlot = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.07, 0.82), m.charcoalMatte);
  isoSlot.position.set(0.24, 0.325, -0.35);
  group.add(isoSlot);

  [-0.56, -0.18].forEach((pz, idx) => {
    const pm = new THREE.Group();
    pm.position.set(0.62, 0.355, pz);
    const body = new THREE.Mesh(new RoundedBoxGeometry(0.36, 0.13, 0.24, 3, 0.02), m.icEpoxy);
    body.position.y = 0.07;
    body.castShadow = true;
    pm.add(body);
    const lbl = new THREE.Mesh(
      new THREE.PlaneGeometry(0.3, 0.18),
      new THREE.MeshBasicMaterial({
        map: makeLabelTexture({
          bg: '#121519',
          fg: '#FBBF24',
          lines: ['AQY212EH', `OPTO K${idx + 1}`],
          width: 256,
          height: 140,
        }),
      })
    );
    lbl.rotation.x = -Math.PI / 2;
    lbl.position.y = 0.137;
    pm.add(lbl);
    [-0.1, 0.1].forEach((lx) => {
      [-0.14, 0.14].forEach((lz) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.035, 0.06), m.chromeSteel);
        leg.position.set(lx, 0.02, lz);
        pm.add(leg);
      });
    });
    group.add(pm);
  });

  // Dual Gold SMA Coaxial Impedance Analyzer Ports (Agilent 4294A High/Low)
  addSmaConnector(group, 1.32, 0.39, -0.36, 0, m);
  addSmaConnector(group, 1.32, 0.39, 0.36, 0, m);

  // Dual Coaxial Measurement Leads curving back toward the edge
  group.add(
    makeCable(
      [
        [1.62, 0.39, -0.36],
        [1.82, 0.42, -0.58],
        [1.72, 0.16, -0.92],
      ],
      0.026,
      0x1e293b
    )
  );
  group.add(
    makeCable(
      [
        [1.62, 0.39, 0.36],
        [1.82, 0.42, 0.58],
        [1.72, 0.16, 0.92],
      ],
      0.026,
      0x1e293b
    )
  );

  // Left Arduino Interface Pin Header + BAV70 SMD Diodes & Tactile Switches
  const hdr = new THREE.Mesh(new RoundedBoxGeometry(0.18, 0.12, 1.12, 2, 0.015), m.icEpoxy);
  hdr.position.set(-1.12, 0.41, 0);
  group.add(hdr);
  for (let i = 0; i < 10; i++) {
    const pin = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.22, 0.022), m.enigGold);
    pin.position.set(-1.12, 0.5, -0.45 + i * 0.1);
    group.add(pin);
  }

  // SMD decoupling bank
  for (let i = 0; i < 6; i++) {
    addSmdPart(group, -0.02 + (i % 3) * 0.14, 0.37, 0.66 + Math.floor(i / 3) * 0.12, m.ceramicCap, m.chromeSteel, 1.1);
  }

  return {
    group,
    update: (elapsed) => {
      probeRing.position.y = 0.64 + Math.sin(elapsed * 2.2) * 0.025;
      meniscus.position.y = 0.54 + Math.sin(elapsed * 1.8) * 0.008;
    },
  };
}

/* ============================================================================
 * 2. PTUT LABO IMS — Climatic Thermal Chamber (-55/+180°C) + MLCC Test Vehicles
 * ========================================================================== */
export function buildThermalChamberModel(m: StudioMaterials): ProceduralArtifact {
  const group = new THREE.Group();

  // True Hollow 5-Wall Brushed Steel & Charcoal Climatic Chamber Housing (Window looks right inside!)
  const cx = -0.15;
  const cy = 0.88;
  const cw = 2.1;
  const ch = 1.56;
  const cd = 1.38;
  const wallT = 0.14;

  // Rear chamber wall
  const rearWall = new THREE.Mesh(new RoundedBoxGeometry(cw, ch, wallT, 3, 0.03), m.charcoalMatte);
  rearWall.position.set(cx, cy, -0.68);
  rearWall.castShadow = true;
  rearWall.receiveShadow = true;
  group.add(rearWall);

  // Top & Bottom chamber shells
  [cy + ch / 2 - wallT / 2, cy - ch / 2 + wallT / 2].forEach((wy) => {
    const shell = new THREE.Mesh(new RoundedBoxGeometry(cw, wallT, cd, 3, 0.03), m.charcoalMatte);
    shell.position.set(cx, wy, -0.68 + cd / 2);
    shell.castShadow = true;
    shell.receiveShadow = true;
    group.add(shell);
  });

  // Left & Right chamber shells
  [cx - cw / 2 + wallT / 2, cx + cw / 2 - wallT / 2].forEach((wx) => {
    const shell = new THREE.Mesh(new RoundedBoxGeometry(wallT, ch, cd, 3, 0.03), m.charcoalMatte);
    shell.position.set(wx, cy, -0.68 + cd / 2);
    shell.castShadow = true;
    shell.receiveShadow = true;
    group.add(shell);
  });

  // Stainless inner stainless lining back wall
  const innerBack = new THREE.Mesh(new THREE.PlaneGeometry(cw - 0.3, ch - 0.3), m.anodizedDark);
  innerBack.position.set(cx, cy, -0.6);
  group.add(innerBack);

  // 4-Piece Hollow Brushed Aluminum Front Bezel Frame AROUND the viewing window
  const fz = 0.64;
  // Top header panel (holds PID screen & thermal LED)
  const topPanel = new THREE.Mesh(new RoundedBoxGeometry(cw - 0.12, 0.42, 0.12, 3, 0.025), m.brushedAlu);
  topPanel.position.set(cx, 1.4, fz);
  group.add(topPanel);
  // Bottom bezel bar
  const botPanel = new THREE.Mesh(new RoundedBoxGeometry(cw - 0.12, 0.18, 0.12, 3, 0.025), m.brushedAlu);
  botPanel.position.set(cx, 0.24, fz);
  group.add(botPanel);
  // Left & Right bezel mullions
  const leftMullion = new THREE.Mesh(new RoundedBoxGeometry(0.18, 0.9, 0.12, 2, 0.02), m.brushedAlu);
  leftMullion.position.set(cx - cw / 2 + 0.15, 0.76, fz);
  group.add(leftMullion);
  const rightMullion = new THREE.Mesh(new RoundedBoxGeometry(0.32, 0.9, 0.12, 2, 0.02), m.brushedAlu);
  rightMullion.position.set(cx + cw / 2 - 0.22, 0.76, fz);
  group.add(rightMullion);

  // Heavy Stainless Door Latch Handle on right mullion
  const handleBar = new THREE.Mesh(new RoundedBoxGeometry(0.07, 0.52, 0.08, 3, 0.02), m.chromeSteel);
  handleBar.position.set(0.68, 0.76, 0.76);
  group.add(handleBar);
  [-0.18, 0.18].forEach((hy) => {
    const lug = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 0.1), m.anodizedDark);
    lug.position.set(0.68, 0.76 + hy, 0.71);
    group.add(lug);
  });

  // Top Illuminated PID Controller Screen (-55°C <-> +180°C)
  const screenTex = makeInstrumentScreenTexture('thermal');
  const pidScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(1.28, 0.3),
    new THREE.MeshBasicMaterial({ map: screenTex })
  );
  pidScreen.position.set(-0.24, 1.4, 0.706);
  group.add(pidScreen);

  // Thermal Status LED Bar
  const thermalMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
  const thermalLed = new THREE.Mesh(new RoundedBoxGeometry(0.32, 0.07, 0.03, 2, 0.01), thermalMat);
  thermalLed.position.set(0.6, 1.4, 0.706);
  group.add(thermalLed);

  // Crystal-Clear Multi-Pane Heated Viewing Window
  const windowGlass = new THREE.Mesh(
    new THREE.PlaneGeometry(1.42, 0.88),
    new THREE.MeshStandardMaterial({
      color: 0xdbeafe,
      transparent: true,
      opacity: 0.14,
      roughness: 0.06,
      metalness: 0.12,
    })
  );
  windowGlass.position.set(-0.24, 0.76, 0.67);
  group.add(windowGlass);

  // 2 Internal Test Vehicle PCBs racked on stainless rails with 15 MLCC 4.7 nF caps each — NOW 100% VISIBLE!
  for (let tier = 0; tier < 2; tier++) {
    const ty = 0.52 + tier * 0.4;
    const vtBoard = new THREE.Mesh(new RoundedBoxGeometry(1.24, 0.048, 0.82, 2, 0.012), m.pcbEmerald);
    vtBoard.position.set(-0.24, ty, 0.1);
    vtBoard.castShadow = true;
    group.add(vtBoard);

    for (let col = 0; col < 5; col++) {
      for (let row = 0; row < 3; row++) {
        addSmdPart(
          group,
          -0.68 + col * 0.22,
          ty + 0.045,
          -0.14 + row * 0.22,
          m.ceramicCap,
          m.chromeSteel,
          1.55
        );
      }
    }
  }

  // Side Silicone Port Plug + PTFE High-Temp Coax Harness to Keysight 34970A Probe Unit
  const portRing = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.1, 20), m.rubberBlack);
  portRing.rotation.z = Math.PI / 2;
  portRing.position.set(0.92, 0.82, 0.05);
  group.add(portRing);

  const daqBox = new THREE.Mesh(new RoundedBoxGeometry(0.58, 0.36, 0.82, 3, 0.03), m.anodizedDark);
  daqBox.position.set(1.34, 0.28, 0.15);
  daqBox.castShadow = true;
  group.add(daqBox);

  const daqFront = new THREE.Mesh(
    new THREE.PlaneGeometry(0.5, 0.26),
    new THREE.MeshBasicMaterial({
      map: makeLabelTexture({
        bg: '#0E141D',
        fg: '#34D399',
        accent: '#D97706',
        lines: ['KEYSIGHT', '34970A / 75Hz'],
        width: 256,
        height: 140,
      }),
    })
  );
  daqFront.position.set(1.34, 0.28, 0.565);
  group.add(daqFront);

  // Curved multi-color PTFE measurement wires from chamber side port to DAQ
  const cableColors = [0xef4444, 0x3b82f6, 0xf59e0b, 0x10b981];
  cableColors.forEach((col, i) => {
    group.add(
      makeCable(
        [
          [0.92, 0.82 + (i - 1.5) * 0.03, 0.05 + (i - 1.5) * 0.03],
          [1.22, 0.72, 0.05 + (i - 1.5) * 0.08],
          [1.34, 0.44, 0.05 + (i - 1.5) * 0.12],
        ],
        0.018,
        col
      )
    );
  });

  // Interior thermal backlight shifting cool blue <-> warm amber
  const chamberGlow = new THREE.PointLight(0xf59e0b, 2.2, 3.2);
  chamberGlow.position.set(-0.22, 0.9, 0.3);
  group.add(chamberGlow);

  const cold = new THREE.Color(0x38bdf8);
  const hot = new THREE.Color(0xf59e0b);

  return {
    group,
    update: (elapsed) => {
      const mix = (Math.sin(elapsed * 1.1) + 1) / 2;
      thermalMat.color.lerpColors(cold, hot, mix);
      chamberGlow.color.lerpColors(cold, hot, mix);
    },
  };
}

/* ============================================================================
 * 3. SAE S5 JRC_MJ — 100% CMS KiCad V3 Collaborative USB Game Board
 * ========================================================================== */
export function buildJrcBoardModel(m: StudioMaterials): ProceduralArtifact {
  const group = new THREE.Group();

  const pcbTex = makePcbSurfaceTexture({
    bg: '#064B3A',
    trace: '#10896A',
    silk: '#F8FAFC',
    title: 'EQ14 · JRC_MJ V3.0 CMS',
    subtitle: 'ATMEGA328P-AU · CY7C65213 · 78.9mA MAX',
  });
  const topMat = new THREE.MeshStandardMaterial({ map: pcbTex, roughness: 0.3, metalness: 0.16 });
  const board = new THREE.Mesh(new RoundedBoxGeometry(2.3, 0.06, 1.75, 3, 0.02), [
    m.copper,
    m.copper,
    topMat,
    m.pcbDarkGreen,
    m.copper,
    m.copper,
  ]);
  board.position.y = 0.28;
  board.castShadow = true;
  board.receiveShadow = true;
  group.add(board);

  // 4 Rubber feet
  [[-0.98, -0.72], [0.98, -0.72], [-0.98, 0.72], [0.98, 0.72]].forEach(([fx, fz]) => {
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.14, 16), m.rubberBlack);
    foot.position.set(fx, 0.18, fz);
    group.add(foot);
  });

  // Rotated 45° ATmega328P-AU TQFP-32 Microcontroller
  addQfpChip(group, {
    x: 0,
    y: 0.312,
    z: 0.02,
    size: 0.44,
    pinsPerSide: 8,
    labelLines: ['ATMEGA', '328P-AU'],
    rotY: Math.PI / 4,
    m,
  });

  // 4 Tactile Buttons + 4 Glowing SMD RGB LEDs with translucent dome lenses
  const ledColors = [0x10b981, 0x38bdf8, 0xf59e0b, 0xf43f5e];
  const btnOffsets: [number, number][] = [
    [-0.68, -0.44],
    [0.68, -0.44],
    [-0.68, 0.46],
    [0.68, 0.46],
  ];
  const ledMats: THREE.MeshStandardMaterial[] = [];

  btnOffsets.forEach(([bx, bz], i) => {
    const housing = new THREE.Mesh(new RoundedBoxGeometry(0.28, 0.1, 0.28, 2, 0.02), m.charcoalMatte);
    housing.position.set(bx, 0.36, bz);
    group.add(housing);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.105, 0.12, 20), m.anodizedDark);
    cap.position.set(bx, 0.45, bz);
    group.add(cap);

    const lMat = new THREE.MeshStandardMaterial({
      color: ledColors[i],
      emissive: ledColors[i],
      emissiveIntensity: 0.8,
      roughness: 0.2,
    });
    ledMats.push(lMat);
    const ledDome = new THREE.Mesh(new THREE.SphereGeometry(0.075, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2), lMat);
    ledDome.position.set(bx * 0.56, 0.33, bz);
    group.add(ledDome);
  });

  // Side-mounted Silver USB-B Receptacle (MC32596)
  const usbShell = new THREE.Mesh(new RoundedBoxGeometry(0.42, 0.34, 0.38, 2, 0.02), m.chromeSteel);
  usbShell.position.set(-1.05, 0.48, 0);
  usbShell.castShadow = true;
  group.add(usbShell);
  const usbCavity = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.22, 0.24), m.icEpoxy);
  usbCavity.position.set(-1.24, 0.48, 0);
  group.add(usbCavity);

  // CY7C65213 USB-UART Bridge SSOP-28
  addQfpChip(group, {
    x: -0.52,
    y: 0.312,
    z: 0,
    size: 0.26,
    pinsPerSide: 6,
    labelLines: ['CY7C', '65213'],
    m,
  });

  // Abracon ABM7 16.000 MHz Metallic Quartz Crystal
  const xtal = new THREE.Mesh(new RoundedBoxGeometry(0.24, 0.07, 0.14, 2, 0.015), m.chromeSteel);
  xtal.position.set(0.32, 0.345, -0.34);
  group.add(xtal);

  // Circular Black Piezo Buzzer PKMCS0909 with center acoustic aperture
  const buzzer = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.16, 28), m.icEpoxy);
  buzzer.position.set(0.84, 0.39, 0.02);
  buzzer.castShadow = true;
  group.add(buzzer);
  const hole = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.02, 16), m.enigGold);
  hole.position.set(0.84, 0.472, 0.02);
  group.add(hole);

  return {
    group,
    update: (elapsed) => {
      const activeIdx = Math.floor(elapsed * 2.2) % 4;
      ledMats.forEach((mat, i) => {
        mat.emissiveIntensity = i === activeIdx ? 1.8 : 0.35;
      });
    },
  };
}

/* ============================================================================
 * 4. FLIPPER BALLY 1992 WPC & PAILLASSE — Copper Solenoid + Driver PCB + Bumper
 * ========================================================================== */
export function buildPinballBenchModel(m: StudioMaterials): ProceduralArtifact {
  const group = new THREE.Group();

  // Brushed Steel WPC Mounting Bracket Plate
  const plate = new THREE.Mesh(new RoundedBoxGeometry(2.35, 0.09, 1.55, 3, 0.02), m.brushedAlu);
  plate.position.y = 0.18;
  plate.castShadow = true;
  plate.receiveShadow = true;
  group.add(plate);

  // Vertical L-bracket mounting flanges
  [-0.86, 0.12].forEach((bx) => {
    const wall = new THREE.Mesh(new RoundedBoxGeometry(0.08, 0.72, 0.85, 2, 0.015), m.brushedAlu);
    wall.position.set(bx, 0.56, -0.15);
    wall.castShadow = true;
    group.add(wall);
  });

  // Realistic Wound Enameled-Copper Solenoid Coil (FL-11629 Bally Style)
  const coilTex = makeCoilWindingTexture();
  const coilMat = new THREE.MeshStandardMaterial({
    map: coilTex,
    roughness: 0.26,
    metalness: 0.86,
  });
  const coil = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.88, 32), coilMat);
  coil.rotation.z = Math.PI / 2;
  coil.position.set(-0.37, 0.62, -0.15);
  coil.castShadow = true;
  group.add(coil);

  // Cream fiberglass coil bobbins + brass solder lugs
  [-0.8, 0.06].forEach((fx) => {
    const bob = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.045, 28), m.ptfeWhite);
    bob.rotation.z = Math.PI / 2;
    bob.position.set(fx, 0.62, -0.15);
    group.add(bob);
  });

  // Brass guide sleeve where chrome plunger rod exits the right flange
  const guideBushing = new THREE.Mesh(
    new THREE.CylinderGeometry(0.145, 0.145, 0.1, 24),
    m.copper
  );
  guideBushing.rotation.z = Math.PI / 2;
  guideBushing.position.set(0.17, 0.62, -0.15);
  group.add(guideBushing);

  // Chrome Plunger + Real Helical Return Spring + Molded Black Rubber Shooter Tip!
  const plungerGroup = new THREE.Group();
  plungerGroup.position.set(0.26, 0.62, -0.15);
  group.add(plungerGroup);

  const plungerRod = new THREE.Mesh(new THREE.CylinderGeometry(0.084, 0.084, 0.86, 20), m.chromeSteel);
  plungerRod.rotation.z = Math.PI / 2;
  plungerRod.castShadow = true;
  plungerGroup.add(plungerRod);

  // Retaining C-clip collar holding return spring
  const springCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.03, 20), m.anodizedDark);
  springCollar.rotation.z = Math.PI / 2;
  springCollar.position.x = 0.2;
  plungerGroup.add(springCollar);

  const spring = makeHelixSpring(0.135, 0.42, 7, 0.017, m.chromeSteel);
  spring.position.x = -0.02;
  plungerGroup.add(spring);

  // Authentic molded black rubber plunger tip (dead-center on plunger axis, zero yellow!)
  const rubberTipSleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.102, 0.098, 0.13, 20), m.rubberBlack);
  rubberTipSleeve.rotation.z = Math.PI / 2;
  rubberTipSleeve.position.x = 0.45;
  rubberTipSleeve.castShadow = true;
  plungerGroup.add(rubberTipSleeve);

  const rubberTipDome = new THREE.Mesh(new THREE.SphereGeometry(0.101, 18, 14), m.rubberBlack);
  rubberTipDome.scale.set(0.64, 1, 1);
  rubberTipDome.position.x = 0.51;
  plungerGroup.add(rubberTipDome);

  // Machined Steel Pinball Launch Cradle (flush on plate, aligns chrome pinball equator to y = 0.62!)
  const cradleBase = new THREE.Mesh(new RoundedBoxGeometry(0.5, 0.23, 0.42, 2, 0.016), m.anodizedDark);
  cradleBase.position.set(1.0, 0.34, -0.15);
  cradleBase.castShadow = true;
  cradleBase.receiveShadow = true;
  group.add(cradleBase);

  [-0.165, 0.165].forEach((rz) => {
    const rail = new THREE.Mesh(new RoundedBoxGeometry(0.46, 0.09, 0.042, 2, 0.01), m.chromeSteel);
    rail.position.set(1.0, 0.5, -0.15 + rz);
    rail.castShadow = true;
    group.add(rail);
  });

  const pinballMat = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    roughness: 0.05,
    metalness: 0.98,
  });
  const steelPinball = new THREE.Mesh(new THREE.SphereGeometry(0.165, 32, 24), pinballMat);
  steelPinball.position.set(1.02, 0.62, -0.15);
  steelPinball.castShadow = true;
  group.add(steelPinball);

  // Authentic WPC End-Of-Stroke (EOS) Dual Leaf-Switch Stack behind the coil stop
  const eosBlock = new THREE.Mesh(new RoundedBoxGeometry(0.16, 0.22, 0.16, 2, 0.012), m.charcoalMatte);
  eosBlock.position.set(0.24, 0.33, -0.48);
  group.add(eosBlock);

  const eosBladeFixed = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.016, 0.055), m.copper);
  eosBladeFixed.position.set(0.4, 0.37, -0.48);
  group.add(eosBladeFixed);

  const eosBladeFlex = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.016, 0.055), m.brushedAlu);
  eosBladeFlex.position.set(0.39, 0.42, -0.48);
  group.add(eosBladeFlex);

  // Vintage WPC Driver PCB Strip in foreground with TO-220 TIP102 Transistors & Heatsinks
  const wpcPcb = new THREE.Mesh(new RoundedBoxGeometry(2.1, 0.05, 0.5, 2, 0.01), m.pcbEmerald);
  wpcPcb.position.set(0, 0.26, 0.46);
  group.add(wpcPcb);

  for (let i = 0; i < 4; i++) {
    const tx = -0.78 + i * 0.42;
    const heatsink = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.26, 0.12), m.anodizedDark);
    heatsink.position.set(tx, 0.41, 0.48);
    group.add(heatsink);
    const tab = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.22, 0.04), m.chromeSteel);
    tab.position.set(tx, 0.4, 0.42);
    group.add(tab);
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.07), m.icEpoxy);
    body.position.set(tx, 0.36, 0.39);
    group.add(body);
  }

  // Curved vintage braided harness connecting driver PCB to solenoid lugs
  group.add(
    makeCable(
      [
        [0.06, 0.32, -0.05],
        [0.12, 0.28, 0.22],
        [-0.36, 0.3, 0.38],
      ],
      0.022,
      0xef4444
    )
  );
  group.add(
    makeCable(
      [
        [-0.78, 0.32, -0.05],
        [-0.82, 0.32, 0.22],
        [-0.78, 0.3, 0.38],
      ],
      0.022,
      0x3b82f6
    )
  );

  return {
    group,
    update: (elapsed) => {
      const pulse = Math.pow(Math.max(0, Math.sin(elapsed * 2.4)), 8);
      plungerGroup.position.x = 0.26 + pulse * 0.1;
      // Subtle axial mechanical recoil of the chrome steel pinball + EOS leaf flex
      const recoil = Math.pow(Math.max(0, Math.sin(elapsed * 2.4 - 0.18)), 4);
      steelPinball.position.x = 1.02 + recoil * 0.1;
      steelPinball.rotation.z = -recoil * 0.7;
      eosBladeFlex.rotation.z = pulse * 0.14;
    },
  };
}
