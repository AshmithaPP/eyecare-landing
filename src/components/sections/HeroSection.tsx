import { Check, PhoneCall, Sparkles } from "lucide-react";
import ImageSlot from "../ImageSlot";
import { MEDIA_SLOTS } from "../../config/media";
import { BrochureButton, PrimaryCta, SecondaryCta, SectionPill } from "../SectionUI";

const heroHighlights = [
  "AI-Powered Patient Management",
  "Automated Follow-Ups",
  "Smarter Appointment Management",
];

export default function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#121212] text-white pt-6 pb-16 sm:pt-8 sm:pb-20 lg:pb-24"
    >
      {/* Exact InsightCRM ambient glows & dot grid */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(242,102,27,0.22),transparent_42%),radial-gradient(circle_at_12%_85%,rgba(242,102,27,0.12),transparent_36%)]" />
      <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-35" />

      <div className="relative z-10 mx-auto max-w-[1247px] px-4 sm:px-6 md:px-8 xl:px-0">
        {/* Minimal Ad-Landing Brand Strip (No navbar) */}
        <div className="flex items-center justify-between pb-6 border-b border-white/10 mb-8 lg:mb-12">
          <img
            src="/images/logo/insight-careconnect-logo.png"
            alt="Insight CareConnect"
            className="h-[44px] w-auto sm:h-[52px] object-contain"
          />
        </div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
          {/* Left Content */}
          <div>
            <SectionPill theme="dark" icon={<Sparkles className="h-3.5 w-3.5" />}>
              Insight CareConnect
            </SectionPill>

            <h1 className="mt-5 font-space-grotesk text-[32px] font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-[42px] md:text-[50px] lg:text-[56px]">
              Turn Every Patient Enquiry Into an{" "}
              <span className="text-[#FF6E28]">Appointment.</span>
            </h1>

            <p className="mt-5 max-w-xl font-sora text-[15px] sm:text-[17px] font-light leading-[1.65] text-neutral-300">
              Manage every patient enquiry, automate follow-ups and turn more enquiries into confirmed appointments with an AI-powered hospital CRM.
            </p>

            {/* Exact 3 Hero Highlights */}
            <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {heroHighlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 rounded-xl border border-[#2A2A2A] bg-[#1A1A1A]/90 px-3.5 py-2.5 text-[13px] font-medium text-neutral-100"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FF6E28]/20 text-[#FF6E28]">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Primary + Secondary + Brochure CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <PrimaryCta href="#demo-form">Book Your Free Demo</PrimaryCta>
              <SecondaryCta href="#demo-form" theme="dark">
                <PhoneCall className="h-4 w-4 text-[#FF6E28]" />
                Talk to Our Expert
              </SecondaryCta>
              <BrochureButton label="Download Brochure (PDF)" variant="dark" />
            </div>
          </div>

          {/* Right Hero Image Slot */}
          <div className="w-full">
            <div className="rounded-[22px] bg-gradient-to-br from-[#FF6E28]/50 via-[#FF6E28]/15 to-white/10 p-[1.5px] shadow-[0_24px_70px_rgba(0,0,0,0.5),0_0_40px_rgba(255,110,40,0.14)]">
              <div className="rounded-[20.5px] bg-white p-2 sm:p-3">
                <ImageSlot
                  src={MEDIA_SLOTS.hero.src}
                  alt={MEDIA_SLOTS.hero.alt}
                  label={MEDIA_SLOTS.hero.label}
                  theme="light"
                  aspectClass="aspect-[3/2]"
                  fit="contain"
                  className="border-0 bg-white"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Dashed divider */}
      <div className="mt-14 sm:mt-16 navbar-dashed-border" />
    </section>
  );
}
