import { CheckCircle2, Sparkles } from "lucide-react";
import DemoFormCard from "../DemoFormCard";
import { BrochureButton, SectionPill } from "../SectionUI";

export default function LeadFormSection() {
  return (
    <section
      id="demo-form"
      className="relative overflow-hidden bg-[#121212] pb-24 sm:pb-28 pt-10 sm:pt-14 text-white"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(242,102,27,0.16),transparent_42%),radial-gradient(circle_at_85%_80%,rgba(242,102,27,0.14),transparent_40%)]" />
      <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-25" />

      <div className="relative z-10 mx-auto max-w-[1247px] px-4 sm:px-6 md:px-8 xl:px-0">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
          {/* Left Persuasion Copy */}
          <div className="lg:pt-6">
            <SectionPill theme="dark" icon={<Sparkles className="h-3.5 w-3.5" />}>
              Most Important Conversion Element
            </SectionPill>

            <h2 className="mt-4 font-space-grotesk text-[28px] font-bold leading-[1.15] tracking-[-0.025em] text-white sm:text-[38px] lg:text-[44px]">
              Let&apos;s Make Your Hospital&apos;s Patient Management{" "}
              <span className="text-[#FF6E28]">Smarter.</span>
            </h2>

            <p className="mt-4 font-sora text-[15px] sm:text-[16px] leading-relaxed text-neutral-300">
              Tell us a little about your hospital. Our team will connect with you to understand your requirements and arrange a personalised product demonstration.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {[
                "Personalised walkthrough tailored to your hospital workflows",
                "See WhatsApp, call & ad campaign tracking live in action",
                "Learn how to reduce missed patient enquiries from day one",
              ].map((bullet) => (
                <div
                  key={bullet}
                  className="flex items-center gap-3 rounded-xl border border-[#2A2A2A] bg-[#1A1A1A]/85 px-4 py-3 text-sm text-neutral-200"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FF6E28]/20 text-[#FF6E28]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  </span>
                  <span>{bullet}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <BrochureButton label="Download Brochure (PDF)" variant="pill" />
            </div>
          </div>

          {/* Right Lead Generation Form Card */}
          <div className="w-full">
            <DemoFormCard idPrefix="bottom" />
          </div>
        </div>
      </div>
    </section>
  );
}
