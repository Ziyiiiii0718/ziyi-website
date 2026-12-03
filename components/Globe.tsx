"use client";

import { useEffect, useRef } from "react";
import type { Place } from "@/lib/profile";

type V3 = [number, number, number];

const COLORS = {
  sphere: "#FFF3EA",
  dot: "201,87,43", // rgb of the land dots
  halo: "255,170,140",
  arc: "rgba(194,84,120,0.55)",
  pin: "#E2703F",
  label: "43,31,26",
};

function vec(lat: number, lon: number): V3 {
  const a = (lat * Math.PI) / 180;
  const b = (lon * Math.PI) / 180;
  return [Math.cos(a) * Math.sin(b), Math.sin(a), Math.cos(a) * Math.cos(b)];
}

const PAD_PATH =
  "M16 14.2c-4.6 0-9.2 5.3-9.2 9.4 0 2.8 2.2 4.1 4.7 4.1 1.9 0 3.1-.9 4.5-.9s2.6.9 4.5.9c2.5 0 4.7-1.3 4.7-4.1 0-4.1-4.6-9.4-9.2-9.4z";
let PAD: Path2D | null = null; // created in the browser (Path2D does not exist on the server)
const TOES: [number, number, number, number, number][] = [
  [6.5, 13.5, 3.1, 4.1, -22],
  [12.3, 7.2, 3.2, 4.4, -7],
  [19.7, 7.2, 3.2, 4.4, 7],
  [25.5, 13.5, 3.1, 4.1, 22],
];

