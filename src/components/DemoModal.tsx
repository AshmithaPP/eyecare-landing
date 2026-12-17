import { useEffect } from "react";
import { X } from "lucide-react";
import DemoFormCard from "./DemoFormCard";
import { useDemoModal } from "../context/DemoModalContext";

export default function DemoModal() {
  const { isOpen, closeModal } = useDemoModal();

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeModal]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Book Your Free Demo"
      onClick={closeModal}
    >
      <div
        className="relative w-full max-w-[560px] max-h-[92vh] overflow-y-auto rounded-[22px]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={closeModal}
          aria-label="Close popup form"
          className="absolute right-4 top-4 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-[#FFD3BE] bg-white text-neutral-600 shadow-xs transition hover:border-[#FF6E28] hover:bg-[#FFF3EE] hover:text-[#FF6E28] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <DemoFormCard
          idPrefix="popup"
          title="Book Your Free Demo"
          subtitle="Tell us about your hospital and see how Insight CareConnect turns enquiries into appointments."
          buttonLabel="Book My Free Demo"
        />
      </div>
    </div>
  );
}
