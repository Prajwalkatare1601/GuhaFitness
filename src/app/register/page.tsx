import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import RegistrationForm from "@/components/RegistrationForm";
import Footer from "@/components/Footer";
import { BUSINESS_INFO } from "@/lib/gym-data";

export const metadata: Metadata = {
  title: "Member Registration & 1-Day Free Trial | GUHA FITNESS",
  description:
    "Register for a membership or book your 1-day free trial at GUHA FITNESS, Kanakapura Main Road, Bengaluru.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-[#080808] text-white">
      <header className="border-b border-white/10 bg-[#080808]/95 py-4 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link
            href="/"
            className="group inline-flex items-center gap-3 focus-visible:outline-2"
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
                {BUSINESS_INFO.city} · {BUSINESS_INFO.areaSqFt}
              </span>
            </span>
          </Link>

          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 border border-white/20 px-4 py-2 font-mono-tech text-xs tracking-[0.16em] text-white uppercase transition-colors hover:border-accent hover:text-accent"
          >
            <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </Link>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="mb-10 border-b border-white/10 pb-8">
            <p className="font-mono-tech mb-3 text-xs tracking-[0.28em] text-accent uppercase">
              Full Registration · {BUSINESS_INFO.name}
            </p>
            <h1 className="font-display text-[clamp(2.6rem,6vw,4.8rem)] font-extrabold leading-[0.88] tracking-[-0.025em] text-white uppercase">
              MEMBER <span className="text-accent">REGISTRATION</span>
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A0A0A0] sm:text-base">
              Complete your membership enquiry or book your complimentary 1-day
              free trial with full profile, fitness goals, and emergency contact
              details.
            </p>
          </div>

          <RegistrationForm
            defaultExpandedOptional={true}
            eyebrow="Complete Intake Form"
            heading="JOIN OR BOOK YOUR 1-DAY TRIAL"
            subheading="Required fields are marked with *. Optional health, goal, and emergency details help our coaches prepare for your visit."
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
