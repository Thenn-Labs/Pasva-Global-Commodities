"use client";

import { useEffect, useRef, useState } from "react";
import { LeafMark } from "@/components/Icons";

// The moving strip of product names. Runs continuously; it only rests while it is
// offscreen or the tab is hidden (to save battery), and is static under reduced motion (CSS).
export function Marquee({ items }: { items: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [offscreen, setOffscreen] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setOffscreen(!entry.isIntersecting));
    io.observe(el);
    const onVisibility = () => setHidden(document.visibilityState === "hidden");
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  if (items.length === 0) return null;

  // Repeat short item lists so a single half-track always exceeds wide desktop viewports.
  const totalChars = items.reduce((sum, item) => sum + item.length + 6, 0);
  const repeatCount = Math.max(1, Math.ceil(240 / Math.max(totalChars, 1)));
  const repeatedItems = Array.from({ length: repeatCount }, () => items).flat();

  const row = (
    <ul className="flex shrink-0 items-center">
      {repeatedItems.map((item, idx) => (
        <li key={`${idx}-${item}`} className="flex items-center gap-6 pr-6">
          <span className="whitespace-nowrap">{item}</span>
          <LeafMark className="h-4 w-4 text-saffron/75" />
        </li>
      ))}
    </ul>
  );

  return (
    <div
      ref={ref}
      data-paused={offscreen || hidden}
      className="marquee-strip relative z-10 shrink-0 overflow-hidden text-white"
    >
      <div aria-hidden="true" className="marquee-glow pointer-events-none absolute inset-y-0 left-0 z-[1] w-[200%]" />
      <p className="sr-only">Products we supply: {items.join(", ")}.</p>
      <div aria-hidden="true" className="relative z-10 py-4 font-display text-xl font-semibold tracking-[-0.01em] sm:text-2xl">
        <div className="marquee-track flex w-max">
          {row}
          {row}
        </div>
      </div>
    </div>
  );
}
