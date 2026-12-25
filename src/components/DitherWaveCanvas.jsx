import React, { useEffect, useRef } from 'react';

const CELL = 6; // Fine 6px micro-pixel grid (5px crisp square + 1px air gap)

const INK = {
  cobalt: '#1046B8',
  vermilion: '#E03B24',
  matte: '#111110',
  paper: '#F4F2EB',
};

const BAYER4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

function bayer(gx, gy) {
  return (BAYER4[gy & 3][gx & 3] + 0.5) / 16;
}

/**
 * Viewport-level fixed <canvas> (pointer-events: none, 0% CPU when idle).
 * Listens for 'dither-wave' dispatched by <DitherSphereTrigger /> in the top-right masthead
 * and sweeps an ordered Bayer-dithered pixel shockwave strictly in the site's Bauhaus inks
 * (#1046B8 ultramarine cobalt, #E03B24 vermilion, #111110 matte black).
 */
export function DitherWaveCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const waves = [];
    let rafId = null;

    const onWave = (e) => {
      const detail = e.detail || {};
      const x = detail.x ?? width - 80;
      const y = detail.y ?? 64;
      const mega = Boolean(detail.mega);

      const gx = Math.floor(x / CELL);
      const gy = Math.floor(y / CELL);
      const maxCorner =
        Math.hypot(Math.max(x, width - x), Math.max(y, height - y)) / CELL;

      waves.push({
        gx,
        gy,
        birth: performance.now(),
        mega,
        maxRadius: mega ? maxCorner + 34 : Math.min(maxCorner * 0.92, 195),
        bandWidth: mega ? 42 : 24,
        duration: mega ? 1680 : 1240,
      });

      if (rafId === null) {
        rafId = requestAnimationFrame(tick);
      }
    };

    window.addEventListener('dither-wave', onWave);

    function tick(now) {
      ctx.clearRect(0, 0, width, height);

      const cols = Math.ceil(width / CELL);
      const rows = Math.ceil(height / CELL);

      for (let i = waves.length - 1; i >= 0; i--) {
        const w = waves[i];
        const elapsed = now - w.birth;
        if (elapsed >= w.duration) {
          waves.splice(i, 1);
          continue;
        }

        const p = elapsed / w.duration;
        const eased = 1 - Math.pow(1 - p, 2.35);
        const frontR = eased * w.maxRadius;
        const band = w.bandWidth * (1 - p * 0.35);
        const innerR = p < 0.14 ? 0 : Math.max(0, frontR - band);
        const lifeFade = p > 0.64 ? (1 - p) / 0.36 : 1;

        const minX = Math.max(0, Math.floor(w.gx - frontR - 1));
        const maxX = Math.min(cols - 1, Math.ceil(w.gx + frontR + 1));
        const minY = Math.max(0, Math.floor(w.gy - frontR - 1));
        const maxY = Math.min(rows - 1, Math.ceil(w.gy + frontR + 1));

        const span = Math.max(frontR - innerR, 0.001);

        for (let gy = minY; gy <= maxY; gy++) {
          const dy = gy - w.gy;
          for (let gx = minX; gx <= maxX; gx++) {
            const dx = gx - w.gx;
            const d = Math.hypot(dx, dy);
            if (d > frontR || d < innerR) continue;

            // 0 = trailing inner edge, 1 = leading outer wavefront
            const u = (d - innerR) / span;
            const b = bayer(gx, gy);

            // Smooth ordered Bayer envelope at both leading and trailing edges (no harsh solid blocks, no TV static!)
            const edgeEnvelope = Math.sin(u * Math.PI);
            const density = Math.min(1, edgeEnvelope * 1.45) * lifeFade;
            if (b > density) continue;

            let color;
            if (u > 0.84) {
              // Leading outer crest: matte ink & ultramarine cobalt
              color = b < 0.45 ? INK.matte : INK.cobalt;
            } else if (u > 0.48) {
              // Primary Bauhaus halftone body: ultramarine cobalt interwoven with vermilion
              color = ((gx + gy) & 1) === 0 ? INK.vermilion : INK.cobalt;
            } else if (u > 0.22) {
              // Secondary warm ring: vermilion with crisp matte-ink & paper halftone accents
              color = b < 0.62 ? INK.vermilion : b < 0.84 ? INK.paper : INK.matte;
            } else {
              // Dissolving trailing wake: sparse cobalt & vermilion micro-dots
              color = ((gx ^ gy) & 1) === 0 ? INK.cobalt : INK.vermilion;
            }

            ctx.fillStyle = color;
            ctx.fillRect(gx * CELL, gy * CELL, CELL - 1, CELL - 1);
          }
        }
      }

      if (waves.length > 0) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('dither-wave', onWave);
    };
  }, []);

  return <canvas ref={canvasRef} className="dither-wave-canvas" aria-hidden="true" />;
}
