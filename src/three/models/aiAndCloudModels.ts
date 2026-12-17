import * as THREE from 'three';
import {
  RoundedBoxGeometry,
  makeCable,
  makeInstrumentScreenTexture,
  type StudioMaterials,
} from '../core/proceduralKit';
import type { ProceduralArtifact } from './hardwareModels';

/* ============================================================================
 * 10. AI VISION / VLM PIPELINE — GPU Edge Heatsink + 4 Optical Inference Layers
 * ========================================================================== */
export function buildAiVisionPipelineModel(m: StudioMaterials): ProceduralArtifact {
  const group = new THREE.Group();

  // Finned Anodized Aluminum Edge Compute / GPU Heatsink Baseplate
  const base = new THREE.Mesh(new RoundedBoxGeometry(2.15, 0.18, 1.5, 3, 0.03), m.anodizedDark);
  base.position.y = 0.22;
  base.castShadow = true;
  base.receiveShadow = true;
  group.add(base);

  for (let i = -8; i <= 8; i++) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.14, 1.32), m.brushedAlu);
    fin.position.set(i * 0.115, 0.34, 0);
    group.add(fin);
  }

  // Twin Sintered Copper Heatpipes sweeping across heatsink
  [-0.36, 0.36].forEach((hz) => {
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 2.22, 16), m.copper);
    pipe.rotation.z = Math.PI / 2;
    pipe.position.set(0, 0.34, hz);
    group.add(pipe);
  });

  // 4 Floating Optical Glass Inference Stages (OpenCV -> CLIP -> YOLOv8m -> Gemma VLM)
  const stackGroup = new THREE.Group();
  stackGroup.position.set(0, 1.15, 0);
  group.add(stackGroup);

  const visionScreenMat = new THREE.MeshBasicMaterial({
    map: makeInstrumentScreenTexture('vision'),
    transparent: true,
    opacity: 0.92,
  });

  const layers: THREE.Group[] = [];
  for (let i = 0; i < 4; i++) {
    const lg = new THREE.Group();
    const w = 1.56 - i * 0.12;
    const h = 1.0 - i * 0.06;
    lg.position.z = -0.58 + i * 0.38;

    const glassPane = new THREE.Mesh(new RoundedBoxGeometry(w, h, 0.035, 2, 0.01), m.smokedGlass);
    lg.add(glassPane);

    const frame = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(w, h, 0.04)),
      new THREE.LineBasicMaterial({ color: i === 2 ? 0x10b981 : i === 3 ? 0xf59e0b : 0x38bdf8 })
    );
    lg.add(frame);

    // Front-most and mid layers carry crisp YOLO/CLIP telemetry overlay
    if (i === 2) {
      const overlay = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.9, h * 0.88), visionScreenMat);
      overlay.position.z = 0.022;
      lg.add(overlay);
    } else {
      // Neural activation nodes
      for (let r = -1; r <= 1; r++) {
        for (let c = -2; c <= 2; c++) {
          const node = new THREE.Mesh(
            new THREE.SphereGeometry(0.036, 10, 10),
            (r + c + i) % 2 === 0 ? m.accentGlow : m.copperGlow
          );
          node.position.set(c * 0.24, r * 0.22, 0.025);
          lg.add(node);
        }
      }
    }

    stackGroup.add(lg);
    layers.push(lg);
  }

  // Optical fiber beams piercing the 4 inference stages
  [[-0.45, -0.2], [0.45, 0.2], [0, 0]].forEach(([bx, by], idx) => {
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.01, 0.01, 1.38, 8),
      idx === 1 ? m.copperGlow : m.accentGlow
    );
    beam.rotation.x = Math.PI / 2;
    beam.position.set(bx, by, 0);
    stackGroup.add(beam);
  });

  return {
    group,
    update: (elapsed) => {
      layers.forEach((lg, idx) => {
        lg.position.y = Math.sin(elapsed * 1.7 + idx * 0.75) * 0.04;
      });
    },
  };
}

/* ============================================================================
 * 11. DIGITALEXPRESS / SOLVIA — Clean Architecture Anodized Server Blade Stack
 * ========================================================================== */
export function buildCloudStackModel(m: StudioMaterials): ProceduralArtifact {
  const group = new THREE.Group();

  // 4 Machined Anodized Aluminum Clean-Architecture Server Blades (Domain / Infra / App / Web+AI)
  const blades: THREE.Group[] = [];
  for (let i = 0; i < 4; i++) {
    const bg = new THREE.Group();
    const by = 0.28 + i * 0.34;
    bg.position.y = by;

    const chassis = new THREE.Mesh(
      new RoundedBoxGeometry(1.96, 0.16, 1.36, 3, 0.025),
      i === 3 ? m.pcbEmerald : m.anodizedDark
    );
    chassis.castShadow = true;
    chassis.receiveShadow = true;
    bg.add(chassis);

    // Brushed aluminum front rack-ear faceplate + vent slots
    const frontTrim = new THREE.Mesh(new RoundedBoxGeometry(1.98, 0.14, 0.04, 2, 0.01), m.brushedAlu);
    frontTrim.position.z = 0.675;
    bg.add(frontTrim);

    // Status LED indicators on front-left
    for (let l = 0; l < 4; l++) {
      const led = new THREE.Mesh(
        new THREE.BoxGeometry(0.06, 0.035, 0.02),
        l === 0 ? m.accentGlow : l === 1 ? m.copperGlow : m.charcoalMatte
      );
      led.position.set(-0.76 + l * 0.1, 0, 0.702);
      bg.add(led);
    }

    // Perforated vent bars on front-right
    for (let v = 0; v < 8; v++) {
      const slot = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.075, 0.02), m.icEpoxy);
      slot.position.set(0.18 + v * 0.09, 0, 0.7);
      bg.add(slot);
    }

    group.add(bg);
    blades.push(bg);
  }

  // 4 Vertical Copper Backplane Power Busbars
  [[-0.82, -0.52], [0.82, -0.52], [-0.82, 0.52], [0.82, 0.52]].forEach(([px, pz]) => {
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 1.24, 14), m.copper);
    bar.position.set(px, 0.82, pz);
    group.add(bar);
  });

  // Curved Fiber-Optic Patch Cables linking the tiers along the right edge
  group.add(makeCable([[0.98, 0.3, 0.22], [1.22, 0.62, 0.28], [0.98, 0.96, 0.22]], 0.022, 0x10b981));
  group.add(makeCable([[0.98, 0.62, -0.18], [1.24, 0.96, -0.22], [0.98, 1.3, -0.18]], 0.022, 0xf59e0b));

  // Floating Crisp Glass Telemetry Display floating cleanly atop the stack
  const displayGroup = new THREE.Group();
  displayGroup.position.set(0, 1.84, 0.06);
  displayGroup.rotation.x = -0.18;
  group.add(displayGroup);

  const frame = new THREE.Mesh(new RoundedBoxGeometry(1.52, 0.76, 0.04, 3, 0.02), m.anodizedDark);
  displayGroup.add(frame);

  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(1.44, 0.68),
    new THREE.MeshBasicMaterial({ map: makeInstrumentScreenTexture('cloud') })
  );
  screen.position.z = 0.024;
  displayGroup.add(screen);

  return {
    group,
    update: (elapsed) => {
      blades.forEach((b, idx) => {
        b.position.y = 0.28 + idx * 0.34 + Math.sin(elapsed * 1.8 + idx * 0.55) * 0.018;
      });
      displayGroup.position.y = 1.84 + Math.sin(elapsed * 1.5) * 0.03;
    },
  };
}
