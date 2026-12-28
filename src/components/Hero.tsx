import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { Logo } from "./Logo";

const EASE_SMOOTH: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Hero() {
  const { t } = useLanguage();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const keyStats = [
    { value: "20/20", label: "Record PHP natif · S3" },
    { value: "2019–26", label: "Parcours technique continu" },
    { value: "Fév. 2027", label: "Stage fin d'études Ooredoo" },
    { value: "10+", label: "Projets web, mobile & systèmes" },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center pt-28 pb-16 overflow-hidden"
    >
      {/* Ambient Accretion Glow */}
      <div
        className="pointer-events-none absolute top-1/3 right-[8%] w-[46vw] h-[46vw] max-w-[640px] max-h-[640px] rounded-full blur-[120px] opacity-35"
        style={{
          background:
            "radial-gradient(circle, rgba(255,107,43,0.42) 0%, rgba(168,85,247,0.48) 46%, transparent 74%)",
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Typographic Column — Canva-style staggered rise & wipe */}
          <div className="lg:col-span-7 text-left rtl:text-right">
            <motion.div
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: EASE_SMOOTH }}
              className="flex items-center gap-3 mb-6"
            >
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.7, ease: EASE_SMOOTH }}
                className="origin-left rtl:origin-right h-[2px] w-10 bg-gradient-to-r from-brand-gold to-brand-violet shrink-0"
              />
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.28em] text-brand-gold">
                {t("welcome")}
              </span>
            </motion.div>

            <h1 className="font-display font-black uppercase tracking-tight leading-[0.94] mb-5">
              <motion.span
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.08, ease: EASE_SMOOTH }}
                className="block text-5xl sm:text-7xl xl:text-[5.25rem] text-gold-gradient"
              >
                ABD ELOUAHEB
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.18, ease: EASE_SMOOTH }}
                className="block text-5xl sm:text-7xl xl:text-[5.25rem] text-white mt-1"
              >
                BENACHI
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28, ease: EASE_SMOOTH }}
              className="font-display text-lg sm:text-xl font-semibold text-brand-lavender tracking-wide mb-6"
            >
              {t("heroKicker")} · Concepteur de Systèmes
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.36, ease: EASE_SMOOTH }}
              className="text-base sm:text-lg text-gray-300/90 max-w-xl leading-relaxed mb-8"
            >
              {t("heroSubtitle")}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.44, ease: EASE_SMOOTH }}
              className="flex flex-wrap items-center gap-4 mb-9"
            >
              <button
                onClick={() => scrollToSection("projects")}
                className="btn-gold inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-bold uppercase tracking-wider whitespace-nowrap shrink-0"
              >
                <span>{t("viewProjects")}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => scrollToSection("contact")}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-semibold uppercase tracking-wider text-white border border-brand-gold/35 bg-white/[0.03] hover:bg-brand-gold/10 hover:border-brand-gold/65 transition-all whitespace-nowrap shrink-0"
              >
                {t("getInTouch")}
              </button>
            </motion.div>

            {/* Contact & Social Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.52 }}
              className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-gray-400"
            >
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-brand-gold shrink-0" />
                Khanchala / Alger, Algérie
              </span>
              <a
                href="tel:+213553120173"
                className="inline-flex items-center gap-2 hover:text-brand-gold transition-colors"
              >
                <Phone className="w-4 h-4 text-brand-violet shrink-0" />
                0553 12 01 73
              </a>
              <div className="flex items-center gap-2.5">
                {[
                  { icon: Github, href: "https://github.com/Cyberfox2005", label: "GitHub" },
                  {
                    icon: Linkedin,
                    href: "https://www.linkedin.com/in/abdelouhab-benachi-4628632b0/",
                    label: "LinkedIn",
                  },
                  { icon: Mail, href: "mailto:ben689533@gmail.com", label: "Email" },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    aria-label={social.label}
                    className="w-9 h-9 rounded-lg border border-brand-gold/25 bg-white/[0.03] flex items-center justify-center text-gray-300 hover:text-brand-gold hover:border-brand-gold/60 hover:-translate-y-0.5 transition-all"
                  >
                    <social.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Official AD / ABDO Emblem with gentle float (no mouse tracking) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.15, ease: EASE_SMOOTH }}
            className="lg:col-span-5 relative flex items-center justify-center"
          >
            {/* Outer Orbital Rings */}
            <div className="pointer-events-none absolute w-[108%] aspect-square rounded-full border border-dashed border-brand-gold/20 animate-orbit-slow" />
            <div className="pointer-events-none absolute w-[118%] aspect-square rounded-full border border-brand-violet/15 border-t-brand-violet/50 animate-orbit-reverse" />

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-full max-w-[440px] aspect-square"
            >
              <Logo variant="cinematic" className="w-full h-full" />
            </motion.div>
          </motion.div>
        </div>

        {/* Key Highlights Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.45, ease: EASE_SMOOTH }}
          className="mt-16 pt-8 border-t border-brand-gold/15 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8"
        >
          {keyStats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.5 + idx * 0.08, ease: EASE_SMOOTH }}
              className="text-left rtl:text-right"
            >
              <div className="font-display text-2xl sm:text-3xl font-black text-gold-gradient tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-gray-400 mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Smooth Animated Section Marquee */}
      <div className="relative mt-16 overflow-hidden border-y border-brand-gold/10 bg-[#080612]/60 py-3">
        <div className="flex w-max animate-marquee whitespace-nowrap">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              className="flex items-center gap-8 pr-8 font-mono text-[11px] uppercase tracking-[0.28em] text-brand-gold/70"
            >
              <span>Laravel</span>
              <span className="text-brand-violet">◆</span>
              <span>React & TypeScript</span>
              <span className="text-brand-violet">◆</span>
              <span>Flutter & Kotlin</span>
              <span className="text-brand-violet">◆</span>
              <span>WordPress</span>
              <span className="text-brand-violet">◆</span>
              <span>Jakarta EE & Spring Boot</span>
              <span className="text-brand-violet">◆</span>
              <span>UI/UX Design</span>
              <span className="text-brand-violet">◆</span>
              <span>C++ & Java</span>
              <span className="text-brand-violet">◆</span>
              <span>PostgreSQL & Docker</span>
              <span className="text-brand-violet">◆</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
