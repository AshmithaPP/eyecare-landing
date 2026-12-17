import {
  Bell,
  CalendarClock,
  Inbox,
  MessageCircle,
  MessageSquare,
  PhoneCall,
} from "lucide-react";
import ImageSlot from "../ImageSlot";
import { MEDIA_SLOTS } from "../../config/media";
import { PrimaryCta, SectionPill } from "../SectionUI";

const engagementChannels = [
  { label: "WhatsApp communication", icon: MessageCircle },
  { label: "Phone call management", icon: PhoneCall },
  { label: "SMS communication", icon: MessageSquare },
  { label: "Appointment reminders", icon: CalendarClock },
  { label: "Automated follow-ups", icon: Bell },
  { label: "Centralised patient conversations", icon: Inbox },
];

export default function PatientEngagementSection() {
  return (
    <section id="engagement" className="bg-white py-16 sm:py-20 lg:py-24 text-[#171717]">
      <div className="mx-auto max-w-[1247px] px-4 sm:px-6 md:px-8 xl:px-0">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Left Copy */}
          <div>
            <SectionPill theme="light">Patient Engagement</SectionPill>

            <h2 className="mt-4 font-space-grotesk text-[28px] font-bold leading-[1.16] tracking-[-0.025em] text-[#121212] sm:text-[36px] lg:text-[42px]">
              Every Missed Message Could Be a{" "}
              <span className="text-[#FF6E28]">Missed Patient.</span>
            </h2>

            <p className="mt-4 font-sora text-[15px] sm:text-[16px] leading-relaxed text-[#5E5E5E]">
              Your patients contact your hospital through different channels. Don&apos;t let important conversations get lost.
            </p>
            <p className="mt-2 font-sora text-[15px] sm:text-[16px] leading-relaxed text-[#5E5E5E]">
              Bring patient communication together and manage enquiries more efficiently.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {engagementChannels.map(({ label, icon: Icon }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 rounded-xl border border-neutral-200/80 bg-[#FBFBFB] px-4 py-3 transition hover:border-[#FF6E28]/40"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#FFD3BE] bg-[#FFF3EE] text-[#FF6E28]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="font-space-grotesk text-[14px] font-semibold text-[#121212]">
                    {label}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-xl border border-[#FFD3BE] bg-[#FFF3EE] px-4 py-3.5">
              <p className="font-sora text-[14px] leading-relaxed text-[#121212]">
                <span className="font-bold text-[#FF6E28]">The result:</span> Faster responses, better appointment coordination and a more connected patient experience.
              </p>
            </div>

            <div className="mt-7">
              <PrimaryCta href="#how-it-works">See How It Works</PrimaryCta>
            </div>
          </div>

          {/* Right Image Slot */}
          <div>
            <div className="rounded-[22px] border border-[#FFD3BE] bg-white p-2.5 sm:p-4 shadow-[0_14px_40px_rgba(255,110,40,0.08)]">
              <ImageSlot
                src={MEDIA_SLOTS.patientEngagement.src}
                alt={MEDIA_SLOTS.patientEngagement.alt}
                label={MEDIA_SLOTS.patientEngagement.label}
                theme="light"
                aspectClass="aspect-[3/2]"
                fit="contain"
                className="border-0 bg-white"
                icon={<MessageCircle className="h-5 w-5" />}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
