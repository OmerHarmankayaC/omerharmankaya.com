import React, { useEffect, useRef } from 'react';
import { useLang } from '../context/LangContext';

const GRID_W = 46; // Wide transparent micro-grid so the 3D Moon orbits cleanly past both limbs
const GRID_H = 32;
const CELL = 3; // 3px crisp ordered-dither pixels (138x96px frameless canvas)
const CX = (GRID_W - 1) / 2;
const CY = (GRID_H - 1) / 2;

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
 * Compact 36x18 equirectangular world land mask (lon -180..+180, lat +90..-90).
 * '#' = land, '.' = ocean. Tuned for crisp silhouette legibility at 22px Earth diameter
 * (Americas, Greenland, Europe/Anatolia, Africa, Asia, Australia, polar caps).
 */
const WORLD_MAP = [
  '....................................',
  '.......###...#####.....#######......',
  '....########..####..##############..',
  '...#########...#...################.',
  '....########......##################',
  '.....######.......################..',
  '......####.........##############...',
  '.......##..........######.#####.....',
  '........###.......#######..###......',
  '.........####.....#######...#.#.....',
  '..........#####....#####.....###....',
  '..........#####....#####............',
  '...........####.....###.......###...',
  '...........###......###......####...',
  '...........##........#........##....',
  '...........#........................',
  '....................................',
  '....................................',
];

const MAP_W = 36;
const MAP_H = 18;

function sampleLand(lonRad, latRad) {
  // Normalize lonRad in [-PI, PI] -> [0, MAP_W), latRad in [PI/2, -PI/2] -> [0, MAP_H - 1]
  let u = ((lonRad / (Math.PI * 2)) % 1 + 1) % 1;
  u = (u + 0.5) % 1; // center prime meridian
  const fx = u * MAP_W;
  const fy = ((Math.PI * 0.5 - latRad) / Math.PI) * (MAP_H - 1);

  const x0 = Math.floor(fx) % MAP_W;
  const x1 = (x0 + 1) % MAP_W;
  const y0 = Math.max(0, Math.min(MAP_H - 1, Math.floor(fy)));
  const y1 = Math.max(0, Math.min(MAP_H - 1, y0 + 1));

  const tx = fx - Math.floor(fx);
  const ty = Math.max(0, Math.min(1, fy - Math.floor(fy)));

  const c00 = WORLD_MAP[y0][x0] === '#' ? 1 : 0;
  const c10 = WORLD_MAP[y0][x1] === '#' ? 1 : 0;
  const c01 = WORLD_MAP[y1][x0] === '#' ? 1 : 0;
  const c11 = WORLD_MAP[y1][x1] === '#' ? 1 : 0;

  return (
    c00 * (1 - tx) * (1 - ty) +
    c10 * tx * (1 - ty) +
    c01 * (1 - tx) * ty +
    c11 * tx * ty
  );
}

