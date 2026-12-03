"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Check } from "lucide-react";
import { MEMBERSHIP_PLANS } from "@/lib/gym-data";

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

  const handleSelectPlan = (tier: string) => {
    window.dispatchEvent(
      new CustomEvent("guha:select-enquiry", {
        detail: { interest: `Membership: ${tier}` },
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
            <p className="font-mono-tech mb-4 text-xs tracking-[0.28em] text-[#C5FF00] uppercase">
              06 / Memberships
            </p>
            <h2
              id="memberships-heading"
              className="font-display text-[clamp(3rem,6.5vw,6.2rem)] font-extrabold leading-[0.86] tracking-[-0.025em] text-white uppercase"
            >
              COMMIT TO THE
              <span className="block text-[#C5FF00]">WORK.</span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-sm leading-relaxed text-[#A0A0A0] sm:text-base">
              Flexible membership durations structured around your training
              goals. Visit GUHA FITNESS Talaghattapura or enquire below for current
              rates.
            </p>
            <p className="font-mono-tech mt-2 inline-block border border-white/15 bg-[#080808] px-3 py-1 text-[0.65rem] tracking-[0.18em] text-[#A0A0A0] uppercase">
              Placeholder pricing — actual rates confirmed on enquiry
            </p>
          </div>
        </div>

        {/* Clean Architectural Tier Grid (4 durations, minimal hairline dividers) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {MEMBERSHIP_PLANS.map((plan) => (
            <article
              key={plan.id}
              className={`plan-item group relative flex flex-col justify-between p-7 transition-colors duration-300 sm:p-8 ${
                plan.featured
                  ? "bg-[#080808] ring-1 ring-[#C5FF00]/60"
                  : "bg-[#080808]/85 hover:bg-[#080808]"
              }`}
            >
              {plan.featured && (
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] bg-[#C5FF00]"
                />
              )}

              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-xs tracking-[0.2em] text-[#C5FF00] uppercase">
                    {plan.duration}
                  </span>
                  {plan.featured && (
                    <span className="font-mono-tech bg-[#C5FF00] px-2.5 py-0.5 text-[0.6rem] font-bold tracking-[0.18em] text-[#080808] uppercase">
                      Full Year
                    </span>
                  )}
                </div>

                <h3 className="font-display mt-4 text-4xl font-extrabold tracking-tight text-white uppercase">
                  {plan.tier}
                </h3>

                {/* Price Placeholder */}
                <div className="mt-6 border-y border-white/10 py-5">
                  <p className="font-display text-3xl font-bold tracking-tight text-white">
                    {plan.pricePlaceholder}
                  </p>
                  <p className="mt-1.5 text-xs text-[#A0A0A0]">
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
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#C5FF00]"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-9 pt-2">
                <button
                  type="button"
                  onClick={() => handleSelectPlan(plan.tier)}
                  data-magnetic="true"
                  className={`group/cta inline-flex min-h-12 w-full items-center justify-between px-6 py-3.5 text-xs font-bold tracking-[0.2em] uppercase transition-all duration-300 ${
                    plan.featured
                      ? "bg-[#C5FF00] text-[#080808] hover:bg-white"
                      : "btn-wipe border border-white/25 text-white hover:border-[#C5FF00] hover:text-[#080808]"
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
      </div>
    </section>
  );
}
