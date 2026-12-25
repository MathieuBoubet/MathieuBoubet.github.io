import * as THREE from 'three';

/**
 * Fusionne les pièces immobiles d'un modèle procédural.
 *
 * Un modèle est écrit comme des centaines de petits `Mesh` lisibles (une broche = un cube), ce qui
 * coûte un appel de dessin et un tampon GPU par pièce. Avant le premier rendu, on fait tourner son
 * animation sur quelques instants pour repérer ce qui bouge, puis on regroupe tout le reste par
 * matériau. Le rendu est identique ; seul le nombre d'objets change.
 */

type Bakeable = THREE.Mesh<THREE.BufferGeometry, THREE.Material | THREE.Material[]>;

interface NodeSnapshot {
  /** position, rotation, échelle */
  t: number[];
  visible: boolean;
  geometry?: THREE.BufferGeometry;
  geometryVersion: number;
  material?: THREE.Material | THREE.Material[];
}

/** Instants irréguliers : évite de tomber toujours sur la même phase d'une animation périodique. */
const SAMPLE_TIMES = Array.from({ length: 40 }, (_, i) => 0.13 + i * 0.619 + (i % 5) * 0.077);

function readTransform(o: THREE.Object3D): number[] {
  const { position: p, quaternion: q, scale: s } = o;
  return [p.x, p.y, p.z, q.x, q.y, q.z, q.w, s.x, s.y, s.z];
}

function hasMoved(o: THREE.Object3D, t: number[]): boolean {
  const { position: p, quaternion: q, scale: s } = o;
  return (
    p.x !== t[0] || p.y !== t[1] || p.z !== t[2] ||
    q.x !== t[3] || q.y !== t[4] || q.z !== t[5] || q.w !== t[6] ||
    s.x !== t[7] || s.y !== t[8] || s.z !== t[9]
  );
}

function geometryVersion(geo?: THREE.BufferGeometry): number {
  if (!geo) return 0;
  let v = geo.index?.version ?? 0;
  for (const name in geo.attributes) v += (geo.attributes[name] as THREE.BufferAttribute).version;
  return v + geo.drawRange.start;
}

function materialFingerprint(mat: THREE.Material): string {
  const m = mat as THREE.MeshStandardMaterial;
  return [
    m.type,
    m.color?.getHex(),
    m.roughness,
    m.metalness,
    m.emissive?.getHex(),
    m.emissiveIntensity,
    m.envMapIntensity,
    m.opacity,
    m.transparent,
    m.visible,
    m.side,
    m.flatShading,
    m.wireframe,
    m.depthWrite,
    m.depthTest,
    m.blending,
    m.toneMapped,
    m.polygonOffset,
    m.polygonOffsetFactor,
    m.alphaTest,
    m.vertexColors,
    m.map?.uuid,
    m.emissiveMap?.uuid,
    m.normalMap?.uuid,
    m.bumpMap?.uuid,
    m.roughnessMap?.uuid,
    m.metalnessMap?.uuid,
    m.alphaMap?.uuid,
  ].join('|');
}

/** Repère les nœuds et les matériaux modifiés par `animate`. */
function* findDynamic(root: THREE.Object3D, animate?: (elapsed: number) => void) {
  const nodes = new Set<THREE.Object3D>();
  const materials = new Set<THREE.Material>();
  if (!animate) return { nodes, materials };

  const before = new Map<THREE.Object3D, NodeSnapshot>();
  const matBefore = new Map<THREE.Material, string>();
  animate(0);
  root.traverse((o) => {
    const mesh = o as Partial<Bakeable>;
    before.set(o, {
      t: readTransform(o),
      visible: o.visible,
      geometry: mesh.geometry,
      geometryVersion: geometryVersion(mesh.geometry),
      material: mesh.material,
    });
    const mats = mesh.material ? (Array.isArray(mesh.material) ? mesh.material : [mesh.material]) : [];
    mats.forEach((m) => matBefore.set(m, materialFingerprint(m)));
  });

  for (const t of SAMPLE_TIMES) {
    animate(t);
    before.forEach((snap, o) => {
      if (nodes.has(o)) return;
      const mesh = o as Partial<Bakeable>;
      if (
        o.visible !== snap.visible ||
        hasMoved(o, snap.t) ||
        mesh.geometry !== snap.geometry ||
        mesh.material !== snap.material ||
        geometryVersion(mesh.geometry) !== snap.geometryVersion
      ) {
        nodes.add(o);
      }
    });
    matBefore.forEach((print, m) => {
      if (!materials.has(m) && materialFingerprint(m) !== print) materials.add(m);
    });
    yield;
  }
  animate(0);
  return { nodes, materials };
}

