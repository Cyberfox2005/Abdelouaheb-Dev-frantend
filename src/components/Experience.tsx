import { motion } from "framer-motion";
import { Briefcase, Compass } from "lucide-react";

export function Experience() {
  const experiences = [
    {
      period: "À partir de février 2027",
      role: "Stagiaire de fin d'études",
      org: "Ooredoo",
      desc: "Stage de fin d'études en ingénierie web / mobile et systèmes d'information au sein d'Ooredoo Algérie.",
      highlight: true,
    },
    {
      period: "2025 – Présent",
      role: "Développeur Freelance Full-Stack, WordPress & Mobile",
      org: "Upwork, Mostaql (مستقل) & Clients directs",
      desc: "Conception et déploiement d'applications web sur mesure, sites WordPress, applications mobiles et architectures systèmes, du cahier des charges jusqu'à la mise en production.",
      highlight: false,
    },
  ];

  const roadmap = [
    {
      year: "2026",
      desc: "Développement Full-Stack, C++ avancé et initiation au Game Development.",
    },
    {
      year: "2025",
      desc: "Extension vers le développement mobile, WordPress et consolidation des stacks.",
    },
    {
      year: "2024",
      desc: "Linux et développement web avec frameworks JavaScript.",
    },
    {
      year: "2023",
      desc: "Approfondissement de la programmation orientée objet (POO / OOP).",
    },
    {
      year: "2021–2022",
      desc: "Développement web, Python et JavaScript (dont création de mini-jeux en JS).",
    },
    {
      year: "2019–2020",
      desc: "Initiation à l'informatique (Python, Pascal), matériel (Hardware) et administration des systèmes d'exploitation.",
    },
  ];

  return (
    <section id="experience" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14 text-left rtl:text-right"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="h-[2px] w-10 bg-brand-gold" />
            <span className="font-mono text-xs uppercase tracking-[0.28em] text-brand-gold">
              2019 – Présent
            </span>
          </div>
          <h2 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight text-white">
            Expérience & <span className="text-gold-gradient">Parcours</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Expérience Professionnelle */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-6 text-left rtl:text-right"
          >
            <div className="flex items-center gap-2.5 text-brand-gold text-xs font-mono uppercase tracking-[0.24em] mb-2">
              <Briefcase className="w-4 h-4" />
              <span>Expérience professionnelle</span>
            </div>

            {experiences.map((exp) => (
              <div
                key={exp.org}
                className={`hud-card rounded-2xl p-7 ${
                  exp.highlight ? "border-brand-gold/40" : ""
                }`}
              >
                <div className="font-mono text-xs uppercase tracking-[0.2em] text-brand-gold mb-2">
                  {exp.period}
                </div>
                <h3 className="font-display text-xl font-bold text-white leading-snug">
                  {exp.role}
                </h3>
                <div className="text-sm font-semibold text-brand-lavender mt-1 mb-3">
                  {exp.org}
                </div>
                <p className="text-sm text-gray-300 leading-relaxed">{exp.desc}</p>
              </div>
            ))}
          </motion.div>

          {/* Parcours technique & Auto-formation continue (2019 – Présent) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-7 hud-card rounded-2xl p-8 sm:p-10 text-left rtl:text-right"
          >
            <div className="flex items-center gap-2.5 text-brand-violet text-xs font-mono uppercase tracking-[0.24em] mb-8">
              <Compass className="w-4 h-4" />
              <span>Parcours technique & Auto-formation continue</span>
            </div>

            <div className="relative space-y-6 before:content-[''] before:absolute before:top-2 before:bottom-2 before:left-[11px] rtl:before:left-auto rtl:before:right-[11px] before:w-px before:bg-gradient-to-b before:from-brand-gold before:via-brand-violet before:to-transparent">
              {roadmap.map((item, idx) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="relative pl-10 rtl:pl-0 rtl:pr-10 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5"
                >
                  <span className="absolute left-[5px] rtl:left-auto rtl:right-[5px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#090612] border-2 border-brand-gold shadow-[0_0_12px_rgba(245,185,66,0.55)]" />
                  <span className="font-mono text-sm font-bold text-brand-gold shrink-0 w-24">
                    {item.year}
                  </span>
                  <p className="text-sm sm:text-base text-gray-200 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
