"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import {
  buildBrightStudioEnv,
  createRoundedExtrudeGeometry,
  createRoundedPlaneGeometry,
} from "../utils/studioEnv";

/**
 * Crisp 2x Retina OLED Texture for the 3D Smartphone WhatsApp Catalog
 */
function buildCatalogScreenTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d")!;

  const roundRect = (x: number, y: number, w: number, h: number, r: number) => {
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

  // Bright pure screen backdrop
  ctx.fillStyle = "#f8fafc";
  ctx.fillRect(0, 0, 512, 1024);

  // Dynamic Island
  ctx.fillStyle = "#0f172a";
  roundRect(184, 24, 144, 34, 17);
  ctx.fill();

  // Header
  ctx.fillStyle = "#0f172a";
  ctx.font = "800 32px Inter, system-ui, sans-serif";
  ctx.fillText("Catálogo", 34, 114);

  // Live Green Pill
  ctx.fillStyle = "#dcfce7";
  roundRect(344, 84, 134, 40, 20);
  ctx.fill();
  ctx.fillStyle = "#16a34a";
  ctx.beginPath();
  ctx.arc(366, 104, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = "700 20px Inter, system-ui, sans-serif";
  ctx.fillText("En vivo", 382, 111);

  // Search bar
  ctx.fillStyle = "#ffffff";
  roundRect(34, 142, 444, 54, 15);
  ctx.fill();
  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = "#94a3b8";
  ctx.font = "500 21px Inter, system-ui, sans-serif";
  ctx.fillText("Buscar productos...", 60, 177);

  // 2x2 Product Grid matching video frame 00:02
  const cards = [
    { x: 34, y: 222, title: "Mochila Urban", price: "S/ 149", bg: "#f5ebe0", kind: "backpack" },
    { x: 266, y: 222, title: "Polera Tech", price: "S/ 119", bg: "#eef2ff", kind: "hoodie" },
    { x: 34, y: 522, title: "Sneaker Pro", price: "S/ 220", bg: "#fef3c7", kind: "sneaker" },
    { x: 266, y: 522, title: "Reloj Smart", price: "S/ 185", bg: "#e0f2fe", kind: "watch" },
  ];

  for (const c of cards) {
    ctx.fillStyle = "#ffffff";
    roundRect(c.x, c.y, 212, 276, 24);
    ctx.fill();
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = c.bg;
    roundRect(c.x + 14, c.y + 14, 184, 164, 16);
    ctx.fill();

    const cx = c.x + 106;
    const cy = c.y + 96;

    if (c.kind === "backpack") {
      ctx.strokeStyle = "#784421";
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.arc(cx, cy - 36, 22, Math.PI, 0);
      ctx.stroke();
      ctx.fillStyle = "#9c6644";
      roundRect(cx - 42, cy - 34, 84, 92, 24);
      ctx.fill();
      ctx.fillStyle = "#b07d56";
      roundRect(cx - 32, cy - 26, 64, 38, 14);
      ctx.fill();
      ctx.fillStyle = "#7f4f24";
      roundRect(cx - 30, cy + 20, 60, 28, 10);
      ctx.fill();
      ctx.fillStyle = "#e6ccb2";
      roundRect(cx - 10, cy + 8, 20, 12, 4);
      ctx.fill();
    } else if (c.kind === "hoodie") {
      ctx.fillStyle = "#4f46e5";
      ctx.beginPath();
      ctx.moveTo(cx - 26, cy - 42);
      ctx.lineTo(cx + 26, cy - 42);
      ctx.lineTo(cx + 52, cy - 8);
      ctx.lineTo(cx + 34, cy + 6);
      ctx.lineTo(cx + 30, cy + 52);
      ctx.lineTo(cx - 30, cy + 52);
      ctx.lineTo(cx - 34, cy + 6);
      ctx.lineTo(cx - 52, cy - 8);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#818cf8";
      roundRect(cx - 18, cy + 16, 36, 20, 8);
      ctx.fill();
    } else if (c.kind === "sneaker") {
      ctx.fillStyle = "#d97706";
      ctx.beginPath();
      ctx.moveTo(cx - 52, cy + 22);
      ctx.quadraticCurveTo(cx - 46, cy - 10, cx - 12, cy - 24);
      ctx.lineTo(cx + 8, cy - 34);
      ctx.lineTo(cx + 26, cy - 8);
      ctx.quadraticCurveTo(cx + 56, cy - 2, cx + 56, cy + 24);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      roundRect(cx - 54, cy + 22, 112, 18, 9);
      ctx.fill();
    } else if (c.kind === "watch") {
      ctx.fillStyle = "#334155";
      roundRect(cx - 16, cy - 58, 32, 116, 10);
      ctx.fill();
      ctx.fillStyle = "#0f172a";
      ctx.beginPath();
      ctx.arc(cx, cy, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 16);
      ctx.lineTo(cx, cy);
      ctx.lineTo(cx + 14, cy + 8);
      ctx.stroke();
    }

    ctx.fillStyle = "#334155";
    ctx.font = "600 20px Inter, system-ui, sans-serif";
    ctx.fillText(c.title, c.x + 16, c.y + 214);
    ctx.fillStyle = "#0f172a";
    ctx.font = "800 25px Inter, system-ui, sans-serif";
    ctx.fillText(c.price, c.x + 16, c.y + 250);

    ctx.fillStyle = "#22c55e";
    ctx.beginPath();
    ctx.arc(c.x + 178, c.y + 240, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "800 24px Inter, system-ui, sans-serif";
    ctx.fillText("+", c.x + 170, c.y + 248);
  }

  // Bottom Green CTA Pill ("Enviar a WhatsApp")
  const grad = ctx.createLinearGradient(34, 846, 478, 846);
  grad.addColorStop(0, "#16a34a");
  grad.addColorStop(1, "#22c55e");
  ctx.fillStyle = grad;
  roundRect(34, 842, 444, 88, 44);
  ctx.fill();

  ctx.fillStyle = "#ffffff";
  ctx.font = "800 28px Inter, system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("Enviar a WhatsApp  →", 256, 896);
  ctx.textAlign = "start";

  // Home indicator bar
  ctx.fillStyle = "#cbd5e1";
  roundRect(182, 974, 148, 10, 5);
  ctx.fill();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/**
 * Exact crisp WhatsApp official icon rendered via Path2D on a glossy emerald radial backdrop.
 */
function buildWhatsAppBadgeTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createRadialGradient(170, 140, 24, 256, 256, 260);
  grad.addColorStop(0, "#86efac");
  grad.addColorStop(0.42, "#25d366");
  grad.addColorStop(1, "#15803d");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle top glass specular crescent
  const gloss = ctx.createLinearGradient(0, 0, 0, 240);
  gloss.addColorStop(0, "rgba(255,255,255,0.42)");
  gloss.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = gloss;
  ctx.beginPath();
  ctx.ellipse(256, 128, 190, 96, 0, 0, Math.PI * 2);
  ctx.fill();

  // Official exact WhatsApp speech-bubble + phone glyph scaled cleanly into 512x512
  ctx.save();
  ctx.translate(92, 92);
  ctx.scale(13.6, 13.6);
  const waPath = new Path2D(
    "M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.14.1-1.84-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.29-5.06-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.38-.44.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.81 2.03.96.3.15.5.22.57.35.08.13.08.73-.16 1.41z"
  );
  ctx.fillStyle = "#ffffff";
  ctx.fill(waPath);
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export default function CatalogPhone3D() {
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
    renderer.toneMappingExposure = 1.1;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);

    const width = container.clientWidth || 320;
    const height = container.clientHeight || 340;
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const envRT = buildBrightStudioEnv(renderer);
    scene.environment = envRT.texture;

    const camera = new THREE.PerspectiveCamera(30, width / height, 0.1, 40);
    camera.position.set(0, 0.04, 6.2);

    scene.add(new THREE.AmbientLight(0xffffff, 0.75));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
    keyLight.position.set(4, 7, 7);
    scene.add(keyLight);

    const rimCyan = new THREE.DirectionalLight(0x67e8f9, 1.1);
    rimCyan.position.set(-5, 2, 5);
    scene.add(rimCyan);

    const disposables: Array<{ dispose: () => void }> = [];

    // 1. Sleek Titanium-Silver Flagship Smartphone
    const phoneGroup = new THREE.Group();
    const phoneW = 1.66;
    const phoneH = 3.24;
    const phoneDepth = 0.14;

    const bodyGeo = createRoundedExtrudeGeometry(phoneW, phoneH, 0.28, phoneDepth, 0.036);
    const titaniumMat = new THREE.MeshPhysicalMaterial({
      color: 0xe2e8f0,
      metalness: 0.9,
      roughness: 0.15,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      envMapIntensity: 1.5,
    });
    const bodyMesh = new THREE.Mesh(bodyGeo, titaniumMat);
    phoneGroup.add(bodyMesh);
    disposables.push(bodyGeo, titaniumMat);

    // Thin Dark Glass Bezel around OLED screen
    const bezelGeo = createRoundedPlaneGeometry(phoneW - 0.05, phoneH - 0.05, 0.26);
    const bezelMat = new THREE.MeshPhysicalMaterial({
      color: 0x0f172a,
      roughness: 0.08,
      metalness: 0.2,
      clearcoat: 1.0,
    });
    const bezelMesh = new THREE.Mesh(bezelGeo, bezelMat);
    bezelMesh.position.z = phoneDepth / 2 + 0.037;
    phoneGroup.add(bezelMesh);
    disposables.push(bezelGeo, bezelMat);

    // Side metallic buttons
    const btnGeo = new THREE.BoxGeometry(0.035, 0.36, 0.055);
    const powerBtn = new THREE.Mesh(btnGeo, titaniumMat);
    powerBtn.position.set(phoneW / 2 + 0.042, 0.48, 0);
    const volBtn = new THREE.Mesh(btnGeo, titaniumMat);
    volBtn.position.set(-phoneW / 2 - 0.042, 0.54, 0);
    phoneGroup.add(powerBtn, volBtn);
    disposables.push(btnGeo);

    // True-Color Rounded-Corner OLED Screen (crisp, vivid, zero whiteout)
    const screenTex = buildCatalogScreenTexture();
    const screenGeo = createRoundedPlaneGeometry(phoneW - 0.15, phoneH - 0.15, 0.21);
    const screenMat = new THREE.MeshBasicMaterial({
      map: screenTex,
      toneMapped: false,
    });
    const screenMesh = new THREE.Mesh(screenGeo, screenMat);
    screenMesh.position.z = phoneDepth / 2 + 0.041;
    phoneGroup.add(screenMesh);
    disposables.push(screenTex, screenGeo, screenMat);

    const baseRotX = 0.06;
    const baseRotY = -0.32;
    const baseRotZ = -0.12;
    phoneGroup.rotation.set(baseRotX, baseRotY, baseRotZ);
    phoneGroup.position.set(-0.1, -0.04, 0);
    scene.add(phoneGroup);

    // 2. Glossy Sculpted 3D WhatsApp Badge with Exact Official Icon
    const waGroup = new THREE.Group();
    const waTex = buildWhatsAppBadgeTexture();

    const coinGeo = new THREE.CylinderGeometry(0.45, 0.45, 0.13, 56);
    coinGeo.rotateX(Math.PI / 2);

    const coinSideMat = new THREE.MeshPhysicalMaterial({
      color: 0x16a34a,
      metalness: 0.45,
      roughness: 0.14,
      clearcoat: 1.0,
      envMapIntensity: 1.4,
    });
    const coinFaceMat = new THREE.MeshBasicMaterial({
      map: waTex,
      toneMapped: false,
    });

    const coinMesh = new THREE.Mesh(coinGeo, [coinSideMat, coinFaceMat, coinFaceMat]);

    // Polished crystal-white bevel rim
    const rimGeo = new THREE.TorusGeometry(0.45, 0.036, 20, 56);
    const rimMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.06,
      metalness: 0.25,
      clearcoat: 1.0,
      envMapIntensity: 1.4,
    });
    const rimMesh = new THREE.Mesh(rimGeo, rimMat);
    rimMesh.position.z = 0.055;

    waGroup.add(coinMesh, rimMesh);
    waGroup.position.set(0.84, -0.78, 0.68);
    scene.add(waGroup);
    disposables.push(waTex, coinGeo, coinSideMat, coinFaceMat, rimGeo, rimMat);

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
        phoneGroup.rotation.y = baseRotY + Math.sin(t * 0.72) * 0.13 + curX * 0.24;
        phoneGroup.rotation.x = baseRotX + Math.cos(t * 0.6) * 0.045 + curY * 0.14;
        phoneGroup.rotation.z = baseRotZ + Math.sin(t * 0.5) * 0.025;
        phoneGroup.position.y = -0.04 + Math.sin(t * 1.1) * 0.065;

        waGroup.position.y = -0.78 + Math.sin(t * 1.55 + 1.0) * 0.085;
        waGroup.rotation.y = -0.18 + Math.sin(t * 1.05) * 0.2 + curX * 0.18;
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
        height: "334px",
        marginTop: "-4px",
      }}
      aria-label="Modelo 3D interactivo de catálogo móvil en WhatsApp"
    />
  );
}
