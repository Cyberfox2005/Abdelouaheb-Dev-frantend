import { motion } from "framer-motion";
import { BRAND_ARTWORK_URL, YDMonogram } from "./BrandAssets";

interface LogoProps {
  className?: string;
  variant?: "minimal" | "cinematic";
  size?: number;
}

export function Logo({ className = "", variant = "minimal", size = 40 }: LogoProps) {
  if (variant === "cinematic") {
    return (
      <motion.div
        className={`relative flex items-center justify-center rounded-3xl p-2 bg-[#06040D]/90 border border-brand-gold/40 shadow-[0_0_55px_rgba(168,85,247,0.28),0_0_30px_rgba(245,185,66,0.2)] overflow-hidden ${className}`}
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        {/* Corner HUD brackets */}
        <span className="pointer-events-none absolute top-0 left-0 w-7 h-7 border-t-2 border-l-2 border-brand-gold rounded-tl-3xl z-20" />
        <span className="pointer-events-none absolute top-0 right-0 w-7 h-7 border-t-2 border-r-2 border-brand-violet rounded-tr-3xl z-20" />
        <span className="pointer-events-none absolute bottom-0 left-0 w-7 h-7 border-b-2 border-l-2 border-brand-violet rounded-bl-3xl z-20" />
        <span className="pointer-events-none absolute bottom-0 right-0 w-7 h-7 border-b-2 border-r-2 border-brand-gold rounded-br-3xl z-20" />

        <img
          src={BRAND_ARTWORK_URL}
          alt="ABDO — AD metallic gold emblem over cosmic black hole"
          referrerPolicy="no-referrer"
          className="relative z-10 w-full h-full object-cover rounded-2xl"
        />

        {/* Subtle warm-violet vignette blending artwork cleanly */}
        <div
          className="pointer-events-none absolute inset-0 z-10 rounded-3xl"
          style={{
            background: "radial-gradient(circle at 50% 45%, transparent 52%, rgba(5,4,10,0.45) 100%)",
          }}
        />
      </motion.div>
    );
  }

  return <YDMonogram className={className} size={size} glow />;
}
