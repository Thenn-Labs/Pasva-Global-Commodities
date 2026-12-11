"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { navLinks, site } from "@/lib/site";
import { CloseIcon, MenuIcon, PhoneIcon } from "@/components/Icons";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const activeIndex = navLinks.findIndex((l) => isActive(pathname, l.href));

  const listRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [clip, setClip] = useState("inset(0 100% 0 0 round 999px)");
  const [ready, setReady] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const target = hoverIndex ?? activeIndex;

  // Clip the saffron copy of the link list down to the target link.
  const measure = useCallback(() => {
    const list = listRef.current;
    const el = target >= 0 ? itemRefs.current[target] : null;
    if (!list || !el) {
      setClip("inset(0 100% 0 0 round 999px)");
      return;
    }
    const right = list.offsetWidth - el.offsetLeft - el.offsetWidth;
    setClip(`inset(0 ${right}px 0 ${el.offsetLeft}px round 999px)`);
  }, [target]);

  useLayoutEffect(() => {
    measure();
  }, [measure]);

  useEffect(() => {
    // Enable the slide only after the first placement, so nothing sweeps in on load.
    const id = requestAnimationFrame(() => setReady(true));
    const list = listRef.current;
    const ro = list ? new ResizeObserver(() => measure()) : null;
    if (list && ro) ro.observe(list);
    return () => {
      cancelAnimationFrame(id);
      ro?.disconnect();
    };
  }, [measure]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    // Lock the page behind the menu and move focus into it.
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-saffron px-4 py-3 font-medium text-forest focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-4">
        <div
          className={`pointer-events-auto relative mx-auto flex h-[76px] max-w-6xl items-center justify-between gap-2 rounded-full border bg-white/95 pl-3 pr-2 backdrop-blur-md transition-[box-shadow,border-color] duration-300 sm:h-[88px] sm:gap-4 sm:pl-6 sm:pr-3 ${
            scrolled ? "border-line shadow-[var(--shadow-float)]" : "border-white/70 shadow-sm"
          }`}
        >
          <Link href="/" aria-label={`${site.name}, home`} className="shrink-0 rounded-md py-1">
            <Image
              src="/images/main.png"
              alt=""
              width={1044}
              height={371}
              priority
              unoptimized
              className="h-10 w-auto min-[360px]:h-[52px] sm:h-16 lg:h-[68px]"
            />
          </Link>

          <nav aria-label="Main" className="relative hidden lg:block" onMouseLeave={() => setHoverIndex(null)}>
            <ul ref={listRef} className="flex items-center text-[15px] font-medium">
              {navLinks.map((link, i) => (
                <li key={link.href}>
                  <Link
                    ref={(el) => {
                      itemRefs.current[i] = el;
                    }}
                    href={link.href}
                    aria-current={i === activeIndex ? "page" : undefined}
                    onMouseEnter={() => setHoverIndex(i)}
                    onFocus={() => setHoverIndex(i)}
                    onBlur={() => setHoverIndex(null)}
                    className="block whitespace-nowrap rounded-full px-3 py-2.5 text-forest/80 xl:px-4"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            {/* Saffron copy of the list, clipped to the active or hovered link. */}
            <ul
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center bg-saffron text-[15px] font-medium text-forest"
              style={{
                clipPath: clip,
                transition: ready ? "clip-path 280ms var(--ease-in-out)" : "none",
              }}
            >
              {navLinks.map((link) => (
                <li key={link.href} className="block whitespace-nowrap rounded-full px-3 py-2.5 xl:px-4">
                  {link.label}
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.phoneHref}
              className="press hidden min-h-11 items-center gap-2 rounded-full px-4 text-[15px] font-medium text-forest hover:bg-mist xl:inline-flex"
            >
              <PhoneIcon className="h-4 w-4" />
              {site.phoneDisplay}
            </a>
            <Link
              href="/contact#quote"
              className="press inline-flex min-h-11 items-center whitespace-nowrap rounded-full bg-forest px-3 text-[15px] font-semibold text-white hover:bg-forest-deep min-[360px]:px-4 sm:px-5"
            >
              <span className="sm:hidden">Get quote</span>
              <span className="hidden sm:inline">Request a quote</span>
            </Link>
            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
              className="press inline-flex h-11 w-11 items-center justify-center rounded-full text-forest hover:bg-mist lg:hidden"
            >
              <MenuIcon />
            </button>
          </div>

        </div>
      </header>

      {/* Mobile menu: a full-screen card over a dimmed page. */}
      <div id="mobile-menu" data-open={menuOpen} inert={!menuOpen} className="menu-sheet fixed inset-0 z-50 lg:hidden">
        <div aria-hidden="true" onClick={() => setMenuOpen(false)} className="menu-sheet-scrim absolute inset-0 bg-forest-deep/45 backdrop-blur-sm" />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="menu-sheet-card absolute inset-3 flex flex-col overflow-hidden rounded-[28px] bg-white shadow-[var(--shadow-float)]"
        >
          <div className="flex items-center justify-between px-6 pt-5">
            <Link href="/" aria-label={`${site.name}, home`} className="rounded-md" onClick={() => setMenuOpen(false)}>
              <Image src="/images/main.png" alt="" width={1044} height={371} unoptimized className="h-12 w-auto" />
            </Link>
            <button
              ref={closeButtonRef}
              type="button"
              aria-label="Close menu"
              onClick={() => {
                setMenuOpen(false);
                menuButtonRef.current?.focus();
              }}
              className="press inline-flex h-12 w-12 items-center justify-center rounded-full bg-saffron-wash text-forest hover:bg-saffron"
            >
              <CloseIcon />
            </button>
          </div>

          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-6 pb-6 pt-8">
            <ul className="space-y-1">
              {navLinks.map((link, i) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={i === activeIndex ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`block py-1.5 font-display text-[clamp(2rem,9vw,2.75rem)] font-semibold leading-tight tracking-[-0.03em] ${
                      i === activeIndex ? "text-saffron-deep" : "text-forest hover:text-saffron-deep"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-3 border-t border-line px-6 pb-6 pt-5">
            <a href={site.phoneHref} className="flex min-h-11 items-center gap-2.5 font-semibold text-forest tabular-nums">
              <PhoneIcon className="h-5 w-5 text-saffron-deep" />
              {site.phoneDisplay}
            </a>
            <div className="grid grid-cols-2 gap-3">
              <Link
                href="/contact#quote"
                onClick={() => setMenuOpen(false)}
                className="press col-span-2 inline-flex min-h-14 items-center justify-center rounded-full bg-forest text-[17px] font-semibold text-white hover:bg-forest-deep"
              >
                Request a quote
              </Link>
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="press col-span-2 inline-flex min-h-12 items-center justify-center rounded-full border-2 border-forest/15 font-semibold text-forest hover:border-forest"
              >
                WhatsApp us
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
