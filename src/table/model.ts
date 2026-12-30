import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { canvas2d } from "../stage";
import { clamp, TAU } from "../motion";

export type Sample = (u: number, v: number) =>
  [x: number, y: number, z: number, shade?: number, s?: number, t?: number];

// Sample a parametric surface, keeping UVs and soft contact shading attached
// to the dough, fruit and piping when they move or are cut.
export function grid(cols: number, rows: number, sample: Sample) {
  const position: number[] = [], color: number[] = [], uv: number[] = [], index: number[] = [];
  for (let j = 0; j <= rows; j++) {
    for (let i = 0; i <= cols; i++) {
      const u = i / cols, v = j / rows;
      const [x, y, z, shade = 1, s = u, t = v] = sample(u, v);
      position.push(x, y, z);
      color.push(shade, shade, shade);
      uv.push(s, t);
      if (i < cols && j < rows) {
        const a = j * (cols + 1) + i, b = a + cols + 1;
        index.push(a, a + 1, b, a + 1, b + 1, b);
      }
    }
  }
  const mesh = new T.BufferGeometry();
  mesh.setAttribute("position", new T.Float32BufferAttribute(position, 3));
  mesh.setAttribute("color", new T.Float32BufferAttribute(color, 3));
  mesh.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  mesh.setIndex(index);
  mesh.computeVertexNormals();
  return mesh;
}

export function texture(ctx: CanvasRenderingContext2D) {
  const map = new T.CanvasTexture(ctx.canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.anisotropy = 4;
  return map;
}

export function ceramic(color: string, details: T.MeshStandardMaterialParameters = {}) {
  return new T.MeshStandardMaterial({ color, roughness: 0.54, ...details });
}

export function mesh(parent: T.Object3D, geometry: T.BufferGeometry, material: T.Material, shadow = true) {
  const object = new T.Mesh(geometry, material);
  object.castShadow = object.receiveShadow = shadow;
  parent.add(object);
  return object;
}

const sphere = new T.SphereGeometry(1, 14, 10);
const smallSphere = new T.SphereGeometry(1, 7, 5);

export function bead(parent: T.Object3D, material: T.Material, radius: number, x: number, y: number, z: number) {
  const ball = mesh(parent, radius < 0.032 ? smallSphere : sphere, material);
  ball.scale.setScalar(radius);
  ball.position.set(x, y, z);
  return ball;
}

export function tube(parent: T.Object3D, material: T.Material, radius: number, points: T.Vector3[], rings = 10) {
  const path = new T.CatmullRomCurve3(points);
  return mesh(parent, new T.TubeGeometry(path, points.length * 2, radius, rings), material);
}

// A whole decorated wedge renders in a handful of material batches rather than
// issuing a draw call per sugar pearl, seed, and rosette.
export function batch(source: T.Group, keepAnchors = false) {
  const grouped = new Map<T.Material, T.BufferGeometry[]>();
  source.updateMatrixWorld(true);
  for (const part of source.children) part.traverse(child => {
    if (!(child instanceof T.Mesh)) return;
    const material: T.Material = child.material;
    const pieces = grouped.get(material) ?? [];
    const geometry = child.geometry.clone().applyMatrix4(child.matrixWorld);
    if (keepAnchors) {
      // A whole topping, including the berry's seeds, shares one attachment
      // point. A bite takes it with its base instead of slicing a hollow shell.
      const anchors = new Float32Array(geometry.attributes.position.count * 3);
      for (let i = 0; i < anchors.length; i += 3) part.position.toArray(anchors, i);
      geometry.setAttribute("anchor", new T.BufferAttribute(anchors, 3));
    }
    pieces.push(geometry);
    grouped.set(material, pieces);
  });
  const result = new T.Group();
  grouped.forEach((pieces, material) => {
    const merged = mergeGeometries(pieces);
    if (!merged) throw new Error(`Failed to combine the ${material.name} geometry.`);
    mesh(result, merged, material);
    pieces.forEach(piece => piece.dispose());
  });
  return result;
}

export function contact(parent: T.Group, width: number, depth: number, opacity: number) {
  const ctx = canvas2d(128);
  const shade = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  shade.addColorStop(0, `rgba(61,12,21,${opacity})`);
  shade.addColorStop(0.55, `rgba(73,20,26,${opacity * 0.5})`);
  shade.addColorStop(1, "rgba(67,20,28,0)");
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, 128, 128);
  const disc = mesh(parent, new T.PlaneGeometry(width, depth), new T.MeshBasicMaterial({
    map: texture(ctx), transparent: true, depthWrite: false
  }), false);
  disc.rotation.x = -Math.PI / 2;
  return disc;
}

export function heartMold() {
  const shape = new T.Shape();
  shape.moveTo(0, -0.82);
  shape.bezierCurveTo(-0.2, -0.66, -0.98, -0.11, -0.98, 0.37);
  shape.bezierCurveTo(-0.98, 0.93, -0.38, 1.06, 0, 0.57);
  shape.bezierCurveTo(0.38, 1.06, 0.98, 0.93, 0.98, 0.37);
  shape.bezierCurveTo(0.98, -0.11, 0.2, -0.66, 0, -0.82);
  return new T.ExtrudeGeometry(shape, { depth: 0.24, bevelSize: 0.16, bevelThickness: 0.2, bevelSegments: 5, curveSegments: 9 });
}

export function softboxes() {
  const ctx = canvas2d(512, 256);
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  [ "#fff4de", "#ddad9f", "#523149", "#f2b18d", "#402237" ].forEach((c, i) => g.addColorStop(i / 4, c));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = i % 2 ? "#fff5da" : "#ffffff";
    ctx.fillRect(i * 128 + 36, 23 + i * 7, i % 2 ? 12 : 56, 85);
  }
  const map = texture(ctx);
  map.mapping = T.EquirectangularReflectionMapping;
  return map;
}

export function disposeTree(root: T.Object3D) {
  const materials = new Set<T.Material>();
  root.traverse(child => {
    if (child instanceof T.Mesh) {
      child.geometry.dispose();
      materials.add(child.material);
    }
    if (child instanceof T.Light) child.dispose();
  });
  materials.forEach(material => {
    for (const prop of Object.values(material)) if (prop instanceof T.Texture) prop.dispose();
    material.dispose();
  });
}

export function around(r: number, angle: number, height: number) {
  return new T.Vector3(r * Math.sin(angle), height, r * Math.cos(angle));
}

export function scallop(x: number, count: number) {
  return Math.sqrt(clamp(0.5 + 0.5 * Math.cos(x * TAU * count)));
}
