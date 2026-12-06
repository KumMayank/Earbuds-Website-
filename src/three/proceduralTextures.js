import * as THREE from 'three';

/**
 * Generates a fine micro-perforated speaker mesh texture + bump map on an offscreen canvas.
 */
export function createSpeakerMeshTextures() {
  const size = 256;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d');

  // Metallic weave base
  ctx.fillStyle = '#3a3d3b';
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#ffffff';
  bCtx.fillRect(0, 0, size, size);

  const step = 16;
  for (let y = step / 2; y < size; y += step) {
    const rowOffset = Math.floor(y / step) % 2 === 0 ? 0 : step / 2;
    for (let x = step / 2; x < size; x += step) {
      const px = (x + rowOffset) % size;
      // Dark acoustic hole
      ctx.beginPath();
      ctx.arc(px, y, 4.4, 0, Math.PI * 2);
      ctx.fillStyle = '#111211';
      ctx.fill();

      // Subtle rim highlight
      ctx.beginPath();
      ctx.arc(px - 0.6, y - 0.6, 4.6, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(201, 203, 199, 0.22)';
      ctx.lineWidth = 0.8;
      ctx.stroke();

      // Bump depression
      bCtx.beginPath();
      bCtx.arc(px, y, 4.5, 0, Math.PI * 2);
      bCtx.fillStyle = '#1a1a1a';
      bCtx.fill();
    }
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(3, 3);
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(3, 3);

  return { map, bumpMap };
}

/**
 * Generates a subtle micro-grain roughness map for matte soft-touch electronics finish.
 */
export function createMatteGrainTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const imgData = ctx.createImageData(size, size);
  const data = imgData.data;

  // Deterministic pseudo-random grain for consistent matte feel
  let seed = 4219;
  const nextRand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < data.length; i += 4) {
    const v = Math.floor(175 + nextRand() * 48);
    data[i] = v;
    data[i + 1] = v;
    data[i + 2] = v;
    data[i + 3] = 255;
  }
  ctx.putImageData(imgData, 0, 0);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  return tex;
}

/**
 * Generates brushed metal anisotropy-like streak texture for hinge & contacts.
 */
export function createBrushedMetalTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#c8cac6';
  ctx.fillRect(0, 0, size, size);

  let seed = 9187;
  const nextRand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let y = 0; y < size; y++) {
    const shade = Math.floor(170 + nextRand() * 70);
    ctx.fillStyle = `rgb(${shade}, ${shade}, ${shade})`;
    ctx.fillRect(0, y, size, 1);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}
