"use client";

import { useEffect, useState } from "react";

export default function PageCursorGlow() {
  const [pos, setPos] = useState({ x: -9999, y: -9999, active: false });

  useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      setPos({
        x: e.clientX,
        y: e.clientY,
        active: true,
      });
    };

    const handleLeave = () => {
      setPos((prev) => ({ ...prev, active: false }));
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("pointerleave", handleLeave);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("pointerleave", handleLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
      style={{
        opacity: pos.active ? 1 : 0,
        background: `radial-gradient(460px circle at ${pos.x}px ${pos.y}px, rgba(173, 20, 87, 0.18), rgba(217, 93, 136, 0.08) 45%, transparent 72%)`,
      }}
    />
  );
}