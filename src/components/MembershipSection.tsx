"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Check, Flame, Sparkles, Ticket } from "lucide-react";
import {
  MEMBERSHIP_PLANS,
  PERSONAL_TRAINING_PLANS,
  SPECIAL_PACKAGES,
} from "@/lib/gym-data";

gsap.registerPlugin(ScrollTrigger);

export default function MembershipSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".plan-item", {
          y: 36,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  const handleSelectEnquiry = (interest: string) => {
    window.dispatchEvent(
      new CustomEvent("guha:select-enquiry", {
        detail: { interest },
      })
    );
    const contact = document.getElementById("contact");
    if (contact) {
      contact.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="memberships"
      ref={sectionRef}
      aria-labelledby="memberships-heading"
      className="scroll-mt-20 border-t border-white/10 bg-[#151515] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-16 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:mb-20 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-tech mb-4 text-xs tracking-[0.28em] text-accent uppercase">
              06 / Membership Packages &amp; Plans
            </p>
            <h2
              id="memberships-heading"
              className="font-display text-[clamp(3rem,6.5vw,6.2rem)] font-extrabold leading-[0.86] tracking-[-0.025em] text-white uppercase"
            >
              INVEST IN
              <span className="block text-accent">YOUR HEALTH.</span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-sm leading-relaxed text-[#A0A0A0] sm:text-base">
              Your membership isn&apos;t just an expense — it&apos;s an
              investment in your health, confidence, and quality of life.
            </p>
            <p className="font-mono-tech mt-3 inline-flex items-center gap-2 border border-accent/50 bg-[#080808] px-3 py-1.5 text-[0.65rem] tracking-[0.16em] text-accent uppercase">
              <Sparkles aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
              <span>
                20% Off Annual Plan · First 100 Members Till Jan 15th, 2027
              </span>
            </p>
          </div>
        </div>

        {/* 1. Standard Membership Packages (4 durations) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {MEMBERSHIP_PLANS.map((plan) => (
            <article
              key={plan.id}
              className={`plan-item group relative flex flex-col justify-between p-7 transition-colors duration-300 sm:p-8 ${
                plan.featured
                  ? "bg-[#080808] ring-1 ring-accent/70"
                  : "bg-[#080808]/85 hover:bg-[#080808]"
              }`}
            >
              {plan.featured && (
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] bg-accent"
                />
              )}

              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-xs tracking-[0.2em] text-accent uppercase">
                    {plan.duration}
                  </span>
                  {plan.badge && (
                    <span className="font-mono-tech bg-accent px-2.5 py-0.5 text-[0.6rem] font-bold tracking-[0.14em] text-accent-ink uppercase">
                      {plan.badge}
                    </span>
                  )}
                </div>

                <h3 className="font-display mt-4 text-4xl font-extrabold tracking-tight text-white uppercase">
                  {plan.tier}
                </h3>

                {/* Price */}
                <div className="mt-6 border-y border-white/10 py-5">
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    {plan.originalPrice && (
                      <del className="font-display text-2xl font-bold text-[#A0A0A0]">
                        {plan.originalPrice}
                      </del>
                    )}
                    <p className="font-display text-4xl font-extrabold tracking-tight text-white">
                      {plan.price}
                    </p>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A0A0A0]">
                    {plan.billingNote}
                  </p>
                </div>

                {/* Benefits */}
                <ul className="mt-6 space-y-3.5">
                  {plan.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#D4D4D4]"
                    >
                      <Check
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-9 pt-2">
                <button
                  type="button"
                  onClick={() => handleSelectEnquiry(`Membership: ${plan.tier}`)}
                  data-magnetic="true"
                  className={`group/cta inline-flex min-h-12 w-full items-center justify-between px-6 py-3.5 text-xs font-bold tracking-[0.2em] uppercase transition-all duration-300 ${
                    plan.featured
                      ? "bg-accent text-accent-ink hover:bg-white"
                      : "btn-wipe border border-white/25 text-white hover:border-accent hover:text-accent-ink"
                  }`}
                >
                  <span>Join Now</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                  />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* 2. Personal Training Tiers */}
        <div className="mt-20 border-t border-white/10 pt-16">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-tech mb-2 text-xs tracking-[0.24em] text-accent uppercase">
                1-on-1 Coaching · Expert Trainer Support
              </p>
              <h3 className="font-display text-4xl font-extrabold tracking-tight text-white uppercase sm:text-5xl">
                PERSONAL <span className="text-accent">TRAINING</span>
              </h3>
            </div>
            <p className="max-w-md text-sm text-[#A0A0A0]">
              Guided technique, structured workout progression, and weekly
              accountability tailored to your schedule and fitness goals.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {PERSONAL_TRAINING_PLANS.map((pt) => (
              <article
                key={pt.id}
                className="plan-item flex flex-col justify-between border border-white/10 bg-[#080808] p-7 transition-colors duration-300 hover:border-accent/60 sm:p-8"
              >
                <div>
                  <p className="font-mono-tech text-xs tracking-[0.2em] text-accent uppercase">
                    {pt.period}
                  </p>
                  <h4 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-white uppercase">
                    {pt.sessions}
                  </h4>
                  <p className="font-display mt-4 border-y border-white/10 py-4 text-4xl font-extrabold tracking-tight text-white">
                    {pt.price}
                    <span className="ml-2 font-sans text-xs font-normal tracking-wider text-[#A0A0A0] uppercase">
                      / month
                    </span>
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#A0A0A0]">
                    {pt.description}
                  </p>
                </div>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() =>
                      handleSelectEnquiry(`Personal Training: ${pt.sessions}`)
                    }
                    className="btn-wipe group/pt inline-flex min-h-12 w-full items-center justify-between border border-white/25 px-6 py-3 text-xs font-bold tracking-[0.2em] text-white uppercase transition-colors duration-300 hover:border-accent hover:text-accent-ink"
                  >
                    <span>Book Personal Training</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-300 group-hover/pt:translate-x-0.5 group-hover/pt:-translate-y-0.5"
                    />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* 3. Transformation Package & Day Pass */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {SPECIAL_PACKAGES.map((pkg) => {
            const isTransformation = pkg.id === "transformation";
            return (
              <article
                key={pkg.id}
                className={`plan-item flex flex-col justify-between p-7 sm:p-9 ${
                  isTransformation
                    ? "border border-accent/60 bg-[#080808]"
                    : "border border-white/15 bg-[#080808]/90"
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono-tech inline-flex items-center gap-2 text-xs tracking-[0.2em] text-accent uppercase">
                      {isTransformation ? (
                        <Flame aria-hidden="true" className="h-4 w-4" />
                      ) : (
                        <Ticket aria-hidden="true" className="h-4 w-4" />
                      )}
                      {pkg.badge}
                    </span>
                    <span className="font-mono-tech border border-white/15 bg-[#151515] px-3 py-1 text-[0.65rem] tracking-[0.18em] text-white uppercase">
                      {pkg.duration}
                    </span>
                  </div>

                  <div className="mt-5 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end">
                    <h3 className="font-display text-3xl font-extrabold tracking-tight text-white uppercase sm:text-4xl">
                      {pkg.title}
                    </h3>
                    <p className="font-display text-4xl font-extrabold tracking-tight text-accent sm:text-5xl">
                      {pkg.price}
                    </p>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-[#D4D4D4] sm:text-base">
                    {pkg.description}
                  </p>

                  <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {pkg.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#D4D4D4]"
                      >
                        <Check
                          aria-hidden="true"
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => handleSelectEnquiry(pkg.title)}
                    className={`group/sp inline-flex min-h-12 w-full items-center justify-between px-6 py-3.5 text-xs font-bold tracking-[0.2em] uppercase transition-all duration-300 ${
                      isTransformation
                        ? "bg-accent text-accent-ink hover:bg-white"
                        : "btn-wipe border border-white/25 text-white hover:border-accent hover:text-accent-ink"
                    }`}
                  >
                    <span>
                      {isTransformation
                        ? "Start 3-Month Transformation"
                        : "Get Day Pass"}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-300 group-hover/sp:translate-x-0.5 group-hover/sp:-translate-y-0.5"
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
