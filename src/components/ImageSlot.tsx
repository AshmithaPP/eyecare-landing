import { useState, type ReactNode } from "react";
import { ImagePlus } from "lucide-react";

interface ImageSlotProps {
  src: string;
  alt: string;
  label: string;
  theme?: "dark" | "light";
  aspectClass?: string;
  className?: string;
  fit?: "cover" | "contain";
  icon?: ReactNode;
}

/**
 * Renders an uploaded image from `public/images/...`.
 * Until the image file is uploaded, renders a clean, responsive placeholder frame
 * styled in the exact InsightCRM color palette with the target filename hint.
 */
export default function ImageSlot({
  src,
  alt,
  label,
  theme = "dark",
  aspectClass = "aspect-[16/10]",
  className = "",
  fit = "cover",
  icon,
}: ImageSlotProps) {
  const [failed, setFailed] = useState(false);

  const isDark = theme === "dark";
  const filePathHint = src.startsWith("/") ? `public${src}` : src;

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border ${
        isDark
          ? "border-[#2A2A2A] bg-[#141414]"
          : "border-[#FFD3BE]/80 bg-[#FFF3EE]/60"
      } ${aspectClass} ${className}`}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`h-full w-full ${
            fit === "contain"
              ? `object-contain ${isDark ? "bg-transparent" : "bg-white"}`
              : "object-cover object-top"
          }`}
        />
      ) : (
        <div
          className={`relative flex h-full w-full flex-col items-center justify-center p-5 text-center ${
            isDark ? "bg-[#141414] text-white" : "bg-[#FBFBFB] text-[#121212]"
          }`}
        >
          {/* Subtle brand dot grid & glow */}
          <div
            className={`pointer-events-none absolute inset-0 ${
              isDark ? "bg-dot-grid opacity-30" : "bg-dot-grid-orange opacity-20"
            }`}
          />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,110,40,0.14),transparent_65%)]" />

          <div className="relative z-10 flex flex-col items-center gap-2.5 max-w-[260px]">
            <div
              className="flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-[0_6px_18px_rgba(255,110,40,0.28)]"
              style={{
                background: "linear-gradient(135deg, #FF6E28 0%, #994218 100%)",
              }}
            >
              {icon ?? <ImagePlus className="h-5 w-5" />}
            </div>

            <span
              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-sora text-[10px] font-semibold uppercase tracking-wider ${
                isDark
                  ? "border-[#FF6E28]/35 bg-[#FF6E28]/10 text-[#FF6E28]"
                  : "border-[#FFD3BE] bg-[#FFF3EE] text-[#FF6E28]"
              }`}
            >
              Image Ready Slot
            </span>

            <p
              className={`font-space-grotesk text-xs sm:text-sm font-semibold leading-snug ${
                isDark ? "text-neutral-200" : "text-[#171717]"
              }`}
            >
              {label}
            </p>

            <code
              className={`rounded-md px-2 py-0.5 text-[10px] break-all ${
                isDark
                  ? "bg-[#1A1A1A] text-[#9A9A9A] border border-[#2A2A2A]"
                  : "bg-[#F5F5F5] text-[#5E5E5E] border border-neutral-200"
              }`}
            >
              {filePathHint}
            </code>
          </div>
        </div>
      )}
    </div>
  );
}
