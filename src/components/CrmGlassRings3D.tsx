"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

function createStadiumCurve(halfX: number, halfY: number, plane: "XY" | "XZ", offsetX = 0) {
  const pts: THREE.Vector3[] = [];
  const steps = 80;
  const exp = 2 / 2.4;
  for (let i = 0; i < steps; i++) {
    const theta = (i / steps) * Math.PI * 2;
    const cos = Math.cos(theta);
    const sin = Math.sin(theta);
    const a = Math.sign(cos) * Math.pow(Math.abs(cos), exp) * halfX;
    const b = Math.sign(sin) * Math.pow(Math.abs(sin), exp) * halfY;
    pts.push(plane === "XY" ? new THREE.Vector3(a + offsetX, b, 0) : new THREE.Vector3(a + offsetX, 0, b));
  }
  return new THREE.CatmullRomCurve3(pts, true, "centripetal");
}

/**
 * Same transparent luminous optical crystal dispersion shader used in the Hero,
 * tuned for the deep violet/indigo CRM & ERP Bento card (matching video frame 00:02).
 */
function createMiniCrystalMaterial(isBackWall: boolean) {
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
      varying vec3 vWorldPos;
      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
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
      varying vec3 vWorldPos;

      vec3 prismColor(float t) {
        vec3 c1 = vec3(0.22, 0.9, 1.0);
        vec3 c2 = vec3(0.45, 0.48, 1.0);
        vec3 c3 = vec3(0.98, 0.45, 0.78);
        vec3 c4 = vec3(1.0, 0.72, 0.36);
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
        float fresnel = pow(1.0 - ndotv, 2.0);
        float sharpRim = pow(1.0 - ndotv, 5.0);
        float wallBand = smoothstep(0.12, 0.42, ndotv) * (1.0 - smoothstep(0.42, 0.72, ndotv));

        vec3 R = reflect(-V, N);
        float phase = R.x * 0.5 + R.y * 0.4 + ndotv * 0.9 + vWorldPos.x * 0.25 + uTime * 0.08;
        vec3 dispersion = vec3(
          prismColor(phase + 0.08).r,
          prismColor(phase).g,
          prismColor(phase - 0.08).b
        );

        vec3 L1 = normalize(vec3(0.55, 0.78, 0.6));
        vec3 L2 = normalize(vec3(-0.7, 0.4, 0.55));
        float s1 = pow(max(dot(N, normalize(L1 + V)), 0.0), 96.0);
        float s2 = pow(max(dot(N, normalize(L2 + V)), 0.0), 64.0);
        float strip = smoothstep(0.74, 0.94, abs(sin(R.y * 4.0 + R.x * 1.6))) * fresnel;

        if (uIsBack > 0.5) {
          vec3 backCol = mix(vec3(0.45, 0.72, 1.0), dispersion, 0.85) * (0.55 + wallBand * 0.7) + vec3(1.0) * s2 * 0.55;
          float backAlpha = clamp(wallBand * 0.26 + fresnel * 0.3 + s2 * 0.25, 0.03, 0.55);
          gl_FragColor = vec4(backCol, backAlpha);
          return;
        }

        vec3 col =
          dispersion * (wallBand * 0.48 + fresnel * 1.05 + strip * 0.85) +
          vec3(1.0) * (sharpRim * 1.05 + s1 * 1.55 + s2 * 1.05);

        float alpha = clamp(
          0.05 + wallBand * 0.18 + fresnel * 0.68 + sharpRim * 0.28 + s1 * 0.95 + s2 * 0.75,
          0.05,
          0.96
        );
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
}

export default function CrmGlassRings3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);

    const width = container.clientWidth || 240;
    const height = container.clientHeight || 132;
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 30);
    camera.position.set(0, 0, 7.2);

    const ringGroup = new THREE.Group();
    const halfX = 1.08;
    const halfY = 1.42;
    const tubeR = 0.27;

    const geoA = new THREE.TubeGeometry(createStadiumCurve(halfX, halfY, "XY", -halfX * 0.5), 140, tubeR, 44, true);
    const geoB = new THREE.TubeGeometry(createStadiumCurve(halfX, halfY, "XZ", halfX * 0.5), 140, tubeR, 44, true);

    const backMat = createMiniCrystalMaterial(true);
    const depthMat = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: true, side: THREE.FrontSide });
    const frontMat = createMiniCrystalMaterial(false);

    const addRing = (geo: THREE.BufferGeometry, tilt: [number, number, number]) => {
      const sub = new THREE.Group();
      const b = new THREE.Mesh(geo, backMat);
      b.renderOrder = 1;
      const d = new THREE.Mesh(geo, depthMat);
      d.renderOrder = 2;
      const f = new THREE.Mesh(geo, frontMat);
      f.renderOrder = 3;
      sub.add(b, d, f);
      sub.rotation.set(...tilt);
      ringGroup.add(sub);
    };

    addRing(geoA, [0.1, 0.05, 0]);
    addRing(geoB, [-0.1, 0.06, 0]);

    ringGroup.rotation.set(0.35, -0.4, -0.55);
    ringGroup.position.set(0.45, -0.05, 0);
    ringGroup.scale.setScalar(0.95);
    scene.add(ringGroup);

    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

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

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;
      const t = clock.getElapsedTime();
      if (!reduced) {
        backMat.uniforms.uTime.value = t;
        frontMat.uniforms.uTime.value = t;
        ringGroup.rotation.y = -0.4 + t * 0.45;
        ringGroup.rotation.x = 0.35 + Math.sin(t * 0.7) * 0.14;
      }
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      resizeObserver.disconnect();
      geoA.dispose();
      geoB.dispose();
      backMat.dispose();
      depthMat.dispose();
      frontMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 2,
        pointerEvents: "none",
      }}
      aria-label="Modelo 3D cristalino de CRM y ERP"
    />
  );
}
