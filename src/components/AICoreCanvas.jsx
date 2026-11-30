import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * AICoreCanvas
 * Premium, interactive 3D AI Engineering Core.
 * Features:
 * - Central engineered neural core (Icosahedron & Dodecahedron dual lattices)
 * - Interconnected node clusters with neural synaptic lines
 * - Dynamic data packet pulses travelling along neural pathways
 * - Multi-tiered orbital rings representing compute layers
 * - Subtle ambient particle field (depth layers)
 * - Mouse-driven parallax and smooth inertia rotation
 * - Respects prefers-reduced-motion and responsive pixel ratio capping
 */
export default function AICoreCanvas() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Detect user motion preferences
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // --- Scene Setup ---
    const scene = new THREE.Scene();

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 7.2);

    // Renderer setup with performance optimizations
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8)); // Cap pixel ratio for 60fps on retina
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // Master Group for mouse parallax & continuous rotation
    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    // --- 1. Central AI Neural Core ---
    // Outer translucent geodesic shell
    const outerGeo = new THREE.IcosahedronGeometry(1.4, 1);
    const outerWireGeo = new THREE.WireframeGeometry(outerGeo);
    const outerWireMat = new THREE.LineBasicMaterial({
      color: 0x10b981, // Emerald 500
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
    });
    const outerWireframe = new THREE.LineSegments(outerWireGeo, outerWireMat);
    masterGroup.add(outerWireframe);

    // Inner structural core (octahedron)
    const innerGeo = new THREE.OctahedronGeometry(0.85, 0);
    const innerMat = new THREE.MeshPhysicalMaterial({
      color: 0x052e16, // Very dark emerald
      emissive: 0x047857,
      emissiveIntensity: 0.25,
      roughness: 0.2,
      metalness: 0.85,
      wireframe: true,
      transparent: true,
      opacity: 0.8,
    });
    const innerCore = new THREE.Mesh(innerGeo, innerMat);
    masterGroup.add(innerCore);

    // Nucleus core (solid small point with glow)
    const nucleusGeo = new THREE.SphereGeometry(0.32, 16, 16);
    const nucleusMat = new THREE.MeshBasicMaterial({
      color: 0x34d399,
      wireframe: true,
      transparent: true,
      opacity: 0.7,
    });
    const nucleus = new THREE.Mesh(nucleusGeo, nucleusMat);
    masterGroup.add(nucleus);

    // --- 2. Neural Nodes & Synaptic Pathways ---
    // Generate distinct node coordinates around the core
    const nodeCoords = [];
    const numNodes = 26;
    const phi = (1 + Math.sqrt(5)) / 2; // Golden ratio distribution for organic symmetry
    for (let i = 0; i < numNodes; i++) {
      const y = 1 - (i / (numNodes - 1)) * 2; // y goes from 1 to -1
      const radius = Math.sqrt(1 - y * y);
      const theta = phi * i * 2 * Math.PI;

      const r = 1.8 + (i % 3) * 0.35; // Staggered radial distance (1.8 to 2.5)
      const x = Math.cos(theta) * radius * r;
      const z = Math.sin(theta) * radius * r;
      nodeCoords.push(new THREE.Vector3(x, y * r, z));
    }

    // Node spheres using InstancedMesh for zero draw call overhead
    const nodeSphereGeo = new THREE.SphereGeometry(0.045, 12, 12);
    const nodeSphereMat = new THREE.MeshBasicMaterial({
      color: 0xa7f3d0, // Emerald 200
    });
    const instancedNodes = new THREE.InstancedMesh(nodeSphereGeo, nodeSphereMat, numNodes);
    const dummy = new THREE.Object3D();
    nodeCoords.forEach((coord, i) => {
      dummy.position.copy(coord);
      dummy.updateMatrix();
      instancedNodes.setMatrixAt(i, dummy.matrix);
    });
    instancedNodes.instanceMatrix.needsUpdate = true;
    masterGroup.add(instancedNodes);

    // Connect nodes with synaptic lines (within proximity threshold)
    const linePositions = [];
    const linePairs = []; // For traveling pulse animation
    const maxDist = 1.95;
    for (let i = 0; i < numNodes; i++) {
      for (let j = i + 1; j < numNodes; j++) {
        const dist = nodeCoords[i].distanceTo(nodeCoords[j]);
        if (dist < maxDist) {
          linePositions.push(
            nodeCoords[i].x, nodeCoords[i].y, nodeCoords[i].z,
            nodeCoords[j].x, nodeCoords[j].y, nodeCoords[j].z
          );
          linePairs.push({ start: nodeCoords[i], end: nodeCoords[j], length: dist });
        }
      }
      // Also connect select nodes to the inner nucleus
      if (i % 3 === 0) {
        linePositions.push(
          nodeCoords[i].x, nodeCoords[i].y, nodeCoords[i].z,
          0, 0, 0
        );
        linePairs.push({ start: nodeCoords[i], end: new THREE.Vector3(0, 0, 0), length: nodeCoords[i].length() });
      }
    }

    const linesGeo = new THREE.BufferGeometry();
    linesGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    const linesMat = new THREE.LineBasicMaterial({
      color: 0x059669,
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
    });
    const neuralLines = new THREE.LineSegments(linesGeo, linesMat);
    masterGroup.add(neuralLines);

    // --- 3. Restrained Neural Pulses (Travelling Data Packets) ---
    // Instanced data packets moving along selected synaptic lines
    const numPulses = 14;
    const pulseGeo = new THREE.SphereGeometry(0.038, 8, 8);
    const pulseMat = new THREE.MeshBasicMaterial({
      color: 0x6ee7b7, // Emerald glow
      transparent: true,
      opacity: 0.9,
    });
    const pulseMesh = new THREE.InstancedMesh(pulseGeo, pulseMat, numPulses);
    masterGroup.add(pulseMesh);

    // Pulse state configuration
    const pulses = [];
    for (let i = 0; i < numPulses; i++) {
      const pair = linePairs[i % linePairs.length];
      pulses.push({
        pair,
        progress: Math.random(),
        speed: 0.18 + Math.random() * 0.25,
      });
    }

    // --- 4. Precision Orbital Compute Rings ---
    const orbitalGroup = new THREE.Group();
    masterGroup.add(orbitalGroup);

    // Ring 1 - Equator tilt
    const ring1Geo = new THREE.RingGeometry(2.35, 2.37, 80);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.28,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI * 0.38;
    ring1.rotation.y = Math.PI * 0.12;
    orbitalGroup.add(ring1);

    // Ring 2 - Polar tilt
    const ring2Geo = new THREE.RingGeometry(2.7, 2.715, 80);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x34d399,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.18,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.z = Math.PI * 0.45;
    orbitalGroup.add(ring2);

    // --- 5. Ambient Depth Particle Field ---
    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 60 : 120;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const pRadius = 2.4 + Math.random() * 2.8;
      const pTheta = Math.random() * Math.PI * 2;
      const pPhi = Math.acos(2 * Math.random() - 1);
      particlePositions[i * 3] = pRadius * Math.sin(pPhi) * Math.cos(pTheta);
      particlePositions[i * 3 + 1] = pRadius * Math.sin(pPhi) * Math.sin(pTheta);
      particlePositions[i * 3 + 2] = pRadius * Math.cos(pPhi);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x10b981,
      size: 0.032,
      transparent: true,
      opacity: 0.4,
      blending: THREE.AdditiveBlending,
    });
    const particleField = new THREE.Points(particleGeo, particleMat);
    masterGroup.add(particleField);

    // --- 6. Lighting (Refined & Subtle) ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x10b981, 2.5, 12);
    pointLight.position.set(2, 3, 3);
    scene.add(pointLight);

    const secondaryLight = new THREE.PointLight(0x065f46, 1.8, 10);
    secondaryLight.position.set(-3, -2, -1);
    scene.add(secondaryLight);

    // --- 7. Mouse Interaction & Parallax ---
    const mouse = { currentX: 0, currentY: 0, targetX: 0, targetY: 0 };
    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mouse.targetX = x * 0.45;
      mouse.targetY = y * 0.35;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // --- 8. Responsive Resize Handler ---
    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;

      // Adjust camera distance for mobile/tablet screens
      if (width < 640) {
        camera.position.z = 8.5; // Zoom out slightly on small mobile screens
      } else if (width < 1024) {
        camera.position.z = 7.8;
      } else {
        camera.position.z = 7.2;
      }
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    // --- 9. Animation Loop with Off-Screen & Visibility Pausing ---
    let animationFrameId = null;
    let isInView = true;
    let isPageVisible = !document.hidden;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      const delta = Math.min(clock.getDelta(), 0.05); // Cap delta after resume
      const elapsedTime = clock.getElapsedTime();

      // Mouse Parallax interpolation with smooth dampening
      mouse.currentX += (mouse.targetX - mouse.currentX) * 0.05;
      mouse.currentY += (mouse.targetY - mouse.currentY) * 0.05;

      if (!prefersReducedMotion) {
        // Continuous slow rotation of the master neural lattice
        masterGroup.rotation.y += delta * 0.14;
        masterGroup.rotation.x = mouse.currentY * 0.6 + Math.sin(elapsedTime * 0.35) * 0.08;
        masterGroup.rotation.z = mouse.currentX * 0.6;

        // Counter-rotation of orbital rings
        ring1.rotation.z -= delta * 0.18;
        ring2.rotation.z += delta * 0.12;

        // Gentle breathing pulsation of inner core
        const coreScale = 1 + Math.sin(elapsedTime * 1.5) * 0.04;
        innerCore.scale.set(coreScale, coreScale, coreScale);
        nucleus.scale.set(1 + Math.sin(elapsedTime * 2.2) * 0.08, 1 + Math.sin(elapsedTime * 2.2) * 0.08, 1 + Math.sin(elapsedTime * 2.2) * 0.08);

        // Update travelling data packet pulses
        for (let i = 0; i < numPulses; i++) {
          const p = pulses[i];
          p.progress += delta * p.speed;
          if (p.progress > 1) {
            p.progress = 0;
            // Pick next random line pair
            p.pair = linePairs[Math.floor(Math.random() * linePairs.length)];
          }

          // Linear interpolation between start and end nodes
          const posX = p.pair.start.x + (p.pair.end.x - p.pair.start.x) * p.progress;
          const posY = p.pair.start.y + (p.pair.end.y - p.pair.start.y) * p.progress;
          const posZ = p.pair.start.z + (p.pair.end.z - p.pair.start.z) * p.progress;

          dummy.position.set(posX, posY, posZ);
          // Scale down near terminals for smooth fade in/out
          const edgeFade = Math.sin(p.progress * Math.PI);
          dummy.scale.setScalar(edgeFade * 1.1);
          dummy.updateMatrix();
          pulseMesh.setMatrixAt(i, dummy.matrix);
        }
        pulseMesh.instanceMatrix.needsUpdate = true;

        // Slow ambient particle drift
        particleField.rotation.y = elapsedTime * 0.04;
        particleField.rotation.x = elapsedTime * 0.02;
      }

      renderer.render(scene, camera);
    };

    const animate = () => {
      if (!isInView || !isPageVisible) {
        animationFrameId = null;
        return;
      }
      animationFrameId = requestAnimationFrame(animate);
      renderFrame();
    };

    const startOrStopLoop = () => {
      if (isInView && isPageVisible) {
        if (prefersReducedMotion) {
          renderFrame(); // Single static frame
        } else if (!animationFrameId) {
          clock.getDelta(); // Reset delta jump
          animate();
        }
      } else if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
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

    // --- Cleanup ---
    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);

      // Dispose geometries and materials cleanly
      outerGeo.dispose();
      outerWireGeo.dispose();
      outerWireMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      nucleusGeo.dispose();
      nucleusMat.dispose();
      nodeSphereGeo.dispose();
      nodeSphereMat.dispose();
      instancedNodes.dispose();
      linesGeo.dispose();
      linesMat.dispose();
      pulseGeo.dispose();
      pulseMat.dispose();
      pulseMesh.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();

      if (container && renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="w-full h-full min-h-[380px] sm:min-h-[440px] lg:min-h-[580px] relative flex items-center justify-center pointer-events-auto"
      style={{ touchAction: 'none' }}
      aria-label="Interactive 3D AI Engineering Core"
      role="img"
    />
  );
}
