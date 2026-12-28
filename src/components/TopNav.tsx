import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { LanguageToggle } from "./LanguageToggle";
import { useLanguage } from "./LanguageProvider";
import { motion, AnimatePresence } from "framer-motion";
import { YDHorizontalLogo } from "./BrandAssets";

export function TopNav() {
  const { t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      const sections = ["home", "about", "skills", "experience", "services", "projects", "contact"];
      const scrollPosition = window.scrollY + 220;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const navLinks = [
    { id: "about", label: t("about") },
    { id: "skills", label: t("skills") },
    { id: "experience", label: t("experienceTitle") },
    { id: "services", label: t("services") },
    { id: "projects", label: t("projects") },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "py-3 bg-[#05040A]/88 backdrop-blur-xl border-b border-brand-gold/15 shadow-[0_12px_40px_-16px_rgba(0,0,0,0.9)]"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl flex items-center justify-between gap-4">
        {/* Zone 1: Brand Mark */}
        <button
          onClick={() => scrollToSection("home")}
          className="flex items-center group focus:outline-none shrink-0"
          aria-label="ABDO — Retour en haut"
        >
          <YDHorizontalLogo size={38} className="group-hover:scale-[1.03] transition-transform duration-300" />
        </button>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav className="hidden lg:flex items-center gap-1 px-2 py-1.5 rounded-full bg-[#0C0818]/75 border border-brand-gold/15 backdrop-blur-md">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`relative px-4 py-1.5 text-sm font-medium rounded-full transition-colors duration-200 whitespace-nowrap shrink-0 ${
                  isActive ? "text-[#090612] font-semibold" : "text-gray-300 hover:text-brand-gold"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavTab"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FCE08B] via-[#F5B942] to-[#E69A28] shadow-[0_2px_16px_rgba(245,185,66,0.4)]"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language + Primary Contact CTA */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <LanguageToggle />
          <button
            onClick={() => scrollToSection("contact")}
            className="btn-gold inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap shrink-0"
          >
            <span>{t("contact")}</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <LanguageToggle />
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-xl bg-white/5 border border-brand-gold/20 text-brand-gold hover:bg-brand-gold/10 transition-colors"
            aria-label="Ouvrir le menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-[#07050E]/96 backdrop-blur-2xl border-b border-brand-gold/20 px-5 pt-4 pb-6 overflow-hidden"
          >
            <div className="flex flex-col gap-1.5">
              {[{ id: "home", label: t("home") }, ...navLinks, { id: "contact", label: t("contact") }].map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`px-4 py-3 text-left rtl:text-right rounded-xl font-medium text-base transition-colors ${
                    activeSection === link.id
                      ? "bg-brand-gold/15 text-brand-gold font-semibold border border-brand-gold/30"
                      : "text-gray-200 hover:bg-white/5"
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
