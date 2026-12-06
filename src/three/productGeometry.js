import * as THREE from 'three';

const CASE_RX = 1.02;
const CASE_RY = 0.84;
const CASE_RZ = 0.48;
export const CASE_SPLIT_Y = 0.24;
export const HINGE_PIVOT = [0, CASE_SPLIT_Y, -CASE_RZ + 0.035];

/**
 * Evaluates a point on the seamless pebble superellipse surface.
 * u in [-1, 1] maps bottom to top; theta in [0, 2*PI] maps around Y axis.
 */
function pebblePoint(u, theta, scale = 1.0) {
  const clampedU = Math.max(-1, Math.min(1, u));
  const y = clampedU * CASE_RY * scale;

  // Vertical squircle profile: smooth flat-ish mid-section, soft domed poles
  const expV = 2.75;
  const profile = Math.pow(Math.max(0, 1 - Math.pow(Math.abs(clampedU), expV)), 1 / expV);

  // Horizontal squircle cross-section
  const expH = 3.1;
  const cosT = Math.cos(theta);
  const sinT = Math.sin(theta);
  const denom = Math.pow(
    Math.pow(Math.abs(cosT), expH) + Math.pow(Math.abs(sinT), expH),
    1 / expH
  );
  const rH = denom > 1e-5 ? 1 / denom : 1;

  const x = CASE_RX * scale * profile * rH * cosT;
  const z = CASE_RZ * scale * profile * rH * sinT;
  return [x, y, z];
}

/**
 * Helper to build a triangle-indexed BufferGeometry from concentric rings of vertices.
 * Each ring must have `radialSegments + 1` vertices (closing seam at theta = 0 and 2*PI).
 */
