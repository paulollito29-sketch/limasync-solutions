"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import {
  buildBrightStudioEnv,
  createRoundedExtrudeGeometry,
  createRoundedPlaneGeometry,
} from "../utils/studioEnv";

/**
 * Ultra-crisp 2x Retina 5K Display CanvasTexture for "Webs Corporativas"
 */
function buildWebMonitorTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext("2d")!;

  const rr = (x: number, y: number, w: number, h: number, r: number) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  };

  // Crisp pure white UI canvas
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, 1024, 640);

  // Top macOS glass toolbar
  ctx.fillStyle = "#f8fafc";
  ctx.fillRect(0, 0, 1024, 56);
  ctx.fillStyle = "#e2e8f0";
  ctx.fillRect(0, 55, 1024, 2);

  ["#ff5f57", "#febc2e", "#28c840"].forEach((col, i) => {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(34 + i * 24, 28, 8, 0, Math.PI * 2);
    ctx.fill();
  });

  // Clean URL bar
  ctx.fillStyle = "#ffffff";
  rr(312, 12, 400, 32, 16);
  ctx.fill();
  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = "#475569";
  ctx.font = "600 16px Inter, system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("limasync.com  ·  Web Corporativa 99/100", 512, 33);
  ctx.textAlign = "start";

  // Left Sidebar
  ctx.fillStyle = "#f8fafc";
  rr(22, 76, 200, 540, 18);
  ctx.fill();
  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 2;
  ctx.stroke();

  const navItems = [
    { lbl: "Resumen", col: "#6366f1", active: true },
    { lbl: "Landing 72h", col: "#0ea5e9", active: false },
    { lbl: "SEO & IA", col: "#a855f7", active: false },
    { lbl: "WhatsApp", col: "#22c55e", active: false },
    { lbl: "Métricas", col: "#f43f5e", active: false },
  ];
  navItems.forEach((it, i) => {
    const ny = 104 + i * 64;
    if (it.active) {
      ctx.fillStyle = "#eef2ff";
      rr(34, ny - 10, 176, 46, 12);
      ctx.fill();
    }
    ctx.fillStyle = it.col;
    rr(46, ny, 24, 24, 7);
    ctx.fill();
    ctx.fillStyle = it.active ? "#3730a3" : "#334155";
    ctx.font = it.active ? "700 18px Inter, system-ui, sans-serif" : "600 17px Inter, system-ui, sans-serif";
    ctx.fillText(it.lbl, 82, ny + 18);
  });

  // Vivid Hero Banner Strip inside the site preview
  const heroGrad = ctx.createLinearGradient(244, 76, 998, 210);
  heroGrad.addColorStop(0, "#3b82f6");
  heroGrad.addColorStop(0.5, "#8b5cf6");
  heroGrad.addColorStop(1, "#ec4899");
  ctx.fillStyle = heroGrad;
  rr(244, 76, 754, 132, 20);
  ctx.fill();

  ctx.fillStyle = "rgba(255,255,255,0.22)";
  rr(272, 98, 186, 28, 14);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = "700 14px Inter, system-ui, sans-serif";
  ctx.fillText("✦ ENTREGA EN 72H", 290, 117);

  ctx.font = "800 32px Inter, system-ui, sans-serif";
  ctx.fillText("Tu negocio online en 0.4s", 272, 166);

  // KPI Pill inside Hero Banner
  ctx.fillStyle = "rgba(255,255,255,0.96)";
  rr(774, 102, 198, 82, 16);
  ctx.fill();
  ctx.fillStyle = "#64748b";
  ctx.font = "600 15px Inter, system-ui, sans-serif";
  ctx.fillText("Conversión WA", 796, 130);
  ctx.fillStyle = "#16a34a";
  ctx.font = "800 32px Inter, system-ui, sans-serif";
  ctx.fillText("+240%", 796, 168);

  // Analytics Chart Container below banner
  ctx.fillStyle = "#f8fafc";
  rr(244, 228, 754, 388, 20);
  ctx.fill();
  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "#0f172a";
  ctx.font = "700 22px Inter, system-ui, sans-serif";
  ctx.fillText("Tráfico Orgánico & Búsquedas IA", 274, 272);

  // Live green pill
  ctx.fillStyle = "#dcfce7";
  rr(830, 246, 142, 34, 17);
  ctx.fill();
  ctx.fillStyle = "#15803d";
  ctx.font = "700 15px Inter, system-ui, sans-serif";
  ctx.fillText("● 99/100 SEO", 850, 268);

  // Grid guides
  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 4; i++) {
    const gy = 318 + i * 68;
    ctx.beginPath();
    ctx.moveTo(274, gy);
    ctx.lineTo(968, gy);
    ctx.stroke();
  }

  // Area + Smooth Blue/Indigo Curve
  const areaGrad = ctx.createLinearGradient(0, 300, 0, 560);
  areaGrad.addColorStop(0, "rgba(79, 70, 229, 0.32)");
  areaGrad.addColorStop(1, "rgba(79, 70, 229, 0.0)");
  ctx.fillStyle = areaGrad;
  ctx.beginPath();
  ctx.moveTo(280, 540);
  ctx.bezierCurveTo(420, 510, 510, 448, 624, 420);
  ctx.bezierCurveTo(738, 392, 836, 332, 956, 302);
  ctx.lineTo(956, 568);
  ctx.lineTo(280, 568);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = "#4f46e5";
  ctx.lineWidth = 6.5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(280, 540);
  ctx.bezierCurveTo(420, 510, 510, 448, 624, 420);
  ctx.bezierCurveTo(738, 392, 836, 332, 956, 302);
  ctx.stroke();

  // Glowing end point
  ctx.fillStyle = "#4f46e5";
  ctx.beginPath();
  ctx.arc(956, 302, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 4;
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Crisp Frosted-White Floating 3D PageSpeed Pill Texture (matches video 00:02)
 */
function buildPageSpeedChipTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 400;
  canvas.height = 120;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, 400, 120);

  // Soft green track + bright ring
  ctx.strokeStyle = "#dcfce7";
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(62, 60, 32, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "#16a34a";
  ctx.lineWidth = 10;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(62, 60, 32, -Math.PI / 2, Math.PI * 1.42);
  ctx.stroke();

  ctx.fillStyle = "#15803d";
  ctx.font = "800 24px Inter, system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("99", 62, 69);
  ctx.textAlign = "start";

  ctx.fillStyle = "#0f172a";
  ctx.font = "800 26px Inter, system-ui, sans-serif";
  ctx.fillText("99/100 Speed", 116, 56);
  ctx.fillStyle = "#64748b";
  ctx.font = "600 18px Inter, system-ui, sans-serif";
  ctx.fillText("Astro 5 · Carga 0.4s", 116, 88);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export default function WebScreen3D() {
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
    renderer.toneMappingExposure = 1.08;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 295;
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const envRT = buildBrightStudioEnv(renderer);
    scene.environment = envRT.texture;

    const camera = new THREE.PerspectiveCamera(28, width / height, 0.1, 40);
    camera.position.set(0, 0.18, 6.2);

    // Clean balanced neutral studio lighting (no orange hotspot glare on screen)
    scene.add(new THREE.AmbientLight(0xffffff, 0.7));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
    keyLight.position.set(4, 7, 6);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xe0f2fe, 1.1);
    fillLight.position.set(-5, 3, 5);
    scene.add(fillLight);

    const disposables: Array<{ dispose: () => void }> = [];

    const monitorGroup = new THREE.Group();
    const monW = 3.82;
    const monH = 2.38;
    const monD = 0.12;

    // 1. Gleaming Brushed-Silver Apple Studio Display Chassis
    const chassisGeo = createRoundedExtrudeGeometry(monW, monH, 0.16, monD, 0.032);
    const silverMat = new THREE.MeshPhysicalMaterial({
      color: 0xf1f5f9,
      metalness: 0.88,
      roughness: 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      envMapIntensity: 1.45,
    });
    const chassis = new THREE.Mesh(chassisGeo, silverMat);
    monitorGroup.add(chassis);
    disposables.push(chassisGeo, silverMat);

    // 2. Thin Rounded Black Glass Bezel
    const bezelGeo = createRoundedPlaneGeometry(monW - 0.05, monH - 0.05, 0.14);
    const bezelMat = new THREE.MeshPhysicalMaterial({
      color: 0x0f172a,
      roughness: 0.08,
      metalness: 0.15,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      envMapIntensity: 1.1,
    });
    const bezel = new THREE.Mesh(bezelGeo, bezelMat);
    bezel.position.z = monD / 2 + 0.033;
    monitorGroup.add(bezel);
    disposables.push(bezelGeo, bezelMat);

    // 3. True-Color Unwashed 5K Retina OLED Screen (toneMapped: false preserves 100% vivid UI colors)
    const screenTex = buildWebMonitorTexture();
    const screenGeo = createRoundedPlaneGeometry(monW - 0.19, monH - 0.19, 0.09);
    const screenMat = new THREE.MeshBasicMaterial({
      map: screenTex,
      toneMapped: false,
    });
    const screen = new THREE.Mesh(screenGeo, screenMat);
    screen.position.z = monD / 2 + 0.037;
    monitorGroup.add(screen);
    disposables.push(screenTex, screenGeo, screenMat);

    // 4. Sculpted Silver Aluminum Stand (tapered neck + beveled flat base)
    const neckGeo = createRoundedExtrudeGeometry(0.48, 0.54, 0.06, 0.05, 0.015);
    const neck = new THREE.Mesh(neckGeo, silverMat);
    neck.position.set(0, -monH / 2 - 0.21, -0.08);
    neck.rotation.x = 0.16;

    const footGeo = createRoundedExtrudeGeometry(1.42, 0.72, 0.12, 0.04, 0.012);
    footGeo.rotateX(Math.PI / 2);
    const foot = new THREE.Mesh(footGeo, silverMat);
    foot.position.set(0, -monH / 2 - 0.45, 0.04);

    // Subtle soft ambient shadow disc beneath the stand
    const shadowCanvas = document.createElement("canvas");
    shadowCanvas.width = 256;
    shadowCanvas.height = 128;
    const sctx = shadowCanvas.getContext("2d")!;
    const sg = sctx.createRadialGradient(128, 64, 12, 128, 64, 118);
    sg.addColorStop(0, "rgba(15, 23, 42, 0.36)");
    sg.addColorStop(1, "rgba(15, 23, 42, 0)");
    sctx.fillStyle = sg;
    sctx.fillRect(0, 0, 256, 128);
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    const shadowGeo = new THREE.PlaneGeometry(3.2, 1.3);
    shadowGeo.rotateX(-Math.PI / 2);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
    });
    const shadowDisc = new THREE.Mesh(shadowGeo, shadowMat);
    shadowDisc.position.set(0, -monH / 2 - 0.49, 0.04);

    monitorGroup.add(neck, foot, shadowDisc);
    disposables.push(neckGeo, footGeo, shadowTex, shadowGeo, shadowMat);

    // 5. Floating Rounded-Glass 3D PageSpeed Pill Badge hovering front-left
    const chipGroup = new THREE.Group();
    const chipW = 1.38;
    const chipH = 0.42;
    const chipBodyGeo = createRoundedExtrudeGeometry(chipW, chipH, 0.11, 0.05, 0.016);
    const chipBodyMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 0.15,
      roughness: 0.08,
      clearcoat: 1.0,
      envMapIntensity: 1.2,
    });
    const chipFaceGeo = createRoundedPlaneGeometry(chipW - 0.04, chipH - 0.04, 0.09);
    const chipTex = buildPageSpeedChipTexture();
    const chipFaceMat = new THREE.MeshBasicMaterial({ map: chipTex, toneMapped: false });

    const chipBody = new THREE.Mesh(chipBodyGeo, chipBodyMat);
    const chipFace = new THREE.Mesh(chipFaceGeo, chipFaceMat);
    chipFace.position.z = 0.043;
    chipGroup.add(chipBody, chipFace);
    chipGroup.position.set(-1.38, -0.52, 0.52);
    chipGroup.rotation.y = 0.12;
    monitorGroup.add(chipGroup);
    disposables.push(chipBodyGeo, chipBodyMat, chipFaceGeo, chipTex, chipFaceMat);

    const baseRotX = 0.06;
    const baseRotY = 0.22;
    monitorGroup.rotation.set(baseRotX, baseRotY, 0);
    monitorGroup.position.set(0.14, 0.2, 0);
    scene.add(monitorGroup);

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetX = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width - 0.5) * 2));
      targetY = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height - 0.5) * 2));
    };
    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    container.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerleave", onPointerLeave, { passive: true });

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

    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();
      curX += (targetX - curX) * 0.07;
      curY += (targetY - curY) * 0.07;

      if (!prefersReducedMotion) {
        monitorGroup.rotation.y = baseRotY + Math.sin(t * 0.65) * 0.1 + curX * 0.22;
        monitorGroup.rotation.x = baseRotX + Math.cos(t * 0.55) * 0.035 + curY * 0.12;
        monitorGroup.position.y = 0.2 + Math.sin(t * 1.05) * 0.055;
        chipGroup.position.y = -0.52 + Math.sin(t * 1.65 + 0.6) * 0.05;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      resizeObserver.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      disposables.forEach((d) => d.dispose());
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
      style={{
        position: "relative",
        zIndex: 3,
        width: "100%",
        height: "294px",
        marginTop: "2px",
      }}
      aria-label="Pantalla 3D interactiva de Web Corporativa"
    />
  );
}