/**
 * Frameless 3D Ordered-Dither Pixel Earth + Orbiting 3D Pixel Moon sitting directly on
 * #EEECE4 paper in the top-right of the Hero Masthead.
 * - Stylized rotating continents (Cobalt ocean, Pacific Pine land, polar ice, Ink night).
 * - True 3D inclined Moon orbit with perspective sizing & Z-occlusion (passes in front
 *   and cleanly disappears behind Earth).
 * - Hovering stirs Earth's pixels with spring physics; clicking radiates the signature
 *   3-ink Bayer-dithered pixel wave across the viewport.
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
    orbitBoost: 0,
    // Per-cell spring displacement [ox, oy, vx, vy] for Earth's pixels
    offsets: new Float32Array(GRID_W * GRID_H * 4),
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = GRID_W * CELL;
    const height = GRID_H * CELL;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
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
      stateRef.current.targetTiltX = Math.max(-0.55, Math.min(0.55, dy * 0.45));
      stateRef.current.targetTiltY = Math.max(-0.75, Math.min(0.75, dx * 0.65));
    };

    window.addEventListener('pointermove', onWindowMove, { passive: true });

    let rafId = null;

    // Shared directional sunlight from upper-left front
    const lx = -0.54;
    const ly = -0.52;
    const lz = 0.66;

    const drawMoon = (moonCx, moonCy, moonR, orbitPhase) => {
      const minX = Math.max(0, Math.floor(moonCx - moonR - 1));
      const maxX = Math.min(GRID_W - 1, Math.ceil(moonCx + moonR + 1));
      const minY = Math.max(0, Math.floor(moonCy - moonR - 1));
      const maxY = Math.min(GRID_H - 1, Math.ceil(moonCy + moonR + 1));
      const invR = 1 / Math.max(moonR, 0.5);

      for (let gy = minY; gy <= maxY; gy++) {
        for (let gx = minX; gx <= maxX; gx++) {
          const nx = (gx - moonCx) * invR;
          const ny = (gy - moonCy) * invR;
          const r2 = nx * nx + ny * ny;
          if (r2 > 1) continue;

          const nz = Math.sqrt(1 - r2);
          const ndl = Math.max(0, nx * lx + ny * ly + nz * lz);
          const b = bayer(gx, gy);

          // Subtle rotating lunar maria (dark crater patches)
          const mx = nx * Math.cos(orbitPhase) + nz * Math.sin(orbitPhase);
          const crater = Math.sin(mx * 4.2 + ny * 3.1) * Math.cos(ny * 3.6 - mx * 2.2);
          const shade = ndl - (crater > 0.35 ? 0.16 : 0);

          let color;
          if (r2 > 0.72 && shade > 0.52) {
            // Crisp warm lunar stone rim so the Moon stands out on both #EEECE4 paper and Earth's cobalt ocean
            color = b < 0.65 ? '#7E7970' : '#CBC6BA';
          } else if (shade > 0.64) {
            color = b < 0.62 ? '#DFDBD0' : '#A6A196';
          } else if (shade > 0.34) {
            color = shade > b * 0.7 ? '#8E897F' : '#524F49';
          } else {
            color = shade < b * 0.38 ? '#131311' : '#4E4B45';
          }

          ctx.fillStyle = color;
          ctx.fillRect(Math.round(gx * CELL), Math.round(gy * CELL), CELL - 0.5, CELL - 0.5);
        }
      }
    };

    const drawEarth = (st, rotY, rotX, earthR) => {
      const invR = 1 / Math.max(earthR, 1);
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      // Axial obliquity (~22 deg) for authentic Earth tilt
      const axial = 0.34;
      const cosA = Math.cos(axial);
      const sinA = Math.sin(axial);

      const offs = st.offsets;

      for (let gy = 0; gy < GRID_H; gy++) {
        for (let gx = 0; gx < GRID_W; gx++) {
          const idx = (gy * GRID_W + gx) * 4;

          let ox = offs[idx];
          let oy = offs[idx + 1];
          let vx = offs[idx + 2];
          let vy = offs[idx + 3];

          if (st.hovering && !prefersReduced) {
            const pdx = gx - st.localX;
            const pdy = gy - st.localY;
            const pDist = Math.hypot(pdx, pdy);
            if (pDist < 5.6 && pDist > 0.05) {
              const push = ((5.6 - pDist) / 5.6) * 0.9;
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

          const nx = (gx - CX) * invR;
          const ny = (gy - CY) * invR;
          const r2 = nx * nx + ny * ny;
          if (r2 > 1) continue;

          const nz = Math.sqrt(1 - r2);
          const ndl = Math.max(0, nx * lx + ny * ly + nz * lz);

          // Apply slight axial roll + viewer pitch + spin rotation to get spherical (lon, lat)
          const ax = nx * cosA - ny * sinA;
          const ay = nx * sinA + ny * cosA;
          const y1 = ay * cosX - nz * sinX;
          const z1 = ay * sinX + nz * cosX;
          const x2 = ax * cosY + z1 * sinY;
          const z2 = -ax * sinY + z1 * cosY;

          const lat = Math.asin(Math.max(-1, Math.min(1, -y1)));
          const lon = Math.atan2(x2, z2);
          const land = sampleLand(lon, lat);
          const isPolar = Math.abs(lat) > 1.24;
          const isLand = land > 0.44;
          const b = bayer(gx, gy);

          let color = null;

          if (isPolar) {
            // Polar ice cap in warm paper/slate dither with crisp dark terminator
            if (ndl > 0.56) {
              color = b < 0.48 ? '#D8D5CC' : '#7B98D4';
            } else if (ndl > 0.24) {
              color = b < 0.6 ? '#8F9BB4' : '#1046B8';
            } else {
              color = ndl < b * 0.35 ? '#131311' : '#1046B8';
            }
          } else if (isLand) {
            // Editorial Pacific Pine Green continents (crisp legibility against Cobalt ocean & Astoria River)
            if (ndl > 0.64) {
              color = b < 0.75 ? '#3DA062' : '#287A4A';
            } else if (ndl > 0.32) {
              color = ndl > 0.32 + b * 0.34 ? '#2E8452' : '#1B5234';
            } else {
              color = ndl < b * 0.38 ? '#131311' : '#1A4B30';
            }
          } else {
            // Deep Cobalt ocean with crisp sunlit sky-cobalt highlight and Ink night shadow
            if (r2 > 0.88 && ndl > 0.58) {
              color = b < 0.62 ? '#1046B8' : '#3C6FD6';
            } else if (ndl > 0.78) {
              // Subtle sunlit specular ocean shimmer (crisp cobalt + paper micro-glint)
              const glint = (ndl - 0.78) * 3.2;
              color = b < glint * 0.55 ? '#6B93E2' : '#1E56CC';
            } else if (ndl > 0.32) {
              color = ndl > 0.42 + b * 0.34 ? '#1B55CC' : '#1046B8';
            } else {
              color = ndl < b * 0.42 ? '#131311' : '#0B328A';
            }
          }

          if (!color) continue;

          const px = Math.round((gx + ox) * CELL);
          const py = Math.round((gy + oy) * CELL);
          ctx.fillStyle = color;
          ctx.fillRect(px, py, CELL - 0.5, CELL - 0.5);
        }
      }
    };

    const render = (now) => {
      const st = stateRef.current;
      ctx.clearRect(0, 0, width, height);

      // Spring scale physics (compress on press, elastic bounce on release)
      const targetScale = st.pressing ? 0.86 : 1.0;
      const springF = (targetScale - st.radiusScale) * 0.18;
      st.radiusVel = (st.radiusVel + springF) * 0.74;
      st.radiusScale += st.radiusVel;

      st.tiltX += (st.targetTiltX - st.tiltX) * 0.08;
      st.tiltY += (st.targetTiltY - st.tiltY) * 0.08;
      st.spinBoost *= 0.94;
      st.orbitBoost *= 0.95;

      // Earth axial rotation + 3D Moon orbital motion
      const tEarth = prefersReduced ? 1.1 : now * 0.00038;
      const tMoon = prefersReduced ? 0.62 : now * 0.00105;
      const rotY = -tEarth + st.tiltY * 1.15 - st.spinBoost;
      const rotX = -0.18 + st.tiltX * 0.75;

      const earthR = 10.6 * st.radiusScale;

      // Inclined 3D orbital coordinates for the pixel Moon
      const orbitAngle = tMoon + st.orbitBoost;
      const orbitRx = 17.8 * (0.92 + 0.08 * st.radiusScale);
      const ox3d = Math.cos(orbitAngle) * orbitRx;
      const oz3d = Math.sin(orbitAngle) * orbitRx; // > 0 in front of Earth, < 0 behind Earth

      // Tilt orbit plane in 3D (pitch + roll so Moon sweeps diagonally in front & behind)
      const pitch = 0.34 + st.tiltX * 0.35;
      const roll = -0.26;
      const oyPitch = oz3d * Math.sin(pitch);
      const ozDepth = oz3d * Math.cos(pitch);

      const moonOffsetX = ox3d * Math.cos(roll) - oyPitch * Math.sin(roll);
      const moonOffsetY = ox3d * Math.sin(roll) + oyPitch * Math.cos(roll);

      const moonDepthNorm = ozDepth / orbitRx; // [-1, +1]
      const moonCx = CX + moonOffsetX;
      const moonCy = CY + moonOffsetY;
      const moonR = 2.95 * (1 + 0.19 * moonDepthNorm) * (0.9 + 0.1 * st.radiusScale);

      // True Z-occlusion: draw Moon behind Earth when ozDepth < 0, in front when ozDepth >= 0
      if (ozDepth < 0) {
        drawMoon(moonCx, moonCy, moonR, orbitAngle);
        drawEarth(st, rotY, rotX, earthR);
      } else {
        drawEarth(st, rotY, rotX, earthR);
        drawMoon(moonCx, moonCy, moonR, orbitAngle);
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    if (prefersReduced) {
      render(1000);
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
    stateRef.current.localX = ((e.clientX - rect.left) / rect.width) * GRID_W;
    stateRef.current.localY = ((e.clientY - rect.top) / rect.height) * GRID_H;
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

    // Radial spring burst on Earth's pixels
    const offs = stateRef.current.offsets;
    for (let gy = 0; gy < GRID_H; gy++) {
      for (let gx = 0; gx < GRID_W; gx++) {
        const dx = gx - CX;
        const dy = gy - CY;
        const d = Math.hypot(dx, dy);
        if (d > 0.1 && d <= 12) {
          const idx = (gy * GRID_W + gx) * 4;
          const impulse = mega ? 2.6 : 1.65;
          offs[idx + 2] += (dx / d) * impulse;
          offs[idx + 3] += (dy / d) * impulse;
        }
      }
    }
    stateRef.current.radiusVel = mega ? 0.22 : 0.15;
    stateRef.current.spinBoost = mega ? 1.8 : 0.95;
    stateRef.current.orbitBoost = mega ? 2.2 : 1.1;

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
