import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCcw } from 'lucide-react';
import { createManagedRuntime } from './core/sceneRuntime';
import type { Model3DKind } from '../content/projects/schema';
import { useLanguage } from '../context/LanguageContext';

interface ProjectWorkbenchSceneProps {
  modelKind: Model3DKind;
  accentHex?: string;
  label?: string;
  compact?: boolean;
  fullViewport?: boolean;
}

function buildProceduralModel(kind: Model3DKind, accentColor: number): {
  group: THREE.Group;
  update: (elapsed: number) => void;
} {
  const group = new THREE.Group();
  let update = (_elapsed: number) => {};

  const matteDark = new THREE.MeshStandardMaterial({ color: 0x18212c, roughness: 0.45, metalness: 0.35 });
  const pcbGreen = new THREE.MeshStandardMaterial({ color: 0x064e3b, roughness: 0.32, metalness: 0.16 });
  const copper = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.24, metalness: 0.88 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.18, metalness: 0.94 });
  const alu = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.24, metalness: 0.88 });
  const accent = new THREE.MeshStandardMaterial({
    color: accentColor,
    emissive: accentColor,
    emissiveIntensity: 0.35,
    roughness: 0.28,
    metalness: 0.4,
  });
  const glass = new THREE.MeshPhysicalMaterial({
    color: 0x94a3b8,
    transparent: true,
    opacity: 0.24,
    roughness: 0.12,
    metalness: 0.1,
  });

  if (kind === 'pcb-bio') {
    // 4-Layer Bioelectronic / Reliability Test Board with TFT Array & PhotoMOS
    const board = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.08, 1.85), pcbGreen);
    board.position.y = 0.22;
    group.add(board);

    // Central sensor / MLCC matrix
    const chamber = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.16, 0.95), matteDark);
    chamber.position.set(-0.22, 0.34, 0);
    group.add(chamber);

    const glassWell = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.14, 24), glass);
    glassWell.position.set(-0.22, 0.46, 0);
    group.add(glassWell);

    // 4x4 gold electrode pads inside well
    for (let r = -1.5; r <= 1.5; r += 1) {
      for (let c = -1.5; c <= 1.5; c += 1) {
        const pad = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.02, 0.08), gold);
        pad.position.set(-0.22 + c * 0.12, 0.43, r * 0.12);
        group.add(pad);
      }
    }

    // PhotoMOS + MUX array on right side
    for (let i = 0; i < 3; i++) {
      const chip = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.11, 0.28), matteDark);
      chip.position.set(0.75, 0.31, -0.48 + i * 0.48);
      group.add(chip);
      const trace = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.015, 0.03), copper);
      trace.position.set(0.34, 0.27, -0.48 + i * 0.48);
      group.add(trace);
    }

    // Floating status pulse ring
    const pulseRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.35, 0.015, 10, 36),
      accent
    );
    pulseRing.rotation.x = Math.PI / 2;
    pulseRing.position.set(-0.22, 0.56, 0);
    group.add(pulseRing);

    update = (elapsed) => {
      pulseRing.position.y = 0.56 + Math.sin(elapsed * 2.4) * 0.04;
      pulseRing.scale.setScalar(1 + Math.sin(elapsed * 2.4) * 0.05);
    };
  } else if (kind === 'thermal-chamber') {
    // Climatic Reliability Chamber (-55°C / +180°C) with 15-MLCC Test Vehicle Rack
    const frame = new THREE.Mesh(new THREE.BoxGeometry(2.05, 1.5, 1.35), matteDark);
    frame.position.y = 0.88;
    group.add(frame);

    const doorGlass = new THREE.Mesh(new THREE.BoxGeometry(1.55, 1.05, 0.06), glass);
    doorGlass.position.set(0, 0.9, 0.68);
    group.add(doorGlass);

    // Dual Test Vehicle PCBs racked inside chamber
    for (let tier = 0; tier < 2; tier++) {
      const vtBoard = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.05, 0.85), pcbGreen);
      vtBoard.position.set(0, 0.62 + tier * 0.45, 0.05);
      group.add(vtBoard);

      // Array of 15 MLCC ceramic capacitors per board
      for (let i = 0; i < 5; i++) {
        for (let j = 0; j < 3; j++) {
          const cap = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.06, 0.1), copper);
          cap.position.set(-0.44 + i * 0.22, 0.67 + tier * 0.45, -0.18 + j * 0.22);
          group.add(cap);
        }
      }
    }

    // Thermal status bar cycling between cryogenic blue (-55°C) and amber heat (+180°C)
    const thermalMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
    const thermalBar = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.06, 0.08), thermalMat);
    thermalBar.position.set(0, 1.54, 0.68);
    group.add(thermalBar);

    const coldColor = new THREE.Color(0x38bdf8);
    const hotColor = new THREE.Color(0xf59e0b);

    update = (elapsed) => {
      const mix = (Math.sin(elapsed * 1.4) + 1) / 2;
      thermalMat.color.lerpColors(coldColor, hotColor, mix);
    };
  } else if (kind === 'antenna-rf') {
    // 144 MHz HB9CV 2-Element Phased Directional Antenna + Cardioid Lobe
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 0.9, 14), matteDark);
    mast.position.y = 0.45;
    group.add(mast);

    const boom = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.09, 1.35), alu);
    boom.position.y = 0.92;
    group.add(boom);

    // Rear reflector & front radiator elements (1.04m ratio)
    const rearEl = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 2.35, 12), alu);
    rearEl.rotation.z = Math.PI / 2;
    rearEl.position.set(0, 0.92, -0.42);
    group.add(rearEl);

    const frontEl = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 2.15, 12), alu);
    frontEl.rotation.z = Math.PI / 2;
    frontEl.position.set(0, 0.92, 0.42);
    group.add(frontEl);

    // Copper phasing gamma match lines
    const phaseBar = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.88, 10), copper);
    phaseBar.rotation.x = Math.PI / 2;
    phaseBar.position.set(0.18, 0.99, 0);
    group.add(phaseBar);

    const smaFeed = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.2, 14), gold);
    smaFeed.position.set(0, 0.8, 0.42);
    group.add(smaFeed);

    // Translucent 3D directional lobe pointing forward (+Z)
    const lobeGeo = new THREE.SphereGeometry(0.85, 24, 18);
    lobeGeo.scale(0.82, 0.52, 1.25);
    const lobeMat = new THREE.MeshBasicMaterial({
      color: accentColor,
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    });
    const lobe = new THREE.Mesh(lobeGeo, lobeMat);
    lobe.position.set(0, 0.92, 0.95);
    group.add(lobe);

    update = (elapsed) => {
      lobe.scale.setScalar(1 + Math.sin(elapsed * 2.2) * 0.04);
    };
  } else if (kind === 'sdr-radar') {
    // Icom IC-705 Compact SDR Transceiver + Ionospheric GRAVES Meteor Echo Arc
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.86, 0.92), matteDark);
    body.position.set(0, 0.55, 0.15);
    group.add(body);

    // Glowing waterfall screen
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.52), accent);
    screen.position.set(-0.24, 0.58, 0.62);
    group.add(screen);

    // Main VFO tuning dial
    const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.16, 24), alu);
    dial.rotation.x = Math.PI / 2;
    dial.position.set(0.52, 0.52, 0.64);
    group.add(dial);

    // Whip / VHF antenna
    const whip = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.025, 1.15, 10), gold);
    whip.position.set(0.68, 1.5, -0.1);
    group.add(whip);

    // Orbital / meteor echo arc above
    const arcGeo = new THREE.TorusGeometry(1.15, 0.016, 10, 48, Math.PI * 0.85);
    const arc = new THREE.Mesh(arcGeo, copper);
    arc.position.set(0, 0.95, -0.2);
    arc.rotation.z = 0.25;
    group.add(arc);

    const meteor = new THREE.Mesh(new THREE.SphereGeometry(0.065, 12, 12), accent);
    group.add(meteor);

    update = (elapsed) => {
      const a = 0.25 + ((elapsed * 0.85) % (Math.PI * 0.85));
      meteor.position.set(Math.cos(a) * 1.15, 0.95 + Math.sin(a) * 1.15, -0.2);
    };
  } else if (kind === 'robotics') {
    // Autonomous Sumo Robot / Motorized Chassis with Wedge & Ultrasonic Eyes
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.45, 1.55), matteDark);
    chassis.position.set(0, 0.44, -0.08);
    group.add(chassis);

    // Angled front aluminum scoop wedge
    const wedge = new THREE.Mesh(new THREE.BoxGeometry(1.68, 0.08, 0.72), alu);
    wedge.rotation.x = 0.48;
    wedge.position.set(0, 0.32, 0.88);
    group.add(wedge);

    // Twin wheels
    const wheelGeo = new THREE.CylinderGeometry(0.34, 0.34, 0.24, 24);
    [-0.95, 0.95].forEach((wx) => {
      const w = new THREE.Mesh(wheelGeo, matteDark);
      w.rotation.z = Math.PI / 2;
      w.position.set(wx, 0.36, -0.15);
      group.add(w);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.26, 14), copper);
      hub.rotation.z = Math.PI / 2;
      hub.position.set(wx, 0.36, -0.15);
      group.add(hub);
    });

    // Top KiCad Control Shield
    const shield = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.06, 1.05), pcbGreen);
    shield.position.set(0, 0.72, -0.12);
    group.add(shield);

    // HC-SR04 Ultrasonic transducer pair
    const eyeGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.16, 16);
    [-0.26, 0.26].forEach((ex) => {
      const eye = new THREE.Mesh(eyeGeo, alu);
      eye.rotation.x = Math.PI / 2;
      eye.position.set(ex, 0.86, 0.42);
      group.add(eye);
    });

    // Ultrasonic pulse wave
    const wave = new THREE.Mesh(new THREE.RingGeometry(0.16, 0.2, 24), accent);
    wave.position.set(0, 0.86, 0.75);
    group.add(wave);

    update = (elapsed) => {
      const p = (elapsed * 1.1) % 1;
      wave.position.z = 0.56 + p * 0.9;
      wave.scale.setScalar(0.6 + p * 1.4);
    };
  } else if (kind === 'iot-industrial') {
    // IP67 DIN-Rail IoT Controller (AquaStat ESP32 / LoRa STM32 / Enphase)
    const enclosure = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.35, 0.82), matteDark);
    enclosure.position.set(0, 0.82, 0);
    group.add(enclosure);

    const windowPane = new THREE.Mesh(new THREE.BoxGeometry(1.38, 1.02, 0.06), glass);
    windowPane.position.set(0, 0.84, 0.42);
    group.add(windowPane);

    // Internal PCB & ESP32/STM32 module
    const innerPcb = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.86, 0.06), pcbGreen);
    innerPcb.position.set(0, 0.84, 0.2);
    group.add(innerPcb);

    const rfShield = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.12), alu);
    rfShield.position.set(-0.24, 0.94, 0.26);
    group.add(rfShield);

    const relayBlock = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.44, 0.22), accent);
    relayBlock.position.set(0.32, 0.78, 0.28);
    group.add(relayBlock);

    // External LoRa / Wi-Fi stubby antenna
    const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.055, 0.85, 14), matteDark);
    ant.position.set(0.65, 1.85, 0);
    group.add(ant);
    const antRing = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.1, 14), gold);
    antRing.position.set(0.65, 1.48, 0);
    group.add(antRing);

    // Submersible 4-20mA probe cable gland on bottom
    const probe = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.65, 16), alu);
    probe.position.set(-0.52, 0.35, 0.62);
    probe.rotation.x = Math.PI / 2.6;
    group.add(probe);

    const signalOrb = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.015, 10, 28), copper);
    signalOrb.rotation.x = Math.PI / 2;
    signalOrb.position.set(0.65, 2.22, 0);
    group.add(signalOrb);

    update = (elapsed) => {
      const p = (elapsed * 0.9) % 1;
      signalOrb.scale.setScalar(0.7 + p * 1.8);
      signalOrb.position.y = 2.0 + p * 0.35;
    };
  } else if (kind === 'electromech') {
    // Copper Solenoid Coil & Electromechanical Relay Assembly (Pinball / Analog Hardware)
    const basePlate = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.12, 1.35), alu);
    basePlate.position.y = 0.2;
    group.add(basePlate);

    // Copper wound solenoid coil
    const coil = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.95, 24), copper);
    coil.rotation.z = Math.PI / 2;
    coil.position.set(-0.22, 0.66, 0);
    group.add(coil);

    // End flanges
    [-0.72, 0.28].forEach((fx) => {
      const flange = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.06, 24), matteDark);
      flange.rotation.z = Math.PI / 2;
      flange.position.set(fx, 0.66, 0);
      group.add(flange);
    });

    // Moving steel plunger
    const plunger = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 1.3, 16), alu);
    plunger.rotation.z = Math.PI / 2;
    plunger.position.set(0.45, 0.66, 0);
    group.add(plunger);

    // Glowing bumper contact ring
    const bumper = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.05, 12, 24), accent);
    bumper.position.set(0.82, 0.66, 0);
    bumper.rotation.y = Math.PI / 2;
    group.add(bumper);

    update = (elapsed) => {
      plunger.position.x = 0.35 + Math.sin(elapsed * 3.0) * 0.16;
    };
  } else if (kind === 'ai-vision') {
    // 3D Neural Tensor & Vision Inference Stack
    const layersGroup = new THREE.Group();
    layersGroup.position.y = 0.92;
    group.add(layersGroup);

    const planes: THREE.Mesh[] = [];
    for (let i = 0; i < 4; i++) {
      const pane = new THREE.Mesh(new THREE.BoxGeometry(1.45 - i * 0.14, 1.15 - i * 0.1, 0.04), glass);
      pane.position.z = -0.66 + i * 0.44;
      layersGroup.add(pane);
      planes.push(pane);

      const frame = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(1.45 - i * 0.14, 1.15 - i * 0.1, 0.04)),
        new THREE.LineBasicMaterial({ color: i % 2 === 0 ? accentColor : 0xf59e0b })
      );
      frame.position.copy(pane.position);
      layersGroup.add(frame);
    }

    // Glowing feature nodes
    const nodeGeo = new THREE.SphereGeometry(0.05, 10, 10);
    for (let i = 0; i < 16; i++) {
      const node = new THREE.Mesh(nodeGeo, i % 3 === 0 ? copper : accent);
      node.position.set(
        ((i % 4) - 1.5) * 0.32,
        (Math.floor(i / 4) - 1.5) * 0.22,
        -0.66 + (i % 4) * 0.44
      );
      layersGroup.add(node);
    }

    update = (elapsed) => {
      planes.forEach((p, idx) => {
        p.position.y = Math.sin(elapsed * 1.8 + idx * 0.7) * 0.045;
      });
    };
  } else {
    // 'cloud-fullstack': 4-Tier Clean Architecture Server & AI Stream Stack
    const tiers: THREE.Mesh[] = [];
    for (let i = 0; i < 4; i++) {
      const tier = new THREE.Mesh(
        new THREE.BoxGeometry(1.85, 0.14, 1.3),
        i === 3 ? accent : i % 2 === 0 ? matteDark : pcbGreen
      );
      tier.position.y = 0.28 + i * 0.34;
      group.add(tier);
      tiers.push(tier);

      const led = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.04, 0.04), i % 2 === 0 ? gold : accent);
      led.position.set(-0.68, 0.28 + i * 0.34, 0.67);
      group.add(led);
    }

    // Vertical copper fiber-optic columns
    [
      [-0.7, -0.45],
      [0.7, -0.45],
      [-0.7, 0.45],
      [0.7, 0.45],
    ].forEach(([cx, cz]) => {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1.12, 10), copper);
      col.position.set(cx, 0.8, cz);
      group.add(col);
    });

    update = (elapsed) => {
      tiers.forEach((t, idx) => {
        t.position.y = 0.28 + idx * 0.34 + Math.sin(elapsed * 2 + idx * 0.6) * 0.025;
      });
    };
  }

  return { group, update };
}

