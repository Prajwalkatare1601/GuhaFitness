"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);

  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const visibleRef = useRef(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const syncEnable = () => {
      const shouldEnable = finePointer.matches && !reducedMotion.matches;
      setEnabled(shouldEnable);
      document.body.classList.toggle("has-custom-cursor", shouldEnable);
    };

    syncEnable();
    finePointer.addEventListener("change", syncEnable);
    reducedMotion.addEventListener("change", syncEnable);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      finePointer.removeEventListener("change", syncEnable);
      reducedMotion.removeEventListener("change", syncEnable);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    gsap.set([ring, dot], { xPercent: -50, yPercent: -50, opacity: 0 });

    const ringX = gsap.quickTo(ring, "x", { duration: 0.28, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.28, ease: "power3.out" });
    const dotX = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power2.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power2.out" });

    let activeMagnetic: HTMLElement | null = null;
    let lastX = -1;
    let lastY = -1;

    const updateTargetState = (target: HTMLElement | null, clientX: number, clientY: number) => {
      const cursorZone = target?.closest<HTMLElement>("[data-cursor]");
      const interactive = target?.closest<HTMLElement>(
        'a, button, [role="button"], input, select, textarea'
      );
      const magnetic = target?.closest<HTMLElement>('[data-magnetic="true"]');

      if (cursorZone && !interactive) {
        setLabel(cursorZone.dataset.cursor || null);
      } else {
        setLabel(null);
      }

      setIsHoveringInteractive(Boolean(interactive));

      // Magnetic button pull
      if (activeMagnetic && activeMagnetic !== magnetic) {
        gsap.to(activeMagnetic, {
          x: 0,
          y: 0,
          duration: 0.45,
          ease: "elastic.out(1, 0.5)",
          clearProps: "transform",
        });
        activeMagnetic = null;
      }

      if (magnetic) {
        activeMagnetic = magnetic;
        const rect = magnetic.getBoundingClientRect();
        const relX = (clientX - (rect.left + rect.width / 2)) * 0.28;
        const relY = (clientY - (rect.top + rect.height / 2)) * 0.28;
        gsap.to(magnetic, {
          x: relX,
          y: relY,
          duration: 0.3,
          ease: "power2.out",
        });
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      lastX = e.clientX;
      lastY = e.clientY;
      if (!visibleRef.current) {
        visibleRef.current = true;
        gsap.to([ring, dot], { opacity: 1, duration: 0.2 });
      }

      ringX(e.clientX);
      ringY(e.clientY);
      dotX(e.clientX);
      dotY(e.clientY);

      updateTargetState(e.target as HTMLElement | null, e.clientX, e.clientY);
    };

    const onScroll = () => {
      if (!visibleRef.current || lastX < 0 || lastY < 0) return;
      const el = document.elementFromPoint(lastX, lastY) as HTMLElement | null;
      updateTargetState(el, lastX, lastY);
    };

    const onPointerLeave = () => {
      visibleRef.current = false;
      gsap.to([ring, dot], { opacity: 0, duration: 0.2 });
      if (activeMagnetic) {
        gsap.to(activeMagnetic, {
          x: 0,
          y: 0,
          duration: 0.4,
          ease: "power3.out",
          clearProps: "transform",
        });
        activeMagnetic = null;
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointerleave", onPointerLeave);
      if (activeMagnetic) {
        gsap.set(activeMagnetic, { clearProps: "transform" });
      }
    };
  }, [enabled]);

  if (!enabled) return null;

  const hasLabel = Boolean(label);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9990] overflow-hidden"
    >
      {/* Trailing Outer Ring / Label Badge */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 flex items-center justify-center rounded-full transition-[width,height,background-color,border-color] duration-200 ease-out ${
          hasLabel
            ? "h-20 w-20 border border-[#C5FF00] bg-[#C5FF00] text-[#080808] shadow-[0_0_24px_rgba(197,255,0,0.35)]"
            : isHoveringInteractive
              ? "h-12 w-12 border border-[#C5FF00] bg-[#C5FF00]/12"
              : "h-9 w-9 border border-white/55 bg-transparent"
        }`}
      >
        {hasLabel && (
          <span className="font-mono-tech text-[0.65rem] font-bold tracking-[0.18em] uppercase">
            {label}
          </span>
        )}
      </div>

      {/* Crisp Center Core Dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 rounded-full bg-[#C5FF00] transition-transform duration-150 ${
          hasLabel
            ? "h-0 w-0 scale-0"
            : isHoveringInteractive
              ? "h-1.5 w-1.5 scale-125"
              : "h-1.5 w-1.5 scale-100"
        }`}
      />
    </div>
  );
}
