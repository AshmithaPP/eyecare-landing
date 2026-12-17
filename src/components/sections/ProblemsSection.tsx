import {
  PhoneMissed,
  ClipboardList,
  CalendarX2,
  TrendingDown,
  Layers,
} from "lucide-react";
import ImageSlot from "../ImageSlot";
import { MEDIA_SLOTS } from "../../config/media";
import { PrimaryCta, SectionPill } from "../SectionUI";

const problems = [
  {
    number: "01",
    title: "01. Missed Patient Enquiries",
    description:
      "Calls and WhatsApp messages go unanswered during busy hours, resulting in lost appointment opportunities.",
    media: MEDIA_SLOTS.problem01,
    icon: PhoneMissed,
  },
  {
    number: "02",
    title: "02. Manual Follow-Up Processes",
    description:
      "Staff struggle to remember patient enquiries, appointment reminders and pending follow-ups.",
    media: MEDIA_SLOTS.problem02,
    icon: ClipboardList,
  },
  {
    number: "03",
    title: "03. Missed Appointment Opportunities",
    description:
      "Patients enquire but don't complete their bookings because timely communication is missing.",
    media: MEDIA_SLOTS.problem03,
    icon: CalendarX2,
  },
  {
    number: "04",
    title: "04. Marketing Leads Not Converting",
    description:
      "Your Google, Facebook and Instagram campaigns generate enquiries, but you cannot easily track how many become patients.",
    media: MEDIA_SLOTS.problem04,
    icon: TrendingDown,
  },
  {
    number: "05",
    title: "05. No Centralised Patient Management",
    description:
      "Patient conversations, calls, bookings and follow-up information are scattered across different platforms.",
    media: MEDIA_SLOTS.problem05,
    icon: Layers,
  },
];

export default function ProblemsSection() {
  return (
    <section id="problems" className="bg-white py-16 sm:py-20 lg:py-24 text-[#171717]">
      <div className="mx-auto max-w-[1247px] px-4 sm:px-6 md:px-8 xl:px-0">
        {/* Header */}
        <div className="max-w-3xl">
          <SectionPill theme="light">Identify their pain points</SectionPill>
          <h2 className="mt-4 font-space-grotesk text-[28px] font-bold leading-[1.18] tracking-[-0.025em] text-[#121212] sm:text-[36px] lg:text-[42px]">
            Are These Challenges Slowing Down Your Hospital&apos;s Growth?
          </h2>
          <p className="mt-3 font-sora text-[15px] sm:text-[16px] leading-relaxed text-[#5E5E5E]">
            Running a hospital is challenging. But losing potential patients because of poor enquiry management shouldn&apos;t be one of them.
          </p>
        </div>

        {/* 5 Problem Cards Grid - responsive across mobile, tablet, desktop */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {problems.map((problem, index) => {
            const Icon = problem.icon;
            // First 3 cards span 2 cols each (3 across); last 2 cards span 3 cols each (2 across) on lg
            const colSpanClass = index < 3 ? "lg:col-span-2" : "lg:col-span-3";

            return (
              <article
                key={problem.number}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-neutral-200/80 bg-white shadow-[0_2px_12px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#FF6E28]/40 hover:shadow-[0_14px_30px_rgba(255,110,40,0.12)] ${colSpanClass}`}
              >
                <div className="p-3 pb-0">
                  <ImageSlot
                    src={problem.media.src}
                    alt={problem.media.alt}
                    label={problem.media.label}
                    theme="light"
                    aspectClass="aspect-[3/2]"
                    fit="contain"
                    className="border-neutral-100 bg-white"
                    icon={<Icon className="h-5 w-5" />}
                  />
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="font-space-grotesk text-[18px] sm:text-[20px] font-bold leading-snug text-[#121212]">
                    {problem.title}
                  </h3>
                  <p className="mt-2.5 font-sora text-[14px] leading-relaxed text-[#5E5E5E]">
                    {problem.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Transition Callout */}
        <div className="mt-10 sm:mt-12 rounded-2xl border border-[#FFD3BE] bg-[#FFF3EE] p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h3 className="font-space-grotesk text-[22px] sm:text-[26px] font-bold text-[#121212]">
                What if every enquiry had a follow-up?
              </h3>
              <p className="mt-2 font-sora text-[15px] leading-relaxed text-[#5E5E5E]">
                Stop losing opportunities. Start managing your hospital&apos;s patient journey with one intelligent CRM.
              </p>
            </div>
            <div className="shrink-0">
              <PrimaryCta href="#solution">Discover Insight CareConnect</PrimaryCta>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
