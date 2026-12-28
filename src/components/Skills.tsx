import { motion } from "framer-motion";
import { Code2, Database, Layers, Palette } from "lucide-react";
import { skillGroups, skillsData, SkillCategory } from "../data/skillsData";
import { TechLogos } from "./TechLogos";
import { useState } from "react";

const groupIcons: Record<SkillCategory, typeof Code2> = {
  FullStack: Layers,
  UIUX: Palette,
  SystemsDB: Database,
  Languages: Code2,
};

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory | "All">("All");

  const filteredLogos = skillsData.filter((s) =>
    activeCategory === "All" ? true : s.category === activeCategory
  );

  return (
    <section id="skills" className="py-24 sm:py-32 relative overflow-hidden">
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
              Stack Technique
            </span>
          </div>
          <h2 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight text-white">
            Compétences <span className="text-cosmic-gradient">Clés</span>
          </h2>
        </motion.div>

        {/* 4 Structured CV Competency Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          {skillGroups.map((group, idx) => {
            const Icon = groupIcons[group.id];
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06 }}
                className="hud-card rounded-2xl p-7 text-left rtl:text-right"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-brand-gold/10 border border-brand-gold/30 flex items-center justify-center text-brand-gold shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-white text-lg sm:text-xl">
                      {group.label}
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-gray-400 leading-relaxed mb-5">{group.summary}</p>
                <p className="text-sm text-gray-200 leading-relaxed font-medium">
                  {group.items.join(" · ")}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive Tech Logo Showcase */}
        <div className="pt-8 border-t border-brand-gold/10">
          <div className="flex flex-wrap items-center gap-2.5 mb-8">
            <button
              onClick={() => setActiveCategory("All")}
              className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 border ${
                activeCategory === "All"
                  ? "bg-brand-gold text-[#090612] border-brand-gold"
                  : "bg-white/[0.03] text-gray-300 border-white/10 hover:border-brand-gold/40 hover:text-brand-gold"
              }`}
            >
              Tout voir
            </button>
            {skillGroups.map((group) => (
              <button
                key={group.id}
                onClick={() => setActiveCategory(group.id)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 border ${
                  activeCategory === group.id
                    ? "bg-brand-gold text-[#090612] border-brand-gold"
                    : "bg-white/[0.03] text-gray-300 border-white/10 hover:border-brand-gold/40 hover:text-brand-gold"
                }`}
              >
                {group.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {filteredLogos.map((skill) => {
              const LogoComponent = (skill.logoId && (TechLogos as any)[skill.logoId]) || TechLogos.React;
              return (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ y: -4 }}
                  className="group rounded-xl p-4 bg-[#0B0816]/85 border border-white/10 hover:border-brand-gold/45 transition-all flex flex-col items-center justify-center gap-3 text-center"
                >
                  <div className="w-11 h-11 flex items-center justify-center">
                    <LogoComponent className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <span className="text-xs font-semibold text-gray-200 group-hover:text-brand-gold transition-colors">
                    {skill.name}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
