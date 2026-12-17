import { BarChart3, CalendarCheck2, HeartHandshake, Sparkles, Zap } from "lucide-react";
import ImageSlot from "../ImageSlot";
import { MEDIA_SLOTS } from "../../config/media";
import { SectionPill } from "../SectionUI";

const benefits = [
  {
    title: "Faster Responses",
    description: "Reduce delays in patient communication.",
    icon: Zap,
  },
  {
    title: "Better Appointment Management",
    description: "Keep bookings and reminders organised.",
    icon: CalendarCheck2,
  },
  {
    title: "Improved Patient Experience",
    description: "Make patient interactions more consistent.",
    icon: HeartHandshake,
  },
  {
    title: "Measurable Marketing Performance",
    description: "Understand lead progress and conversions.",
    icon: BarChart3,
  },
];

export default function BenefitsSection() {
  return (
    <section id="benefits" className="bg-white py-16 sm:py-20 lg:py-24 text-[#171717]">
      <div className="mx-auto max-w-[1247px] px-4 sm:px-6 md:px-8 xl:px-0">
        <div className="max-w-3xl">
          <SectionPill theme="light">Benefits</SectionPill>
          <h2 className="mt-4 font-space-grotesk text-[28px] font-bold leading-[1.18] tracking-[-0.025em] text-[#121212] sm:text-[36px] lg:text-[42px]">
            Transform the Way Your Hospital Manages Patient Relationships
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          {/* Left Section 7 Visual */}
          <div className="rounded-[22px] border border-[#FFD3BE] bg-white p-2.5 sm:p-4 shadow-[0_14px_40px_rgba(255,110,40,0.08)]">
            <ImageSlot
              src={MEDIA_SLOTS.benefitsOverview.src}
              alt={MEDIA_SLOTS.benefitsOverview.alt}
              label={MEDIA_SLOTS.benefitsOverview.label}
              theme="light"
              aspectClass="aspect-[3/2]"
              fit="contain"
              className="border-0 bg-white"
              icon={<Sparkles className="h-5 w-5" />}
            />
          </div>

          {/* Right 4 Benefit Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {benefits.map(({ title, description, icon: Icon }) => (
              <article
                key={title}
                className="group flex flex-col justify-between rounded-2xl border border-neutral-200/80 bg-[#FBFBFB] p-6 shadow-[0_2px_10px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-[#FF6E28]/40 hover:bg-white hover:shadow-[0_14px_28px_rgba(255,110,40,0.12)]"
              >
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-[0_6px_16px_rgba(255,110,40,0.28)]"
                  style={{
                    background: "linear-gradient(135deg, #FF6E28 0%, #994218 100%)",
                  }}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <div className="mt-5">
                  <h3 className="font-space-grotesk text-[18px] font-bold text-[#121212]">
                    {title}
                  </h3>
                  <p className="mt-2 font-sora text-[14px] leading-relaxed text-[#5E5E5E]">
                    {description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
