import * as THREE from 'three';
import {
  RoundedBoxGeometry,
  makeLabelTexture,
  type StudioMaterials,
} from '../core/proceduralKit';
import type { ProceduralArtifact } from './hardwareModels';

/* ============================================================================
 * Helper: Crisp Front-Office Web App & Interactive Map Texture for Laptop
 * ========================================================================== */
function makeWebAppScreenTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 320;
  const ctx = c.getContext('2d')!;

  // Browser chrome
  ctx.fillStyle = '#0F172A';
  ctx.fillRect(0, 0, 512, 320);
  ctx.fillStyle = '#1E293B';
  ctx.fillRect(0, 0, 512, 32);

  // macOS window dots + URL bar
  ['#F43F5E', '#F59E0B', '#10B981'].forEach((col, i) => {
    ctx.beginPath();
    ctx.arc(20 + i * 16, 16, 5, 0, Math.PI * 2);
    ctx.fillStyle = col;
    ctx.fill();
  });
  ctx.fillStyle = '#0B1120';
  ctx.fillRect(86, 7, 290, 18);
  ctx.fillStyle = '#94A3B8';
  ctx.font = '11px monospace';
  ctx.fillText('https://app.digitalexpress.dev', 98, 20);

  // Left sidebar cards
  ctx.fillStyle = '#111827';
  ctx.fillRect(14, 44, 152, 262);
  ctx.fillStyle = '#34D399';
  ctx.font = 'bold 13px monospace';
  ctx.fillText('FULL-STACK UI', 26, 68);
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = i === 0 ? '#064E3B' : '#1F2937';
    ctx.fillRect(24, 84 + i * 48, 132, 38);
    ctx.fillStyle = i === 0 ? '#34D399' : '#CBD5E1';
    ctx.font = '11px monospace';
    ctx.fillText(['BLAZOR / REACT', 'API .NET 10', 'STRIPE SYNC', 'GEMINI SSE'][i], 34, 108 + i * 48);
  }

  // Right interactive territory map + pins + live analytics bar
  ctx.fillStyle = '#0B1420';
  ctx.fillRect(178, 44, 320, 182);
  ctx.strokeStyle = 'rgba(56,189,248,0.16)';
  ctx.lineWidth = 1;
  for (let gx = 178; gx < 498; gx += 32) {
    ctx.beginPath();
    ctx.moveTo(gx, 44);
    ctx.lineTo(gx, 226);
    ctx.stroke();
  }
  for (let gy = 44; gy < 226; gy += 32) {
    ctx.beginPath();
    ctx.moveTo(178, gy);
    ctx.lineTo(498, gy);
    ctx.stroke();
  }
  // Map territory contour + glowing pins
  ctx.strokeStyle = '#10B981';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(220, 165);
  ctx.lineTo(275, 92);
  ctx.lineTo(372, 78);
  ctx.lineTo(445, 130);
  ctx.lineTo(410, 198);
  ctx.lineTo(290, 206);
  ctx.closePath();
  ctx.stroke();

  const pins: [number, number, string][] = [
    [275, 118, '#10B981'],
    [340, 104, '#F59E0B'],
    [392, 148, '#10B981'],
    [310, 170, '#38BDF8'],
    [365, 178, '#10B981'],
  ];
  pins.forEach(([px, py, col]) => {
    ctx.beginPath();
    ctx.arc(px, py, 7, 0, Math.PI * 2);
    ctx.fillStyle = col;
    ctx.fill();
  });

  // Bottom KPI footer cards
  const kpis = [
    ['2 996', 'TESTS OK', '#34D399'],
    ['0 VULN', 'RGPD SAFE', '#FBBF24'],
    ['487', 'USERS LIVE', '#38BDF8'],
  ] as const;
  kpis.forEach(([val, lbl, col], idx) => {
    const x = 178 + idx * 109;
    ctx.fillStyle = '#111827';
    ctx.fillRect(x, 236, 102, 70);
    ctx.fillStyle = col;
    ctx.font = 'bold 20px monospace';
    ctx.fillText(val, x + 10, 268);
    ctx.fillStyle = '#94A3B8';
    ctx.font = '10px monospace';
    ctx.fillText(lbl, x + 10, 290);
  });

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/* ============================================================================
 * Helper: Sculpted 3D Decision Speech Bubble with Pointed Tail
 * ========================================================================== */
