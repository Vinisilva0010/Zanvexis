"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type RevealState = "static" | "pending" | "shown";

interface RevealProps {
  as?: "div" | "h2" | "li" | "article";
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
  /** Initial offset before the element scrolls into view. */
  x?: number;
  y?: number;
  scale?: number;
  /** Seconds, like the framer-motion transition it replaces. */
  delay?: number;
}

/**
 * Scroll-reveal wrapper. Server HTML renders the content fully visible; after
 * hydration, elements still below the viewport are hidden and then animated in
 * when they intersect. Content is never hidden from crawlers or no-JS clients.
 */
export default function Reveal({
  as: Tag = "div",
  className = "",
  style,
  children,
  x = 0,
  y = 40,
  scale = 1,
  delay = 0,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState<RevealState>("static");

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    setState("pending");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("shown");
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const stateClass =
    state === "pending" ? "zv-reveal-pending" : state === "shown" ? "zv-reveal-shown" : "";

  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      className={`${className} ${stateClass}`.trim()}
      style={
        {
          ...style,
          "--zv-reveal-x": `${x}px`,
          "--zv-reveal-y": `${y}px`,
          "--zv-reveal-scale": scale,
          transitionDelay: state === "shown" ? `${delay}s` : undefined,
        } as CSSProperties
      }
    >
      {children}
    </Tag>
  );
}
