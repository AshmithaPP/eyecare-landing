import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { useDemoModal } from "../context/DemoModalContext";

interface StickyBottomBarProps {
  heroId?: string;
}

export default function StickyBottomBar({ heroId = "top" }: StickyBottomBarProps) {
  const [pastHero, setPastHero] = useState(false);
  const { openModal } = useDemoModal();

  useEffect(() => {
    const heroEl = document.getElementById(heroId);
    if (!heroEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setPastHero(!entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(heroEl);
    return () => observer.disconnect();
  }, [heroId]);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-[#121212]/95 backdrop-blur-md shadow-[0_-8px_30px_rgba(0,0,0,0.45)] transition-all duration-300 ${
        pastHero
          ? "translate-y-0 opacity-100 pointer-events-auto"
          : "translate-y-0 opacity-100 pointer-events-auto md:translate-y-full md:opacity-0 md:pointer-events-none"
      }`}
    >
      <div className="mx-auto flex max-w-[1247px] items-center justify-between gap-3 px-4 py-3 sm:px-6 md:px-8 xl:px-0">
        <div className="min-w-0">
          <p className="truncate font-space-grotesk text-xs sm:text-sm font-bold text-[#FF6E28]">
            Free Live Demo &bull; Personalized Setup
          </p>
          <p className="truncate font-sora text-[11px] sm:text-xs text-neutral-300">
            Insight CareConnect &bull; AI-Powered Healthcare CRM for Hospitals &amp; Clinics
          </p>
        </div>

        <button
          type="button"
          onClick={openModal}
          className="group/btn relative inline-flex shrink-0 items-center gap-1.5 overflow-hidden rounded-full px-4 py-2.5 sm:px-6 sm:py-2.5 font-space-grotesk text-xs sm:text-sm font-bold text-white shadow-[0_6px_20px_rgba(245,104,37,0.4)] transition hover:opacity-95 active:scale-95 cursor-pointer"
          style={{
            background: "linear-gradient(90deg, #F56825 0%, #994218 100%)",
          }}
        >
          <span className="btn-shimmer-span" />
          <span className="relative z-10 inline-flex items-center gap-1.5 whitespace-nowrap">
            Book Free Demo
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5" />
          </span>
        </button>
      </div>
    </div>
  );
}