function makeSpeechBubble3D(opts: {
  title: string;
  subtitle: string;
  accentHex: string;
  m: StudioMaterials;
}): THREE.Group {
  const bubble = new THREE.Group();

  // Main beveled 3D bubble body
  const shell = new THREE.Mesh(
    new RoundedBoxGeometry(0.92, 0.38, 0.11, 4, 0.045),
    new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.25,
      metalness: 0.45,
    })
  );
  shell.castShadow = true;
  bubble.add(shell);

  // Glowing accent rim frame
  const accentNum = new THREE.Color(opts.accentHex).getHex();
  const rim = new THREE.Mesh(
    new RoundedBoxGeometry(0.94, 0.4, 0.08, 4, 0.048),
    new THREE.MeshStandardMaterial({
      color: accentNum,
      emissive: accentNum,
      emissiveIntensity: 0.75,
      roughness: 0.2,
    })
  );
  rim.position.z = -0.01;
  bubble.add(rim);

  // Pointed triangular 3D speech-bubble tail pointing down toward the decision neuron!
  const tail = new THREE.Mesh(
    new THREE.ConeGeometry(0.085, 0.17, 4),
    new THREE.MeshStandardMaterial({
      color: accentNum,
      emissive: accentNum,
      emissiveIntensity: 0.6,
      roughness: 0.25,
    })
  );
  tail.rotation.z = Math.PI;
  tail.rotation.y = Math.PI / 4;
  tail.position.set(0, -0.26, 0);
  bubble.add(tail);

  // Crisp double-sided decision text plates (readable from front & back!)
  const labelTex = makeLabelTexture({
    bg: '#0B1220',
    fg: '#F8FAFC',
    accent: opts.accentHex,
    lines: [opts.title, opts.subtitle],
    width: 384,
    height: 160,
  });
  const plateMat = new THREE.MeshBasicMaterial({ map: labelTex });
  const frontFace = new THREE.Mesh(new THREE.PlaneGeometry(0.84, 0.31), plateMat);
  frontFace.position.z = 0.058;
  bubble.add(frontFace);
  const backFace = new THREE.Mesh(new THREE.PlaneGeometry(0.84, 0.31), plateMat);
  backFace.rotation.y = Math.PI;
  backFace.position.z = -0.058;
  bubble.add(backFace);

  return bubble;
}

/* ============================================================================
 * 10. LIVING 3D NEURAL NETWORK + FIRING SYNAPSES + 3D DECISION SPEECH BUBBLES
 * ========================================================================== */
