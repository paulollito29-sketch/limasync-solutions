import * as THREE from "three";

/**
 * Creates a rounded-rectangle ShapeGeometry with normalized [0..1] UVs
 * so Retina OLED CanvasTextures map cleanly with true rounded screen corners.
 */
export function createRoundedPlaneGeometry(width: number, height: number, radius: number, segments = 24) {
  const s = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  s.moveTo(x + radius, y);
  s.lineTo(x + width - radius, y);
  s.quadraticCurveTo(x + width, y, x + width, y + radius);
  s.lineTo(x + width, y + height - radius);
  s.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  s.lineTo(x + radius, y + height);
  s.quadraticCurveTo(x, y + height, x, y + height - radius);
  s.lineTo(x, y + radius);
  s.quadraticCurveTo(x, y, x + radius, y);

  const geo = new THREE.ShapeGeometry(s, segments);
  const pos = geo.attributes.position;
  const uvs = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    const px = pos.getX(i);
    const py = pos.getY(i);
    uvs[i * 2] = (px - x) / width;
    uvs[i * 2 + 1] = (py - y) / height;
  }
  geo.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  return geo;
}

/**
 * Creates an extruded rounded-rectangle chassis centered on Z = 0.
 */
export function createRoundedExtrudeGeometry(
  width: number,
  height: number,
  radius: number,
  depth: number,
  bevelSize = 0.03
) {
  const s = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  s.moveTo(x + radius, y);
  s.lineTo(x + width - radius, y);
  s.quadraticCurveTo(x + width, y, x + width, y + radius);
  s.lineTo(x + width, y + height - radius);
  s.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  s.lineTo(x + radius, y + height);
  s.quadraticCurveTo(x, y + height, x, y + height - radius);
  s.lineTo(x, y + radius);
  s.quadraticCurveTo(x, y, x + radius, y);

  const geo = new THREE.ExtrudeGeometry(s, {
    depth,
    bevelEnabled: true,
    bevelThickness: bevelSize,
    bevelSize,
    bevelSegments: 8,
    curveSegments: 24,
  });
  geo.translate(0, 0, -depth / 2);
  return geo;
}

/**
 * Generates a bright Apple/Stripe-style HDR studio PMREM environment map
 * so metallic aluminum, titanium, and glass surfaces gleam realistically.
 */
export function buildBrightStudioEnv(renderer: THREE.WebGLRenderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x3b4d8a);

  const panels: Array<{
    color: number;
    intensity: number;
    pos: [number, number, number];
    scale: [number, number, number];
  }> = [
    { color: 0xffffff, intensity: 4.2, pos: [0, 10, 6], scale: [18, 5, 1] },
    { color: 0xffffff, intensity: 3.4, pos: [-9, 4, 7], scale: [10, 8, 1] },
    { color: 0xffffff, intensity: 3.0, pos: [9, 3, 7], scale: [10, 8, 1] },
    { color: 0xe0f2fe, intensity: 2.6, pos: [0, -8, 6], scale: [16, 6, 1] },
    { color: 0x38bdf8, intensity: 2.8, pos: [-10, 0, -4], scale: [12, 10, 1] },
    { color: 0xf472b6, intensity: 2.4, pos: [10, 0, -4], scale: [12, 10, 1] },
    { color: 0xc084fc, intensity: 2.2, pos: [0, 5, -10], scale: [16, 8, 1] },
  ];

  const geo = new THREE.PlaneGeometry(1, 1);
  for (const p of panels) {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(p.color).multiplyScalar(p.intensity),
      side: THREE.DoubleSide,
    });
    const m = new THREE.Mesh(geo, mat);
    m.position.set(...p.pos);
    m.scale.set(...p.scale);
    m.lookAt(0, 0, 0);
    envScene.add(m);
  }

  const rt = pmrem.fromScene(envScene, 0.03);
  geo.dispose();
  envScene.traverse((obj) => {
    if (obj instanceof THREE.Mesh && obj.material instanceof THREE.Material) {
      obj.material.dispose();
    }
  });
  pmrem.dispose();
  return rt;
}