function buildRingMesh(rings, radialSegments, flipWinding = false) {
  const positions = [];
  const uvs = [];
  const indices = [];
  const stride = radialSegments + 1;

  for (let r = 0; r < rings.length; r++) {
    const vCoord = r / (rings.length - 1);
    for (let s = 0; s <= radialSegments; s++) {
      const pt = rings[r][s];
      positions.push(pt[0], pt[1], pt[2]);
      uvs.push(s / radialSegments, vCoord);
    }
  }

  for (let r = 0; r < rings.length - 1; r++) {
    for (let s = 0; s < radialSegments; s++) {
      const a = r * stride + s;
      const b = a + 1;
      const c = (r + 1) * stride + s;
      const d = c + 1;

      if (flipWinding) {
        indices.push(a, b, c);
        indices.push(b, d, c);
      } else {
        indices.push(a, c, b);
        indices.push(b, c, d);
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Generates the lower charging case shell with beveled lip and recessed top perimeter.
 */
export function createPebbleCaseBaseGeometry(radialSegments = 72, verticalRings = 28) {
  const splitU = CASE_SPLIT_Y / CASE_RY;
  const rings = [];

  // 1. Outer shell from bottom pole (-1) up to splitU
  for (let r = 0; r <= verticalRings; r++) {
    const t = r / verticalRings;
    // Ease ring density near bottom pole for smooth shading
    const u = -1 + (splitU + 1) * (1 - Math.cos((t * Math.PI) / 2));
    const ring = [];
    for (let s = 0; s <= radialSegments; s++) {
      const theta = (s / radialSegments) * Math.PI * 2;
      ring.push(pebblePoint(u, theta, 1.0));
    }
    rings.push(ring);
  }

  // 2. Crisp chamfered parting-line lip stepping inward
  const outerRim = rings[rings.length - 1];
  const bevelRim = outerRim.map(([x, y, z]) => [x * 0.985, y + 0.004, z * 0.985]);
  const innerWallTop = outerRim.map(([x, y, z]) => [x * 0.94, y - 0.012, z * 0.92]);
  const innerDeckPerimeter = outerRim.map(([x, y, z]) => [x * 0.91, CASE_SPLIT_Y - 0.08, z * 0.88]);
  rings.push(bevelRim, innerWallTop, innerDeckPerimeter);

  // 3. Close top deck cleanly to center with subtle concave cradle impression
  const deckRings = 8;
  for (let d = 1; d <= deckRings; d++) {
    const frac = 1 - d / deckRings;
    const ring = [];
    for (let s = 0; s <= radialSegments; s++) {
      const basePt = innerDeckPerimeter[s];
      const px = basePt[0] * frac;
      const pz = basePt[2] * frac;
      // Subtle molded depression around left & right cradle centers
      const distL = Math.hypot((px + 0.4) / 0.24, pz / 0.22);
      const distR = Math.hypot((px - 0.4) / 0.24, pz / 0.22);
      const wellL = distL < 1 ? Math.cos(distL * Math.PI * 0.5) * 0.08 : 0;
      const wellR = distR < 1 ? Math.cos(distR * Math.PI * 0.5) * 0.08 : 0;
      const py = CASE_SPLIT_Y - 0.08 - Math.max(wellL, wellR);
      ring.push([px, py, pz]);
    }
    rings.push(ring);
  }

  return buildRingMesh(rings, radialSegments, false);
}

/**
 * Generates the sculpted internal tray insert with deep left & right earbud pockets.
 */
export function createCaseTrayGeometry(radialSegments = 64) {
  const splitU = CASE_SPLIT_Y / CASE_RY;
  const rings = [];

  // Perimeter inside the outer shell lip
  const rim = [];
  for (let s = 0; s <= radialSegments; s++) {
    const theta = (s / radialSegments) * Math.PI * 2;
    const [x, , z] = pebblePoint(splitU, theta, 0.915);
    rim.push([x, CASE_SPLIT_Y - 0.055, z]);
  }
  rings.push(rim);

  const deckSteps = 14;
  for (let d = 1; d <= deckSteps; d++) {
    const frac = 1 - d / deckSteps;
    const ring = [];
    for (let s = 0; s <= radialSegments; s++) {
      const px = rim[s][0] * frac;
      const pz = rim[s][2] * frac;

      // Two deep sculpted cavities for left & right earbuds
      const dLeft = Math.hypot((px + 0.39) / 0.23, (pz - 0.01) / 0.21);
      const dRight = Math.hypot((px - 0.39) / 0.23, (pz - 0.01) / 0.21);
      const cavityL = dLeft < 1 ? Math.pow(Math.cos(dLeft * Math.PI * 0.5), 1.4) * 0.36 : 0;
      const cavityR = dRight < 1 ? Math.pow(Math.cos(dRight * Math.PI * 0.5), 1.4) * 0.36 : 0;

      // Subtle center saddle groove
      const centerRidge = Math.exp(-Math.pow(px / 0.14, 2)) * 0.015;
      const py = CASE_SPLIT_Y - 0.055 - Math.max(cavityL, cavityR) + centerRidge;
      ring.push([px, py, pz]);
    }
    rings.push(ring);
  }

  return buildRingMesh(rings, radialSegments, true);
}

/**
 * Generates the upper lid shell centered around HINGE_PIVOT so rotation.x swings around the hinge.
 */
export function createPebbleCaseLidGeometry(radialSegments = 72, verticalRings = 22) {
  const splitU = CASE_SPLIT_Y / CASE_RY;
  const [hx, hy, hz] = HINGE_PIVOT;
  const rings = [];

  // 1. Inner hollow ceiling -> down to inner rim -> outer chamfer -> outer shell -> top pole
  // Start from inner top center and sweep out & down to lip, then up outer surface to outer top pole
  const innerCeilingRings = 10;
  for (let r = 0; r < innerCeilingRings; r++) {
    const t = r / innerCeilingRings;
    const u = 1 - (1 - splitU) * Math.sin((t * Math.PI) / 2);
    const ring = [];
    for (let s = 0; s <= radialSegments; s++) {
      const theta = (s / radialSegments) * Math.PI * 2;
      const [px, py, pz] = pebblePoint(u, theta, 0.89);
      const clampedPy = Math.max(CASE_SPLIT_Y + 0.015, py - 0.05);
      ring.push([px - hx, clampedPy - hy, pz - hz]);
    }
    rings.push(ring);
  }

  // Rim transition at split line
  const innerLip = [];
  const midLip = [];
  const outerLip = [];
  for (let s = 0; s <= radialSegments; s++) {
    const theta = (s / radialSegments) * Math.PI * 2;
    const [ix, iy, iz] = pebblePoint(splitU, theta, 0.905);
    const [mx, my, mz] = pebblePoint(splitU, theta, 0.985);
    const [ox, oy, oz] = pebblePoint(splitU, theta, 1.0);
    innerLip.push([ix - hx, iy - 0.005 - hy, iz - hz]);
    midLip.push([mx - hx, my - 0.004 - hy, mz - hz]);
    outerLip.push([ox - hx, oy - hy, oz - hz]);
  }
  rings.push(innerLip, midLip, outerLip);

  // Outer shell up to top pole
  for (let r = 1; r <= verticalRings; r++) {
    const t = r / verticalRings;
    const u = splitU + (1 - splitU) * Math.sin((t * Math.PI) / 2);
    const ring = [];
    for (let s = 0; s <= radialSegments; s++) {
      const theta = (s / radialSegments) * Math.PI * 2;
      const [px, py, pz] = pebblePoint(u, theta, 1.0);
      ring.push([px - hx, py - hy, pz - hz]);
    }
    rings.push(ring);
  }

  return buildRingMesh(rings, radialSegments, false);
}

/**
 * Beveled brushed-metal rear hinge bar.
 */
export function createHingeGeometry() {
  const w = 0.72;
  const h = 0.075;
  const r = h / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-w / 2 + r, -h / 2);
  shape.lineTo(w / 2 - r, -h / 2);
  shape.absarc(w / 2 - r, 0, r, -Math.PI / 2, Math.PI / 2, false);
  shape.lineTo(-w / 2 + r, h / 2);
  shape.absarc(-w / 2 + r, 0, r, Math.PI / 2, (Math.PI * 3) / 2, false);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.04,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.01,
    bevelSegments: 4,
    curveSegments: 16,
  });
  geo.center();
  return geo;
}

/**
 * Recessed pill-shaped bezel for USB-C port.
 */
export function createUsbCBezelGeometry() {
  const w = 0.24;
  const h = 0.082;
  const r = h / 2;

  const outer = new THREE.Shape();
  outer.moveTo(-w / 2 + r, -h / 2);
  outer.lineTo(w / 2 - r, -h / 2);
  outer.absarc(w / 2 - r, 0, r, -Math.PI / 2, Math.PI / 2, false);
  outer.lineTo(-w / 2 + r, h / 2);
  outer.absarc(-w / 2 + r, 0, r, Math.PI / 2, (Math.PI * 3) / 2, false);

  const innerW = 0.195;
  const innerH = 0.052;
  const ir = innerH / 2;
  const hole = new THREE.Path();
  hole.moveTo(-innerW / 2 + ir, -innerH / 2);
  hole.lineTo(innerW / 2 - ir, -innerH / 2);
  hole.absarc(innerW / 2 - ir, 0, ir, -Math.PI / 2, Math.PI / 2, false);
  hole.lineTo(-innerW / 2 + ir, innerH / 2);
  hole.absarc(-innerW / 2 + ir, 0, ir, Math.PI / 2, (Math.PI * 3) / 2, false);
  outer.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(outer, {
    depth: 0.025,
    bevelEnabled: true,
    bevelThickness: 0.006,
    bevelSize: 0.005,
    bevelSegments: 3,
    curveSegments: 16,
  });
  geo.center();
  geo.rotateX(Math.PI / 2);
  return geo;
}

/**
 * Sculpted ergonomic earbud acoustic head (organic oval-teardrop).
 */
export function createEarbudHeadGeometry() {
  const geo = new THREE.SphereGeometry(0.165, 40, 32);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    // Elongate gently along Y/Z and flatten outer ergonomic face
    x *= 0.88;
    y *= 1.12;
    z *= 1.05;

    // Subtle concha contour taper on lower-back side
    if (y < 0) {
      const taper = 1 + y * 0.55;
      x *= Math.max(0.62, taper);
    }
    if (z > 0) {
      // Soft inward acoustic sweep
      z *= 1.08;
    }

    pos.setXYZ(i, x, y, z);
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Sleek contoured earbud stem with subtle flat front touch-control facet.
 */
export function createEarbudStemGeometry() {
  const points = [
    new THREE.Vector2(0.0, -0.34),
    new THREE.Vector2(0.036, -0.336),
    new THREE.Vector2(0.044, -0.305),
    new THREE.Vector2(0.048, -0.18),
    new THREE.Vector2(0.056, -0.02),
    new THREE.Vector2(0.072, 0.08),
    new THREE.Vector2(0.086, 0.12),
    new THREE.Vector2(0.0, 0.13),
  ];
  const geo = new THREE.LatheGeometry(points, 36);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    const y = pos.getY(i);
    let z = pos.getZ(i);

    // Subtle oval cross-section & flat touch facet on +Z side
    x *= 0.92;
    if (z > 0.024 && y > -0.24 && y < 0.05) {
      z = 0.024 + (z - 0.024) * 0.42;
    }
    pos.setXYZ(i, x, y, z);
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Soft sculpted silicone ear tip dome via LatheGeometry.
 */
export function createSiliconeTipGeometry() {
  const pts = [
    new THREE.Vector2(0.036, 0.0),
    new THREE.Vector2(0.044, 0.004),
    new THREE.Vector2(0.095, 0.018),
    new THREE.Vector2(0.118, 0.055),
    new THREE.Vector2(0.106, 0.098),
    new THREE.Vector2(0.074, 0.132),
    new THREE.Vector2(0.048, 0.142),
    new THREE.Vector2(0.038, 0.136),
    new THREE.Vector2(0.041, 0.08),
    new THREE.Vector2(0.036, 0.01),
  ];
  const geo = new THREE.LatheGeometry(pts, 36);
  geo.scale(1.06, 1.0, 0.94); // Subtle ergonomic oval tip
  geo.computeVertexNormals();
  return geo;
}
