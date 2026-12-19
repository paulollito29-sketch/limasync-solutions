"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Generates a closed sleek stadium/rounded-capsule curve for interlocking glass links.
 */
function createStadiumCurve(halfX: number, halfY: number, plane: "XY" | "XZ", offsetX = 0) {
  const pts: THREE.Vector3[] = [];
  const steps = 96;
  const exp = 2 / 2.4; // smooth rounded-oval crystal link
  for (let i = 0; i < steps; i++) {
    const theta = (i / steps) * Math.PI * 2;
    const cos = Math.cos(theta);
    const sin = Math.sin(theta);
    const a = Math.sign(cos) * Math.pow(Math.abs(cos), exp) * halfX;
    const b = Math.sign(sin) * Math.pow(Math.abs(sin), exp) * halfY;
    if (plane === "XY") {
      pts.push(new THREE.Vector3(a + offsetX, b, 0));
    } else {
      pts.push(new THREE.Vector3(a + offsetX, 0, b));
    }
  }
  return new THREE.CatmullRomCurve3(pts, true, "centripetal");
}

/**
 * Procedural Studio HDR Environment Map with crisp white softboxes and
 * high-contrast iridescent color strips for realistic crystal reflections.
 */
function buildCrystalEnvMap(renderer: THREE.WebGLRenderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x0b1026); // dark backdrop gives high-contrast crystal depth

  const panels: Array<{
    color: number;
    intensity: number;
    pos: [number, number, number];
    scale: [number, number, number];
  }> = [
    // Sharp white studio key & rim light strips
    { color: 0xffffff, intensity: 6.5, pos: [6, 9, 6], scale: [12, 2.2, 1] },
    { color: 0xffffff, intensity: 5.2, pos: [-8, 6, 6], scale: [10, 1.8, 1] },
    { color: 0xffffff, intensity: 4.5, pos: [2, -9, 6], scale: [14, 1.6, 1] },
    { color: 0xffffff, intensity: 5.5, pos: [-3, 10, -5], scale: [14, 2.0, 1] },
    // Vivid prismatic bands (electric cyan, royal blue, hot pink, coral-gold, violet)
    { color: 0x22d3ee, intensity: 5.0, pos: [-10, 2, 3], scale: [12, 5, 1] },
    { color: 0x3b82f6, intensity: 4.2, pos: [-7, -6, -5], scale: [10, 6, 1] },
    { color: 0xf43f5e, intensity: 4.8, pos: [10, 2, 4], scale: [12, 6, 1] },
    { color: 0xfb923c, intensity: 4.6, pos: [8, -6, 5], scale: [11, 5, 1] },
    { color: 0xc084fc, intensity: 4.2, pos: [0, 4, -10], scale: [16, 6, 1] },
    { color: 0xfef08a, intensity: 3.8, pos: [5, -4, -9], scale: [9, 3.5, 1] },
  ];

  const planeGeo = new THREE.PlaneGeometry(1, 1);
  for (const p of panels) {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(p.color).multiplyScalar(p.intensity),
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(planeGeo, mat);
    mesh.position.set(...p.pos);
    mesh.scale.set(...p.scale);
    mesh.lookAt(0, 0, 0);
    envScene.add(mesh);
  }

  const rt = pmrem.fromScene(envScene, 0.015);
  planeGeo.dispose();
  envScene.traverse((obj) => {
    if (obj instanceof THREE.Mesh && obj.material instanceof THREE.Material) {
      obj.material.dispose();
    }
  });
  pmrem.dispose();
  return rt;
}

/**
 * Crystal-clear optical glass shader with RGB chromatic dispersion, dark refractive
 * glass-wall edge contrast, rainbow caustics, and sharp studio liquid highlights.
 * Center of the glass tube stays crystal clear (low alpha) while curved walls and
 * specular ribbons glow with realistic glass thickness.
 */
