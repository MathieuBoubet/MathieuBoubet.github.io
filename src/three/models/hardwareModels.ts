import * as THREE from 'three';
import {
  RoundedBoxGeometry,
  addSmdPart,
  makeCable,
  makeCoilWindingTexture,
  makeHelixSpring,
  makeInstrumentScreenTexture,
  makeLabelTexture,
  type StudioMaterials,
} from '../core/proceduralKit';

export interface ProceduralArtifact {
  group: THREE.Group;
  update: (elapsed: number) => void;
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
  // (15 mm devant la carrosserie : deux faces au même niveau scintillent)
  const fz = 0.655;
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
    const lug = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.07, 0.1), m.anodizedDark);
    lug.position.set(0.68, 0.76 + hy, 0.71);
    group.add(lug);
  });

  // Top Illuminated PID Controller Screen (-55°C <-> +180°C)
  const screenTex = makeInstrumentScreenTexture('thermal');
  const pidScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(1.28, 0.3),
    new THREE.MeshBasicMaterial({ map: screenTex })
  );
  pidScreen.position.set(-0.24, 1.4, 0.721);
  group.add(pidScreen);

  // Thermal Status LED Bar
  const thermalMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
  const thermalLed = new THREE.Mesh(new RoundedBoxGeometry(0.32, 0.07, 0.03, 2, 0.01), thermalMat);
  thermalLed.position.set(0.6, 1.4, 0.721);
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
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.128, 0.14, 0.07), m.icEpoxy);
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
