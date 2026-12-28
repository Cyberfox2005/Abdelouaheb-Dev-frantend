import { Languages, Check } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { Language } from "../translations";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const languages: { code: Language; label: string; flag: string }[] = [
    { code: "fr", label: "Français", flag: "FR" },
    { code: "en", label: "English", flag: "EN" },
    { code: "ar", label: "العربية", flag: "AR" },
  ];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Changer la langue"
        className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/[0.04] border border-brand-gold/25 hover:border-brand-gold/60 transition-colors text-white whitespace-nowrap shrink-0"
      >
        <Languages className="h-4 w-4 text-brand-gold" />
        <span className="text-[11px] font-mono font-semibold tracking-wider uppercase">
          {languages.find((l) => l.code === language)?.flag}
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.16 }}
            className="absolute top-full mt-2.5 right-0 rtl:right-auto rtl:left-0 bg-[#0B0816] border border-brand-gold/25 rounded-xl shadow-2xl z-50 min-w-[160px] overflow-hidden p-1.5"
          >
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => {
                  setLanguage(lang.code);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg transition-colors text-sm ${
                  language === lang.code
                    ? "bg-brand-gold/15 text-brand-gold font-semibold"
                    : "text-gray-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <span className="text-[10px] font-mono opacity-70">{lang.flag}</span>
                  <span>{lang.label}</span>
                </span>
                {language === lang.code && <Check className="h-3.5 w-3.5" />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