const ProjectWorkbenchScene: React.FC<ProjectWorkbenchSceneProps> = ({
  modelKind,
  accentHex = '#10B981',
  label,
  compact = false,
  fullViewport = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const resetCountRef = useRef(0);
  const [webglFailed, setWebglFailed] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let runtime: ReturnType<typeof createManagedRuntime>;
    try {
      runtime = createManagedRuntime({
        container,
        alpha: true,
        fov: 36,
        cameraPosition: [0, 2.35, 4.9],
        lookAt: [0, 0.65, 0],
        enableEnv: true,
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const { scene, renderer, isReducedMotion } = runtime;

    // Studio Lighting
    scene.add(new THREE.HemisphereLight(0xe2e8f0, 0x090d14, 0.9));
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(4, 7, 5);
    scene.add(key);

    const accentColorNum = new THREE.Color(accentHex).getHex();
    const rim = new THREE.PointLight(accentColorNum, 3.0, 12);
    rim.position.set(-3, 2.6, -2.5);
    scene.add(rim);

    // Calibrated Rotary Turntable Pedestal
    const turntable = new THREE.Group();
    scene.add(turntable);

    const plinth = new THREE.Mesh(
      new THREE.CylinderGeometry(1.72, 1.88, 0.16, 48),
      new THREE.MeshStandardMaterial({ color: 0x131b24, roughness: 0.4, metalness: 0.55 })
    );
    plinth.position.y = -0.02;
    turntable.add(plinth);

    const glowRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.74, 0.018, 10, 64),
      new THREE.MeshBasicMaterial({ color: accentColorNum })
    );
    glowRing.rotation.x = Math.PI / 2;
    glowRing.position.y = 0.06;
    turntable.add(glowRing);

    // Tick graduation ring
    const tickMat = new THREE.MeshBasicMaterial({ color: 0x475569 });
    for (let i = 0; i < 24; i++) {
      const angle = (i / 24) * Math.PI * 2;
      const tick = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.008, i % 6 === 0 ? 0.14 : 0.07), tickMat);
      tick.position.set(Math.cos(angle) * 1.54, 0.065, Math.sin(angle) * 1.54);
      tick.rotation.y = -angle;
      turntable.add(tick);
    }

    const { group: artifact, update } = buildProceduralModel(modelKind, accentColorNum);
    turntable.add(artifact);

    // Orbit Drag
    let dragging = false;
    let prevX = 0;
    let prevY = 0;
    let targetY = 0.45;
    let targetX = 0;
    let lastReset = resetCountRef.current;

    const el = renderer.domElement;
    el.style.cursor = 'grab';
    el.style.touchAction = 'pan-y';

    const onDown = (e: PointerEvent) => {
      dragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      el.style.cursor = 'grabbing';
      try {
        el.setPointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      targetY += dx * 0.009;
      if (e.pointerType === 'mouse') {
        targetX = Math.max(-0.35, Math.min(0.45, targetX + dy * 0.005));
      }
    };
    const onUp = (e: PointerEvent) => {
      dragging = false;
      el.style.cursor = 'grab';
      try {
        el.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    };

    el.addEventListener('pointerdown', onDown);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerup', onUp);
    el.addEventListener('pointercancel', onUp);

    runtime.start((dt, elapsed) => {
      if (resetCountRef.current !== lastReset) {
        lastReset = resetCountRef.current;
        targetY = 0.45;
        targetX = 0;
      }
      if (!dragging && !isReducedMotion) {
        targetY += dt * 0.28;
      }
      turntable.rotation.y += (targetY - turntable.rotation.y) * Math.min(1, dt * 8);
      turntable.rotation.x += (targetX - turntable.rotation.x) * Math.min(1, dt * 8);
      if (!isReducedMotion) {
        update(elapsed);
      }
    });

    return () => {
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerup', onUp);
      el.removeEventListener('pointercancel', onUp);
      runtime.dispose();
    };
  }, [modelKind, accentHex]);

  if (webglFailed) {
    return (
      <div className="stage-grid-bg flex h-[300px] items-center justify-center rounded-xl border border-stage-border text-center font-mono text-xs text-[#9CA8B6]">
        {label || '3D Workbench'}
      </div>
    );
  }

  return (
    <div
      className={`stage-grid-bg relative w-full overflow-hidden ${
        fullViewport
          ? 'h-full'
          : `rounded-xl border border-stage-border ${
              compact ? 'h-[360px] sm:h-[440px]' : 'h-[360px] sm:h-[440px] lg:h-[500px]'
            }`
      }`}
    >
      <div ref={containerRef} className="h-full w-full" />

      {!fullViewport && (
        <div className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0B0F14]/80 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#D1D5DB] backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: accentHex }} />
            {label || '3D Hardware Stage'}
          </span>

          <button
            type="button"
            onClick={() => {
              resetCountRef.current += 1;
            }}
            className="pointer-events-auto inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-[#0B0F14]/80 text-[#9CA8B6] backdrop-blur-sm transition-colors hover:border-white/30 hover:text-white"
            title={t('Réinitialiser l’angle', 'Reset angle')}
            aria-label={t('Réinitialiser l’angle', 'Reset angle')}
          >
            <RotateCcw size={13} />
          </button>
        </div>
      )}

      {!fullViewport && (
        <div className="pointer-events-none absolute bottom-3 right-4 hidden font-mono text-[10px] uppercase tracking-widest text-[#9CA8B6]/80 sm:block">
          {t('Glisser pour inspecter en 3D', 'Drag to orbit 3D model')}
        </div>
      )}
    </div>
  );
};

export default ProjectWorkbenchScene;
