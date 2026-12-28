import { motion } from "framer-motion";

interface BrandProps {
  className?: string;
  size?: number;
  color?: string;
  glow?: boolean;
}

export const BRAND_ARTWORK_URL = "/assets/aistudio/1_b7de6c4e.png";

/**
 * THE AD MONOGRAM: ABDO — Geometric Metallic Gold Mark
 * Echoes the sharp angular 3D AD monogram from the cosmic black-hole emblem.
 */
export function YDMonogram({ className = "", size = 44, glow = false }: BrandProps) {
  const gradId = `ad-gold-grad-${size}`;
  const violetId = `ad-violet-grad-${size}`;

  return (
    <div
      className={`relative flex items-center justify-center shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      {glow && (
        <div
          className="absolute inset-0 rounded-full blur-lg opacity-45 pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(245,185,66,0.55) 0%, rgba(168,85,247,0.3) 55%, transparent 75%)",
          }}
        />
      )}
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 w-full h-full drop-shadow-[0_2px_8px_rgba(245,185,66,0.35)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="12" y1="10" x2="88" y2="90" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF0B3" />
            <stop offset="38%" stopColor="#F5B942" />
            <stop offset="72%" stopColor="#D48C1C" />
            <stop offset="100%" stopColor="#FF6B2B" />
          </linearGradient>
          <linearGradient id={violetId} x1="50" y1="22" x2="50" y2="78" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E9D5FF" />
            <stop offset="50%" stopColor="#A855F7" />
            <stop offset="100%" stopColor="#6D28D9" />
          </linearGradient>
        </defs>

        {/* Left wing — Angular "A" */}
        <motion.path
          d="M47 13 L14 78 L29 78 L47 42 Z"
          fill={`url(#${gradId})`}
          initial={{ opacity: 0, x: -4 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
        {/* Right wing — Angular "D" */}
        <motion.path
          d="M53 13 L86 50 L53 87 L53 71 L71 50 L53 29 Z"
          fill={`url(#${gradId})`}
          initial={{ opacity: 0, x: 4 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
        {/* Inner black-hole diamond core */}
        <polygon
          points="50,31 61,50 50,69 39,50"
          fill="#05040A"
          stroke={`url(#${violetId})`}
          strokeWidth="3.5"
        />
        {/* Subtle vertical violet slit */}
        <line x1="50" y1="10" x2="50" y2="28" stroke="#A855F7" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="50" y1="72" x2="50" y2="90" stroke="#A855F7" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export function YDHorizontalLogo({ className = "", size = 38 }: { className?: string; size?: number }) {
  return (
    <div className={`flex items-center gap-3 shrink-0 ${className}`}>
      <YDMonogram size={size} glow />
      <div className="flex flex-col leading-none text-left">
        <span className="font-display font-black tracking-[0.22em] text-gold-gradient text-lg sm:text-xl whitespace-nowrap">
          ABDO
        </span>
        <span className="text-[9px] font-mono uppercase tracking-[0.24em] text-brand-lavender/70 mt-1 whitespace-nowrap">
          Full-Stack Dev
        </span>
      </div>
    </div>
  );
}

export function YDVerticalLogo({ className = "", size = 96 }: { className?: string; size?: number }) {
  return (
    <div className={`flex flex-col items-center gap-5 text-center ${className}`}>
      <div className="relative p-1.5 rounded-2xl border border-brand-gold/35 bg-[#07050E] shadow-[0_0_45px_rgba(168,85,247,0.22)]">
        <img
          src={BRAND_ARTWORK_URL}
          alt="ABDO — Abdelouaheb Benachi emblem"
          referrerPolicy="no-referrer"
          className="rounded-xl object-cover"
          style={{ width: size, height: size }}
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = "none";
          }}
        />
      </div>
      <div className="flex flex-col items-center">
        <span className="font-display font-black tracking-[0.28em] text-gold-gradient text-3xl sm:text-4xl uppercase">
          ABDO
        </span>
        <span className="font-display text-xs sm:text-sm tracking-[0.34em] text-white/90 uppercase mt-1">
          Abdelouaheb Benachi
        </span>
        <div className="hud-divider w-36 my-4" />
        <span className="text-[11px] font-mono uppercase tracking-[0.28em] text-brand-gold/80">
          Software Engineer · Full-Stack & UI/UX
        </span>
      </div>
    </div>
  );
}
