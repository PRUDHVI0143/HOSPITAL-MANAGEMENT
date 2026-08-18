import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * Interactive3DCard — A draggable, spinnable 3D medical scene widget.
 * The user can click-drag to rotate the 3D model freely.
 * Placed inline in the dashboard as a visible interactive element.
 */
export const Interactive3DScene = ({ height = 320, label = 'Hospital 3D Analytics' }) => {
  const mountRef = useRef(null);
  const rendererRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const frameRef = useRef(null);
  const isDragging = useRef(false);
  const prevMouse = useRef({ x: 0, y: 0 });
  const rotationRef = useRef({ x: 0.3, y: 0 });
  const groupRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;
    const W = container.clientWidth;
    const H = height;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Scene & Camera
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    const camera = new THREE.PerspectiveCamera(45, W / H, 0.1, 200);
    camera.position.set(0, 0, 9);
    cameraRef.current = camera;

    // Main group — everything rotates together on drag
    const group = new THREE.Group();
    scene.add(group);
    groupRef.current = group;

    // ── Glowing Central Sphere (Hospital Core)  ────────────────────
    const sphereGeo = new THREE.SphereGeometry(1.4, 64, 64);
    const sphereMat = new THREE.MeshPhongMaterial({
      color: 0x1d4ed8,
      emissive: 0x1e40af,
      specular: 0x93c5fd,
      shininess: 120,
      transparent: true,
      opacity: 0.9,
    });
    const sphere = new THREE.Mesh(sphereGeo, sphereMat);
    group.add(sphere);

    // Wireframe shell around sphere
    const wfMat = new THREE.MeshBasicMaterial({ color: 0x60a5fa, wireframe: true, transparent: true, opacity: 0.18 });
    const wfSphere = new THREE.Mesh(new THREE.SphereGeometry(1.55, 24, 24), wfMat);
    group.add(wfSphere);

    // ── DNA Double Helix arms ──────────────────────────────────────
    const helixGroup = new THREE.Group();
    const STEPS = 120, RADIUS = 2.2, HEIGHT = 5.5, TURNS = 3;
    const pts1 = [], pts2 = [], connectors = [];

    for (let i = 0; i < STEPS; i++) {
      const t = i / STEPS;
      const angle = t * Math.PI * 2 * TURNS;
      const y = (t - 0.5) * HEIGHT;
      pts1.push(Math.cos(angle) * RADIUS, y, Math.sin(angle) * RADIUS);
      pts2.push(Math.cos(angle + Math.PI) * RADIUS, y, Math.sin(angle + Math.PI) * RADIUS);
      if (i % 12 === 0) {
        connectors.push(
          Math.cos(angle) * RADIUS, y, Math.sin(angle) * RADIUS,
          Math.cos(angle + Math.PI) * RADIUS, y, Math.sin(angle + Math.PI) * RADIUS
        );
      }
    }

    const makeHelix = (pts, color) => {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pts), 3));
      return new THREE.Line(geo, new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.75 }));
    };
    helixGroup.add(makeHelix(pts1, 0x38bdf8));
    helixGroup.add(makeHelix(pts2, 0x818cf8));

    const rungGeo = new THREE.BufferGeometry();
    rungGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(connectors), 3));
    helixGroup.add(new THREE.LineSegments(rungGeo, new THREE.LineBasicMaterial({ color: 0xa5f3fc, transparent: true, opacity: 0.4 })));
    group.add(helixGroup);

    // ── Orbiting particles ─────────────────────────────────────────
    const orbitGroup = new THREE.Group();
    const NUM_ORBITERS = 60;
    const orbiterPositions = new Float32Array(NUM_ORBITERS * 3);
    const orbiterAngles = new Float32Array(NUM_ORBITERS);
    const orbiterRadii = new Float32Array(NUM_ORBITERS);
    const orbiterSpeeds = new Float32Array(NUM_ORBITERS);

    for (let i = 0; i < NUM_ORBITERS; i++) {
      orbiterAngles[i] = Math.random() * Math.PI * 2;
      orbiterRadii[i] = 2.5 + Math.random() * 2.5;
      orbiterSpeeds[i] = (0.005 + Math.random() * 0.015) * (Math.random() > 0.5 ? 1 : -1);
      orbiterPositions[i * 3]     = Math.cos(orbiterAngles[i]) * orbiterRadii[i];
      orbiterPositions[i * 3 + 1] = (Math.random() - 0.5) * 4;
      orbiterPositions[i * 3 + 2] = Math.sin(orbiterAngles[i]) * orbiterRadii[i];
    }

    const orbGeo = new THREE.BufferGeometry();
    orbGeo.setAttribute('position', new THREE.BufferAttribute(orbiterPositions, 3));
    const orbMat = new THREE.PointsMaterial({ size: 0.12, color: 0x93c5fd, transparent: true, opacity: 0.85, sizeAttenuation: true });
    const orbiters = new THREE.Points(orbGeo, orbMat);
    orbitGroup.add(orbiters);
    group.add(orbitGroup);

    // ── Medical cross ─────────────────────────────────────────────
    const crossMat = new THREE.MeshPhongMaterial({ color: 0xf43f5e, emissive: 0x9f1239, specular: 0xfca5a5, shininess: 100 });
    const h = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.28, 0.28), crossMat);
    const v = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.85, 0.28), crossMat);
    const crossGroup = new THREE.Group();
    crossGroup.add(h, v);
    crossGroup.position.set(0, 0, 1.55); // on front of sphere
    group.add(crossGroup);

    // ── Three orbital rings ────────────────────────────────────────
    const ringConfigs = [
      { r: 3.2, tilt: 0, color: 0x3b82f6 },
      { r: 2.8, tilt: Math.PI / 3, color: 0x7c3aed },
      { r: 3.6, tilt: -Math.PI / 4, color: 0x06b6d4 },
    ];
    const rings = [];
    ringConfigs.forEach(cfg => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(cfg.r, 0.035, 16, 100),
        new THREE.MeshBasicMaterial({ color: cfg.color, transparent: true, opacity: 0.55 })
      );
      ring.rotation.x = cfg.tilt;
      rings.push(ring);
      group.add(ring);
    });

    // ── Lighting ──────────────────────────────────────────────────
    scene.add(new THREE.AmbientLight(0xffffff, 0.6));
    const pl1 = new THREE.PointLight(0x60a5fa, 3, 30);
    pl1.position.set(5, 5, 5);
    scene.add(pl1);
    const pl2 = new THREE.PointLight(0xf43f5e, 2, 30);
    pl2.position.set(-5, -3, 3);
    scene.add(pl2);
    const pl3 = new THREE.PointLight(0x34d399, 1.5, 20);
    pl3.position.set(0, -6, 0);
    scene.add(pl3);

    // ── Animation ─────────────────────────────────────────────────
    let t = 0;
    const animate = () => {
      frameRef.current = requestAnimationFrame(animate);
      t += 0.012;

      // Auto-rotation when not dragging
      if (!isDragging.current) {
        rotationRef.current.y += 0.004;
      }
      group.rotation.x = rotationRef.current.x;
      group.rotation.y = rotationRef.current.y;

      // Pulse sphere
      const pulse = 1 + Math.sin(t * 1.5) * 0.025;
      sphere.scale.setScalar(pulse);
      wfSphere.scale.setScalar(pulse * 1.05);

      // Orbiting particles
      const posAttr = orbGeo.attributes.position;
      for (let i = 0; i < NUM_ORBITERS; i++) {
        orbiterAngles[i] += orbiterSpeeds[i];
        posAttr.array[i * 3]     = Math.cos(orbiterAngles[i]) * orbiterRadii[i];
        posAttr.array[i * 3 + 2] = Math.sin(orbiterAngles[i]) * orbiterRadii[i];
      }
      posAttr.needsUpdate = true;

      // Spin helix
      helixGroup.rotation.y += 0.008;

      // Pulse rings
      rings.forEach((ring, i) => {
        ring.rotation.z += 0.005 * (i % 2 === 0 ? 1 : -1);
        ring.scale.setScalar(1 + Math.sin(t + i * 1.5) * 0.04);
      });

      // Spin cross slightly
      crossGroup.rotation.z += 0.006;

      renderer.render(scene, camera);
    };
    animate();

    // ── Drag interaction ──────────────────────────────────────────
    const onPointerDown = (e) => {
      isDragging.current = true;
      prevMouse.current = { x: e.clientX, y: e.clientY };
      container.style.cursor = 'grabbing';
    };
    const onPointerMove = (e) => {
      if (!isDragging.current) return;
      const dx = e.clientX - prevMouse.current.x;
      const dy = e.clientY - prevMouse.current.y;
      rotationRef.current.y += dx * 0.012;
      rotationRef.current.x += dy * 0.012;
      // Clamp vertical
      rotationRef.current.x = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, rotationRef.current.x));
      prevMouse.current = { x: e.clientX, y: e.clientY };
    };
    const onPointerUp = () => {
      isDragging.current = false;
      container.style.cursor = 'grab';
    };

    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    container.style.cursor = 'grab';

    // Resize
    const onResize = () => {
      if (!container) return;
      const nW = container.clientWidth;
      renderer.setSize(nW, H);
      camera.aspect = nW / H;
      camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(frameRef.current);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      if (container.contains(renderer.domElement)) container.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, [height]);

  return (
    <div style={{
      background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 60%, #0c1445 100%)',
      borderRadius: '16px',
      border: '1px solid rgba(96,165,250,0.25)',
      overflow: 'hidden',
      position: 'relative',
      boxShadow: '0 20px 40px -8px rgba(15,23,42,0.5), 0 0 0 1px rgba(96,165,250,0.15)',
      marginBottom: '1.5rem',
    }}>
      {/* Label */}
      <div style={{
        position: 'absolute', top: '14px', left: '18px', zIndex: 10,
        display: 'flex', alignItems: 'center', gap: '8px',
      }}>
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#10b981', boxShadow: '0 0 8px #10b981', animation: 'pulse 2s infinite' }} />
        <span style={{ color: '#93c5fd', fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.04em' }}>{label}</span>
      </div>

      {/* Drag hint */}
      <div style={{
        position: 'absolute', bottom: '12px', right: '16px', zIndex: 10,
        color: 'rgba(148,163,184,0.7)', fontSize: '0.72rem', fontWeight: 600,
        display: 'flex', alignItems: 'center', gap: '5px',
      }}>
        <span>🖱</span> Drag to rotate
      </div>

      {/* Three.js mount */}
      <div ref={mountRef} style={{ width: '100%', height }} />
    </div>
  );
};
