import { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { CheckCircle2, Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { toast } from "sonner";
import { useLanguage } from "./LanguageProvider";

const OWNER_EMAIL = "ben689533@gmail.com";
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${OWNER_EMAIL}`;

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();

const isEmailJsConfigured = Boolean(
  EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY
);

export function Contact() {
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sentNotice, setSentNotice] = useState<string | null>(null);

  const buildMailtoHref = (name: string, email: string, message: string) => {
    const subject = encodeURIComponent(`Portfolio Contact — ${name}`);
    const body = encodeURIComponent(`Nom: ${name}\nEmail: ${email}\n\n${message}`);
    return `mailto:${OWNER_EMAIL}?subject=${subject}&body=${body}`;
  };

  const sendViaFormSubmit = async (name: string, email: string, message: string) => {
    const res = await fetch(FORMSUBMIT_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        _replyto: email,
        _subject: `Nouveau message portfolio — ${name}`,
        _template: "table",
        _captcha: "false",
        message,
      }),
    });

    if (!res.ok) {
      throw new Error(`FormSubmit HTTP ${res.status}`);
    }

    const data = await res.json().catch(() => ({}));
    if (data.success === false || data.success === "false") {
      throw new Error(data.message || "FormSubmit rejected submission");
    }
    return data;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSentNotice(null);

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name || !email || !message) {
      toast.error(
        language === "ar"
          ? "يرجى ملء جميع الحقول."
          : language === "en"
            ? "Please fill in all fields."
            : "Veuillez remplir tous les champs."
      );
      return;
    }

    const mailtoHref = buildMailtoHref(name, email, message);
    setIsSubmitting(true);

    try {
      let needsActivationHint = false;

      if (isEmailJsConfigured) {
        await emailjs.send(
          EMAILJS_SERVICE_ID!,
          EMAILJS_TEMPLATE_ID!,
          {
            from_name: name,
            from_email: email,
            reply_to: email,
            name,
            email,
            to_name: "Abdelouaheb Benachi",
            to_email: OWNER_EMAIL,
            title: `Portfolio Contact — ${name}`,
            message,
          },
          { publicKey: EMAILJS_PUBLIC_KEY! }
        );
      } else {
        const result = await sendViaFormSubmit(name, email, message);
        if (
          typeof result?.message === "string" &&
          result.message.toLowerCase().includes("activation")
        ) {
          needsActivationHint = true;
        }
      }

      const successTitle =
        language === "ar"
          ? "تم إرسال الرسالة بنجاح"
          : language === "en"
            ? "Message sent successfully"
            : "Message envoyé avec succès";

      const successDesc = needsActivationHint
        ? language === "ar"
          ? `تم إرسال رابط تفعيل لمرة واحدة إلى ${OWNER_EMAIL}. اضغط عليه لاستلام كل الرسائل.`
          : language === "en"
            ? `A one-time activation email was sent to ${OWNER_EMAIL}. Click it once to receive all messages.`
            : `Un email d'activation unique a été envoyé à ${OWNER_EMAIL}. Validez-le une fois pour recevoir tous les messages.`
        : language === "ar"
          ? "شكراً! سأرد عليك في أقرب وقت."
          : language === "en"
            ? "Thank you! Abdelouaheb will reply shortly."
            : "Merci ! Abdelouaheb Benachi vous répondra très prochainement.";

      toast.success(successTitle, { description: successDesc });
      setSentNotice(successDesc);
      setFormData({ name: "", email: "", message: "" });
    } catch {
      toast.error(
        language === "ar"
          ? "تعذر إرسال الرسالة تلقائياً"
          : language === "en"
            ? "Could not send automatically"
            : "Envoi automatique impossible",
        {
          description:
            language === "ar"
              ? `اضغط لفتح تطبيق البريد وإرسال الرسالة إلى ${OWNER_EMAIL}.`
              : language === "en"
                ? `Click to open your mail app and send directly to ${OWNER_EMAIL}.`
                : `Cliquez pour ouvrir votre messagerie et envoyer à ${OWNER_EMAIL}.`,
          action: {
            label:
              language === "ar"
                ? "فتح البريد"
                : language === "en"
                  ? "Open Mail"
                  : "Ouvrir Mail",
            onClick: () => {
              const link = document.createElement("a");
              link.href = mailtoHref;
              link.click();
            },
          },
        }
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactItems = [
    {
      icon: Mail,
      label: t("emailLabel"),
      value: OWNER_EMAIL,
      href: `mailto:${OWNER_EMAIL}`,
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
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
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
                { icon: Mail, href: `mailto:${OWNER_EMAIL}`, label: "Email" },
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
            initial={{ opacity: 0, y: 26, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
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
                  name="from_name"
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
                  name="from_email"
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
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full rounded-xl bg-[#07050E]/90 border border-white/12 px-4 py-3.5 text-white placeholder:text-gray-600 focus:border-brand-gold focus:outline-none transition-colors resize-none"
                  placeholder="Décrivez votre besoin ou votre idée..."
                />
              </div>

              {sentNotice && (
                <div className="flex items-start gap-2.5 rounded-xl bg-brand-gold/10 border border-brand-gold/30 p-3.5 text-xs sm:text-sm text-brand-gold">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{sentNotice}</span>
                </div>
              )}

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
