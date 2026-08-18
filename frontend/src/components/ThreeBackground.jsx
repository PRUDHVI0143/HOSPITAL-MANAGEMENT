import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const ThreeBackground = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const W = window.innerWidth;
    const H = window.innerHeight;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 1000);
    camera.position.z = 30;

    // ── 1. Particle Network Cloud ──────────────────────────────────
    const PARTICLE_COUNT = 700;
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const particleSpeeds = new Float32Array(PARTICLE_COUNT);
    const particlePhases = new Float32Array(PARTICLE_COUNT);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 80;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 60;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 40;
      particleSpeeds[i]    = 0.3 + Math.random() * 0.7;
      particlePhases[i]    = Math.random() * Math.PI * 2;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const pMat = new THREE.PointsMaterial({
      size: 0.28,
      color: 0x60a5fa,
      transparent: true,
      opacity: 0.55,
      sizeAttenuation: true,
    });

    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // ── 2. Glowing Lines Connecting Nearby Particles ───────────────
    const NEAREST_THRESHOLD = 14;
    const linePositions = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const ix = positions[i * 3];
      const iy = positions[i * 3 + 1];
      const iz = positions[i * 3 + 2];
      for (let j = i + 1; j < PARTICLE_COUNT; j++) {
        const jx = positions[j * 3];
        const jy = positions[j * 3 + 1];
        const jz = positions[j * 3 + 2];
        const dist = Math.sqrt((ix-jx)**2 + (iy-jy)**2 + (iz-jz)**2);
        if (dist < NEAREST_THRESHOLD) {
          linePositions.push(ix, iy, iz, jx, jy, jz);
        }
      }
    }

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(linePositions), 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.12
    });
    const linesMesh = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(linesMesh);

    // ── 3. DNA Double Helix ────────────────────────────────────────
    const helixGeo1 = new THREE.BufferGeometry();
    const helixGeo2 = new THREE.BufferGeometry();
    const helixPts1 = [];
    const helixPts2 = [];
    const helixConnectors = [];

    const STEPS = 200;
    const HELIX_RADIUS = 2.5;
    const HELIX_HEIGHT = 60;
    const TURNS = 6;

    for (let i = 0; i < STEPS; i++) {
      const t = i / STEPS;
      const angle = t * Math.PI * 2 * TURNS;
      const x1 = Math.cos(angle) * HELIX_RADIUS;
      const y1 = t * HELIX_HEIGHT - HELIX_HEIGHT / 2;
      const z1 = Math.sin(angle) * HELIX_RADIUS - 18;
      const x2 = Math.cos(angle + Math.PI) * HELIX_RADIUS;
      const y2 = y1;
      const z2 = Math.sin(angle + Math.PI) * HELIX_RADIUS - 18;

      helixPts1.push(x1, y1, z1);
      helixPts2.push(x2, y2, z2);

      // Rungs every ~15 steps
      if (i % 15 === 0) {
        helixConnectors.push(x1, y1, z1, x2, y2, z2);
      }
    }

    helixGeo1.setAttribute('position', new THREE.BufferAttribute(new Float32Array(helixPts1), 3));
    helixGeo2.setAttribute('position', new THREE.BufferAttribute(new Float32Array(helixPts2), 3));

    const helixMat1 = new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.45 });
    const helixMat2 = new THREE.LineBasicMaterial({ color: 0x818cf8, transparent: true, opacity: 0.45 });
    const rungMat   = new THREE.LineBasicMaterial({ color: 0xa5f3fc, transparent: true, opacity: 0.25 });

    const helix1  = new THREE.Line(helixGeo1, helixMat1);
    const helix2  = new THREE.Line(helixGeo2, helixMat2);
    const rungsGeo = new THREE.BufferGeometry();
    rungsGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(helixConnectors), 3));
    const rungs = new THREE.LineSegments(rungsGeo, rungMat);

    const dnaGroup = new THREE.Group();
    dnaGroup.add(helix1, helix2, rungs);
    dnaGroup.position.x = -22;
    scene.add(dnaGroup);

    // ── 4. Floating Medical Cross Meshes ──────────────────────────
    const crossGroup = new THREE.Group();
    const crossPositions = [
      [18, 8, -10], [-15, -10, -15], [20, -12, -8], [14, 15, -12]
    ];

    crossPositions.forEach(([cx, cy, cz]) => {
      const hBar = new THREE.Mesh(
        new THREE.BoxGeometry(1.8, 0.55, 0.2),
        new THREE.MeshPhongMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.3, emissive: 0x1d4ed8, shininess: 80 })
      );
      const vBar = new THREE.Mesh(
        new THREE.BoxGeometry(0.55, 1.8, 0.2),
        new THREE.MeshPhongMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.3, emissive: 0x1d4ed8, shininess: 80 })
      );
      const crossMesh = new THREE.Group();
      crossMesh.add(hBar, vBar);
      crossMesh.position.set(cx, cy, cz);
      crossMesh.rotation.z = Math.random() * 0.4;
      crossGroup.add(crossMesh);
    });
    scene.add(crossGroup);

    // ── 5. Torus Rings ─────────────────────────────────────────────
    const rings = [];
    const ringConfigs = [
      { r: 5, tube: 0.04, pos: [15, 5, -20], color: 0x60a5fa },
      { r: 3, tube: 0.03, pos: [-18, -8, -25], color: 0x818cf8 },
    ];
    ringConfigs.forEach(cfg => {
      const mesh = new THREE.Mesh(
        new THREE.TorusGeometry(cfg.r, cfg.tube, 16, 80),
        new THREE.MeshBasicMaterial({ color: cfg.color, transparent: true, opacity: 0.3 })
      );
      mesh.position.set(...cfg.pos);
      rings.push(mesh);
      scene.add(mesh);
    });

    // Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 0.5));
    const pLight = new THREE.PointLight(0x38bdf8, 2, 100);
    pLight.position.set(10, 10, 10);
    scene.add(pLight);
    const pLight2 = new THREE.PointLight(0x818cf8, 1.5, 80);
    pLight2.position.set(-10, -10, 5);
    scene.add(pLight2);

    // ── Mouse parallax ─────────────────────────────────────────────
    let mouseX = 0, mouseY = 0;
    const onMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouseMove);

    // ── Animation Loop ─────────────────────────────────────────────
    let frameId;
    let t = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      t += 0.007;

      // Particle drift
      const posAttr = pGeo.attributes.position;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const speed = particleSpeeds[i];
        const phase = particlePhases[i];
        posAttr.array[i * 3 + 1] += Math.sin(t * speed + phase) * 0.012;
        posAttr.array[i * 3]     += Math.cos(t * speed * 0.6 + phase) * 0.006;
      }
      posAttr.needsUpdate = true;

      // Slow rotation of particle cloud
      particles.rotation.y = t * 0.03;
      linesMesh.rotation.y = t * 0.03;

      // DNA helix scroll
      dnaGroup.position.y = Math.sin(t * 0.3) * 3;
      dnaGroup.rotation.y += 0.004;

      // Float medical crosses
      crossGroup.children.forEach((cross, i) => {
        cross.rotation.z += 0.003 * (i % 2 === 0 ? 1 : -1);
        cross.position.y += Math.sin(t + i) * 0.01;
      });

      // Pulse rings
      rings.forEach((ring, i) => {
        ring.rotation.x += 0.005;
        ring.rotation.y += 0.008;
        ring.scale.setScalar(1 + Math.sin(t * 1.2 + i) * 0.06);
      });

      // Mouse parallax camera tilt
      camera.position.x += (mouseX * 3 - camera.position.x) * 0.04;
      camera.position.y += (-mouseY * 2 - camera.position.y) * 0.04;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
    };
    animate();

    // Resize
    const onResize = () => {
      const nW = window.innerWidth;
      const nH = window.innerHeight;
      renderer.setSize(nW, nH);
      camera.aspect = nW / nH;
      camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(frameId);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{
        position: 'fixed',
        top: 0, left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    />
  );
};
