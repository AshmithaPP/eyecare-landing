import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  HelpCircle,
  Lock,
  Mail,
  Phone,
  User,
  UserCog,
} from "lucide-react";

const DESIGNATION_OPTIONS = [
  "Hospital Owner / Director",
  "Medical Director",
  "Hospital Administrator",
  "Operations Manager",
  "Marketing Head",
  "Front Desk / CRM Manager",
  "Other",
];

const CHALLENGE_OPTIONS = [
  "Patient enquiry management",
  "Missed calls & WhatsApp follow-ups",
  "Manual follow-up processes",
  "Missed appointment opportunities",
  "Marketing leads not converting",
  "No centralised patient management",
];

interface DemoFormCardProps {
  idPrefix?: string;
  title?: string;
  subtitle?: string;
  buttonLabel?: string;
}

export default function DemoFormCard({
  idPrefix = "lead",
  title = "Book Your Free Demo",
  subtitle = "Complete the form below to schedule your Insight CareConnect demo.",
  buttonLabel = "Book My Free Demo",
}: DemoFormCardProps) {
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    fullName: "",
    mobile: "",
    workEmail: "",
    hospitalName: "",
    designation: "Hospital Owner / Director",
    challenge: "Patient enquiry management",
  });

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="rounded-[22px] bg-gradient-to-br from-[#FF6E28]/60 via-[#FF6E28]/20 to-white/10 p-[1.5px] shadow-[0_24px_70px_rgba(0,0,0,0.45),0_0_40px_rgba(255,110,40,0.16)]">
      <div className="rounded-[20.5px] bg-white p-6 sm:p-8 text-[#171717]">
        {submitted ? (
          <div className="flex flex-col items-center py-8 text-center">
            <div
              className="flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-[0_10px_25px_rgba(255,110,40,0.35)]"
              style={{
                background: "linear-gradient(135deg, #FF6E28 0%, #994218 100%)",
              }}
            >
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <span className="mt-4 inline-flex items-center rounded-full border border-[#FFD3BE] bg-[#FFF3EE] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#FF6E28]">
              Demo Request Recorded
            </span>
            <h3 className="mt-3 font-space-grotesk text-2xl font-bold text-[#121212]">
              Thank You, {formState.fullName || "Partner"}!
            </h3>
            <p className="mt-2 max-w-md font-sora text-sm leading-relaxed text-[#5E5E5E]">
              We&apos;ve captured your demo request for{" "}
              <span className="font-semibold text-[#121212]">
                {formState.hospitalName || "your hospital"}
              </span>
              . Our Insight CareConnect specialist will contact you shortly.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setFormState({
                  fullName: "",
                  mobile: "",
                  workEmail: "",
                  hospitalName: "",
                  designation: "Hospital Owner / Director",
                  challenge: "Patient enquiry management",
                });
              }}
              className="mt-6 text-xs font-semibold text-[#5E5E5E] underline underline-offset-4 hover:text-[#121212] cursor-pointer"
            >
              Submit another demo request
            </button>
          </div>
        ) : (
          <>
            <div className="mb-6 pr-8">
              <h3 className="font-space-grotesk text-xl sm:text-2xl font-bold text-[#121212]">
                {title}
              </h3>
              <p className="mt-1 font-sora text-xs sm:text-sm text-[#5E5E5E]">
                {subtitle}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {/* Full Name * */}
                <div>
                  <label
                    htmlFor={`${idPrefix}-fullName`}
                    className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-neutral-600"
                  >
                    Full Name *
                  </label>
                  <div className="group flex items-center rounded-[10px] border border-neutral-200 bg-[#FAFAFA] transition-all focus-within:border-[#FF6E28] focus-within:bg-white focus-within:ring-3 focus-within:ring-[#FF6E28]/15">
                    <User className="ml-3 h-4 w-4 shrink-0 text-neutral-400 group-focus-within:text-[#FF6E28]" />
                    <input
                      id={`${idPrefix}-fullName`}
                      name="fullName"
                      type="text"
                      required
                      placeholder="Dr. / Mr. / Ms. Full Name"
                      value={formState.fullName}
                      onChange={(e) =>
                        setFormState((s) => ({
                          ...s,
                          fullName: e.target.value,
                        }))
                      }
                      className="w-full bg-transparent px-3 py-2.5 text-[13.5px] font-medium text-neutral-900 placeholder:font-normal placeholder:text-neutral-400 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Mobile Number * */}
                <div>
                  <label
                    htmlFor={`${idPrefix}-mobile`}
                    className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-neutral-600"
                  >
                    Mobile Number *
                  </label>
                  <div className="group flex items-center rounded-[10px] border border-neutral-200 bg-[#FAFAFA] transition-all focus-within:border-[#FF6E28] focus-within:bg-white focus-within:ring-3 focus-within:ring-[#FF6E28]/15">
                    <Phone className="ml-3 h-4 w-4 shrink-0 text-neutral-400 group-focus-within:text-[#FF6E28]" />
                    <input
                      id={`${idPrefix}-mobile`}
                      name="mobile"
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={formState.mobile}
                      onChange={(e) =>
                        setFormState((s) => ({
                          ...s,
                          mobile: e.target.value,
                        }))
                      }
                      className="w-full bg-transparent px-3 py-2.5 text-[13.5px] font-medium text-neutral-900 placeholder:font-normal placeholder:text-neutral-400 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {/* Work Email * */}
                <div>
                  <label
                    htmlFor={`${idPrefix}-workEmail`}
                    className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-neutral-600"
                  >
                    Work Email *
                  </label>
                  <div className="group flex items-center rounded-[10px] border border-neutral-200 bg-[#FAFAFA] transition-all focus-within:border-[#FF6E28] focus-within:bg-white focus-within:ring-3 focus-within:ring-[#FF6E28]/15">
                    <Mail className="ml-3 h-4 w-4 shrink-0 text-neutral-400 group-focus-within:text-[#FF6E28]" />
                    <input
                      id={`${idPrefix}-workEmail`}
                      name="workEmail"
                      type="email"
                      required
                      placeholder="name@hospital.com"
                      value={formState.workEmail}
                      onChange={(e) =>
                        setFormState((s) => ({
                          ...s,
                          workEmail: e.target.value,
                        }))
                      }
                      className="w-full bg-transparent px-3 py-2.5 text-[13.5px] font-medium text-neutral-900 placeholder:font-normal placeholder:text-neutral-400 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Hospital / Organisation Name * */}
                <div>
                  <label
                    htmlFor={`${idPrefix}-hospitalName`}
                    className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-neutral-600"
                  >
                    Hospital / Organisation Name *
                  </label>
                  <div className="group flex items-center rounded-[10px] border border-neutral-200 bg-[#FAFAFA] transition-all focus-within:border-[#FF6E28] focus-within:bg-white focus-within:ring-3 focus-within:ring-[#FF6E28]/15">
                    <Building2 className="ml-3 h-4 w-4 shrink-0 text-neutral-400 group-focus-within:text-[#FF6E28]" />
                    <input
                      id={`${idPrefix}-hospitalName`}
                      name="hospitalName"
                      type="text"
                      required
                      placeholder="Your Hospital Name"
                      value={formState.hospitalName}
                      onChange={(e) =>
                        setFormState((s) => ({
                          ...s,
                          hospitalName: e.target.value,
                        }))
                      }
                      className="w-full bg-transparent px-3 py-2.5 text-[13.5px] font-medium text-neutral-900 placeholder:font-normal placeholder:text-neutral-400 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {/* Your Designation */}
                <div>
                  <label
                    htmlFor={`${idPrefix}-designation`}
                    className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-neutral-600"
                  >
                    Your Designation
                  </label>
                  <div className="group relative flex items-center rounded-[10px] border border-neutral-200 bg-[#FAFAFA] transition-all focus-within:border-[#FF6E28] focus-within:bg-white focus-within:ring-3 focus-within:ring-[#FF6E28]/15">
                    <UserCog className="ml-3 h-4 w-4 shrink-0 text-neutral-400 group-focus-within:text-[#FF6E28]" />
                    <select
                      id={`${idPrefix}-designation`}
                      name="designation"
                      value={formState.designation}
                      onChange={(e) =>
                        setFormState((s) => ({
                          ...s,
                          designation: e.target.value,
                        }))
                      }
                      className="w-full appearance-none bg-transparent px-3 py-2.5 pr-9 text-[13.5px] font-medium text-neutral-900 focus:outline-none cursor-pointer"
                    >
                      {DESIGNATION_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-3 h-4 w-4 text-neutral-400" />
                  </div>
                </div>

                {/* What is your biggest challenge? */}
                <div>
                  <label
                    htmlFor={`${idPrefix}-challenge`}
                    className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-neutral-600"
                  >
                    What is your biggest challenge?
                  </label>
                  <div className="group relative flex items-center rounded-[10px] border border-neutral-200 bg-[#FAFAFA] transition-all focus-within:border-[#FF6E28] focus-within:bg-white focus-within:ring-3 focus-within:ring-[#FF6E28]/15">
                    <HelpCircle className="ml-3 h-4 w-4 shrink-0 text-neutral-400 group-focus-within:text-[#FF6E28]" />
                    <select
                      id={`${idPrefix}-challenge`}
                      name="challenge"
                      value={formState.challenge}
                      onChange={(e) =>
                        setFormState((s) => ({
                          ...s,
                          challenge: e.target.value,
                        }))
                      }
                      className="w-full appearance-none bg-transparent px-3 py-2.5 pr-9 text-[13.5px] font-medium text-neutral-900 focus:outline-none cursor-pointer"
                    >
                      {CHALLENGE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-3 h-4 w-4 text-neutral-400" />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="group/btn relative mt-2 inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-[8px] px-6 py-3.5 font-space-grotesk text-sm sm:text-base font-bold text-white shadow-[0_10px_25px_rgba(245,104,37,0.28)] transition hover:opacity-95 active:scale-[0.99] cursor-pointer"
                style={{
                  background: "linear-gradient(90deg, #F56825 0%, #994218 100%)",
                }}
              >
                <span className="btn-shimmer-span" />
                <span className="relative z-10 inline-flex items-center gap-2">
                  {buttonLabel}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                </span>
              </button>

              <div className="space-y-1.5 pt-2 text-center sm:text-left">
                <p className="flex items-center justify-center sm:justify-start gap-1.5 font-sora text-[11.5px] text-[#5E5E5E]">
                  <Lock className="h-3.5 w-3.5 shrink-0 text-[#FF6E28]" />
                  Your information will be used to contact you regarding Insight CareConnect.
                </p>
                <p className="rounded-lg border border-[#FFD3BE] bg-[#FFF3EE] px-3 py-2 font-sora text-[11px] leading-relaxed text-[#5E5E5E]">
                  Note: This is a demonstration form layout. The final website form must be connected to your CRM, email or lead management system before going live.
                </p>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
