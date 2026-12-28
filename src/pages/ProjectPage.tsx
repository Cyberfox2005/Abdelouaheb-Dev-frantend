import { useParams, useNavigate } from "react-router-dom";
import { ProjectDetails } from "../components/ProjectDetails";
import { projectsData } from "../data/projectsData";
import { TopNav } from "../components/TopNav";
import { Footer } from "../components/Footer";
import { useEffect } from "react";

export function ProjectPage() {
  const { title } = useParams<{ title: string }>();
  const navigate = useNavigate();
  
  const project = projectsData.find(
    p => p.title.toLowerCase() === decodeURIComponent(title || '').toLowerCase() ||
         p.id.toLowerCase() === decodeURIComponent(title || '').toLowerCase()
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!project) {
    return (
      <div className="min-h-screen bg-[#05040A] flex items-center justify-center text-white">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Projet introuvable</h1>
          <button
            onClick={() => navigate('/')}
            className="btn-gold px-6 py-2.5 font-bold uppercase tracking-wider rounded-lg text-sm"
          >
            Retour à l'accueil
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#05040A]">
      <div className="pt-0">
        <ProjectDetails project={project} onClose={() => navigate('/')} />
      </div>
      <Footer />
    </div>
  );
}
