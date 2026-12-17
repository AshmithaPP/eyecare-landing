import { Sparkles } from "lucide-react";
import ImageSlot from "../ImageSlot";
import { MEDIA_SLOTS } from "../../config/media";
import { BrochureButton, PrimaryCta, SectionPill } from "../SectionUI";

export default function FinalConversionSection() {
  return (
    <section className="relative overflow-hidden bg-[#121212] py-16 sm:py-20 lg:py-24 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(242,102,27,0.22),transparent_45%),radial-gradient(circle_at_15%_80%,rgba(242,102,27,0.12),transparent_40%)]" />
      <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-30" />

      <div className="relative z-10 mx-auto max-w-[1247px] px-4 sm:px-6 md:px-8 xl:px-0">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          {/* Left Copy */}
          <div>
            <SectionPill theme="dark" icon={<Sparkles className="h-3.5 w-3.5" />}>
              Insight CareConnect
            </SectionPill>

            <h2 className="mt-4 font-space-grotesk text-[30px] font-bold leading-[1.14] tracking-[-0.025em] text-white sm:text-[40px] lg:text-[46px]">
              Make 2027 Your Hospital&apos;s{" "}
              <span className="text-[#FF6E28]">AI Upgrade.</span>
            </h2>

            <p className="mt-4 font-sora text-[15px] sm:text-[17px] leading-relaxed text-neutral-300">
              Stop managing patient enquiries manually. Start building a smarter, more connected hospital with Insight CareConnect.
            </p>

            <p className="mt-3 font-space-grotesk text-[16px] sm:text-[18px] font-semibold text-[#FFE4D2]">
              Book your free personalised demo today.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <PrimaryCta href="#demo-form">
                Let&apos;s Talk About Your Hospital&apos;s Growth
              </PrimaryCta>
              <BrochureButton label="Download Brochure" variant="dark" />
            </div>
          </div>

          {/* Right Image Slot */}
          <div>
            <div className="rounded-[22px] bg-gradient-to-br from-[#FF6E28]/55 via-[#FF6E28]/15 to-white/10 p-[1.5px] shadow-[0_24px_70px_rgba(0,0,0,0.45)]">
              <div className="rounded-[20.5px] bg-[#141414] p-2.5 sm:p-3">
                <ImageSlot
                  src={MEDIA_SLOTS.finalUpgrade.src}
                  alt={MEDIA_SLOTS.finalUpgrade.alt}
                  label={MEDIA_SLOTS.finalUpgrade.label}
                  theme="dark"
                  aspectClass="aspect-[16/9]"
                  fit="contain"
                  className="border-0 bg-[#141414]"
                  icon={<Sparkles className="h-5 w-5" />}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-16 navbar-dashed-border" />
    </section>
  );
}
