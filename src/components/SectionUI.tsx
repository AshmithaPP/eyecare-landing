import type { ReactNode } from "react";
import { ArrowRight, Download } from "lucide-react";
import { useDemoModal } from "../context/DemoModalContext";

export const BROCHURE_URL =
  "https://drive.google.com/uc?export=download&id=1zEtS5cVKJR3_LIRSNgkROdpPxnV9eMjp";

export function SectionPill({
  children,
  theme = "light",
  icon,
}: {
  children: ReactNode;
  theme?: "light" | "dark";
  icon?: ReactNode;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 font-space-grotesk text-[11px] font-bold uppercase tracking-[0.14em] ${
        theme === "dark"
          ? "border-[#FF6E28]/35 bg-[#FF6E28]/10 text-[#FF6E28]"
          : "border-[#FFD3BE] bg-[#FFF3EE] text-[#FF6E28]"
      }`}
    >
      {icon}
      {children}
    </span>
  );
}

export function PrimaryCta({
  children,
  className = "",
}: {
  href?: string;
  children: ReactNode;
  className?: string;
}) {
  const { openModal } = useDemoModal();

  return (
    <button
      type="button"
      onClick={openModal}
      className={`group/btn relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-[6px] px-5 py-3.5 font-space-grotesk text-sm font-bold text-white transition hover:opacity-95 active:scale-95 cursor-pointer ${className}`}
      style={{
        background: "linear-gradient(90deg, #F56825 0%, #994218 100%)",
      }}
    >
      <span className="btn-shimmer-span" />
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
        <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
      </span>
    </button>
  );
}

export function SecondaryCta({
  children,
  theme = "dark",
  className = "",
}: {
  href?: string;
  children: ReactNode;
  theme?: "dark" | "light";
  className?: string;
}) {
  const { openModal } = useDemoModal();

  return (
    <button
      type="button"
      onClick={openModal}
      className={`inline-flex items-center justify-center gap-2 rounded-[6px] border px-5 py-3.5 font-space-grotesk text-sm font-bold transition active:scale-95 cursor-pointer ${
        theme === "dark"
          ? "border-[#FF6E28]/60 bg-[#1A1A1A] text-white hover:border-[#FF6E28] hover:bg-[#FF6E28]/15"
          : "border-[#FFD3BE] bg-[#FFF3EE] text-[#121212] hover:border-[#FF6E28]"
      } ${className}`}
    >
      {children}
    </button>
  );
}

export function BrochureButton({
  label = "Download Brochure (PDF)",
  variant = "dark",
  className = "",
}: {
  label?: string;
  variant?: "dark" | "light" | "pill";
  className?: string;
}) {
  const styles =
    variant === "pill"
      ? "rounded-full border border-[#FF6E28]/60 bg-[#FF6E28]/10 px-4 py-2 text-xs font-bold text-[#FF6E28] hover:bg-[#FF6E28] hover:text-white"
      : variant === "light"
        ? "rounded-[6px] border border-[#FFD3BE] bg-white px-5 py-3.5 text-sm font-bold text-[#121212] hover:border-[#FF6E28] hover:text-[#FF6E28]"
        : "rounded-[8px] border border-[#FF6E28]/60 bg-[#1A1A1A] px-5 py-3.5 text-sm font-bold text-white hover:border-[#FF6E28] hover:bg-[#FF6E28]/15";

  return (
    <a
      href={BROCHURE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center justify-center gap-2 font-space-grotesk transition active:scale-95 ${styles} ${className}`}
    >
      <Download
        className={`h-4 w-4 shrink-0 ${
          variant === "pill" ? "text-current" : "text-[#FF6E28]"
        }`}
      />
      <span>{label}</span>
    </a>
  );
}
