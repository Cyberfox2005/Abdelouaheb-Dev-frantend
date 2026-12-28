import { useState } from "react";
import { projectsData, Project } from "../data/projectsData";
import { ProjectCard } from "./ProjectCard";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<Project["category"] | "all">("all");

  const categories: { id: Project["category"] | "all"; label: string }[] = [
    { id: "all", label: "Tous" },
    { id: "fullstack", label: "Full-Stack" },
    { id: "mobile", label: "Mobile" },
    { id: "ai", label: "IA & Hackathon" },
    { id: "system", label: "Systèmes" },
    { id: "frontend", label: "Frontend" },
  ];

  const filteredProjects = projectsData.filter((p) =>
    activeCategory === "all" ? true : p.category === activeCategory
  );

  return (
    <section id="projects" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-left rtl:text-right"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="h-[2px] w-10 bg-brand-gold" />
            <span className="font-mono text-xs uppercase tracking-[0.28em] text-brand-gold">
              Portfolio
            </span>
          </div>

          <h2 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight text-white mb-8">
            Projets <span className="text-gold-gradient">Sélectionnés</span>
          </h2>

          <div className="flex flex-wrap gap-2.5">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 border ${
                  activeCategory === cat.id
                    ? "bg-brand-gold text-[#090612] border-brand-gold shadow-[0_6px_22px_-6px_rgba(245,185,66,0.5)]"
                    : "bg-white/[0.03] text-gray-300 border-white/10 hover:border-brand-gold/40 hover:text-brand-gold"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* GitHub CTA */}
        <div className="mt-14 text-center">
          <a
            href="https://github.com/Cyberfox2005"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl border border-brand-gold/35 bg-white/[0.03] text-sm font-semibold text-white hover:border-brand-gold hover:text-brand-gold transition-all group"
          >
            <span>Voir tous les dépôts sur GitHub</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}
