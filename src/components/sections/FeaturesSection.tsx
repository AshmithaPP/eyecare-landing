import {
  BellRing,
  Bot,
  CalendarCheck,
  ClipboardPlus,
  LayoutGrid,
  Megaphone,
  Stethoscope,
  UserCheck,
  Workflow,
} from "lucide-react";
import ImageSlot from "../ImageSlot";
import { MEDIA_SLOTS } from "../../config/media";
import { SectionPill } from "../SectionUI";

const features = [
  {
    title: "Front Desk Management",
    description: "Organise enquiries, patient details and communication in one place.",
    icon: UserCheck,
  },
  {
    title: "Doctor Management",
    description: "Simplify doctor-related coordination and appointment management.",
    icon: Stethoscope,
  },
  {
    title: "Appointment Management",
    description: "Manage bookings, scheduling and appointment reminders.",
    icon: CalendarCheck,
  },
  {
    title: "Campaign Management",
    description: "Organise social media and email campaigns and monitor performance.",
    icon: Megaphone,
  },
  {
    title: "Pre & Post-Surgery Follow-Up",
    description: "Keep patient follow-ups organised throughout the care journey.",
    icon: ClipboardPlus,
  },
  {
    title: "AI Assistant",
    description: "Support patient engagement and streamline repetitive workflows.",
    icon: Bot,
  },
  {
    title: "Automated Reminders",
    description: "Help patients stay informed about appointments and follow-ups.",
    icon: BellRing,
  },
  {
    title: "Surgery Pipeline Management",
    description: "Organise patient progress and follow-up activities.",
    icon: Workflow,
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="bg-[#FBFBFB] py-16 sm:py-20 lg:py-24 text-[#171717]">
      <div className="mx-auto max-w-[1247px] px-4 sm:px-6 md:px-8 xl:px-0">
        <div className="max-w-3xl">
          <SectionPill theme="light">Key Features</SectionPill>
          <h2 className="mt-4 font-space-grotesk text-[28px] font-bold leading-[1.18] tracking-[-0.025em] text-[#121212] sm:text-[36px] lg:text-[42px]">
            Everything Your Hospital Needs to Manage Patient Relationships
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
          {/* Left Unified Section 4 Diagram */}
          <div className="rounded-[22px] border border-[#FFD3BE] bg-white p-3 sm:p-4 shadow-[0_14px_40px_rgba(255,110,40,0.08)]">
            <ImageSlot
              src={MEDIA_SLOTS.featuresOverview.src}
              alt={MEDIA_SLOTS.featuresOverview.alt}
              label={MEDIA_SLOTS.featuresOverview.label}
              theme="light"
              aspectClass="aspect-[1199/1312]"
              fit="contain"
              className="border-0 bg-white"
              icon={<LayoutGrid className="h-5 w-5" />}
            />
          </div>

          {/* Right 8 Feature Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.title}
                  className="group flex flex-col justify-between rounded-2xl border border-neutral-200/80 bg-white p-5 shadow-[0_2px_10px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#FF6E28]/35 hover:shadow-[0_14px_28px_rgba(255,110,40,0.12)]"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white shadow-[0_4px_12px_rgba(255,110,40,0.28)]"
                      style={{
                        background: "linear-gradient(135deg, #FF6E28 0%, #994218 100%)",
                      }}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="font-space-grotesk text-[16px] font-bold leading-snug text-[#121212]">
                      {feature.title}
                    </h3>
                  </div>
                  <p className="mt-3 font-sora text-[13.5px] leading-relaxed text-[#5E5E5E]">
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
