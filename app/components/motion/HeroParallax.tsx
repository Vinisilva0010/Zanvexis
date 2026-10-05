"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Scales the hero background up slightly and fades it out as the page scrolls
 * (scale 1 -> 1.05 over the first 30% of the page, opacity 1 -> 0.3 over 50%).
 */
export default function HeroParallax({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const container = el.closest("main") ?? document.documentElement;
    let frame = 0;

    const update = () => {
      frame = 0;
      const range = container.scrollHeight - window.innerHeight;
      const progress = range > 0 ? Math.min(Math.max(window.scrollY / range, 0), 1) : 0;
      const scale = 1 + 0.05 * Math.min(progress / 0.3, 1);
      const opacity = 1 - 0.7 * Math.min(progress / 0.5, 1);
      el.style.transform = `scale(${scale})`;
      el.style.opacity = String(opacity);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
