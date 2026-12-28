import { motion } from "framer-motion";
import { Github, ArrowUpRight } from "lucide-react";
import { Project } from "../data/projectsData";
import { Link } from "react-router-dom";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="hud-card group relative w-full h-[430px] rounded-2xl overflow-hidden flex flex-col"
    >
      {/* Image Cover */}
      <div className="relative h-[48%] w-full overflow-hidden bg-[#090612]">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0A1B] via-[#0D0A1B]/30 to-transparent" />

        {project.badge && (
          <span className="absolute top-3.5 left-3.5 rtl:left-auto rtl:right-3.5 px-2.5 py-1 rounded-md bg-[#07050E]/85 border border-brand-gold/40 text-[10px] font-mono uppercase tracking-wider text-brand-gold">
            {project.badge}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="relative z-10 p-6 flex flex-col flex-1 text-left rtl:text-right">
        {project.subtitle && (
          <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-brand-violet mb-1.5">
            {project.subtitle}
          </span>
        )}

        <Link to={`/project/${project.id}`}>
          <h3 className="font-display text-xl font-bold text-white group-hover:text-brand-gold transition-colors leading-snug mb-2">
            {project.title}
          </h3>
        </Link>

        <p className="text-sm text-gray-400 line-clamp-3 leading-relaxed mb-4">
          {project.description}
        </p>

        {/* Unboxed Tech Line */}
        <p className="text-[11px] font-mono text-brand-gold/80 mt-auto mb-4 truncate">
          {project.tags.slice(0, 4).join(" · ")}
        </p>

        {/* Actions */}
        <div className="flex items-center justify-between pt-3 border-t border-white/10">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-300 hover:text-brand-gold transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>Code</span>
            </a>
          ) : (
            <span />
          )}

          <Link
            to={`/project/${project.id}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-gold hover:text-white transition-colors"
          >
            <span>Détails</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
