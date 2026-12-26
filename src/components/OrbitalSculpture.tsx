import { useEffect, useRef, useState } from 'react';
import { useTheme } from '../hooks/useTheme';

/**
 * Subtle Three.js architectural sculpture for "The Digital Research Universe".
 * Dynamically imports Three.js to keep initial bundle size minimal and cleans up
 * WebGL resources cleanly on unmount. Falls back to an elegant SVG mark if WebGL fails.
 */
export function OrbitalSculpture({ className = '' }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { theme } = useTheme();
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let disposed = false;
    let cleanupFn: (() => void) | undefined;

    (async () => {
      try {
        const THREE = await import('three');
        if (disposed || !container) return;

        const width = container.clientWidth || 420;
        const height = container.clientHeight || 420;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
        camera.position.z = 5.4;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height);
        renderer.setClearColor(0x000000, 0);
        container.innerHTML = '';
        container.appendChild(renderer.domElement);

        const isDark = theme === 'dark';
        const wireColor = isDark ? 0xa6a196 : 0x3b3935;
        const ringColor = isDark ? 0x454340 : 0xbcb7ad;
        const accentColor = isDark ? 0xe05a45 : 0xc2412d;

        const group = new THREE.Group();
        scene.add(group);

        // Outer architectural wireframe icosahedron
        const icoGeo = new THREE.IcosahedronGeometry(1.48, 1);
        const wireGeo = new THREE.WireframeGeometry(icoGeo);
        const wireMat = new THREE.LineBasicMaterial({
          color: wireColor,
          transparent: true,
          opacity: isDark ? 0.34 : 0.28,
        });
        const wireframe = new THREE.LineSegments(wireGeo, wireMat);
        group.add(wireframe);

        // Inner octahedron core
        const innerGeo = new THREE.OctahedronGeometry(0.68, 0);
        const innerWire = new THREE.WireframeGeometry(innerGeo);
        const innerMat = new THREE.LineBasicMaterial({
          color: accentColor,
          transparent: true,
          opacity: isDark ? 0.72 : 0.65,
        });
        const innerMesh = new THREE.LineSegments(innerWire, innerMat);
        group.add(innerMesh);

        // Delicate orbital rings
        const ringMat = new THREE.MeshBasicMaterial({
          color: ringColor,
          transparent: true,
          opacity: isDark ? 0.55 : 0.65,
        });
        const ringGeo1 = new THREE.TorusGeometry(2.05, 0.006, 8, 128);
        const ring1 = new THREE.Mesh(ringGeo1, ringMat);
        ring1.rotation.x = Math.PI * 0.38;
        ring1.rotation.y = Math.PI * 0.14;
        group.add(ring1);

        const ringGeo2 = new THREE.TorusGeometry(2.38, 0.005, 8, 128);
        const ring2 = new THREE.Mesh(ringGeo2, ringMat);
        ring2.rotation.x = -Math.PI * 0.28;
        ring2.rotation.z = Math.PI * 0.22;
        group.add(ring2);

        // Orbital nodes (representing the 6 research pillars)
        const nodeGeo = new THREE.SphereGeometry(0.048, 16, 16);
        const nodeMat = new THREE.MeshBasicMaterial({ color: wireColor });
        const accentNodeMat = new THREE.MeshBasicMaterial({ color: accentColor });

        for (let i = 0; i < 6; i++) {
          const angle = (i / 6) * Math.PI * 2;
          const m = new THREE.Mesh(nodeGeo, i === 0 ? accentNodeMat : nodeMat);
          const radius = i % 2 === 0 ? 2.05 : 2.38;
          m.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
          (i % 2 === 0 ? ring1 : ring2).add(m);
        }

        // Subtle pointer parallax
        let targetX = 0;
        let targetY = 0;
        const onPointerMove = (e: PointerEvent) => {
          const nx = (e.clientX / window.innerWidth) * 2 - 1;
          const ny = (e.clientY / window.innerHeight) * 2 - 1;
          targetX = ny * 0.28;
          targetY = nx * 0.34;
        };
        window.addEventListener('pointermove', onPointerMove, { passive: true });

        const onResize = () => {
          if (!container) return;
          const w = container.clientWidth || 420;
          const h = container.clientHeight || 420;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        };
        window.addEventListener('resize', onResize);

        const renderFrame = () => {
          if (disposed) return;
          if (!reducedMotion) {
            wireframe.rotation.y += 0.0018;
            wireframe.rotation.x += 0.0007;
            innerMesh.rotation.y -= 0.0036;
            innerMesh.rotation.z += 0.0014;
            ring1.rotation.z += 0.0012;
            ring2.rotation.z -= 0.0009;
            group.rotation.x += (targetX - group.rotation.x) * 0.04;
            group.rotation.y += (targetY - group.rotation.y) * 0.04;
          }
          renderer.render(scene, camera);
          if (!reducedMotion) {
            rafId = window.requestAnimationFrame(renderFrame);
          }
        };

        renderFrame();

        cleanupFn = () => {
          window.cancelAnimationFrame(rafId);
          window.removeEventListener('pointermove', onPointerMove);
          window.removeEventListener('resize', onResize);
          icoGeo.dispose();
          wireGeo.dispose();
          wireMat.dispose();
          innerGeo.dispose();
          innerWire.dispose();
          innerMat.dispose();
          ringGeo1.dispose();
          ringGeo2.dispose();
          ringMat.dispose();
          nodeGeo.dispose();
          nodeMat.dispose();
          accentNodeMat.dispose();
          renderer.dispose();
        };
      } catch {
        if (!disposed) setFallback(true);
      }
    })();

    return () => {
      disposed = true;
      cleanupFn?.();
    };
  }, [theme]);

  if (fallback) {
    return (
      <div className={`flex items-center justify-center ${className}`} aria-hidden="true">
        <svg viewBox="0 0 320 320" className="h-full w-full opacity-60">
          <circle cx="160" cy="160" r="118" fill="none" stroke="currentColor" strokeWidth="0.7" />
          <ellipse cx="160" cy="160" rx="138" ry="52" transform="rotate(-24 160 160)" fill="none" stroke="currentColor" strokeWidth="0.7" />
          <ellipse cx="160" cy="160" rx="126" ry="44" transform="rotate(32 160 160)" fill="none" stroke="currentColor" strokeWidth="0.6" />
          <polygon points="160,96 218,160 160,224 102,160" fill="none" stroke="var(--accent)" strokeWidth="1" />
          <circle cx="272" cy="110" r="3.5" fill="var(--accent)" />
        </svg>
      </div>
    );
  }

  return <div ref={containerRef} className={className} aria-hidden="true" />;
}
