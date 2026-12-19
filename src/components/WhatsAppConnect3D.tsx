"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import {
  buildBrightStudioEnv,
  createRoundedExtrudeGeometry,
  createRoundedPlaneGeometry,
} from "../utils/studioEnv";

/**
 * Crisp 2x Retina texture for the floating 3D glass chat card in "Conexión a WhatsApp"
 */
function buildChatCardTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 480;
  canvas.height = 280;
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

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, 480, 280);

  // Top header bar
  ctx.fillStyle = "#f1f5f9";
  ctx.fillRect(0, 0, 480, 74);

  // Green online avatar
  ctx.fillStyle = "#25d366";
  ctx.beginPath();
  ctx.arc(46, 37, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = "800 20px Inter, system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("✓", 46, 44);
  ctx.textAlign = "start";

  ctx.fillStyle = "#0f172a";
  ctx.font = "700 22px Inter, system-ui, sans-serif";
  ctx.fillText("Bot WhatsApp IA", 80, 35);
  ctx.fillStyle = "#16a34a";
  ctx.font = "600 16px Inter, system-ui, sans-serif";
  ctx.fillText("● Responde en 2 seg", 80, 58);

  // Incoming bubble
  ctx.fillStyle = "#eef2ff";
  rr(24, 96, 300, 62, 18);
  ctx.fill();
  ctx.fillStyle = "#334155";
  ctx.font = "600 19px Inter, system-ui, sans-serif";
  ctx.fillText("Hola, quiero cotizar hoy 👋", 44, 134);

  // Outgoing green reply bubble
  ctx.fillStyle = "#dcfce7";
  rr(130, 178, 326, 72, 18);
  ctx.fill();
  ctx.fillStyle = "#15803d";
  ctx.font = "700 19px Inter, system-ui, sans-serif";
  ctx.fillText("¡Listo! Pedido #042 confirmado ✓", 150, 220);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function buildWaOrbTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createRadialGradient(170, 140, 24, 256, 256, 260);
  grad.addColorStop(0, "#86efac");
  grad.addColorStop(0.45, "#25d366");
  grad.addColorStop(1, "#15803d");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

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

export default function WhatsAppConnect3D() {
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
    renderer.toneMappingExposure = 1.1;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);

    const width = container.clientWidth || 260;
    const height = container.clientHeight || 165;
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const envRT = buildBrightStudioEnv(renderer);
    scene.environment = envRT.texture;

    const camera = new THREE.PerspectiveCamera(30, width / height, 0.1, 30);
    camera.position.set(0, 0.05, 5.8);

    scene.add(new THREE.AmbientLight(0xffffff, 0.8));
    const key = new THREE.DirectionalLight(0xffffff, 1.8);
    key.position.set(4, 6, 6);
    scene.add(key);

    const disposables: Array<{ dispose: () => void }> = [];
    const group = new THREE.Group();

    // 1. Sleek 3D Tilted White/Glass Chat Conversation Card
    const cardW = 2.24;
    const cardH = 1.32;
    const cardGeo = createRoundedExtrudeGeometry(cardW, cardH, 0.18, 0.1, 0.025);
    const cardMat = new THREE.MeshPhysicalMaterial({
      color: 0xf8fafc,
      metalness: 0.35,
      roughness: 0.14,
      clearcoat: 1.0,
      envMapIntensity: 1.4,
    });
    const cardMesh = new THREE.Mesh(cardGeo, cardMat);
    group.add(cardMesh);

    const chatTex = buildChatCardTexture();
    const chatFaceGeo = createRoundedPlaneGeometry(cardW - 0.06, cardH - 0.06, 0.15);
    const chatFaceMat = new THREE.MeshBasicMaterial({ map: chatTex, toneMapped: false });
    const chatFace = new THREE.Mesh(chatFaceGeo, chatFaceMat);
    chatFace.position.z = 0.078;
    group.add(chatFace);
    disposables.push(cardGeo, cardMat, chatTex, chatFaceGeo, chatFaceMat);

    // 2. Glossy 3D Emerald WhatsApp Coin Badge Overlapping Bottom-Right
    const waGroup = new THREE.Group();
    const waTex = buildWaOrbTexture();
    const coinGeo = new THREE.CylinderGeometry(0.48, 0.48, 0.14, 52);
    coinGeo.rotateX(Math.PI / 2);
    const coinSideMat = new THREE.MeshPhysicalMaterial({
      color: 0x16a34a,
      metalness: 0.4,
      roughness: 0.15,
      clearcoat: 1.0,
      envMapIntensity: 1.4,
    });
    const coinFaceMat = new THREE.MeshBasicMaterial({ map: waTex, toneMapped: false });
    const coin = new THREE.Mesh(coinGeo, [coinSideMat, coinFaceMat, coinFaceMat]);

    const rimGeo = new THREE.TorusGeometry(0.48, 0.036, 18, 52);
    const rimMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.06,
      metalness: 0.25,
      clearcoat: 1.0,
      envMapIntensity: 1.5,
    });
    const rim = new THREE.Mesh(rimGeo, rimMat);
    rim.position.z = 0.06;

    waGroup.add(coin, rim);
    waGroup.position.set(1.06, -0.42, 0.44);
    group.add(waGroup);
    disposables.push(waTex, coinGeo, coinSideMat, coinFaceMat, rimGeo, rimMat);

    // 3. Glossy Coral-Pink Notification Sphere Accent Top-Right (matches video 00:02!)
    const notifGeo = new THREE.SphereGeometry(0.2, 28, 28);
    const notifMat = new THREE.MeshPhysicalMaterial({
      color: 0xfb7185,
      emissive: 0xe11d48,
      emissiveIntensity: 0.25,
      roughness: 0.08,
      metalness: 0.15,
      clearcoat: 1.0,
      envMapIntensity: 1.6,
    });
    const notif = new THREE.Mesh(notifGeo, notifMat);
    notif.position.set(1.16, 0.56, 0.26);
    group.add(notif);
    disposables.push(notifGeo, notifMat);

    group.rotation.set(0.08, -0.24, -0.04);
    group.position.set(0.32, -0.18, 0);
    scene.add(group);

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
        group.rotation.y = -0.24 + Math.sin(t * 0.85) * 0.14;
        group.rotation.x = 0.08 + Math.cos(t * 0.75) * 0.05;
        group.position.y = -0.18 + Math.sin(t * 1.2) * 0.05;
        waGroup.position.y = -0.42 + Math.sin(t * 1.6 + 0.6) * 0.06;
        notif.position.y = 0.56 + Math.cos(t * 1.9) * 0.06;
      }
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      resizeObserver.disconnect();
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
        position: "absolute",
        inset: 0,
        zIndex: 2,
        pointerEvents: "none",
      }}
      aria-label="Modelo 3D de Conexión a WhatsApp"
    />
  );
}
