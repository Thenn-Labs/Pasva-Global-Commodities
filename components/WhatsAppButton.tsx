"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { whatsappLink } from "@/lib/site";

const DEFAULT_MESSAGE =
  "Hello Pasva Global Commodities, I would like to inquire about bulk makhana, pulses, and rice.";

export function WhatsAppButton() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [pastFold, setPastFold] = useState(false);

  useEffect(() => {
    if (!isHome) return;
    const onScroll = () => setPastFold(window.scrollY > 140);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  if (pathname.startsWith("/admin")) return null;

  // On Home, "WhatsApp us" sits right inside the hero; reveal the floating button once
  // scrolling past the fold so it never covers the bottom marquee strip.
  const visible = !isHome || pastFold;

  return (
    <a
      href={whatsappLink(DEFAULT_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-[opacity,transform,background-color] duration-200 hover:scale-105 hover:bg-[#1ebe5d] sm:bottom-6 sm:right-6 ${
        visible ? "scale-100 opacity-100" : "pointer-events-none scale-90 opacity-0"
      }`}
    >
      <svg
        viewBox="0 0 32 32"
        fill="currentColor"
        aria-hidden="true"
        className="h-7 w-7"
      >
        <path d="M16.002 3C8.832 3 3 8.832 3 16c0 2.31.606 4.565 1.756 6.544L3.02 28.98l6.6-1.73A12.94 12.94 0 0 0 16.002 29C23.17 29 29 23.168 29 16S23.17 3 16.002 3Zm0 23.62c-2.063 0-4.086-.555-5.85-1.604l-.42-.25-3.916 1.027 1.045-3.816-.273-.436A10.56 10.56 0 0 1 5.382 16c0-5.857 4.764-10.62 10.62-10.62 5.857 0 10.62 4.763 10.62 10.62 0 5.856-4.763 10.62-10.62 10.62Zm5.825-7.954c-.32-.16-1.89-.932-2.183-1.04-.292-.106-.505-.16-.718.16-.213.32-.825 1.04-1.011 1.253-.186.213-.372.24-.692.08-.32-.16-1.35-.498-2.572-1.588-.95-.847-1.592-1.893-1.778-2.212-.187-.32-.02-.493.14-.652.144-.143.32-.373.48-.56.16-.186.213-.32.32-.533.106-.213.053-.4-.027-.56-.08-.16-.718-1.732-.984-2.37-.26-.624-.524-.54-.718-.55h-.612c-.213 0-.558.08-.851.4-.293.32-1.117 1.092-1.117 2.664s1.144 3.09 1.304 3.303c.16.213 2.25 3.437 5.453 4.82.762.329 1.356.525 1.82.672.764.243 1.46.209 2.01.127.613-.092 1.89-.772 2.156-1.518.266-.746.266-1.385.186-1.518-.08-.133-.293-.213-.613-.373Z" />
      </svg>
    </a>
  );
}
