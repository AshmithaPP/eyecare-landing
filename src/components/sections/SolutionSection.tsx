import { Bot, CheckCircle2 } from "lucide-react";
import ImageSlot from "../ImageSlot";
import { MEDIA_SLOTS } from "../../config/media";
import { PrimaryCta, SectionPill } from "../SectionUI";

export default function SolutionSection() {
  return (
    <section
      id="solution"
      className="relative overflow-hidden bg-[#121212] py-16 sm:py-20 lg:py-24 text-white"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(242,102,27,0.16),transparent_45%)]" />
      <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-25" />

      <div className="relative z-10 mx-auto max-w-[1247px] px-4 sm:px-6 md:px-8 xl:px-0">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Left Image Slot */}
          <div className="order-2 lg:order-1">
            <div className="rounded-[22px] bg-gradient-to-br from-[#FF6E28]/50 via-[#FF6E28]/15 to-white/10 p-[1.5px] shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
              <div className="rounded-[20.5px] bg-white p-2.5 sm:p-4">
                <ImageSlot
                  src={MEDIA_SLOTS.solution.src}
                  alt={MEDIA_SLOTS.solution.alt}
                  label={MEDIA_SLOTS.solution.label}
                  theme="light"
                  aspectClass="aspect-[3/2]"
                  fit="contain"
                  className="border-0 bg-white"
                  icon={<Bot className="h-5 w-5" />}
                />
              </div>
            </div>
          </div>

          {/* Right Copy */}
          <div className="order-1 lg:order-2">
            <SectionPill theme="dark">Our Solution</SectionPill>

            <h2 className="mt-4 font-space-grotesk text-[28px] font-bold leading-[1.15] tracking-[-0.025em] text-white sm:text-[38px] lg:text-[44px]">
              Meet Your Hospital&apos;s Next{" "}
              <span className="text-[#FF6E28]">Digital Employee.</span>
            </h2>

            <div className="mt-5 space-y-4 font-sora text-[15px] sm:text-[16px] leading-[1.7] text-neutral-300">
              <p>
                Insight CareConnect is an AI-powered hospital CRM designed to simplify patient enquiry management, automate communication and improve appointment conversions.
              </p>
              <p>
                From the first patient enquiry to appointment booking and post-surgery follow-up, manage the entire patient journey from one centralised platform.
              </p>
            </div>

            <div className="mt-6 flex items-center gap-3 rounded-xl border border-[#FF6E28]/30 bg-[#1A1A1A] px-4 py-3.5">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-[#FF6E28]" />
              <p className="font-space-grotesk text-[15px] sm:text-[16px] font-semibold text-white">
                One platform. Smarter communication. Better patient engagement.
              </p>
            </div>

            <div className="mt-8">
              <PrimaryCta href="#demo-form">Get a Free Product Demo</PrimaryCta>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
