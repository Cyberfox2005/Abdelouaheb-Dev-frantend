import { motion } from "framer-motion";
import { ArrowUp, Github, Linkedin, Mail, Phone } from "lucide-react";
import { YDVerticalLogo } from "./BrandAssets";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-brand-gold/15 bg-[#05040A]/90 py-20 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex flex-col items-center gap-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <YDVerticalLogo size={88} />
          </motion.div>

          <div className="hud-divider w-full" />

          <div className="flex flex-col md:flex-row items-center justify-between w-full gap-6">
            <div className="flex items-center gap-5">
              {[
                { icon: Github, href: "https://github.com/Cyberfox2005", label: "GitHub" },
                {
                  icon: Linkedin,
                  href: "https://www.linkedin.com/in/abdelouhab-benachi-4628632b0/",
                  label: "LinkedIn",
                },
                { icon: Mail, href: "mailto:ben689533@gmail.com", label: "Email" },
                { icon: Phone, href: "tel:+213553120173", label: "Téléphone" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={social.label}
                  className="text-gray-400 hover:text-brand-gold hover:-translate-y-0.5 transition-all"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>

            <div className="text-gray-400 text-xs font-mono tracking-wider text-center">
              © 2026 ABDO · Abdelouaheb Benachi · CYBERFOX2005
            </div>

            <button
              onClick={scrollToTop}
              aria-label="Retour en haut"
              className="w-12 h-12 rounded-xl bg-white/[0.04] border border-brand-gold/30 flex items-center justify-center text-brand-gold hover:bg-brand-gold hover:text-[#090612] hover:-translate-y-1 transition-all"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
