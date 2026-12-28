import { useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { toast } from "sonner";
import { useLanguage } from "./LanguageProvider";

export function Contact() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success("Message envoyé", {
        description: "Merci ! Abdelouaheb Benachi vous répondra très prochainement.",
      });
      setFormData({ name: "", email: "", message: "" });
    }, 900);
  };

  const contactItems = [
    {
      icon: Mail,
      label: t("emailLabel"),
      value: "ben689533@gmail.com",
      href: "mailto:ben689533@gmail.com",
    },
    {
      icon: Phone,
      label: t("phoneLabel"),
      value: "0553 12 01 73",
      href: "tel:+213553120173",
    },
    {
      icon: MapPin,
      label: t("locationLabel"),
      value: "Khanchala / Alger, Algérie",
    },
  ];

  return (
    <section id="contact" className="py-24 sm:py-32 relative overflow-hidden">
      <div
        className="pointer-events-none absolute bottom-0 left-[-8%] w-[45vw] h-[45vw] max-w-[560px] rounded-full blur-[130px] opacity-25"
        style={{
          background:
            "radial-gradient(circle, rgba(168,85,247,0.45) 0%, rgba(245,185,66,0.22) 55%, transparent 75%)",
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 text-left rtl:text-right"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[2px] w-10 bg-brand-gold" />
              <span className="font-mono text-xs uppercase tracking-[0.28em] text-brand-gold">
                {t("availabilityValue")}
              </span>
            </div>

            <h2 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight text-white mb-6">
              Discutons de votre <span className="text-gold-gradient">projet</span>
            </h2>

            <p className="text-base text-gray-400 leading-relaxed mb-10 max-w-md">
              Disponible pour des missions web, WordPress, mobile (Flutter / Kotlin) et design UI/UX — du cahier des
              charges jusqu'à la mise en production.
            </p>

            <div className="space-y-4 mb-10">
              {contactItems.map((item) => (
                <div
                  key={item.label}
                  className="hud-card rounded-xl p-5 flex items-center gap-4"
                >
                  <div className="w-11 h-11 rounded-lg bg-brand-gold/10 border border-brand-gold/30 flex items-center justify-center text-brand-gold shrink-0">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-gray-500">
                      {item.label}
                    </div>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-white font-medium hover:text-brand-gold transition-colors break-all"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <div className="text-white font-medium">{item.value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3">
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
                  className="w-12 h-12 rounded-xl border border-brand-gold/25 bg-white/[0.03] flex items-center justify-center text-gray-300 hover:text-brand-gold hover:border-brand-gold/60 hover:-translate-y-0.5 transition-all"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="hud-card rounded-2xl p-8 sm:p-10 space-y-6 text-left rtl:text-right"
            >
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-brand-gold mb-2">
                  {t("yourName")}
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full rounded-xl bg-[#07050E]/90 border border-white/12 px-4 py-3.5 text-white placeholder:text-gray-600 focus:border-brand-gold focus:outline-none transition-colors"
                  placeholder="Abdelouaheb..."
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-brand-gold mb-2">
                  {t("yourEmail")}
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full rounded-xl bg-[#07050E]/90 border border-white/12 px-4 py-3.5 text-white placeholder:text-gray-600 focus:border-brand-gold focus:outline-none transition-colors"
                  placeholder="nom@exemple.com"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-brand-gold mb-2">
                  {t("yourMessage")}
                </label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full rounded-xl bg-[#07050E]/90 border border-white/12 px-4 py-3.5 text-white placeholder:text-gray-600 focus:border-brand-gold focus:outline-none transition-colors resize-none"
                  placeholder="Décrivez votre besoin ou votre idée..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-gold w-full py-4 rounded-xl text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2.5 disabled:opacity-60"
              >
                <span>{isSubmitting ? t("sending") : t("sendMessage")}</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
