import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * ContactConnectionCanvas
 * A subtle, elegant 3D connection node environment:
 * - A central glowing emerald relay sphere
 * - Precision concentric orbital rings
 * - Orbiting communication satellite nodes
 * - Sinusoidal neural signal pathways
 * - Subtle mouse-parallax interaction
 * - Respects prefers-reduced-motion and performs clean memory disposal
 */
export default function ContactConnectionCanvas() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // --- Scene Setup ---
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 7.5);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // --- 1. Central Core Relay Sphere ---
    const coreGeo = new THREE.IcosahedronGeometry(0.85, 1);
    const coreWire = new THREE.WireframeGeometry(coreGeo);
    const coreMat = new THREE.LineBasicMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
    });
    const coreMesh = new THREE.LineSegments(coreWire, coreMat);
    group.add(coreMesh);

    // Inner glowing nucleus
    const nucleusGeo = new THREE.SphereGeometry(0.35, 16, 16);
    const nucleusMat = new THREE.MeshBasicMaterial({
      color: 0x34d399,
      wireframe: true,
      transparent: true,
      opacity: 0.6,
    });
    const nucleus = new THREE.Mesh(nucleusGeo, nucleusMat);
    group.add(nucleus);

    // --- 2. Orbital Communication Rings ---
    const ring1Geo = new THREE.RingGeometry(1.65, 1.67, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.25,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ringMat);
    ring1.rotation.x = Math.PI * 0.4;
    ring1.rotation.y = Math.PI * 0.15;
    group.add(ring1);

    const ring2Geo = new THREE.RingGeometry(2.2, 2.22, 64);
    const ring2 = new THREE.Mesh(ring2Geo, ringMat);
    ring2.rotation.x = -Math.PI * 0.35;
    ring2.rotation.y = -Math.PI * 0.2;
    group.add(ring2);

    // --- 3. Orbiting Satellite Nodes ---
    const numSatellites = 6;
    const satellites = [];
    const satGeo = new THREE.SphereGeometry(0.06, 10, 10);
    const satMat = new THREE.MeshBasicMaterial({
      color: 0xa7f3d0,
    });

    for (let i = 0; i < numSatellites; i++) {
      const mesh = new THREE.Mesh(satGeo, satMat);
      const angle = (i / numSatellites) * Math.PI * 2;
      const radius = 1.9 + (i % 2) * 0.4;
      satellites.push({ mesh, angle, radius, speed: 0.3 + (i % 3) * 0.1 });
      group.add(mesh);
    }

    // --- 4. Signal Connection Beams ---
    const beamPositions = new Float32Array(numSatellites * 6);
    const beamGeo = new THREE.BufferGeometry();
    beamGeo.setAttribute('position', new THREE.BufferAttribute(beamPositions, 3));
    const beamMat = new THREE.LineBasicMaterial({
      color: 0x059669,
      transparent: true,
      opacity: 0.3,
      blending: THREE.AdditiveBlending,
    });
    const connectionBeams = new THREE.LineSegments(beamGeo, beamMat);
    group.add(connectionBeams);

    // --- 5. Mouse Parallax ---
    const mouse = { currentX: 0, currentY: 0, targetX: 0, targetY: 0 };
    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mouse.targetX = x * 0.35;
      mouse.targetY = y * 0.3;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // --- 6. Resize Handling ---
    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener('resize', handleResize);

    // --- 7. Animation Loop with Off-Screen & Visibility Pausing ---
    let animId = null;
    let isInView = true;
    let isPageVisible = !document.hidden;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse lerping
      mouse.currentX += (mouse.targetX - mouse.currentX) * 0.05;
      mouse.currentY += (mouse.targetY - mouse.currentY) * 0.05;

      if (!prefersReducedMotion) {
        group.rotation.y += delta * 0.16;
        group.rotation.x = mouse.currentY * 0.5 + Math.sin(elapsedTime * 0.4) * 0.05;
        group.rotation.z = mouse.currentX * 0.5;

        ring1.rotation.z -= delta * 0.2;
        ring2.rotation.z += delta * 0.15;

        // Core breathing
        const coreScale = 1 + Math.sin(elapsedTime * 1.8) * 0.05;
        coreMesh.scale.set(coreScale, coreScale, coreScale);

        // Update orbiting satellites & dynamic connection rays
        const posAttr = connectionBeams.geometry.attributes.position;
        satellites.forEach((sat, i) => {
          sat.angle += delta * sat.speed;
          const x = Math.cos(sat.angle) * sat.radius;
          const y = Math.sin(sat.angle * 1.5) * 0.45;
          const z = Math.sin(sat.angle) * sat.radius;
          sat.mesh.position.set(x, y, z);

          // Ray from origin (0,0,0) to satellite
          posAttr.setXYZ(i * 2, 0, 0, 0);
          posAttr.setXYZ(i * 2 + 1, x, y, z);
        });
        posAttr.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };

    const animate = () => {
      if (!isInView || !isPageVisible) {
        animId = null;
        return;
      }
      animId = requestAnimationFrame(animate);
      renderFrame();
    };

    const startOrStopLoop = () => {
      if (isInView && isPageVisible) {
        if (prefersReducedMotion) {
          renderFrame();
        } else if (!animId) {
          clock.getDelta();
          animate();
        }
      } else if (animId) {
        cancelAnimationFrame(animId);
        animId = null;
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInView = entry.isIntersecting;
        startOrStopLoop();
      },
      { threshold: 0.01 }
    );
    observer.observe(container);

    const handleVisibilityChange = () => {
      isPageVisible = !document.hidden;
      startOrStopLoop();
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    startOrStopLoop();

    return () => {
      if (animId) cancelAnimationFrame(animId);
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);

      coreGeo.dispose();
      coreWire.dispose();
      coreMat.dispose();
      nucleusGeo.dispose();
      nucleusMat.dispose();
      ring1Geo.dispose();
      ring2Geo.dispose();
      ringMat.dispose();
      satGeo.dispose();
      satMat.dispose();
      beamGeo.dispose();
      beamMat.dispose();
      renderer.dispose();

      if (container && renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="w-full h-full min-h-[300px] sm:min-h-[360px] lg:min-h-[420px] relative flex items-center justify-center pointer-events-auto"
      style={{ touchAction: 'none' }}
      aria-label="3D Connection Node"
      role="img"
    />
  );
}
