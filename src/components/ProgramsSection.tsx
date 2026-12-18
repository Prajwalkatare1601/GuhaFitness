"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { TRAINING_PROGRAMS } from "@/lib/gym-data";

gsap.registerPlugin(ScrollTrigger);

export default function ProgramsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils
          .toArray<HTMLElement>(".program-spread")
          .forEach((spread) => {
            gsap.from(spread, {
              y: 44,
              opacity: 0,
              duration: 0.85,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: spread,
                start: "top 82%",
                once: true,
              },
            });
          });
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  const handleExploreProgram = (title: string) => {
    window.dispatchEvent(
      new CustomEvent("guha:select-enquiry", {
        detail: { interest: `Program: ${title}` },
      })
    );
    const contact = document.getElementById("contact");
    if (contact) {
      contact.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="programs"
      ref={sectionRef}
      aria-labelledby="programs-heading"
      className="scroll-mt-20 border-t border-white/10 bg-[#080808] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-16 flex flex-col justify-between gap-6 border-b border-white/10 pb-10 lg:mb-24 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-tech mb-4 text-xs tracking-[0.28em] text-accent uppercase">
              03 / Training Programs
            </p>
            <h2
              id="programs-heading"
              className="font-display text-[clamp(3rem,6.8vw,6.5rem)] font-extrabold leading-[0.86] tracking-[-0.025em] text-white uppercase"
            >
              MORE THAN JUST A GYM.
              <span className="block text-[#A0A0A0]">PROGRAMS FOR EVERY GOAL.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A0A0A0] sm:text-base">
            Whether your goal is weight loss, muscle gain, strength, fitness or
            body transformation — train across Hyrox, Strength &amp;
            Conditioning, Cross Fit, HIIT &amp; Functional Training, and
            Personal &amp; Transformation coaching with customized workout &amp;
            diet plans.
          </p>
        </div>

        {/* Alternating Asymmetric Editorial Program Spreads (No Generic Card Grids) */}
        <div className="divide-y divide-white/10">
          {TRAINING_PROGRAMS.map((program, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <article
                key={program.id}
                data-cursor="EXPLORE"
                className="program-spread group grid grid-cols-1 items-center gap-8 py-14 first:pt-0 last:pb-0 lg:grid-cols-12 lg:gap-14 lg:py-20"
              >
                {/* Photographic Frame */}
                <div
                  className={`relative overflow-hidden bg-[#151515] lg:col-span-6 ${
                    reversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={program.image}
                      alt={program.imageAlt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/75 via-transparent to-transparent transition-opacity duration-500 group-hover:opacity-60"
                    />
                  </div>
                  <div className="absolute top-4 left-4 bg-[#080808]/80 px-3 py-1.5 font-mono-tech text-[0.68rem] tracking-[0.22em] text-accent backdrop-blur-sm">
                    {program.index} / 06
                  </div>
                </div>

                {/* Editorial Content Column */}
                <div
                  className={`lg:col-span-6 ${
                    reversed ? "lg:order-1 lg:pr-8" : "lg:order-2 lg:pl-8"
                  }`}
                >
                  <p className="font-mono-tech text-xs tracking-[0.26em] text-accent uppercase">
                    {program.tagline}
                  </p>
                  <h3 className="font-display mt-3 text-[clamp(2.5rem,5vw,4.5rem)] font-extrabold leading-[0.88] tracking-[-0.02em] text-white uppercase transition-colors duration-300 group-hover:text-accent">
                    {program.title}
                  </h3>
                  <p className="mt-5 max-w-xl text-base leading-relaxed text-[#A0A0A0] sm:text-lg">
                    {program.description}
                  </p>

                  {/* Minimalist Discipline Focus Tags */}
                  <ul
                    aria-label={`${program.title} focus areas`}
                    className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-y border-white/10 py-4"
                  >
                    {program.focusAreas.map((focus) => (
                      <li
                        key={focus}
                        className="flex items-center gap-2 font-mono-tech text-xs tracking-wider text-white/85 uppercase"
                      >
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 bg-accent"
                        />
                        {focus}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={() => handleExploreProgram(program.title)}
                      data-magnetic="true"
                      className="btn-wipe group/btn inline-flex min-h-12 items-center gap-3 border border-white/25 px-6 py-3 text-xs font-bold tracking-[0.2em] text-white uppercase transition-colors duration-300 hover:border-accent hover:text-accent-ink"
                    >
                      <span>Explore {program.title}</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                      />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