function createCrystalOpticalMaterial(isBackWall: boolean) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    depthTest: true,
    depthFunc: isBackWall ? THREE.LessDepth : THREE.LessEqualDepth,
    side: isBackWall ? THREE.BackSide : THREE.FrontSide,
    uniforms: {
      uTime: { value: 0 },
      uIsBack: { value: isBackWall ? 1.0 : 0.0 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      varying vec3 vWorldNormal;
      varying vec3 vWorldPos;
      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        vec4 mvPos = viewMatrix * worldPos;
        vNormalView = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uIsBack;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      varying vec3 vWorldNormal;
      varying vec3 vWorldPos;

      // Iridescent thin-film + dispersion palette tuned to cyan / cobalt / magenta / peach-gold
      vec3 prismColor(float t) {
        vec3 c1 = vec3(0.14, 0.85, 0.98); // electric cyan
        vec3 c2 = vec3(0.32, 0.36, 0.96); // royal indigo
        vec3 c3 = vec3(0.95, 0.38, 0.72); // vivid rose-magenta
        vec3 c4 = vec3(0.99, 0.68, 0.32); // warm peach-gold
        float x = fract(t) * 4.0;
        if (x < 1.0) return mix(c1, c2, smoothstep(0.0, 1.0, x));
        if (x < 2.0) return mix(c2, c3, smoothstep(0.0, 1.0, x - 1.0));
        if (x < 3.0) return mix(c3, c4, smoothstep(0.0, 1.0, x - 2.0));
        return mix(c4, c1, smoothstep(0.0, 1.0, x - 3.0));
      }

      void main() {
        vec3 N = normalize(vNormalView);
        if (uIsBack > 0.5) N = -N;
        vec3 V = normalize(vViewDir);

        float ndotv = clamp(dot(N, V), 0.0, 1.0);
        float fresnel = pow(1.0 - ndotv, 2.2);
        float sharpRim = pow(1.0 - ndotv, 5.5);

        // Internal glass wall thickness band (gives that crisp C4D dark-edged crystal depth)
        float wallBand = smoothstep(0.12, 0.42, ndotv) * (1.0 - smoothstep(0.42, 0.72, ndotv));

        // Chromatic RGB phase offset across the curved glass surface
        vec3 R = reflect(-V, N);
        float phase = R.x * 0.45 + R.y * 0.38 + ndotv * 0.9 + vWorldPos.x * 0.16 + uTime * 0.04;
        vec3 chromaR = prismColor(phase + 0.07);
        vec3 chromaG = prismColor(phase);
        vec3 chromaB = prismColor(phase - 0.07);
        vec3 dispersion = vec3(chromaR.r, chromaG.g, chromaB.b);

        // High-contrast studio light ribbons (sharp white liquid reflections)
        vec3 L1 = normalize(vec3(0.52, 0.76, 0.58));
        vec3 L2 = normalize(vec3(-0.72, 0.44, 0.55));
        vec3 L3 = normalize(vec3(0.25, -0.78, 0.52));

        float s1 = pow(max(dot(N, normalize(L1 + V)), 0.0), 110.0);
        float s2 = pow(max(dot(N, normalize(L2 + V)), 0.0), 75.0);
        float s3 = pow(max(dot(N, normalize(L3 + V)), 0.0), 48.0);

        // Elongated studio softbox strip reflection along reflection vector
        float stripA = smoothstep(0.76, 0.94, abs(sin(R.y * 3.8 + R.x * 1.4))) * fresnel;
        float stripB = smoothstep(0.84, 0.97, abs(cos(R.x * 4.5 - R.y * 2.2))) * (0.35 + fresnel * 0.65);

        if (uIsBack > 0.5) {
          // Back internal refraction wall: crystal clear luminous prism tint
          vec3 lightRefract = mix(vec3(0.55, 0.78, 1.0), dispersion, 0.8);
          vec3 backCol = lightRefract * (0.48 + wallBand * 0.7) + dispersion * stripA * 0.9 + vec3(1.0) * s2 * 0.6;
          float backAlpha = clamp(wallBand * 0.24 + fresnel * 0.28 + s2 * 0.24, 0.02, 0.52);
          gl_FragColor = vec4(backCol, backAlpha);
          return;
        }

        // Front crystal shell: ultra-clear luminous glass with bright rainbow dispersion & liquid highlights
        vec3 glassEdge = mix(vec3(0.72, 0.88, 1.0), dispersion, 0.82);
        vec3 color =
          glassEdge * (wallBand * 0.42 + fresnel * 0.52) +
          dispersion * (fresnel * 0.95 + stripA * 0.82 + stripB * 0.55) +
          vec3(1.0) * (sharpRim * 1.05 + s1 * 1.55 + s2 * 1.15 + s3 * 0.58 + stripB * 0.52);

        // Ultra-clear glass interior (0.04) with crisp luminous specular edges
        float alpha = clamp(
          0.04 + wallBand * 0.16 + fresnel * 0.62 + sharpRim * 0.28 + s1 * 0.94 + s2 * 0.78 + stripB * 0.36,
          0.04,
          0.95
        );

        gl_FragColor = vec4(color, alpha);
      }
    `,
  });
}

export default function GlassRings3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.22;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 430;
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const envRT = buildCrystalEnvMap(renderer);
    scene.environment = envRT.texture;

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 50);
    camera.position.set(0, 0.04, 8.15);

    const keyLight = new THREE.DirectionalLight(0xffffff, 3.2);
    keyLight.position.set(5, 8, 7);
    scene.add(keyLight);

    const cyanRim = new THREE.PointLight(0x22d3ee, 16, 18);
    cyanRim.position.set(-5, 3, 4);
    scene.add(cyanRim);

    const coralRim = new THREE.PointLight(0xfb7185, 16, 18);
    coralRim.position.set(5, -2.5, 4);
    scene.add(coralRim);

    // Two sleek interlocked stadium crystal rings (zero collision, open airy centers)
    const ringGroup = new THREE.Group();
    const halfX = 1.14;
    const halfY = 1.52;
    const tubeRadius = 0.285;

    const curveA = createStadiumCurve(halfX, halfY, "XY", -halfX * 0.5);
    const curveB = createStadiumCurve(halfX, halfY, "XZ", halfX * 0.5);

    const geoA = new THREE.TubeGeometry(curveA, 200, tubeRadius, 60, true);
    const geoB = new THREE.TubeGeometry(curveB, 200, tubeRadius, 60, true);

    // 1. Back internal wall refraction
    const backWallMat = createCrystalOpticalMaterial(true);

    // 2. Invisible Z-buffer pre-pass guarantees true 3D interlocking occlusion!
    const depthPrepassMat = new THREE.MeshBasicMaterial({
      colorWrite: false,
      depthWrite: true,
      side: THREE.FrontSide,
    });

    // 3. Front optical crystal + chromatic dispersion + liquid specular shader
    const frontCrystalMat = createCrystalOpticalMaterial(false);

    // 4. Physical studio reflection coat (adds crisp envMap specular bounce)
    const envGlossMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0xffffff),
      roughness: 0.02,
      metalness: 0.12,
      ior: 1.54,
      reflectivity: 1.0,
      clearcoat: 1.0,
      clearcoatRoughness: 0.015,
      iridescence: 1.0,
      iridescenceIOR: 1.42,
      iridescenceThicknessRange: [140, 720],
      envMapIntensity: 2.8,
      transparent: true,
      opacity: 0.18,
      depthWrite: false,
      depthFunc: THREE.LessEqualDepth,
      blending: THREE.AdditiveBlending,
    });

    const addInterlockedRing = (geo: THREE.BufferGeometry, tilt?: [number, number, number]) => {
      const sub = new THREE.Group();

      const back = new THREE.Mesh(geo, backWallMat);
      back.renderOrder = 1;

      const depthMask = new THREE.Mesh(geo, depthPrepassMat);
      depthMask.renderOrder = 2;

      const front = new THREE.Mesh(geo, frontCrystalMat);
      front.renderOrder = 3;

      const gloss = new THREE.Mesh(geo, envGlossMat);
      gloss.renderOrder = 4;

      sub.add(back, depthMask, front, gloss);
      if (tilt) sub.rotation.set(...tilt);
      ringGroup.add(sub);
    };

    addInterlockedRing(geoA, [0.1, 0.04, 0]);
    addInterlockedRing(geoB, [-0.1, 0.06, 0]);

    // Sweeping diagonal composition with guaranteed margin inside the canvas at all 360° angles
    const baseRotX = 0.36;
    const baseRotY = -0.44;
    const baseRotZ = -0.58;
    ringGroup.rotation.set(baseRotX, baseRotY, baseRotZ);
    ringGroup.scale.setScalar(1.06);
    scene.add(ringGroup);

    let targetMouseX = 0;
    let targetMouseY = 0;
    let curMouseX = 0;
    let curMouseY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetMouseX = Math.max(-1, Math.min(1, nx));
      targetMouseY = Math.max(-1, Math.min(1, ny));
    };

    const handlePointerLeave = () => {
      targetMouseX = 0;
      targetMouseY = 0;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    container.addEventListener("pointerleave", handlePointerLeave, { passive: true });

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(1, entry.contentRect.width);
        const h = Math.max(1, entry.contentRect.height);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
      }
    });
    resizeObserver.observe(container);

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      curMouseX += (targetMouseX - curMouseX) * 0.05;
      curMouseY += (targetMouseY - curMouseY) * 0.05;

      if (!prefersReducedMotion) {
        backWallMat.uniforms.uTime.value = t;
        frontCrystalMat.uniforms.uTime.value = t;
        ringGroup.rotation.x = baseRotX + Math.sin(t * 0.45) * 0.14 + curMouseY * 0.2;
        ringGroup.rotation.y = baseRotY + t * 0.18 + curMouseX * 0.26;
        ringGroup.rotation.z = baseRotZ + Math.cos(t * 0.35) * 0.06;
        ringGroup.position.y = Math.sin(t * 0.85) * 0.08;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerleave", handlePointerLeave);
      geoA.dispose();
      geoB.dispose();
      backWallMat.dispose();
      depthPrepassMat.dispose();
      frontCrystalMat.dispose();
      envGlossMat.dispose();
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="glass-rings-3d-canvas"
      aria-hidden="true"
    />
  );
}
