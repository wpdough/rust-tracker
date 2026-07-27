"use client";

import { useEffect, useRef } from "react";

export function BlackoutSpotlight() {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      overlayRef.current?.style.setProperty("--x", `${e.clientX}px`);
      overlayRef.current?.style.setProperty("--y", `${e.clientY}px`);
    };
    window.addEventListener("pointermove", handleMove);
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  return (
    <div
      ref={overlayRef}
      aria-hidden
      className="spotlight-overlay pointer-events-none fixed inset-0 z-10"
    />
  );
}
