import { motion } from "framer-motion";
import { Award, GraduationCap, Languages, Sparkles } from "lucide-react";
import { spokenLanguages } from "../data/skillsData";

export function About() {
  const education = [
    {
      title: "BTS Développement Web et Mobile — Institut d'Ouled Fayet",
      meta: "Semestres 3–4 · Java EE, PHP, Kotlin, React.js, Laravel, Flutter",
      highlight: "20/20 à l'examen de PHP natif (Semestre 3) : record individuel lors d'une compétition inter-instituts de programmation.",
    },
    {
      title: "Baccalauréat (Série Mathématiques)",
      meta: "Candidat libre · Objectif USTHB (C+)",
    },
    {
      title: "Certificat de participation — GOMYCODE & NVIDIA",
      meta: "Hackathon Zira3i-AI · Septembre 2026",
    },
  ];

  return (
    <section id="about" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 text-left rtl:text-right"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="h-[2px] w-10 bg-brand-gold" />
            <span className="font-mono text-xs uppercase tracking-[0.28em] text-brand-gold">
              Profil & Formation
            </span>
          </div>
          <h2 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight text-white">
            À propos de <span className="text-gold-gradient">Abdo</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Narrative Bio Card */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 hud-card rounded-2xl p-8 sm:p-10 text-left rtl:text-right"
          >
            <div className="inline-flex items-center gap-2 text-brand-violet text-xs font-mono uppercase tracking-[0.24em] mb-5">
              <Sparkles className="w-4 h-4" />
              <span>Abdelouaheb Benachi · CYBERFOX2005</span>
            </div>

            <div className="space-y-5 text-base sm:text-lg text-gray-300 leading-relaxed">
              <p>
                Développeur <span className="text-white font-semibold">Full-Stack</span>,{" "}
                <span className="text-white font-semibold">Designer UI/UX</span> et{" "}
                <span className="text-white font-semibold">Concepteur de Systèmes</span> en BTS Développement Web et
                Mobile à l'Institut d'Ouled Fayet, avec une expérience freelance dans la livraison de produits numériques
                complets et de solutions WordPress sur{" "}
                <span className="text-brand-gold font-medium">Upwork, Mostaql (مستقل)</span> et auprès de clients
                directs.
              </p>
              <p>
                J'allie conception d'interfaces centrées utilisateur, architecture système évolutive et exécution
                pragmatique sur <span className="text-brand-gold">Laravel</span>,{" "}
                <span className="text-brand-lavender">WordPress</span>,{" "}
                <span className="text-brand-gold">Flutter</span>,{" "}
                <span className="text-brand-lavender">Kotlin</span>,{" "}
                <span className="text-brand-gold">React / TypeScript</span> et{" "}
                <span className="text-brand-lavender">Java / C++</span>.
              </p>
              <p className="text-white/95 font-medium border-l-2 rtl:border-l-0 rtl:border-r-2 border-brand-gold pl-4 rtl:pl-0 rtl:pr-4">
                Futur stagiaire de fin d'études chez <span className="text-brand-gold font-bold">Ooredoo</span> à
                partir de <span className="text-brand-lavender">février 2027</span>.
              </p>
            </div>

            {/* Spoken Languages */}
            <div className="mt-10 pt-8 border-t border-white/10">
              <div className="flex items-center gap-2.5 text-brand-gold text-xs font-mono uppercase tracking-[0.24em] mb-6">
                <Languages className="w-4 h-4" />
                <span>Langues</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {spokenLanguages.map((lang) => (
                  <div key={lang.name} className="space-y-2">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-display font-bold text-white">{lang.name}</span>
                    </div>
                    <p className="text-xs text-gray-400 leading-snug">{lang.level}</p>
                    <div className="h-[3px] w-full rounded-full bg-white/10 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${lang.width}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, ease: "easeOut" }}
                        className="h-full rounded-full bg-gradient-to-r from-brand-gold via-brand-amber to-brand-violet"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Education & Distinctions Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-5 hud-card rounded-2xl p-8 sm:p-10 text-left rtl:text-right flex flex-col"
          >
            <div className="flex items-center gap-2.5 text-brand-gold text-xs font-mono uppercase tracking-[0.24em] mb-7">
              <GraduationCap className="w-4 h-4" />
              <span>Formation & Distinctions</span>
            </div>

            <div className="space-y-7 flex-1">
              {education.map((item, idx) => (
                <div
                  key={item.title}
                  className={`relative pl-5 rtl:pl-0 rtl:pr-5 ${
                    idx !== education.length - 1 ? "pb-6 border-b border-white/10" : ""
                  }`}
                >
                  <span className="absolute left-0 rtl:left-auto rtl:right-0 top-2 w-2 h-2 rounded-full bg-brand-gold shadow-[0_0_10px_rgba(245,185,66,0.75)]" />
                  <h3 className="font-display font-bold text-white text-base sm:text-lg leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-brand-lavender/85 mt-1.5">{item.meta}</p>
                  {item.highlight && (
                    <div className="mt-3 flex items-start gap-2 text-sm text-brand-gold/95 bg-brand-gold/8 border border-brand-gold/20 rounded-xl p-3">
                      <Award className="w-4 h-4 shrink-0 mt-0.5 text-brand-gold" />
                      <span>{item.highlight}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
