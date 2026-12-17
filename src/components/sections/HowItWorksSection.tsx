import { Inbox, MessageSquare, CalendarCheck, LineChart } from "lucide-react";
import ImageSlot from "../ImageSlot";
import { MEDIA_SLOTS } from "../../config/media";
import { SectionPill } from "../SectionUI";

const steps = [
  {
    step: "01",
    title: "Capture Patient Enquiries",
    description:
      "Bring enquiries from your marketing and communication channels into your CRM.",
    media: MEDIA_SLOTS.how01,
    icon: Inbox,
  },
  {
    step: "02",
    title: "Engage & Follow Up",
    description: "Manage patient conversations and automate reminders.",
    media: MEDIA_SLOTS.how02,
    icon: MessageSquare,
  },
  {
    step: "03",
    title: "Manage Appointments",
    description: "Organise bookings and patient follow-up activities.",
    media: MEDIA_SLOTS.how03,
    icon: CalendarCheck,
  },
  {
    step: "04",
    title: "Monitor Performance",
    description: "Track lead progress, follow-ups and campaign conversions.",
    media: MEDIA_SLOTS.how04,
    icon: LineChart,
  },
];

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="bg-[#FBFBFB] py-16 sm:py-20 lg:py-24 text-[#171717] border-t border-neutral-200/70"
    >
      <div className="mx-auto max-w-[1247px] px-4 sm:px-6 md:px-8 xl:px-0">
        <div className="max-w-3xl">
          <SectionPill theme="light">How It Works</SectionPill>
          <h2 className="mt-4 font-space-grotesk text-[28px] font-bold leading-[1.18] tracking-[-0.025em] text-[#121212] sm:text-[36px] lg:text-[42px]">
            From First Enquiry to Confirmed Appointment
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ step, title, description, media, icon: Icon }) => (
            <article
              key={step}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-neutral-200/80 bg-white shadow-[0_2px_10px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-[#FF6E28]/40 hover:shadow-[0_14px_28px_rgba(255,110,40,0.12)]"
            >
              <div className="p-3 pb-0">
                <ImageSlot
                  src={media.src}
                  alt={media.alt}
                  label={media.label}
                  theme="light"
                  aspectClass="aspect-[3/2]"
                  fit="contain"
                  className="border-neutral-100 bg-white"
                  icon={<Icon className="h-5 w-5" />}
                />
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center rounded-full border border-[#FFD3BE] bg-[#FFF3EE] px-2.5 py-0.5 font-mono text-xs font-bold text-[#FF6E28]">
                    STEP {step}
                  </span>
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#121212] text-[#FF6E28]">
                    <Icon className="h-4 w-4" />
                  </div>
                </div>

                <h3 className="mt-4 font-space-grotesk text-[18px] font-bold text-[#121212]">
                  {title}
                </h3>
                <p className="mt-2 font-sora text-[13.5px] leading-relaxed text-[#5E5E5E]">
                  {description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
