import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { BRAND_ARTWORK_URL } from "./BrandAssets";

export function IntroLoader() {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const hasSeenIntro = sessionStorage.getItem("abdo_intro_seen");
    if (hasSeenIntro) {
      setLoading(false);
      return;
    }

    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
      sessionStorage.setItem("abdo_intro_seen", "true");
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="fixed inset-0 z-[100] bg-[#05040A] flex flex-col items-center justify-center p-6 overflow-hidden"
        >
          {/* Subtle Accretion Halo */}
          <div
            className="absolute w-[420px] h-[420px] rounded-full blur-[90px] opacity-40 pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(245,185,66,0.45) 0%, rgba(168,85,247,0.4) 48%, transparent 72%)",
            }}
          />

          <div className="relative flex items-center justify-center mb-10">
            {/* Outer Orbital Ring */}
            <div className="absolute w-52 h-52 sm:w-60 sm:h-60 rounded-full border border-brand-gold/30 border-t-brand-gold animate-orbit-slow" />
            <div className="absolute w-60 h-60 sm:w-68 sm:h-68 rounded-full border border-brand-violet/20 border-b-brand-violet animate-orbit-reverse" />

            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="relative z-10 w-40 h-40 sm:w-44 sm:h-44 rounded-3xl overflow-hidden border border-brand-gold/50 shadow-[0_0_55px_rgba(245,185,66,0.28)]"
            >
              <img
                src={BRAND_ARTWORK_URL}
                alt="ABDO Emblem"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="relative z-10 flex flex-col items-center gap-3"
          >
            <span className="font-display font-black tracking-[0.36em] text-gold-gradient text-2xl sm:text-3xl uppercase">
              ABDO
            </span>
            <span className="font-mono text-[10px] tracking-[0.32em] text-brand-lavender/75 uppercase">
              Abdelouaheb Benachi
            </span>
            <div className="w-40 h-[2px] bg-white/10 rounded-full overflow-hidden mt-2">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 1.25, ease: "easeInOut" }}
                className="h-full w-full bg-gradient-to-r from-brand-violet via-brand-gold to-brand-amber"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
