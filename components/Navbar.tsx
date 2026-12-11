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
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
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
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((v) => !v)}
              className="press inline-flex h-11 w-11 items-center justify-center rounded-full text-forest hover:bg-mist lg:hidden"
            >
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>

          {/* Mobile menu: grows from its trigger in the top-right corner. */}
          <div
            id="mobile-menu"
            data-open={menuOpen}
            className="absolute right-0 top-[calc(100%+0.5rem)] w-[min(20rem,calc(100vw-1.5rem))] origin-top-right rounded-2xl border border-line bg-white p-2 shadow-[var(--shadow-float)] transition-[opacity,transform,visibility] duration-150 ease-out data-[open=false]:invisible data-[open=false]:-translate-y-1 data-[open=false]:scale-[0.96] data-[open=false]:opacity-0 data-[open=true]:duration-200 lg:hidden"
            style={{ transitionTimingFunction: "var(--ease-out)" }}
          >
            <nav aria-label="Mobile">
              <ul>
                {navLinks.map((link, i) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={i === activeIndex ? "page" : undefined}
                      tabIndex={menuOpen ? 0 : -1}
                      className={`flex min-h-12 items-center rounded-xl px-4 text-[17px] font-medium ${
                        i === activeIndex ? "bg-saffron text-forest" : "text-forest hover:bg-mist"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <a
                href={site.phoneHref}
                tabIndex={menuOpen ? 0 : -1}
                className="mt-2 flex min-h-12 items-center gap-2 rounded-xl border-t border-line px-4 pt-2 text-[15px] text-moss"
              >
                <PhoneIcon className="h-4 w-4" />
                {site.phoneDisplay}
              </a>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}
