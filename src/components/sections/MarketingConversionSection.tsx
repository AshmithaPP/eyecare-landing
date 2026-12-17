import { Check, TrendingUp } from "lucide-react";
import ImageSlot from "../ImageSlot";
import { MEDIA_SLOTS } from "../../config/media";
import { PrimaryCta, SectionPill } from "../SectionUI";

const marketingCapabilities = [
  "Capture and organise patient enquiries.",
  "Track every lead from different campaigns.",
  "Monitor follow-up activities.",
  "Identify pending patient enquiries.",
  "Track appointment conversions.",
  "Measure campaign performance.",
];

export default function MarketingConversionSection() {
  return (
    <section
      id="marketing"
      className="relative overflow-hidden bg-[#121212] py-16 sm:py-20 lg:py-24 text-white"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(242,102,27,0.18),transparent_42%)]" />
      <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-25" />

      <div className="relative z-10 mx-auto max-w-[1247px] px-4 sm:px-6 md:px-8 xl:px-0">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Left Image Slot */}
          <div className="order-2 lg:order-1">
            <div className="rounded-[22px] bg-gradient-to-br from-[#FF6E28]/50 via-[#FF6E28]/15 to-white/10 p-[1.5px] shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
              <div className="rounded-[20.5px] bg-white p-2.5 sm:p-4">
                <ImageSlot
                  src={MEDIA_SLOTS.marketingFunnel.src}
                  alt={MEDIA_SLOTS.marketingFunnel.alt}
                  label={MEDIA_SLOTS.marketingFunnel.label}
                  theme="light"
                  aspectClass="aspect-[3/2]"
                  fit="contain"
                  className="border-0 bg-white"
                  icon={<TrendingUp className="h-5 w-5" />}
                />
              </div>
            </div>
          </div>

          {/* Right Copy */}
          <div className="order-1 lg:order-2">
            <SectionPill theme="dark">Marketing &amp; Lead Management</SectionPill>

            <h2 className="mt-4 font-space-grotesk text-[28px] font-bold leading-[1.16] tracking-[-0.025em] text-white sm:text-[36px] lg:text-[42px]">
              Your Ads Are Working. Are Your Patient Enquiries{" "}
              <span className="text-[#FF6E28]">Converting?</span>
            </h2>

            <p className="mt-4 font-sora text-[15px] sm:text-[16px] leading-relaxed text-neutral-300">
              You invest in Google Ads, Facebook Ads and Instagram campaigns to generate patient enquiries.
            </p>
            <p className="mt-2 font-sora text-[15px] sm:text-[16px] font-medium text-white">
              But what happens after a patient clicks your advertisement?
            </p>

            <p className="mt-6 font-space-grotesk text-xs font-bold uppercase tracking-[0.14em] text-[#FF6E28]">
              Insight CareConnect helps you:
            </p>

            <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {marketingCapabilities.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-[#2A2A2A] bg-[#1A1A1A]/85 px-3.5 py-2.5 text-[13.5px] text-neutral-200"
                >
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#FF6E28]/20 text-[#FF6E28]">
                    <Check className="h-2.5 w-2.5" strokeWidth={3} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-6 font-space-grotesk text-[16px] font-semibold text-[#FFE4D2]">
              Don&apos;t just generate leads. Manage them towards appointments.
            </p>

            <div className="mt-7">
              <PrimaryCta href="#demo-form">
                Find the Gaps in Your Marketing Funnel
              </PrimaryCta>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
