"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navLinks, site } from "@/lib/site";
import { ArrowRightIcon, CloseIcon, MenuIcon, PhoneIcon } from "@/components/Icons";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

// Desktop: transparent white-text masthead over the dark forest hero,
// settling into frosted forest glass on scroll.
function MastheadLink({ href, label, active }: { href: string; label: string; active: boolean }) {
  // Each letter is drawn twice (white above, saffron below); on hover the pair rolls up, one letter after another.
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      aria-label={label}
      className={`masthead-link relative inline-flex min-h-11 items-center whitespace-nowrap px-1 text-[15px] font-medium ${
        active ? "text-white" : "text-white/80 hover:text-white"
      }`}
    >
      <span aria-hidden="true" className="roll inline-flex">
        {Array.from(label).map((ch, i) => (
          <span key={i} className="roll-letter" style={{ "--i": i } as React.CSSProperties}>
            <span className="roll-face">{ch === " " ? "\u00a0" : ch}</span>
            <span className="roll-face roll-under">{ch === " " ? "\u00a0" : ch}</span>
          </span>
        ))}
      </span>
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const activeIndex = navLinks.findIndex((l) => isActive(pathname, l.href));
  // The quote button sits on the right, so the left side carries one more link.
  const half = Math.ceil(navLinks.length / 2) + 1;
  const leftLinks = navLinks.slice(0, half);
  const rightLinks = navLinks.slice(half);

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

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

      {/* Phones and tablets: floating frosted forest glass bar with the full-screen menu. */}
      <header className="on-forest pointer-events-none fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-4 lg:hidden">
        <div
          className={`pointer-events-auto relative mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-2 rounded-full border pl-4 pr-2 backdrop-blur-md transition-[background-color,box-shadow,border-color] duration-300 sm:h-[80px] sm:gap-4 sm:pl-6 sm:pr-3 ${
            scrolled
              ? "border-white/15 bg-forest-deep/90 shadow-[var(--shadow-float)]"
              : "border-white/15 bg-forest-deep/35"
          }`}
        >
          <Link href="/" aria-label={`${site.name}, home`} className="shrink-0 rounded-md py-1">
            <Image
              src="/images/pasva-logo-light.png"
              alt=""
              width={1030}
              height={440}
              priority
              unoptimized
              className="h-10 w-auto min-[360px]:h-12 sm:h-14"
            />
          </Link>
          <div className="flex items-center gap-2">
            <Link
              href="/contact#quote"
              className="press inline-flex min-h-11 items-center whitespace-nowrap rounded-full border border-white/30 bg-white/10 px-3.5 text-sm font-semibold text-white hover:border-saffron hover:bg-saffron hover:text-forest min-[360px]:px-4 sm:px-5 sm:text-base"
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
              className="press inline-flex h-11 w-11 items-center justify-center rounded-full text-white hover:bg-white/10"
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      {/* Laptops and up: transparent white-text centred masthead. */}
      <header data-scrolled={scrolled} className="masthead on-forest fixed inset-x-0 top-0 z-40 hidden lg:block">
        <div className="masthead-bar border-b">
          <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-4 px-6 xl:gap-8">
            <nav aria-label="Main" className="justify-self-start">
              <ul className="flex items-center gap-5 xl:gap-7">
                {leftLinks.map((link, i) => (
                  <li key={link.href}>
                    <MastheadLink href={link.href} label={link.label} active={i === activeIndex} />
                  </li>
                ))}
              </ul>
            </nav>

            <Link href="/" aria-label={`${site.name}, home`} className="masthead-logo flex items-center rounded-md">
              <Image
                src="/images/pasva-logo-light.png"
                alt=""
                width={1030}
                height={440}
                priority
                unoptimized
                className="h-full w-auto"
              />
            </Link>

            <div className="flex items-center justify-end gap-5 justify-self-stretch xl:gap-7">
              <nav aria-label="More pages">
                <ul className="flex items-center gap-5 xl:gap-7">
                  {rightLinks.map((link, i) => (
                    <li key={link.href}>
                      <MastheadLink href={link.href} label={link.label} active={i + half === activeIndex} />
                    </li>
                  ))}
                </ul>
              </nav>
              <Link
                href="/contact#quote"
                className="quote-sweep press relative isolate inline-flex min-h-11 shrink-0 items-center overflow-hidden whitespace-nowrap rounded-full border border-white/30 bg-white/10 px-5 text-[15px] font-semibold text-white backdrop-blur-sm hover:border-saffron"
              >
                <span className="quote-label">Request a quote</span>
                <ArrowRightIcon aria-hidden="true" className="quote-arrow h-4 w-4" />
              </Link>
            </div>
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
          <div className="flex shrink-0 items-center justify-between px-6 pt-5">
            <Link href="/" aria-label={`${site.name}, home`} className="rounded-md" onClick={() => setMenuOpen(false)}>
              <Image src="/images/main.png" alt="" width={1044} height={371} unoptimized className="h-[clamp(2.5rem,6svh,3rem)] w-auto" />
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

          <nav aria-label="Mobile" className="flex min-h-0 flex-1 flex-col justify-center px-6 py-[2svh]">
            <ul>
              {navLinks.map((link, i) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={i === activeIndex ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`block py-[0.6svh] font-display text-3xl [@media(max-height:480px)]:text-2xl [@media(min-height:720px)]:text-section font-semibold leading-tight tracking-[-0.03em] ${
                      i === activeIndex ? "text-saffron-deep" : "text-forest hover:text-saffron-deep"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="shrink-0 space-y-3 border-t border-line px-6 pb-5 pt-4">
            <a href={site.phoneHref} className="flex min-h-11 items-center gap-2.5 font-semibold text-forest tabular-nums">
              <PhoneIcon className="h-5 w-5 text-saffron-deep" />
              {site.phoneDisplay}
            </a>
            <div className="grid grid-cols-2 gap-3">
              <Link
                href="/contact#quote"
                onClick={() => setMenuOpen(false)}
                className="press inline-flex min-h-12 items-center justify-center rounded-full bg-forest text-base font-semibold text-white hover:bg-forest-deep"
              >
                Request a quote
              </Link>
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="press inline-flex min-h-12 items-center justify-center rounded-full border-2 border-forest/15 text-base font-semibold text-forest hover:border-forest"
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
