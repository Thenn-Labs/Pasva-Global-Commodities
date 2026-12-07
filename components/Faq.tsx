"use client";

import { useId, useState } from "react";
import { PlusIcon } from "@/components/Icons";

export function Faq({ items }: { items: { q: string; a: React.ReactNode }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <ul className="divide-y divide-line border-y border-line">
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `${baseId}-panel-${i}`;
        const buttonId = `${baseId}-button-${i}`;
        return (
          <li key={item.q}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left font-display text-xl font-semibold tracking-[-0.01em] text-forest transition-colors duration-200 hover:text-saffron-deep"
              >
                {item.q}
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-[transform,background-color] duration-300 ${
                    isOpen ? "rotate-45 bg-saffron" : "bg-mist"
                  }`}
                  style={{ transitionTimingFunction: "var(--ease-out)" }}
                >
                  <PlusIcon className="h-4 w-4" />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className="grid transition-[grid-template-rows] duration-300"
              style={{
                gridTemplateRows: isOpen ? "1fr" : "0fr",
                transitionTimingFunction: "var(--ease-out)",
              }}
            >
              <div className="overflow-hidden">
                <div
                  className={`max-w-[60ch] pb-6 text-moss transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0"}`}
                  {...(!isOpen ? { inert: true } : {})}
                >
                  {item.a}
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
