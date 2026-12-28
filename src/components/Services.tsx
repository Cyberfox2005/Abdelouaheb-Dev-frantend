import { motion } from "framer-motion";
import { Globe, Layers, Palette, Server, Smartphone, Wrench } from "lucide-react";

export function Services() {
  const services = [
    {
      title: "Applications Web Full-Stack",
      desc: "Sites sur mesure, portails SaaS et plateformes métier avec React, TypeScript, Laravel, Django ou Spring Boot.",
      icon: Layers,
    },
    {
      title: "Solutions WordPress & CMS",
      desc: "Création, personnalisation, optimisation SEO et mise en production de sites WordPress performants.",
      icon: Globe,
    },
    {
      title: "Applications Mobiles",
      desc: "Applications Android natives en Kotlin et multiplateformes en Flutter (Dart) fluides et orientées UX.",
      icon: Smartphone,
    },
    {
      title: "Design UI/UX & Prototypage",
      desc: "Parcours utilisateurs, wireframing, prototypage et interfaces responsives soignées sous Tailwind CSS.",
      icon: Palette,
    },
    {
      title: "Architecture Système & API REST",
      desc: "Modélisation de bases de données (PostgreSQL, MySQL, MongoDB, Supabase), API REST sécurisées et Docker.",
      icon: Server,
    },
    {
      title: "Logiciels & Systèmes C++ / Java",
      desc: "Outils de gestion, programmation orientée objet, maintenance et optimisation sous environnements Linux.",
      icon: Wrench,
    },
  ];

  return (
    <section id="services" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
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
              Services Freelance
            </span>
          </div>
          <h2 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight text-white">
            Ce que je <span className="text-cosmic-gradient">conçois</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, i) => (
            <motion.div
              key={svc.title}
              initial={{ opacity: 0, y: 26, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -5 }}
              className="hud-card rounded-2xl p-8 group text-left rtl:text-right"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-gold/18 to-brand-violet/18 border border-brand-gold/30 flex items-center justify-center text-brand-gold mb-6 group-hover:scale-105 transition-transform">
                <svc.icon className="w-6 h-6" />
              </div>

              <h3 className="font-display text-xl font-bold text-white mb-3 group-hover:text-brand-gold transition-colors">
                {svc.title}
              </h3>

              <p className="text-sm text-gray-400 leading-relaxed">{svc.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
