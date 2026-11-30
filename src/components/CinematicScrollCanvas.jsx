import React, { useEffect, useRef, useState } from 'react';

/**
 * CinematicScrollCanvas
 * Single lightweight ambient canvas that sits in the background of the application.
 * Renders an expansive, interconnected 3D neural grid & ambient data particle field
 * that glides, rotates, and shifts camera perspective smoothly as the user scrolls.
 * 
 * Features:
 * - Camera Z and Y positions smoothly track window scroll percentage.
 * - Subtly warps perspective without ever blocking or trapping user scroll.
 * - Single WebGL context for the entire page (zero per-section rendering overhead).
 * - Capped at low DPR and 30-60 FPS for battery & performance efficiency.
 * - Respects prefers-reduced-motion (renders a static ambient state).
 */
import * as THREE from 'three';

export default function CinematicScrollCanvas() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // --- Scene & Camera ---
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x09090b, 0.045);

    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 14);

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: false, // Performance priority for background canvas
      powerPreference: 'high-performance',
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    // --- 1. Ambient 3D Particle Constellation (Depth Layers) ---
    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 140 : 280;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const opacities = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      // Spread across a deep vertical and horizontal volume
      positions[i * 3] = (Math.random() - 0.5) * 36;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 60;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 28;
      opacities[i] = 0.2 + Math.random() * 0.6;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const particleMat = new THREE.PointsMaterial({
      color: 0x10b981,
      size: 0.08,
      transparent: true,
      opacity: 0.25,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // --- 2. Floating 3D Geometric Architectural Grid Planes ---
    const gridHelper = new THREE.GridHelper(60, 40, 0x10b981, 0x1f2937);
    gridHelper.position.y = -10;
    gridHelper.material.transparent = true;
    gridHelper.material.opacity = 0.12;
    scene.add(gridHelper);

    // Upper inverted ceiling grid
    const ceilingGrid = new THREE.GridHelper(60, 40, 0x059669, 0x111827);
    ceilingGrid.position.y = 18;
    ceilingGrid.material.transparent = true;
    ceilingGrid.material.opacity = 0.08;
    scene.add(ceilingGrid);

    // --- Scroll Position Tracking ---
    let scrollY = window.scrollY;
    let targetScrollY = window.scrollY;
    let maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

    const onScroll = () => {
      targetScrollY = window.scrollY;
      maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    // Window Resize
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    // --- Render Loop ---
    let animationFrameId = null;
    let isPageVisible = !document.hidden;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      const elapsedTime = clock.getElapsedTime();

      // Smooth scroll lerp
      scrollY += (targetScrollY - scrollY) * 0.08;
      const scrollProgress = scrollY / maxScroll; // 0 (top) to 1 (bottom)

      if (!prefersReducedMotion) {
        // Camera cinematic tracking: smooth dive through the 3D volume
        // Y moves smoothly downward following the page journey
        camera.position.y = 8 - scrollProgress * 24;
        // Subtle Z-plane perspective breathing based on section travel
        camera.position.z = 14 + Math.sin(scrollProgress * Math.PI * 3) * 2.2;
        // Subtle tilt angle tracking journey progression
        camera.rotation.x = -0.15 + scrollProgress * 0.28;
        camera.rotation.y = Math.sin(scrollProgress * Math.PI * 2) * 0.08;

        // Slow ambient particle drift
        particles.rotation.y = elapsedTime * 0.02 + scrollProgress * 0.5;
        gridHelper.position.z = ((elapsedTime * 0.5 + scrollProgress * 15) % 3) - 1.5;
      }

      renderer.render(scene, camera);
    };

    const animate = () => {
      if (!isPageVisible) {
        animationFrameId = null;
        return;
      }
      animationFrameId = requestAnimationFrame(animate);
      renderFrame();
    };

    const startOrStopLoop = () => {
      if (isPageVisible) {
        if (prefersReducedMotion) {
          renderFrame();
        } else if (!animationFrameId) {
          clock.getDelta();
          animate();
        }
      } else if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    };

    const handleVisibilityChange = () => {
      isPageVisible = !document.hidden;
      startOrStopLoop();
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    startOrStopLoop();

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);

      particleGeo.dispose();
      particleMat.dispose();
      gridHelper.geometry.dispose();
      gridHelper.material.dispose();
      ceilingGrid.geometry.dispose();
      ceilingGrid.material.dispose();
      renderer.dispose();

      if (container && renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 pointer-events-none -z-10 overflow-hidden opacity-60 md:opacity-75 transition-opacity duration-1000"
      aria-hidden="true"
    />
  );
}