function needsUv(mat: THREE.Material): boolean {
  const m = mat as THREE.MeshStandardMaterial;
  return Boolean(
    m.map || m.emissiveMap || m.normalMap || m.bumpMap || m.roughnessMap || m.metalnessMap || m.alphaMap
  );
}

function isBakeable(o: THREE.Object3D): o is Bakeable {
  if (!(o instanceof THREE.Mesh)) return false;
  if (o instanceof THREE.InstancedMesh || o instanceof THREE.SkinnedMesh) return false;
  // Les zones cliquables gardent leur objet : le lancer de rayon lit leur `userData`.
  if (Object.keys(o.userData).length > 0 || o.children.length > 0) return false;
  const geo = o.geometry as THREE.BufferGeometry;
  if (!geo.attributes.position || !geo.attributes.normal || Object.keys(geo.morphAttributes).length) {
    return false;
  }
  const mats: THREE.Material[] = Array.isArray(o.material) ? o.material : [o.material];
  // Transparence : l'ordre de dessin compte, on n'y touche pas.
  return mats.every((m) => m && m.visible && !m.transparent && !m.vertexColors && !(m as THREE.MeshStandardMaterial).wireframe);
}

interface Part {
  mesh: Bakeable;
  start: number;
  count: number;
}

interface Bucket {
  anchor: THREE.Object3D;
  material: THREE.Material;
  castShadow: boolean;
  receiveShadow: boolean;
  renderOrder: number;
  parts: Part[];
}

function mergeBucket(bucket: Bucket): THREE.Mesh {
  const uvNeeded = needsUv(bucket.material);
  let vTotal = 0;
  let iTotal = 0;
  for (const p of bucket.parts) {
    vTotal += p.mesh.geometry.attributes.position.count;
    iTotal += p.count;
  }

  const position = new Float32Array(vTotal * 3);
  const normal = new Float32Array(vTotal * 3);
  const uv = uvNeeded ? new Float32Array(vTotal * 2) : null;
  const index = vTotal > 65535 ? new Uint32Array(iTotal) : new Uint16Array(iTotal);

  const toAnchor = new THREE.Matrix4().copy(bucket.anchor.matrixWorld).invert();
  const local = new THREE.Matrix4();
  const nm = new THREE.Matrix3();
  let vo = 0;
  let io = 0;

  for (const { mesh, start, count } of bucket.parts) {
    const geo = mesh.geometry;
    const pos = geo.attributes.position as THREE.BufferAttribute;
    const nor = geo.attributes.normal as THREE.BufferAttribute;
    const tex = geo.attributes.uv as THREE.BufferAttribute | undefined;
    local.multiplyMatrices(toAnchor, mesh.matrixWorld);
    nm.getNormalMatrix(local);
    const e = local.elements;
    const n = nm.elements;

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const k = (vo + i) * 3;
      position[k] = e[0] * x + e[4] * y + e[8] * z + e[12];
      position[k + 1] = e[1] * x + e[5] * y + e[9] * z + e[13];
      position[k + 2] = e[2] * x + e[6] * y + e[10] * z + e[14];

      const nx = nor.getX(i);
      const ny = nor.getY(i);
      const nz = nor.getZ(i);
      const ax = n[0] * nx + n[3] * ny + n[6] * nz;
      const ay = n[1] * nx + n[4] * ny + n[7] * nz;
      const az = n[2] * nx + n[5] * ny + n[8] * nz;
      const len = Math.sqrt(ax * ax + ay * ay + az * az) || 1;
      normal[k] = ax / len;
      normal[k + 1] = ay / len;
      normal[k + 2] = az / len;

      if (uv && tex) {
        uv[(vo + i) * 2] = tex.getX(i);
        uv[(vo + i) * 2 + 1] = tex.getY(i);
      }
    }

    // Une échelle négative retourne les faces : on réinverse l'ordre des sommets.
    const flip = local.determinant() < 0;
    const idx = geo.index;
    for (let i = 0; i < count; i += 3) {
      const a = idx ? idx.getX(start + i) : start + i;
      const b = idx ? idx.getX(start + i + 1) : start + i + 1;
      const c = idx ? idx.getX(start + i + 2) : start + i + 2;
      index[io++] = vo + a;
      index[io++] = vo + (flip ? c : b);
      index[io++] = vo + (flip ? b : c);
    }
    vo += pos.count;
  }

  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.BufferAttribute(position, 3));
  merged.setAttribute('normal', new THREE.BufferAttribute(normal, 3));
  if (uv) merged.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  merged.setIndex(new THREE.BufferAttribute(index, 1));

  const out = new THREE.Mesh(merged, bucket.material);
  out.castShadow = bucket.castShadow;
  out.receiveShadow = bucket.receiveShadow;
  out.renderOrder = bucket.renderOrder;
  out.userData.baked = true;
  return out;
}

