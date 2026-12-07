"use client";

import { useEffect, useRef, useState } from "react";

// Reveals `.reveal-item` children when the container scrolls into view.
// Content is visible by default: it is only hidden after mount, and only when
// it starts below the fold, so a failed script never hides the page.
export function Reveal({
  as: Tag = "div",
  className,
  children,
}: {
  as?: "div" | "ul" | "ol" | "section";
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState<"idle" | "hidden" | "shown">("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || el.getBoundingClientRect().top < window.innerHeight * 0.9) {
      setState("shown");
      return;
    }

    // Hide only once the visitor starts scrolling and only while still offscreen,
    // so a page that is never scrolled (print, capture, crawler) shows everything.
    let io: IntersectionObserver | null = null;
    const onFirstScroll = () => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.9) {
        setState("shown");
        return;
      }
      setState("hidden");
      io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setState("shown");
            io?.disconnect();
          }
        },
        { rootMargin: "0px 0px -12% 0px" }
      );
      io.observe(el);
    };
    window.addEventListener("scroll", onFirstScroll, { once: true, passive: true });
    return () => {
      window.removeEventListener("scroll", onFirstScroll);
      io?.disconnect();
    };
  }, []);

  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Tag ref={ref as any} data-reveal={state} className={className}>
      {children}
    </Tag>
  );
}
