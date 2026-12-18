"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { BUSINESS_INFO, NAV_ITEMS } from "@/lib/gym-data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      const scrollBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;

      if (scrollBottom) {
        setActiveId(sections[sections.length - 1].id);
        return;
      }

      const triggerY = Math.min(window.innerHeight * 0.35, 260);
      let currentId = sections[0].id;

      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= triggerY) {
          currentId = section.id;
        }
      }

      setActiveId(currentId);
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, []);

  const openMobileMenu = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) {
      dialog.showModal();
      setMobileOpen(true);
    }
  };

  const closeMobileMenu = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (dialog.open) {
      dialog.close();
      setMobileOpen(false);
      triggerRef.current?.focus();
    }
  };

  const handleMobileNavClick = (href: string) => {
    closeMobileMenu();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#080808] transition-all duration-300 ${
          scrolled ? "py-3.5" : "py-4 lg:py-5"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Left: Official Barbell-G Mark + Wordmark */}
          <a
            href="#home"
            aria-label="GUHA FITNESS — Back to top"
            className="group inline-flex shrink-0 items-center gap-2.5 focus-visible:outline-2 sm:gap-3"
          >
            <img
              src="/images/guha-fitness-mark.svg"
              alt=""
              width={78}
              height={30}
              className="h-6 w-auto shrink-0 transition-transform duration-300 group-hover:scale-105 sm:h-8"
            />
            <span className="flex flex-col leading-none">
              <span className="font-display whitespace-nowrap text-xl font-bold tracking-[0.06em] text-white sm:text-[1.7rem] sm:tracking-[0.08em]">
                GUHA <span className="text-accent">FITNESS</span>
              </span>
              <span className="font-mono-tech text-[0.55rem] tracking-[0.26em] text-[#A0A0A0] uppercase sm:text-[0.6rem] sm:tracking-[0.28em]">
                Bengaluru
              </span>
            </span>
          </a>

          {/* Right: Desktop Nav + Prominent CTA */}
          <div className="hidden items-center gap-7 lg:flex xl:gap-9">
            <nav aria-label="Primary">
              <ul className="flex items-center gap-6 xl:gap-8">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        onClick={() => setActiveId(item.id)}
                        aria-current={isActive ? "true" : undefined}
                        className={`nav-link text-xs font-semibold tracking-[0.2em] uppercase transition-colors duration-200 ${
                          isActive
                            ? "text-accent"
                            : "text-[#A0A0A0] hover:text-white"
                        }`}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <a
              href="#memberships"
              data-magnetic="true"
              className="group inline-flex items-center gap-2 bg-accent px-5 py-2.5 text-xs font-bold tracking-[0.18em] text-accent-ink uppercase transition-all duration-300 hover:bg-white"
            >
              <span>Join Now</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>

          {/* Mobile Trigger + Compact CTA */}
          <div className="flex shrink-0 items-center gap-2.5 lg:hidden">
            <a
              href="#memberships"
              className="whitespace-nowrap bg-accent px-3 py-2 text-[0.65rem] font-bold tracking-[0.14em] text-accent-ink uppercase sm:px-3.5 sm:text-[0.7rem]"
            >
              Join Now
            </a>
            <button
              ref={triggerRef}
              type="button"
              onClick={openMobileMenu}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-dialog"
              className="inline-flex h-11 w-11 items-center justify-center border border-white/20 bg-[#151515]/80 text-white transition-colors hover:border-accent hover:text-accent"
            >
              <Menu aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Native Full-Screen Modal Navigation Menu */}
      <dialog
        ref={dialogRef}
        id="mobile-navigation-dialog"
        aria-label="Mobile Navigation"
        onClose={() => setMobileOpen(false)}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            closeMobileMenu();
          }
        }}
        className="mobile-nav-dialog"
      >
        <div className="flex h-full flex-col justify-between bg-[#080808] px-6 py-6 sm:px-10">
          {/* Top Bar */}
          <div className="flex items-center justify-between border-b border-white/10 pb-5">
            <img
              src="/images/guha-fitness-logo.svg"
              alt="GUHA FITNESS"
              width={180}
              height={95}
              className="h-12 w-auto"
            />
            <button
              type="button"
              autoFocus
              onClick={closeMobileMenu}
              aria-label="Close navigation menu"
              className="inline-flex h-11 items-center gap-2 border border-white/20 bg-[#151515] px-4 text-xs font-semibold tracking-[0.18em] text-white uppercase transition-colors hover:border-accent hover:text-accent"
            >
              <span>Close</span>
              <X aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>

          {/* Primary Links */}
          <nav aria-label="Mobile Primary" className="my-auto py-8">
            <ul className="flex flex-col gap-3">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      aria-current={isActive ? "true" : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        setActiveId(item.id);
                        handleMobileNavClick(item.href);
                      }}
                      className="group flex items-baseline gap-4 py-1.5"
                    >
                      <span className="font-mono-tech text-xs text-accent">
                        0{idx + 1}
                      </span>
                      <span
                        className={`font-display text-5xl font-bold tracking-tight uppercase transition-colors group-hover:text-accent sm:text-6xl ${
                          isActive ? "text-accent" : "text-white"
                        }`}
                      >
                        {item.label}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Footer Meta & CTA */}
          <div className="flex flex-col gap-5 border-t border-white/10 pt-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="text-xs leading-relaxed text-[#A0A0A0]">
              <p className="font-semibold tracking-[0.18em] text-white uppercase">
                {BUSINESS_INFO.name} · {BUSINESS_INFO.city}
              </p>
              <p className="mt-1">{BUSINESS_INFO.fullAddress}</p>
            </div>
            <a
              href="#memberships"
              onClick={(e) => {
                e.preventDefault();
                handleMobileNavClick("#memberships");
              }}
              className="inline-flex items-center justify-center gap-2 bg-accent px-6 py-4 text-xs font-bold tracking-[0.2em] text-accent-ink uppercase"
            >
              <span>Join Now</span>
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