/** Version découpée en étapes, pour les grandes scènes préparées sans bloquer la page. */
export function* bakeStaticSteps(
  root: THREE.Object3D,
  animate?: (elapsed: number) => void
): Generator<void, void> {
  const { nodes: dynamic, materials: dynamicMats } = yield* findDynamic(root, animate);
  root.updateWorldMatrix(true, true);

  const canonical = new Map<string, THREE.Material>();
  const ids = new Map<object, number>();
  const idOf = (o: object) => {
    let id = ids.get(o);
    if (id === undefined) {
      id = ids.size;
      ids.set(o, id);
    }
    return id;
  };
  /** Deux matériaux identiques et jamais animés deviennent un seul. */
  const share = (mat: THREE.Material) => {
    if (dynamicMats.has(mat)) return mat;
    const key = materialFingerprint(mat);
    const hit = canonical.get(key);
    if (hit) return hit;
    canonical.set(key, mat);
    return mat;
  };

  const buckets = new Map<string, Bucket>();
  const absorbed = new Set<Bakeable>();

  const visit = (node: THREE.Object3D, anchor: THREE.Object3D) => {
    if (node !== root && dynamic.has(node)) {
      if (node.children.length === 0) return; // pièce animée isolée : inchangée
      anchor = node;
    } else if (!node.visible) {
      return; // masqué et jamais affiché : on laisse tel quel
    } else if (isBakeable(node)) {
      const mats = Array.isArray(node.material) ? node.material : [node.material];
      const geo = node.geometry;
      const full = geo.index ? geo.index.count : geo.attributes.position.count;
      const ranges =
        Array.isArray(node.material) && geo.groups.length > 0
          ? geo.groups.map((g) => ({
              mat: mats[g.materialIndex ?? 0],
              start: g.start,
              count: Math.min(g.count, full - g.start),
            }))
          : [{ mat: mats[0], start: 0, count: full }];
      if (ranges.every((r) => r.mat)) {
        for (const r of ranges) {
          const material = share(r.mat);
          const key = [
            idOf(anchor),
            idOf(material),
            node.castShadow,
            node.receiveShadow,
            node.renderOrder,
          ].join(':');
          let bucket = buckets.get(key);
          if (!bucket) {
            bucket = {
              anchor,
              material,
              castShadow: node.castShadow,
              receiveShadow: node.receiveShadow,
              renderOrder: node.renderOrder,
              parts: [],
            };
            buckets.set(key, bucket);
          }
          bucket.parts.push({ mesh: node, start: r.start, count: r.count });
        }
        absorbed.add(node);
      }
      return;
    }
    for (const child of node.children) visit(child, anchor);
  };
  visit(root, root);

  yield;

  const merged: { anchor: THREE.Object3D; mesh: THREE.Mesh }[] = [];
  for (const bucket of buckets.values()) {
    merged.push({ anchor: bucket.anchor, mesh: mergeBucket(bucket) });
    yield;
  }
  absorbed.forEach((mesh) => mesh.removeFromParent());
  merged.forEach(({ anchor, mesh }) => anchor.add(mesh));

  // Groupes vidés par la fusion : inutiles à parcourir à chaque image.
  const prune = (node: THREE.Object3D) => {
    for (const child of [...node.children]) prune(child);
    if (
      node !== root &&
      node.type === 'Group' &&
      node.children.length === 0 &&
      !dynamic.has(node) &&
      Object.keys(node.userData).length === 0
    ) {
      node.removeFromParent();
    }
  };
  prune(root);
}

export function bakeStatic(root: THREE.Object3D, animate?: (elapsed: number) => void): void {
  const steps = bakeStaticSteps(root, animate);
  while (!steps.next().done);
}