export function buildAiVisionPipelineModel(m: StudioMaterials): ProceduralArtifact {
  const group = new THREE.Group();

  // Sleek Circular Optical-Compute Base Ring
  const emitterBase = new THREE.Mesh(
    new THREE.CylinderGeometry(1.18, 1.32, 0.1, 48),
    m.anodizedDark
  );
  emitterBase.position.y = 0.16;
  emitterBase.receiveShadow = true;
  group.add(emitterBase);

  const emitterRing = new THREE.Mesh(new THREE.TorusGeometry(1.12, 0.016, 10, 64), m.accentGlow);
  emitterRing.rotation.x = Math.PI / 2;
  emitterRing.position.y = 0.215;
  group.add(emitterRing);

  // Define 4 True 3D Depth Layers of Neurons (Input -> Hidden 1 -> Hidden 2 -> Output Decisions)
  // Layout flows from left (-X) to right (+X) and gently upward toward the 3D Decision Speech Bubbles!
  interface NeuronRef {
    mesh: THREE.Mesh;
    halo: THREE.Mesh;
    mat: THREE.MeshStandardMaterial;
    layerIdx: number;
    pos: THREE.Vector3;
    phase: number;
  }

  const layerConfigs: { x: number; pts: [number, number][]; color: number }[] = [
    // Layer 0: Input Vision / Features (5 neurons)
    {
      x: -1.16,
      color: 0x38bdf8,
      pts: [
        [0.44, -0.45],
        [0.86, -0.56],
        [0.66, 0.0],
        [0.44, 0.45],
        [0.86, 0.56],
      ],
    },
    // Layer 1: Hidden Conv / CLIP (6 neurons)
    {
      x: -0.42,
      color: 0x10b981,
      pts: [
        [0.38, -0.56],
        [0.78, -0.4],
        [1.12, -0.18],
        [0.46, 0.18],
        [0.96, 0.34],
        [0.54, 0.56],
      ],
    },
    // Layer 2: Hidden Attention / RL Policy (5 neurons)
    {
      x: 0.34,
      color: 0x34d399,
      pts: [
        [0.48, -0.44],
        [0.94, -0.3],
        [0.68, 0.04],
        [1.02, 0.3],
        [0.48, 0.44],
      ],
    },
    // Layer 3: Output Decision Nodes (3 fanned neurons directly feeding the 3 non-overlapping 3D speech bubbles!)
    {
      x: 0.96,
      color: 0xf59e0b,
      pts: [
        [0.94, -0.44],
        [1.02, -0.02],
        [0.52, 0.48],
      ],
    },
  ];

  const layers: NeuronRef[][] = [];
  const allNeurons: NeuronRef[] = [];

  const neuronGeo = new THREE.SphereGeometry(0.088, 22, 22);
  const haloGeo = new THREE.SphereGeometry(0.135, 16, 16);

  layerConfigs.forEach((cfg, lIdx) => {
    const arr: NeuronRef[] = [];
    cfg.pts.forEach(([ny, nz], nIdx) => {
      const pos = new THREE.Vector3(cfg.x, ny, nz);
      const mat = new THREE.MeshStandardMaterial({
        color: cfg.color,
        emissive: cfg.color,
        emissiveIntensity: 0.35,
        roughness: 0.18,
        metalness: 0.25,
      });
      const mesh = new THREE.Mesh(neuronGeo, mat);
      mesh.position.copy(pos);
      mesh.castShadow = true;
      group.add(mesh);

      const haloMat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: 0.14,
      });
      const halo = new THREE.Mesh(haloGeo, haloMat);
      halo.position.copy(pos);
      group.add(halo);

      const ref: NeuronRef = { mesh, halo, mat, layerIdx: lIdx, pos, phase: nIdx * 0.45 };
      arr.push(ref);
      allNeurons.push(ref);
    });
    layers.push(arr);
  });

  // Curved 3D Synapse Axons + Animated Action-Potential Impulses Racing Across Layers!
  interface SynapsePulse {
    curve: THREE.CatmullRomCurve3;
    pulse: THREE.Mesh;
    layerIdx: number;
    offset: number;
    speed: number;
  }
  const synapsePulses: SynapsePulse[] = [];

  const synapseMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    emissive: 0x0f766e,
    emissiveIntensity: 0.25,
    roughness: 0.3,
    metalness: 0.5,
    transparent: true,
    opacity: 0.55,
  });

  const pulseGeo = new THREE.SphereGeometry(0.036, 10, 10);

  for (let l = 0; l < layers.length - 1; l++) {
    const srcLayer = layers[l];
    const dstLayer = layers[l + 1];

    srcLayer.forEach((src, si) => {
      // Connect each neuron to 2–3 closest target neurons for clean, readable organic topology
      const sortedDst = [...dstLayer].sort(
        (a, b) => src.pos.distanceTo(a.pos) - src.pos.distanceTo(b.pos)
      );
      const targets = sortedDst.slice(0, l === 2 ? 2 : 3);

      targets.forEach((dst, ti) => {
        const mid = src.pos.clone().lerp(dst.pos, 0.5);
        mid.y += ((si + ti) % 2 === 0 ? 0.08 : -0.06);
        mid.z += ((si - ti) % 2 === 0 ? 0.07 : -0.07);

        const curve = new THREE.CatmullRomCurve3([src.pos.clone(), mid, dst.pos.clone()]);
        const axon = new THREE.Mesh(new THREE.TubeGeometry(curve, 16, 0.011, 6, false), synapseMat);
        group.add(axon);

        // Attach a traveling action-potential photon on primary synapses
        if ((si + ti) % 2 === 0) {
          const pCol = l === 2 ? 0xfbbf24 : l === 1 ? 0x34d399 : 0x38bdf8;
          const pulse = new THREE.Mesh(pulseGeo, new THREE.MeshBasicMaterial({ color: pCol }));
          group.add(pulse);
          synapsePulses.push({
            curve,
            pulse,
            layerIdx: l,
            offset: (si * 0.19 + ti * 0.31) % 1,
            speed: 0.52,
          });
        }
      });
    });
  }

  // --- 3 SCULPTED 3D DECISION SPEECH BUBBLES FANNED CLEANLY (ZERO OVERLAP FROM FRONT OR SIDE!) ---
  const outputLayer = layers[3];
  const bubbleSpecs = [
    {
      title: 'SINISTRE AUTO',
      subtitle: 'YOLO · CONF 96%',
      accentHex: '#10B981',
      pos: new THREE.Vector3(0.08, 1.54, -0.4),
      rotY: 0.14,
      scale: 0.8,
      neuronPos: outputLayer[0].pos,
    },
    {
      title: 'DECISION: KEEP',
      subtitle: 'CLIP -98.48% · VLM',
      accentHex: '#F59E0B',
      pos: new THREE.Vector3(1.06, 1.62, -0.04),
      rotY: -0.05,
      scale: 0.84,
      neuronPos: outputLayer[1].pos,
    },
    {
      title: 'KEYFRAME OK',
      subtitle: '11.8 ms CPU · RL',
      accentHex: '#38BDF8',
      pos: new THREE.Vector3(1.1, 1.02, 0.52),
      rotY: -0.18,
      scale: 0.8,
      neuronPos: outputLayer[2].pos,
    },
  ];

  const bubbles: { obj: THREE.Group; baseY: number; baseScale: number; phase: number }[] = [];
  bubbleSpecs.forEach((spec, idx) => {
    const b = makeSpeechBubble3D({
      title: spec.title,
      subtitle: spec.subtitle,
      accentHex: spec.accentHex,
      m,
    });
    b.position.copy(spec.pos);
    b.rotation.y = spec.rotY;
    b.scale.setScalar(spec.scale);
    group.add(b);
    bubbles.push({ obj: b, baseY: spec.pos.y, baseScale: spec.scale, phase: idx * 2.1 });

    // Glowing neural speech tether connecting each firing output neuron directly into its speech bubble tail!
    const tailTip = new THREE.Vector3(spec.pos.x, spec.pos.y - 0.28 * spec.scale, spec.pos.z);
    const mid = spec.neuronPos.clone().lerp(tailTip, 0.5);
    mid.y += 0.08;
    const tetherCurve = new THREE.CatmullRomCurve3([spec.neuronPos.clone(), mid, tailTip]);
    const tether = new THREE.Mesh(
      new THREE.TubeGeometry(tetherCurve, 12, 0.012, 6, false),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(spec.accentHex).getHex(),
        transparent: true,
        opacity: 0.65,
      })
    );
    group.add(tether);
  });

  return {
    group,
    update: (elapsed) => {
      // Cascading forward-pass activation wave traveling across layers 0 -> 1 -> 2 -> 3
      const wavePhase = (elapsed * 0.65) % 1.35;

      allNeurons.forEach((n) => {
        const layerPeakTime = n.layerIdx * 0.26;
        const dist = Math.abs(wavePhase - layerPeakTime);
        const fire = Math.exp(-(dist * dist) / 0.022);
        n.mat.emissiveIntensity = 0.28 + fire * 1.9;
        const s = 1 + fire * 0.24;
        n.mesh.scale.setScalar(s);
        n.halo.scale.setScalar(1 + fire * 0.45);
      });

      synapsePulses.forEach((sp) => {
        const segStart = sp.layerIdx * 0.24;
        const localT = ((elapsed * sp.speed + sp.offset - segStart) % 1 + 1) % 1;
        sp.curve.getPointAt(localT, sp.pulse.position);
      });

      // Speech bubbles gently bob and pulse when activation wave hits output layer 3!
      const outDist = Math.abs(wavePhase - 0.78);
      const outFire = Math.exp(-(outDist * outDist) / 0.03);
      bubbles.forEach((b, idx) => {
        b.obj.position.y = b.baseY + Math.sin(elapsed * 1.8 + b.phase) * 0.032;
        const activeBoost = idx === 1 ? outFire * 0.1 : outFire * 0.05;
        b.obj.scale.setScalar(b.baseScale * (1 + activeBoost));
      });
    },
  };
}

