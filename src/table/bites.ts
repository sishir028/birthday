import * as T from "three";
import { clamp } from "../motion";
import { height, radius, sector } from "./cake";
import { grid, mesh } from "./model";

// Each entry describes a curved bite in slice space, from the tip back to the crust.
const bites = [
  [-0.06, 0.86, 0.88, 1.89, 0.84],
  [-0.40, 0.58, 1.38, 1.93, 0.70],
  [0.24, 1.14, 1.69, 1.70, 0.64],
  [-0.53, 0.95, 2.27, 1.54, 0.57],
  [0.40, 1.20, 2.45, 0.96, 0.70]
];

function bittenEdge(x: number, y: number, count: number) {
  let z = 0;
  for (let i = 0; i < count; i++) {
    const [cx, cy, reach, across, vertical] = bites[i];
    const tooth = Math.cos(29 * (x - cx) + 17 * y + i);
    const scallops = 0.052 * Math.sqrt(1 + tooth) + 0.009 * Math.sin(y * 63 + 49 * x);
    z = Math.max(z, reach - across * (cx - x) ** 2 - vertical * (cy - y) ** 2 + scallops);
  }
  return z;
}

type Field = (x: number, y: number, z: number) => number;

// Clip crossing triangles, interpolating the original normals, colors and UVs
// at each intersection instead of hiding the dessert behind a screen mask.
function cut(source: T.BufferGeometry, field: Field) {
  const pos = source.getAttribute("anchor") ?? source.getAttribute("position");
  const distances = new Float32Array(pos.count);
  for (let i = 0; i < pos.count; i++) {
    distances[i] = field(pos.getX(i), pos.getY(i), pos.getZ(i));
  }
  const indices: number[] = [];
  const crossings: [number, number, number][] = [];
  const src = source.index?.array;
  const length = src?.length ?? pos.count;
  const face: number[] = [];
  for (let i = 0; i < length; i += 3) {
    face.length = 0;
    for (let j = 0; j < 3; j++) {
      const next = i + (j + 1) % 3;
      const a = src ? src[i + j] : i + j;
      const b = src ? src[next] : next;
      const da = distances[a], db = distances[b];
      if (da >= 0) face.push(a);
      if ((da < 0) !== (db < 0)) {
        face.push(pos.count + crossings.length);
        crossings.push([a, b, da / (da - db)]);
      }
    }
    if (face.length >= 3) indices.push(face[0], face[1], face[2]);
    if (face.length === 4) indices.push(face[0], face[2], face[3]);
  }
  const geometry = new T.BufferGeometry();
  for (const [name, attr] of Object.entries(source.attributes)) {
    if (name === "anchor") continue;
    const n = attr.itemSize;
    const values = new Float32Array((pos.count + crossings.length) * n);
    values.set(attr.array);
    let cursor = pos.count * n;
    for (const [a, b, t] of crossings) {
      for (let k = 0; k < n; k++) values[cursor++] = values[a * n + k] * (1 - t) + values[b * n + k] * t;
    }
    geometry.setAttribute(name, new T.BufferAttribute(values, n));
  }
  geometry.setIndex(indices);
  return geometry;
}

export class Dessert {
  private count = 0;
  private original: { object: T.Mesh; geometry: T.BufferGeometry }[] = [];
  private cap?: T.Mesh;
  constructor(private piece: T.Group, private filling: T.Material) {
    for (const object of piece.children) {
      if (object instanceof T.Mesh) this.original.push({ object, geometry: object.geometry });
    }
  }

  get eaten() { return this.count / (bites.length + 1); }

  nibble() {
    const [x, y, z] = bites[this.count] ?? [0.58, 0.51, 1.88];
    this.count++;
    if (this.eaten === 1) {
      this.piece.visible = false;
    } else {
      const outside: Field = (x, y, z) => z - bittenEdge(x, Math.min(y, height), this.count);
      for (const { object, geometry } of this.original) {
        if (object.geometry !== geometry) object.geometry.dispose();
        object.geometry = cut(geometry, outside);
      }
      if (this.cap) {
        this.cap.geometry.dispose();
        this.cap.removeFromParent();
      }
      // Fill the newly exposed interior with the same sponge and jam strata.
      const face = grid(114, 56, (u, v) => {
        const x = 1 - 2 * u, y = height * v;
        const z = bittenEdge(x, y, this.count);
        const shade = 0.83 + 0.14 * Math.cos(83 * y + x * 34);
        return [x, y, z, shade, clamp(u * 0.82 + z * 0.045), v];
      });
      const limit = Math.tan(sector / 2);
      const cap = cut(face, (x, _y, z) => Math.min(z * limit - Math.abs(x), radius - Math.hypot(x, z)) + 0.006);
      this.cap = mesh(this.piece, cap, this.filling);
      face.dispose();
    }
    return new T.Vector3(x, y, Math.min(1.86, z - 0.16));
  }
}
