"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { PROFILE, SKILL_CATEGORIES } from "@/data/profile";
import { EASE_OUT_EXPO } from "@/lib/motion";

const EASE = EASE_OUT_EXPO;

/**
 * Minimalist Studio Profile Section:
 * - Opens with a centered, CV-grounded personal introduction.
 * - Below the hairline, a balanced 2-column editorial spread:
 *   Left: Background bio, Polines education & verified credentials.
 *   Right: Interactive 3-discipline Technical Skills ledger.
 */
export function AboutSection() {
  const [openDiscipline, setOpenDiscipline] = useState<number>(0);

  return (
    <section
      id="about"
      aria-labelledby="manifesto-heading"
      className="relative border-t border-hairline bg-canvas py-28 [content-visibility:auto] [contain-intrinsic-size:1px_880px] sm:py-40"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        {/* Centered Personal Introduction (CV-Grounded, Minimalist Manrope) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: EASE }}
          className="mx-auto max-w-4xl text-center"
        >
          <p className="font-mono text-[11px] font-normal tracking-[0.14em] text-ink-muted">
            PROFILE
          </p>
          <h2
            id="manifesto-heading"
            className="mt-6 font-display text-[clamp(1.75rem,3.6vw,3.1rem)] font-normal leading-[1.2] tracking-[-0.03em] text-ink-secondary"
          >
            Hi, I&apos;m{" "}
            <span className="font-semibold text-ink">{PROFILE.legalName}</span> —
            a <span className="font-semibold text-ink">Creative Developer</span>{" "}
            specializing in{" "}
            <span className="font-semibold text-ink">3D game development</span>{" "}
            with Unity, C#, &amp; Blender, and{" "}
            <span className="font-semibold text-ink">
              interactive 3D web experiences
            </span>{" "}
            with Next.js &amp; Three.js.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-[15px] font-normal leading-[1.78] text-ink-secondary">
            Final-year {PROFILE.education.degree} student at{" "}
            <span className="font-medium text-ink">
              {PROFILE.education.institution}
            </span>{" "}
            ({PROFILE.education.gpa}) — turning gameplay concepts, custom 3D
            animations, and full-stack foundations into playable software.
          </p>
        </motion.div>

        {/* Balanced 2-Column Editorial Spread */}
        <div className="mx-auto mt-20 grid max-w-[1160px] grid-cols-1 gap-16 border-t border-hairline pt-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Background Bio, Polines Education & Verified Credentials */}
          <div className="flex flex-col justify-between space-y-10 lg:col-span-6 lg:border-r lg:border-hairline lg:pr-14">
            <div className="space-y-5 text-[15px] font-normal leading-[1.8] text-ink-secondary">
              {PROFILE.about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="space-y-6 border-t border-hairline pt-7">
              <div>
                <p className="font-mono text-[11px] font-normal tracking-[0.12em] text-ink-muted">
                  EDUCATION
                </p>
                <p className="mt-2 font-display text-lg font-medium tracking-[-0.02em] text-ink">
                  {PROFILE.education.institution}
                </p>
                <p className="mt-1 text-[14px] font-normal text-ink-secondary">
                  {PROFILE.education.degree}
                  <span className="mt-0.5 block font-mono text-[11px] text-ink-muted">
                    {PROFILE.education.period} · {PROFILE.education.gpa}
                  </span>
                </p>
              </div>

              <div className="border-t border-hairline pt-6">
                <p className="font-mono text-[11px] font-normal tracking-[0.12em] text-ink-muted">
                  COMPETITIONS &amp; CREDENTIALS
                </p>
                <ul className="mt-3 space-y-3">
                  {PROFILE.credentials.map((cred) => (
                    <li key={cred.title} className="text-[14px] font-normal">
                      <span className="block font-medium text-ink">
                        {cred.title}
                      </span>
                      <span className="mt-0.5 block font-mono text-[11px] text-ink-muted">
                        {cred.issuer}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column: Quiet Interactive Technical Skills Ledger */}
          <div className="lg:col-span-6">
            <p className="font-mono text-[11px] font-normal tracking-[0.12em] text-ink-muted">
              TECHNICAL SKILLS
            </p>

            <div className="mt-6 divide-y divide-hairline border-y border-hairline">
              {SKILL_CATEGORIES.map((category, idx) => {
                const isOpen = openDiscipline === idx;
                return (
                  <div key={category.title} className="py-6">
                    <button
                      type="button"
                      onClick={() => setOpenDiscipline(idx)}
                      onMouseEnter={() => setOpenDiscipline(idx)}
                      className="flex w-full cursor-pointer items-baseline justify-between gap-4 text-left"
                      aria-expanded={isOpen}
                    >
                      <span
                        className={`font-display text-[18px] tracking-[-0.02em] transition-colors duration-300 ${
                          isOpen
                            ? "font-semibold text-ink"
                            : "font-normal text-ink-secondary hover:text-ink"
                        }`}
                      >
                        {category.title}
                      </span>
                      <span className="font-mono text-[11px] font-normal text-ink-muted">
                        {category.index}
                      </span>
                    </button>

                    <motion.div
                      initial={false}
                      animate={{
                        height: isOpen ? "auto" : 0,
                        opacity: isOpen ? 1 : 0,
                      }}
                      transition={{ duration: 0.35, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <ul className="mt-4 space-y-2 pb-1">
                        {category.items.map((item) => (
                          <li
                            key={item}
                            className="font-mono text-[12px] font-normal tracking-[0.01em] text-ink-secondary"
                          >
                            — {item}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