/* ============================================================================
 * 11. FULL-STACK KINETIC ARCHITECTURAL DIORAMA (SURPRISE!)
 *     Machined Laptop Web UI <-> Clean-Arch Crystal Gyroscope <-> SQL Vault <-> AI Orb
 * ========================================================================== */
export function buildCloudStackModel(m: StudioMaterials): ProceduralArtifact {
  const group = new THREE.Group();

  // --- 1. FRONT-LEFT: Sleek Machined Aluminum Laptop Displaying Live Web UI & Map ---
  const laptop = new THREE.Group();
  laptop.position.set(-0.96, 0.22, 0.48);
  laptop.rotation.y = 0.56;
  group.add(laptop);

  const lapBase = new THREE.Mesh(new RoundedBoxGeometry(0.92, 0.04, 0.62, 3, 0.015), m.brushedAlu);
  lapBase.castShadow = true;
  laptop.add(lapBase);

  const kbPad = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.008, 0.34), m.anodizedDark);
  kbPad.position.set(0, 0.022, -0.06);
  laptop.add(kbPad);

  const trackpad = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.006, 0.16), m.charcoalMatte);
  trackpad.position.set(0, 0.022, 0.19);
  laptop.add(trackpad);

  // Hinged Laptop Screen Lid
  const lidGroup = new THREE.Group();
  lidGroup.position.set(0, 0.02, -0.3);
  lidGroup.rotation.x = -0.26;
  laptop.add(lidGroup);

  const lidShell = new THREE.Mesh(new RoundedBoxGeometry(0.92, 0.6, 0.028, 3, 0.012), m.brushedAlu);
  lidShell.position.set(0, 0.3, 0);
  lidShell.castShadow = true;
  lidGroup.add(lidShell);

  const webScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.84, 0.52),
    new THREE.MeshBasicMaterial({ map: makeWebAppScreenTexture() })
  );
  webScreen.position.set(0, 0.3, 0.016);
  lidGroup.add(webScreen);

  // --- 2. CENTER: Kinetic Clean-Architecture Crystal Gyroscope (Domain / API / Security) ---
  const coreGroup = new THREE.Group();
  coreGroup.position.set(0, 0.96, -0.04);
  group.add(coreGroup);

  // Inner faceted glowing emerald Domain Crystal
  const crystal = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.28, 0),
    new THREE.MeshStandardMaterial({
      color: 0x34d399,
      emissive: 0x059669,
      emissiveIntensity: 0.95,
      roughness: 0.14,
      metalness: 0.55,
    })
  );
  coreGroup.add(crystal);

  // 3 Counter-Rotating Precision Gimbal Rings (Application / Security / Infrastructure)
  const ringInner = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.022, 12, 48), m.copperGlow);
  coreGroup.add(ringInner);

  const ringMid = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.02, 12, 56), m.brushedAlu);
  ringMid.rotation.x = Math.PI / 3;
  coreGroup.add(ringMid);

  const ringOuter = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.016, 12, 64), m.accentGlow);
  ringOuter.rotation.y = Math.PI / 4;
  coreGroup.add(ringOuter);

  // Pedestal Emitter Socket directly beneath the floating core
  const coreSocket = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.5, 0.1, 32), m.anodizedDark);
  coreSocket.position.set(0, 0.16, -0.04);
  group.add(coreSocket);

  // --- 3. REAR-RIGHT: Translucent Glass & Brushed-Alu SQL Database Vault ---
  const dbGroup = new THREE.Group();
  dbGroup.position.set(0.96, 0.2, -0.46);
  group.add(dbGroup);

  const dbCapBot = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.44, 0.08, 32), m.anodizedDark);
  dbCapBot.position.y = 0.04;
  dbGroup.add(dbCapBot);
  const dbCapTop = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.08, 32), m.brushedAlu);
  dbCapTop.position.y = 0.98;
  dbCapTop.castShadow = true;
  dbGroup.add(dbCapTop);

  // Clear Glass Cylinder Sleeve
  const dbGlass = new THREE.Mesh(
    new THREE.CylinderGeometry(0.39, 0.39, 0.88, 32, 1, true),
    m.clearGlass
  );
  dbGlass.position.y = 0.51;
  dbGroup.add(dbGlass);

  // 3 Stacked Illuminated Cyan/Emerald SQL Data Disks rotating inside glass vault!
  const dbDisks: THREE.Mesh[] = [];
  for (let d = 0; d < 3; d++) {
    const disk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.31, 0.31, 0.1, 28),
      new THREE.MeshStandardMaterial({
        color: d === 1 ? 0x38bdf8 : 0x10b981,
        emissive: d === 1 ? 0x0284c7 : 0x059669,
        emissiveIntensity: 0.6,
        roughness: 0.2,
        metalness: 0.65,
      })
    );
    disk.position.y = 0.26 + d * 0.25;
    dbGroup.add(disk);
    dbDisks.push(disk);
  }

  // 3 Vertical Copper Structural Rods around the SQL Vault
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.92, 10), m.copper);
    rod.position.set(Math.cos(a) * 0.41, 0.51, Math.sin(a) * 0.41);
    dbGroup.add(rod);
  }

  // --- 4. TOP-RIGHT: Floating Gemini AI / SSE Streaming Satellite Orb (clean clearance above SQL Vault!) ---
  const aiOrb = new THREE.Group();
  aiOrb.position.set(0.96, 1.76, 0.24);
  group.add(aiOrb);

  const orbCore = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.18, 1),
    new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: 0xd97706,
      emissiveIntensity: 0.85,
      roughness: 0.2,
      metalness: 0.7,
    })
  );
  aiOrb.add(orbCore);
  const orbRing = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.015, 10, 40), m.accentGlow);
  orbRing.rotation.x = Math.PI / 2.4;
  aiOrb.add(orbRing);

  // --- 5. SWEEPING 3D FIBER-OPTIC DATA HIGHWAYS + BIDIRECTIONAL GLOWING PACKETS ---
  interface DataHighway {
    curve: THREE.CatmullRomCurve3;
    packetA: THREE.Mesh;
    packetB: THREE.Mesh;
    speed: number;
  }
  const highways: DataHighway[] = [];

  const highwaySpecs: { pts: [number, number, number][]; color: number; speed: number }[] = [
    // Browser UI <-> Clean Architecture Core (HTTPS / SignalR)
    {
      pts: [[-0.78, 0.62, 0.28], [-0.46, 0.94, 0.22], [-0.12, 0.96, 0.02]],
      color: 0x34d399,
      speed: 0.62,
    },
    // Clean Architecture Core <-> SQL Database Vault (Queries / EF)
    {
      pts: [[0.14, 0.92, -0.08], [0.56, 0.92, -0.28], [0.92, 0.72, -0.44]],
      color: 0x38bdf8,
      speed: 0.54,
    },
    // Clean Architecture Core <-> Gemini AI SSE Satellite (AI Stream / 0 PII)
    {
      pts: [[0.1, 1.08, 0.04], [0.54, 1.56, 0.16], [0.94, 1.74, 0.24]],
      color: 0xfbbf24,
      speed: 0.72,
    },
    // Browser UI <-> AI Satellite Direct Live SSE Stream
    {
      pts: [[-0.72, 0.74, 0.42], [0.12, 1.66, 0.62], [0.9, 1.74, 0.26]],
      color: 0xf59e0b,
      speed: 0.44,
    },
  ];

  const pktGeo = new THREE.SphereGeometry(0.04, 12, 12);

  highwaySpecs.forEach((h) => {
    const curve = new THREE.CatmullRomCurve3(h.pts.map((p) => new THREE.Vector3(...p)));
    const tube = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 30, 0.012, 8, false),
      new THREE.MeshBasicMaterial({ color: h.color, transparent: true, opacity: 0.38 })
    );
    group.add(tube);

    const pMat = new THREE.MeshBasicMaterial({ color: h.color });
    const packetA = new THREE.Mesh(pktGeo, pMat);
    const packetB = new THREE.Mesh(pktGeo, pMat);
    group.add(packetA, packetB);
    highways.push({ curve, packetA, packetB, speed: h.speed });
  });

  return {
    group,
    update: (elapsed) => {
      crystal.rotation.y = elapsed * 0.7;
      crystal.rotation.x = elapsed * 0.45;
      ringInner.rotation.x = elapsed * 0.95;
      ringInner.rotation.y = elapsed * 0.4;
      ringMid.rotation.y = -elapsed * 0.65;
      ringMid.rotation.z = elapsed * 0.35;
      ringOuter.rotation.z = elapsed * 0.48;
      ringOuter.rotation.x = Math.sin(elapsed * 0.7) * 0.35;

      aiOrb.position.y = 1.76 + Math.sin(elapsed * 1.9) * 0.055;
      orbCore.rotation.y = -elapsed * 0.8;
      orbRing.rotation.z = elapsed * 1.2;

      dbDisks.forEach((disk, idx) => {
        disk.rotation.y = elapsed * (idx % 2 === 0 ? 0.6 : -0.6);
      });

      highways.forEach((hw, i) => {
        const tA = (elapsed * hw.speed + i * 0.2) % 1;
        const tB = 1 - ((elapsed * hw.speed + i * 0.2 + 0.5) % 1);
        hw.curve.getPointAt(tA, hw.packetA.position);
        hw.curve.getPointAt(tB, hw.packetB.position);
      });
    },
  };
}
