"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Interactive Three.js 3D Isometric Automation & Sync Architecture
 * Original version with 3D laptop, green sphere, stacked DB cylinders, rising bars,
 * central glowing octahedron hub, travelling light orbs, and floating orange cube.
 */
export default function IsometricAutomation3D() {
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
    renderer.toneMappingExposure = 1.25;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 390;
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(28, width / height, 0.1, 60);
    camera.position.set(8.2, 6.8, 8.2);
    camera.lookAt(0, -0.15, 0);

    scene.add(new THREE.AmbientLight(0x94a3b8, 1.35));

    const keyLight = new THREE.DirectionalLight(0xe0f2fe, 2.4);
    keyLight.position.set(6, 12, 8);
    scene.add(keyLight);

    const cyanLight = new THREE.PointLight(0x38bdf8, 18, 18);
    cyanLight.position.set(0, 3.2, 0);
    scene.add(cyanLight);

    const purpleLight = new THREE.PointLight(0xa855f7, 14, 16);
    purpleLight.position.set(-5, 2, -4);
    scene.add(purpleLight);

    const orangeLight = new THREE.PointLight(0xfb923c, 12, 14);
    orangeLight.position.set(4.5, 2.2, 3.2);
    scene.add(orangeLight);

    const root = new THREE.Group();
    scene.add(root);

    const gridHelper = new THREE.GridHelper(9, 12, 0x334155, 0x1e293b);
    gridHelper.position.y = -0.35;
    (gridHelper.material as THREE.Material).transparent = true;
    (gridHelper.material as THREE.Material).opacity = 0.36;
    root.add(gridHelper);

    const tileMat = new THREE.MeshPhysicalMaterial({
      color: 0x162036,
      roughness: 0.18,
      metalness: 0.35,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      transparent: true,
      opacity: 0.88,
    });

    const glassCoreMat = new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.55,
      roughness: 0.08,
      metalness: 0.15,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.78,
    });

    const disposables: Array<{ dispose: () => void }> = [tileMat, glassCoreMat];

    const addNodeTile = (
      x: number,
      z: number,
      accentHex: number,
      iconKind: "hub" | "laptop" | "db" | "whatsapp" | "bars" | "shield"
    ) => {
      const nodeGroup = new THREE.Group();
      nodeGroup.position.set(x, 0, z);

      const isHub = iconKind === "hub";
      const size = isHub ? 1.55 : 1.18;
      const heightTile = isHub ? 0.42 : 0.24;

      const boxGeo = new THREE.BoxGeometry(size, heightTile, size);
      const boxMesh = new THREE.Mesh(boxGeo, isHub ? glassCoreMat : tileMat);
      boxMesh.position.y = heightTile / 2 - 0.3;
      nodeGroup.add(boxMesh);
      disposables.push(boxGeo);

      const edgeGeo = new THREE.EdgesGeometry(boxGeo);
      const edgeMat = new THREE.LineBasicMaterial({
        color: accentHex,
        transparent: true,
        opacity: isHub ? 0.95 : 0.6,
      });
      const edges = new THREE.LineSegments(edgeGeo, edgeMat);
      edges.position.copy(boxMesh.position);
      nodeGroup.add(edges);
      disposables.push(edgeGeo, edgeMat);

      const accentMat = new THREE.MeshStandardMaterial({
        color: accentHex,
        emissive: accentHex,
        emissiveIntensity: 0.48,
        roughness: 0.2,
        metalness: 0.3,
      });
      disposables.push(accentMat);

      if (iconKind === "hub") {
        const octGeo = new THREE.OctahedronGeometry(0.46, 0);
        const oct = new THREE.Mesh(octGeo, accentMat);
        oct.position.y = 0.65;
        oct.name = "hubCrystal";
        nodeGroup.add(oct);
        disposables.push(octGeo);
      } else if (iconKind === "laptop") {
        const baseGeo = new THREE.BoxGeometry(0.76, 0.06, 0.52);
        const scrGeo = new THREE.BoxGeometry(0.76, 0.5, 0.05);
        const base = new THREE.Mesh(baseGeo, accentMat);
        base.position.set(0, 0.02, 0.08);
        const scr = new THREE.Mesh(scrGeo, accentMat);
        scr.position.set(0, 0.26, -0.17);
        scr.rotation.x = -0.15;
        nodeGroup.add(base, scr);
        disposables.push(baseGeo, scrGeo);
      } else if (iconKind === "db") {
        const cylGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.14, 24);
        for (let i = 0; i < 3; i++) {
          const c = new THREE.Mesh(cylGeo, accentMat);
          c.position.y = 0.06 + i * 0.2;
          nodeGroup.add(c);
        }
        disposables.push(cylGeo);
      } else if (iconKind === "whatsapp") {
        const sphGeo = new THREE.SphereGeometry(0.34, 24, 24);
        const sph = new THREE.Mesh(sphGeo, accentMat);
        sph.position.y = 0.35;
        nodeGroup.add(sph);
        disposables.push(sphGeo);
      } else if (iconKind === "bars") {
        const heights = [0.24, 0.44, 0.68];
        heights.forEach((h, i) => {
          const bGeo = new THREE.BoxGeometry(0.18, h, 0.18);
          const b = new THREE.Mesh(bGeo, accentMat);
          b.position.set((i - 1) * 0.25, h / 2 - 0.04, 0);
          nodeGroup.add(b);
          disposables.push(bGeo);
        });
      } else if (iconKind === "shield") {
        const torGeo = new THREE.TorusGeometry(0.28, 0.09, 16, 32);
        const tor = new THREE.Mesh(torGeo, accentMat);
        tor.position.y = 0.34;
        tor.rotation.x = Math.PI / 4;
        nodeGroup.add(tor);
        disposables.push(torGeo);
      }

      root.add(nodeGroup);
      return nodeGroup;
    };

    const hubGroup = addNodeTile(0, 0, 0x38bdf8, "hub");
    addNodeTile(0, -2.55, 0x60a5fa, "laptop");
    addNodeTile(-2.55, 0, 0x25d366, "whatsapp");
    addNodeTile(2.55, 0, 0xc084fc, "db");
    addNodeTile(0, 2.55, 0x38bdf8, "bars");
    addNodeTile(-2.2, 2.2, 0x818cf8, "shield");

    const orangeCubeGeo = new THREE.BoxGeometry(0.62, 0.62, 0.62);
    const orangeCubeMat = new THREE.MeshPhysicalMaterial({
      color: 0xfb923c,
      emissive: 0xea580c,
      emissiveIntensity: 0.35,
      roughness: 0.14,
      metalness: 0.1,
      clearcoat: 1.0,
    });
    const orangeCube = new THREE.Mesh(orangeCubeGeo, orangeCubeMat);
    orangeCube.position.set(2.75, 0.85, 2.35);
    root.add(orangeCube);
    disposables.push(orangeCubeGeo, orangeCubeMat);

    const routes: Array<{ points: THREE.Vector3[]; color: number; speed: number; offset: number }> = [
      {
        points: [new THREE.Vector3(0, -0.12, -2.55), new THREE.Vector3(0, -0.12, 0)],
        color: 0x38bdf8,
        speed: 0.55,
        offset: 0,
      },
      {
        points: [new THREE.Vector3(-2.55, -0.12, 0), new THREE.Vector3(0, -0.12, 0)],
        color: 0x4ade80,
        speed: 0.48,
        offset: 0.35,
      },
      {
        points: [new THREE.Vector3(0, -0.12, 0), new THREE.Vector3(2.55, -0.12, 0)],
        color: 0xc084fc,
        speed: 0.52,
        offset: 0.6,
      },
      {
        points: [new THREE.Vector3(0, -0.12, 0), new THREE.Vector3(0, -0.12, 2.55)],
        color: 0x38bdf8,
        speed: 0.62,
        offset: 0.18,
      },
      {
        points: [
          new THREE.Vector3(-2.2, -0.12, 2.2),
          new THREE.Vector3(-2.2, -0.12, 0),
          new THREE.Vector3(0, -0.12, 0),
        ],
        color: 0x818cf8,
        speed: 0.42,
        offset: 0.8,
      },
    ];

    const packetGeo = new THREE.SphereGeometry(0.095, 16, 16);
    disposables.push(packetGeo);

    const animatedPackets: Array<{
      mesh: THREE.Mesh;
      curve: THREE.CatmullRomCurve3;
      speed: number;
      offset: number;
    }> = [];

    routes.forEach((r) => {
      const curve = new THREE.CatmullRomCurve3(r.points);
      const tubeGeo = new THREE.TubeGeometry(curve, 32, 0.028, 8, false);
      const tubeMat = new THREE.MeshBasicMaterial({
        color: r.color,
        transparent: true,
        opacity: 0.42,
      });
      root.add(new THREE.Mesh(tubeGeo, tubeMat));
      disposables.push(tubeGeo, tubeMat);

      const pMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
      const pMesh = new THREE.Mesh(packetGeo, pMat);
      root.add(pMesh);
      disposables.push(pMat);
      animatedPackets.push({ mesh: pMesh, curve, speed: r.speed, offset: r.offset });
    });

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
    window.addEventListener("pointermove", onPointerMove, { passive: true });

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
    const hubCrystal = hubGroup.getObjectByName("hubCrystal");
    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();
      curX += (targetX - curX) * 0.05;
      curY += (targetY - curY) * 0.05;

      if (!prefersReducedMotion) {
        root.rotation.y = Math.sin(t * 0.35) * 0.14 + curX * 0.18;
        root.rotation.x = curY * 0.08;

        if (hubCrystal) {
          hubCrystal.rotation.y = t * 1.1;
          hubCrystal.rotation.x = t * 0.6;
          hubCrystal.position.y = 0.65 + Math.sin(t * 2.2) * 0.08;
        }

        orangeCube.rotation.y = t * 0.85;
        orangeCube.rotation.x = t * 0.55;
        orangeCube.position.y = 0.85 + Math.sin(t * 1.8) * 0.14;

        for (const p of animatedPackets) {
          const u = (t * p.speed + p.offset) % 1;
          p.curve.getPointAt(u, p.mesh.position);
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{ width: "100%", height: "390px", position: "relative" }}
      aria-label="Modelo 3D interactivo de arquitectura de automatización conectada"
    />
  );
}