/** Paw-print map pin, centred on (x, y). */
function drawPaw(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  ctx.save();
  ctx.translate(x - size / 2, y - size / 2);
  ctx.scale(size / 32, size / 32);
  PAD ??= new Path2D(PAD_PATH);
  ctx.fill(PAD);
  for (const [cx, cy, rx, ry, r] of TOES) {
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, (r * Math.PI) / 180, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/** A draggable dotted globe with paw-print pins on the places in profile.ts. */
export default function Globe({ places }: { places: Place[] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const AUTO = calm ? 0 : 0.12;
    let lon = 115; // start facing East Asia, where most of the paws are
    let lat = 22;
    let vel = AUTO;
    let drag: { x: number; y: number } | null = null;
    let raf = 0;
    const t0 = performance.now();

    // Evenly spread points on a sphere (Fibonacci lattice).
    const pts: V3[] = [];
    const N = 1500;
    const g = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      pts.push([Math.cos(g * i) * r, y, Math.sin(g * i) * r]);
    }

    const rot = (v: V3): V3 => {
      const b = (lon * Math.PI) / 180;
      const a = (lat * Math.PI) / 180;
      const x = v[0] * Math.cos(b) - v[2] * Math.sin(b);
      const z = v[0] * Math.sin(b) + v[2] * Math.cos(b);
      return [x, v[1] * Math.cos(a) - z * Math.sin(a), v[1] * Math.sin(a) + z * Math.cos(a)];
    };
    const visible = (r: V3) => r[2] > 0 || r[0] * r[0] + r[1] * r[1] > 1;

    // One great-circle arc from home to the first city of each other country
    // (one per city gets messy fast), lifted off the surface.
    const seen = new Set([places[0]?.country]);
    const targets = places.slice(1).filter((p) => !seen.has(p.country) && seen.add(p.country));
    const arcs = targets.map((p) => {
      const A = vec(places[0].lat, places[0].lon);
      const B = vec(p.lat, p.lon);
      const om = Math.acos(Math.min(1, A[0] * B[0] + A[1] * B[1] + A[2] * B[2]));
      const so = Math.sin(om) || 1;
      return (u: number): V3 => {
        const k1 = Math.sin((1 - u) * om) / so;
        const k2 = Math.sin(u * om) / so;
        const lift = 1 + 0.16 * Math.sin(Math.PI * u) * Math.min(1, om);
        return [(k1 * A[0] + k2 * B[0]) * lift, (k1 * A[1] + k2 * B[1]) * lift, (k1 * A[2] + k2 * B[2]) * lift];
      };
    });

    const draw = () => {
      const dpr = window.devicePixelRatio || 1;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      if (!drag) {
        lon += vel;
        vel += (AUTO - vel) * 0.03;
      }
      const R = Math.min(w, h) * 0.4;
      const cx = w / 2;
      const cy = h / 2;
      const t = (performance.now() - t0) / 1000;

      const halo = ctx.createRadialGradient(cx, cy, R * 0.85, cx, cy, R * 1.32);
      halo.addColorStop(0, `rgba(${COLORS.halo},0.4)`);
      halo.addColorStop(1, `rgba(${COLORS.halo},0)`);
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.32, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = COLORS.sphere;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();

      for (const p of pts) {
        const r = rot(p);
        if (r[2] < 0) continue;
        ctx.fillStyle = `rgba(${COLORS.dot},${(0.12 + r[2] * 0.5).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(cx + r[0] * R, cy - r[1] * R, 0.9 + r[2] * 0.9, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.strokeStyle = COLORS.arc;
      ctx.lineWidth = 1.4;
      ctx.setLineDash([5, 6]);
      arcs.forEach((at, i) => {
        ctx.beginPath();
        let pen = false;
        for (let k = 0; k <= 80; k++) {
          const r = rot(at(k / 80));
          if (visible(r)) {
            const px = cx + r[0] * R;
            const py = cy - r[1] * R;
            if (pen) ctx.lineTo(px, py);
            else ctx.moveTo(px, py);
            pen = true;
          } else pen = false;
        }
        ctx.stroke();
        // A little traveller dot flying along each arc
        const m = rot(at((t * 0.22 + i * 0.37) % 1));
        if (visible(m)) {
          ctx.save();
          ctx.setLineDash([]);
          ctx.fillStyle = "#C25478";
          ctx.shadowColor = "#F7B7C8";
          ctx.shadowBlur = 14;
          ctx.beginPath();
          ctx.arc(cx + m[0] * R, cy - m[1] * R, 4, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      });
      ctx.setLineDash([]);

      // Front-most pins first, so when labels collide the nearest one wins.
      const front = places
        .map((p) => ({ p, r: rot(vec(p.lat, p.lon)) }))
        .filter((o) => o.r[2] >= 0.05)
        .sort((a, b) => b.r[2] - a.r[2]);
      const labelBoxes: [number, number, number, number][] = [];
      ctx.font = '600 14px "Fredoka", "Nunito", sans-serif';
      for (const { p, r } of front) {
        const px = cx + r[0] * R;
        const py = cy - r[1] * R;
        const ph = (t * 0.8) % 1;
        ctx.strokeStyle = `rgba(226,112,63,${(1 - ph).toFixed(3)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(px, py, 6 + ph * 12, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = COLORS.pin;
        drawPaw(ctx, px, py, 15);
        // Label, unless it would overlap one already drawn (e.g. Osaka / Kyoto).
        const lw = ctx.measureText(p.city).width;
        const box: [number, number, number, number] = [px + 12, py - 26, px + 16 + lw, py - 8];
        const hit = labelBoxes.some((b) => box[0] < b[2] && box[2] > b[0] && box[1] < b[3] && box[3] > b[1]);
        if (!hit && r[2] > 0.25) {
          labelBoxes.push(box);
          ctx.fillStyle = `rgba(${COLORS.label},${Math.min(1, r[2] * 1.6).toFixed(3)})`;
          ctx.fillText(p.city, px + 14, py - 12);
        }
      }

      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    const down = (e: PointerEvent) => {
      drag = { x: e.clientX, y: e.clientY };
      canvas.setPointerCapture(e.pointerId);
      canvas.style.cursor = "grabbing";
    };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      const dy = e.clientY - drag.y;
      lon -= dx * 0.35;
      lat = Math.max(-60, Math.min(60, lat + dy * 0.35));
      vel = Math.max(-4, Math.min(4, -dx * 0.35));
      drag = { x: e.clientX, y: e.clientY };
    };
    const up = () => {
      drag = null;
      canvas.style.cursor = "grab";
    };
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);

    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
    };
  }, [places]);

  return (
    <canvas
      ref={canvasRef}
      className="globe"
      role="img"
      aria-label={`Globe with paw-print pins on: ${places.map((p) => p.city).join(", ")}`}
    />
  );
}
