"use client";

import { useEffect, useRef, useState } from "react";
import { Paw } from "./Icons";

type Print = { id: number; x: number; y: number; rot: number };

/** Little paw prints that follow the mouse and fade away. */
export default function PawTrail() {
  const [prints, setPrints] = useState<Print[]>([]);
  const last = useRef<{ x: number; y: number } | null>(null);
  const step = useRef(0);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || calm) return;

    const onMove = (e: PointerEvent) => {
      const prev = last.current;
      if (!prev) {
        last.current = { x: e.clientX, y: e.clientY };
        return;
      }
      const dx = e.clientX - prev.x;
      const dy = e.clientY - prev.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 64) return;

      const angle = Math.atan2(dy, dx);
      const side = step.current % 2 === 0 ? 1 : -1; // left, right, left, right…
      const ox = Math.cos(angle + Math.PI / 2) * 9 * side;
      const oy = Math.sin(angle + Math.PI / 2) * 9 * side;
      const id = ++step.current;
      setPrints((p) => [...p.slice(-11), { id, x: e.clientX + ox, y: e.clientY + oy, rot: (angle * 180) / Math.PI + 90 }]);
      last.current = { x: e.clientX, y: e.clientY };
      window.setTimeout(() => setPrints((p) => p.filter((q) => q.id !== id)), 1300);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div className="paw-trail" aria-hidden="true">
      {prints.map((p) => (
        <span key={p.id} className="paw-print" style={{ left: p.x, top: p.y, transform: `translate(-50%, -50%) rotate(${p.rot}deg)` }}>
          <Paw size={18} />
        </span>
      ))}
    </div>
  );
}
