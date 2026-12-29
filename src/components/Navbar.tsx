"use client";

import { useEffect, useState, type RefObject } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/context/ThemeProvider";
import { PROFILE } from "@/data/profile";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { formatIndex } from "@/lib/site";

const NAV_LINKS = [
  { id: "about", label: "Profile", href: "#about" },
  { id: "projects", label: "Catalogue", href: "#projects" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

type SectionId = (typeof NAV_LINKS)[number]["id"];

export interface CaseStudyNavbarState {
  category: string;
  index: string;
  total: number;
  showEsc?: boolean;
  solidBackdrop?: boolean;
  /** When provided (overlay from Home), clicking hakimarzuq / ESC triggers reverse 3D collapse */
  onBackHome?: () => void;
}

interface NavbarProps {
  wordmarkRef?: RefObject<HTMLAnchorElement | null>;
  wordmarkVisible?: boolean;
  linksVisible?: boolean;
  caseStudyBar?: CaseStudyNavbarState | null;
}

const EASE = EASE_OUT_EXPO;

/**
 * Single Persistent 64px (h-16) Editorial Navbar used identically across Home (/),
 * expanding Case Study overlay, and standalone /projects/[slug]:
 * - Exact 64px height & px-6 sm:px-10 padding everywhere (hairline is absolute, never eats 1px)
 * - Left wordmark "hakimarzuq" never unmounts or shifts between Home and Project Detail
 * - Right side smoothly crossfades (220ms) between primary navigation and project index
 */
export function Navbar({
  wordmarkRef,
  wordmarkVisible = true,
  linksVisible = true,
  caseStudyBar = null,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);
  const { toggleTheme } = useTheme();

  const renderThemeToggle = () => (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      title="Toggle light / dark mode"
      className="inline-flex h-6 w-6 cursor-pointer items-center justify-center text-ink opacity-55 transition-opacity duration-300 hover:opacity-100"
    >
      <Moon className="block h-3.5 w-3.5 dark:hidden" strokeWidth={1.75} />
      <Sun className="hidden h-3.5 w-3.5 dark:block" strokeWidth={1.75} />
    </button>
  );

  const isCaseStudy = Boolean(caseStudyBar);
  const showSolidBar = Boolean(caseStudyBar?.solidBackdrop);

  useEffect(() => {
    if (isCaseStudy) return;

    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      const vh = window.innerHeight;
      const nearBottom =
        window.scrollY + vh >= document.documentElement.scrollHeight - 80;
      if (nearBottom) {
        setActiveSection((prev) => (prev === "contact" ? prev : "contact"));
        return;
      }

      const threshold = vh * 0.42;
      let current: SectionId | null = null;
      for (const item of NAV_LINKS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= threshold) {
          current = item.id;
        }
      }
      setActiveSection((prev) => (prev === current ? prev : current));
    };

    const scheduleCheck = () => {
      if (rafId !== 0) return;
      rafId = requestAnimationFrame(updateActiveSection);
    };

    scheduleCheck();
    window.addEventListener("scroll", scheduleCheck, { passive: true });
    window.addEventListener("resize", scheduleCheck, { passive: true });
    return () => {
      if (rafId !== 0) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleCheck);
      window.removeEventListener("resize", scheduleCheck);
    };
  }, [isCaseStudy]);

  const wordmarkClass =
    "font-display text-[14px] leading-none font-bold tracking-[-0.02em] text-ink antialiased transition-opacity duration-300 hover:opacity-55";

  return (
    <header
      style={{ paddingRight: "var(--scrollbar-comp, 0px)" }}
      className={`fixed inset-x-0 top-0 z-[65] h-16 transition-colors duration-200 ${showSolidBar ? "bg-canvas/92 backdrop-blur-sm" : "bg-transparent"
        } ${wordmarkVisible ? "pointer-events-auto" : "pointer-events-none"}`}
    >
      {/* Absolute hairline so h-16 (64px) inner geometry never shifts by 1px */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-px bg-hairline transition-opacity duration-200 ${showSolidBar ? "opacity-100" : "opacity-0"
          }`}
      />

      <div className="flex h-16 items-center justify-between px-6 sm:px-10">
        {/* Persistent top-left lowercase wordmark — exact 0px locked anchor across every page */}
        {isCaseStudy && !caseStudyBar?.onBackHome ? (
          <Link
            id="navbar-logo"
            href="/"
            aria-label="Back to hakimarzuq home"
            className={wordmarkClass}
          >
            {PROFILE.handle}
          </Link>
        ) : (
          <motion.a
            id="navbar-logo"
            ref={wordmarkRef}
            href={isCaseStudy ? "/" : "#"}
            onClick={(e) => {
              if (caseStudyBar?.onBackHome) {
                e.preventDefault();
                setMobileOpen(false);
                caseStudyBar.onBackHome();
              }
            }}
            initial={false}
            animate={{
              opacity: wordmarkVisible ? 1 : 0,
            }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className={wordmarkClass}
            aria-label={
              isCaseStudy ? "Back to hakimarzuq home" : "hakimarzuq home"
            }
          >
            {PROFILE.handle}
          </motion.a>
        )}

        {/* Right slot — crisp 220ms crossfade between Home navigation and Case Study index */}
        <AnimatePresence mode="wait" initial={false}>
          {isCaseStudy && caseStudyBar ? (
            <motion.div
              key="case-study-meta"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22, ease: EASE }}
              className="flex items-center gap-6 font-mono text-[11px] tracking-[0.08em] text-ink-muted"
            >
              <span className="hidden sm:inline">
                {caseStudyBar.category.toUpperCase()}
              </span>
              <span className="text-ink">
                {caseStudyBar.index} / {formatIndex(caseStudyBar.total)}
              </span>
              {caseStudyBar.showEsc && caseStudyBar.onBackHome && (
                <button
                  type="button"
                  onClick={caseStudyBar.onBackHome}
                  className="hidden cursor-pointer text-[10px] tracking-[0.14em] text-ink-muted transition-colors hover:text-ink sm:inline"
                >
                  ESC
                </button>
              )}
              {renderThemeToggle()}
            </motion.div>
          ) : (
            <motion.div
              key="home-nav"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22, ease: EASE }}
              className="flex items-center"
            >
              <motion.nav
                aria-label="Primary navigation"
                initial={false}
                animate={{
                  opacity: linksVisible ? 1 : 0,
                  x: linksVisible ? 0 : -10,
                }}
                transition={{ duration: 0.75, delay: 0.15, ease: EASE }}
                className="hidden items-center gap-8 md:flex"
              >
                <ul className="flex items-center gap-8">
                  {NAV_LINKS.map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                      <li key={item.href}>
                        <a
                          href={item.href}
                          onClick={() => setActiveSection(item.id)}
                          aria-current={isActive ? "location" : undefined}
                          className={`text-[12px] tracking-[0.01em] transition-all duration-300 ${isActive
                              ? "font-medium text-ink opacity-100"
                              : "font-normal text-ink opacity-50 hover:opacity-100"
                            }`}
                        >
                          {item.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>

                <span
                  className="h-3 w-px bg-hairline-strong"
                  aria-hidden="true"
                />

                {/* Muted/disabled editorial indicator for future AHS Studio (/studio) per PRD */}
                <span
                  aria-disabled="true"
                  className="group relative inline-flex cursor-not-allowed select-none items-baseline text-[12px] font-normal tracking-[0.01em] text-ink/60 transition-colors duration-300 hover:text-ink/75"
                >
                  <span>AHS Studio</span>
                  <sup className="ml-1 font-mono text-[8px] font-normal tracking-[0.12em] text-ink/45">
                    SOON
                  </sup>
                  <span
                    role="tooltip"
                    className="pointer-events-none absolute top-full right-0 mt-2.5 whitespace-nowrap border border-hairline bg-surface px-2.5 py-1 font-mono text-[9px] tracking-[0.1em] text-ink-secondary opacity-0 shadow-[0_6px_20px_rgba(10,10,11,0.06)] transition-opacity duration-200 group-hover:opacity-100"
                  >
                    COMING SOON · /STUDIO
                  </span>
                </span>

                <span
                  className="h-3 w-px bg-hairline-strong"
                  aria-hidden="true"
                />

                {renderThemeToggle()}
              </motion.nav>

              {/* Minimal mobile controls (theme toggle + menu trigger) */}
              <motion.div
                initial={false}
                animate={{ opacity: linksVisible ? 1 : 0 }}
                transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
                className="flex items-center gap-3 md:hidden"
              >
                {renderThemeToggle()}
                <button
                  type="button"
                  onClick={() => setMobileOpen((prev) => !prev)}
                  aria-expanded={mobileOpen}
                  aria-label={mobileOpen ? "Close menu" : "Open menu"}
                  className="font-mono text-[10px] tracking-[0.14em] text-ink"
                >
                  {mobileOpen ? "CLOSE" : "INDEX"}
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {!isCaseStudy && mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: EASE }}
            aria-label="Mobile navigation"
            className="border-y border-hairline bg-canvas/95 px-6 py-7 backdrop-blur-md md:hidden"
          >
            <div className="flex flex-col gap-5">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-display text-2xl font-normal tracking-[-0.02em] text-ink"
                >
                  {item.label}
                </a>
              ))}
              <span
                aria-disabled="true"
                className="mt-2 inline-flex items-baseline border-t border-hairline pt-4 text-[13px] font-normal text-ink/60"
              >
                <span>AHS Studio</span>
                <sup className="ml-1.5 font-mono text-[8px] tracking-[0.12em] text-ink/45">
                  SOON
                </sup>
              </span>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
