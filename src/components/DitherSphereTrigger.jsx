import React, { useEffect, useRef } from 'react';
import { useLang } from '../context/LangContext';

const GRID = 30; // 30x30 micro-grid (sphere radius ~9.8 cells, leaving margin for hover pixel scatter)
const CELL = 3; // 3px crisp dither pixels (90x90 transparent canvas)
const CX = (GRID - 1) / 2;
const CY = (GRID - 1) / 2;

const BAYER4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

function bayer(x, y) {
  return (BAYER4[y & 3][x & 3] + 0.5) / 16;
}

/**
 * Frameless 3D Ordered-Dither Bauhaus Sphere sitting directly on #EEECE4 paper
 * in the top-right of the Hero Masthead.
 * - Zero outer border, zero background cells — only active dither pixels are drawn.
 * - Hovering stirs and scatters individual micro-pixels with spring physics.
 * - Clicking (or holding & releasing) pops the sphere and radiates a 3-ink
 *   (cobalt / vermilion / matte black) Bayer-dithered pixel wave across the viewport.
 */
export function DitherSphereTrigger() {
  const { lang } = useLang();
  const canvasRef = useRef(null);
  const stateRef = useRef({
    localX: -999,
    localY: -999,
    hovering: false,
    pressing: false,
    pressStart: 0,
    tiltX: 0,
    tiltY: 0,
    targetTiltX: 0,
    targetTiltY: 0,
    radiusScale: 1,
    radiusVel: 0,
    spinBoost: 0,
    // Per-cell spring displacement [ox, oy, vx, vy]
    offsets: new Float32Array(GRID * GRID * 4),
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = GRID * CELL;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const onWindowMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5;
      const dx = (e.clientX - cx) / Math.max(window.innerWidth * 0.5, 300);
      const dy = (e.clientY - cy) / Math.max(window.innerHeight * 0.5, 300);
      stateRef.current.targetTiltX = Math.max(-0.65, Math.min(0.65, dy * 0.55));
      stateRef.current.targetTiltY = Math.max(-0.85, Math.min(0.85, dx * 0.75));
    };

    window.addEventListener('pointermove', onWindowMove, { passive: true });

    let rafId = null;

    const render = (now) => {
      const st = stateRef.current;
      ctx.clearRect(0, 0, size, size);

      // Spring scale physics (compress on press, elastic bounce on release)
      const targetScale = st.pressing ? 0.84 : 1.0;
      const springF = (targetScale - st.radiusScale) * 0.18;
      st.radiusVel = (st.radiusVel + springF) * 0.74;
      st.radiusScale += st.radiusVel;

      st.tiltX += (st.targetTiltX - st.tiltX) * 0.08;
      st.tiltY += (st.targetTiltY - st.tiltY) * 0.08;
      st.spinBoost *= 0.94;

      const t = prefersReduced ? 0.8 : now * 0.0011;
      const rotY = t + st.tiltY * 1.4 + st.spinBoost;
      const rotX = -0.32 + st.tiltX * 0.9;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const R = 9.7 * st.radiusScale;
      const invR = 1 / Math.max(R, 1);

      // Key light from upper-left
      const lx = -0.52;
      const ly = -0.58;
      const lz = 0.63;

      const offs = st.offsets;

      for (let gy = 0; gy < GRID; gy++) {
        for (let gx = 0; gx < GRID; gx++) {
          const idx = (gy * GRID + gx) * 4;

          // Update per-pixel magnetic scatter spring
          let ox = offs[idx];
          let oy = offs[idx + 1];
          let vx = offs[idx + 2];
          let vy = offs[idx + 3];

          if (st.hovering && !prefersReduced) {
            const pdx = gx - st.localX;
            const pdy = gy - st.localY;
            const pDist = Math.hypot(pdx, pdy);
            if (pDist < 5.6 && pDist > 0.05) {
              const push = ((5.6 - pDist) / 5.6) * 0.95;
              vx += (pdx / pDist) * push;
              vy += (pdy / pDist) * push;
            }
          }

          vx = (vx - ox * 0.16) * 0.76;
          vy = (vy - oy * 0.16) * 0.76;
          ox += vx;
          oy += vy;

          offs[idx] = ox;
          offs[idx + 1] = oy;
          offs[idx + 2] = vx;
          offs[idx + 3] = vy;

          // Evaluate 3D sphere at cell center
          const nx = (gx - CX) * invR;
          const ny = (gy - CY) * invR;
          const r2 = nx * nx + ny * ny;
          if (r2 > 1) continue;

          const nz = Math.sqrt(1 - r2);
          const ndl = Math.max(0, nx * lx + ny * ly + nz * lz);

          // Rotate normal in 3D for surface Bauhaus color meridian
          const y1 = ny * cosX - nz * sinX;
          const z1 = ny * sinX + nz * cosX;
          const x2 = nx * cosY + z1 * sinY;
          const z2 = -nx * sinY + z1 * cosY;

          const b = bayer(gx, gy);
          const meridian = Math.sin(x2 * 2.7 + y1 * 1.35 + z2 * 0.8);

          let color = null;

          if (r2 > 0.86 && ndl > 0.62) {
            // Subtle dithered rim contour on lit side so round edge stays crisp against #EEECE4 paper
            if (b < 0.42) color = '#E03B24';
          } else if (ndl > 0.76) {
            // Lit upper-left highlight: negative-space #EEECE4 paper + sparse vermilion dither
            const density = 1 - (ndl - 0.76) * 3.9;
            if (b < density) {
              color = '#E03B24';
            }
          } else if (ndl > 0.38) {
            // Mid-tone body: ordered Bayer weave between Vermilion and Ultramarine Cobalt
            if (b < 0.92) {
              const bandMix = meridian * 0.5 + 0.5;
              color = bandMix > b * 0.95 ? '#E03B24' : '#1046B8';
            }
          } else {
            // Deep shadow crescent: Ultramarine Cobalt dithered into Matte Ink
            color = ndl < b * 0.42 ? '#111110' : '#1046B8';
          }

          if (!color) continue;

          // Snap scattered pixel coordinates cleanly to integer pixel grid for razor-sharp edges
          const px = Math.round((gx + ox) * CELL);
          const py = Math.round((gy + oy) * CELL);
          ctx.fillStyle = color;
          ctx.fillRect(px, py, CELL - 0.5, CELL - 0.5);
        }
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    if (prefersReduced) {
      render(800);
    } else {
      rafId = requestAnimationFrame(render);
    }

    return () => {
      window.removeEventListener('pointermove', onWindowMove);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  const updateLocalPointer = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    stateRef.current.localX = ((e.clientX - rect.left) / rect.width) * GRID;
    stateRef.current.localY = ((e.clientY - rect.top) / rect.height) * GRID;
    stateRef.current.hovering = true;
  };

  const handlePointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    stateRef.current.pressing = true;
    stateRef.current.pressStart = performance.now();
  };

  const fireWave = (mega = false) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const cx = rect.left + rect.width * 0.5;
    const cy = rect.top + rect.height * 0.5;

    // Radial spring burst on the sphere's own pixels
    const offs = stateRef.current.offsets;
    for (let gy = 0; gy < GRID; gy++) {
      for (let gx = 0; gx < GRID; gx++) {
        const dx = gx - CX;
        const dy = gy - CY;
        const d = Math.hypot(dx, dy);
        if (d > 0.1 && d <= 11) {
          const idx = (gy * GRID + gx) * 4;
          const impulse = mega ? 2.8 : 1.7;
          offs[idx + 2] += (dx / d) * impulse;
          offs[idx + 3] += (dy / d) * impulse;
        }
      }
    }
    stateRef.current.radiusVel = mega ? 0.22 : 0.15;
    stateRef.current.spinBoost = mega ? 1.8 : 0.95;

    window.dispatchEvent(
      new CustomEvent('dither-wave', {
        detail: { x: cx, y: cy, mega },
      }),
    );
  };

  const handlePointerUp = () => {
    if (!stateRef.current.pressing) return;
    const held = performance.now() - stateRef.current.pressStart;
    stateRef.current.pressing = false;
    fireWave(held >= 240);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      fireWave(false);
    }
  };

  return (
    <button
      type="button"
      className="dither-sphere-btn"
      onPointerMove={updateLocalPointer}
      onPointerEnter={updateLocalPointer}
      onPointerLeave={() => {
        stateRef.current.hovering = false;
        stateRef.current.pressing = false;
      }}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onKeyDown={handleKeyDown}
      aria-label={
        lang === 'en'
          ? 'Release pixel wave across the page'
          : 'Sayfaya piksel dalgası yay'
      }
      title={
        lang === 'en'
          ? 'Click (or hold & release) to send a pixel wave'
          : 'Piksel dalgası yaymak için tıkla (veya basılı tutup bırak)'
      }
    >
      <canvas ref={canvasRef} aria-hidden="true" />
    </button>
  );
}
