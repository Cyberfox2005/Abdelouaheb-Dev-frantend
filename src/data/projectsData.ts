import nadhifHome from "../assets/nadhif/nadhif-home.jpg";
import nadhifAuth from "../assets/nadhif/nadhif-auth.jpg";
import nadhifReport1 from "../assets/nadhif/nadhif-report-1.jpg";
import nadhifReport2 from "../assets/nadhif/nadhif-report-2.jpg";
import nadhifSchedule from "../assets/nadhif/nadhif-schedule.jpg";

export interface ProjectScreenshot {
  url: string;
  title: string;
  titleAr?: string;
  description: string;
  descriptionAr?: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  category: "fullstack" | "mobile" | "frontend" | "system" | "ai";
  description: string;
  longDescription: string;
  image: string;
  screenshots?: ProjectScreenshot[];
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  stars?: number;
  forks?: number;
  features?: string[];
  badge?: string;
}

export const projectsData: Project[] = [
  {
    id: "carelink-ecosystem",
    title: "Écosystème CareLink",
    subtitle: "Gestion hospitalière multipilotes",
    category: "fullstack",
    badge: "Flagship",
    description:
      "Système de gestion hospitalière complet : backend Java/Jakarta EE (CoreLink-Backend), application mobile Kotlin (CoreLink-App), interface web React et UI Dart.",
    longDescription:
      "L'écosystème CareLink réunit quatre modules coordonnés pour digitaliser la gestion hospitalière :\n\n• CoreLink-Backend (Java / Jakarta EE) : API REST robuste gérant dossiers patients, rendez-vous, médecins et services.\n• CoreLink-App (Kotlin) : application mobile Android pour les patients et le personnel soignant.\n• CareLink-WEB-interface (React) : tableau de bord web d'administration.\n• carelink_UI (Dart / Flutter) : bibliothèque d'interfaces réactives et accessibles.",
    image:
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1200&auto=format&fit=crop",
    tags: ["Java / Jakarta EE", "Kotlin", "React", "Dart / Flutter", "API REST"],
    githubUrl: "https://github.com/Cyberfox2005",
    featured: true,
    features: [
      "CoreLink-Backend — API hospitalière Jakarta EE",
      "CoreLink-App — Application mobile Android en Kotlin",
      "CareLink-WEB-interface — Portail d'administration React",
      "carelink_UI — Design system mobile Dart / Flutter",
    ],
  },
  {
    id: "nadhif-app",
    title: "Nadhif — Smart Waste & Recycling",
    subtitle: "Application civique mobile",
    category: "mobile",
    badge: "5 Écrans",
    description:
      "Écosystème mobile de gestion intelligente des déchets et de recyclage : suivi GPS des camions en temps réel, signalement photo/audio, calendrier et points de récompense Flexy.",
    longDescription:
      "Nadhif (تطبيق نظيف) est une plateforme mobile citoyenne conçue pour moderniser la logistique de collecte des déchets municipaux en Algérie.\n\nL'application associe suivi GPS des bennes en temps réel, signalement instantané des dépôts avec photo et note vocale, calendrier hebdomadaire de tri et système de points convertibles en crédit mobile (Flexy).",
    image: nadhifHome,
    screenshots: [
      {
        url: nadhifHome,
        title: "Suivi GPS en direct & Récompenses",
        titleAr: "الرئيسية: التتبع المباشر ومكافآت النقاط",
        description:
          "Carte interactive des camions de collecte, créneau de passage (19:00 - 21:00) et progression vers 500 DZD Flexy.",
        descriptionAr:
          "خريطة تفاعلية لتتبع مسار شاحنات النظافة مباشرة مع عداد موعد المرور القادم ونظام تحويل النقاط إلى رصيد فليكسي.",
      },
      {
        url: nadhifAuth,
        title: "Authentification Citoyen & Chauffeur",
        titleAr: "اختيار الحساب: مواطن أو سائق",
        description:
          "Double parcours dédié aux citoyens (signalements & horaires) et aux chauffeurs (tournées & validation).",
        descriptionAr: "واجهة دخول مخصصة وسلسة بين حساب المواطن وحساب السائق لإدارة المسارات اليومية.",
      },
      {
        url: nadhifReport1,
        title: "Signalement intelligent géolocalisé",
        titleAr: "الإبلاغ عن النفايات وتحديد النوع",
        description:
          "Capture photo, géolocalisation automatique et classification (ménagers, gravats, verts, plastique/bois).",
        descriptionAr: "نظام إبلاغ ذكي مع التقاط الصور وتحديد الموقع وتصنيف النفايات.",
      },
      {
        url: nadhifReport2,
        title: "Notes vocales & Envoi instantané",
        titleAr: "إرسال البلاغ والملاحظات الصوتية",
        description: "Ajout de notes vocales et envoi direct d'alertes géotaggées aux équipes de terrain.",
        descriptionAr: "إضافة تفاصيل وملاحظات صوتية سريعة بلمسة واحدة لفرق النظافة.",
      },
      {
        url: nadhifSchedule,
        title: "Calendrier & Guide de tri",
        titleAr: "الجدول الزمني ودليل الفرز",
        description: "Planning hebdomadaire différenciant collecte classique et recyclable avec guide visuel de tri.",
        descriptionAr: "جدول جمع أسبوعي مع دليل توعوي بصري لإرشادات فرز القوارير والكرتون والزجاج.",
      },
    ],
    tags: ["Flutter", "Dart", "Firebase", "Geolocation", "UI/UX"],
    liveUrl: "https://cyberfox2005.github.io/Abdelouaheb-Dev-frantend/",
    githubUrl: "https://github.com/Cyberfox2005/Abdelouaheb-Dev-frantend",
    featured: true,
    features: [
      "Suivi GPS des camions en temps réel",
      "Architecture double rôle Citoyen / Chauffeur",
      "Signalement géolocalisé avec photo et audio",
      "Récompenses de recyclage (Flexy)",
      "Planning hebdomadaire et guide de tri",
    ],
  },
  {
    id: "clinicflow-cliniccore",
    title: "ClinicFlow & ClinicCore",
    subtitle: "Santé & gestion de clinique",
    category: "fullstack",
    description:
      "Plateformes de gestion intelligente de cabinet médical et d'administration de cliniques combinant web TypeScript et application Kotlin.",
    longDescription:
      "ClinicFlow et ClinicCore automatisent les opérations quotidiennes des cabinets et cliniques : suivi des patients, planification des consultations, gestion des dossiers médicaux et pilotage administratif via une architecture web TypeScript et mobile Kotlin.",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop",
    tags: ["TypeScript", "Kotlin", "React", "Systèmes", "API REST"],
    githubUrl: "https://github.com/Cyberfox2005",
    featured: true,
    features: [
      "Gestion intelligente des rendez-vous et files d'attente",
      "Suivi centralisé des dossiers patients",
      "Interface d'administration clinique en TypeScript",
      "Client mobile dédié en Kotlin",
    ],
  },
  {
    id: "darak",
    title: "DARAK",
    subtitle: "Emploi & réservation de services",
    category: "mobile",
    description:
      "Application mobile Kotlin dédiée à l'espace d'emploi et à la réservation de services de proximité.",
    longDescription:
      "DARAK met en relation prestataires et clients à travers une expérience Android fluide développée en Kotlin, permettant la publication d'offres, la recherche filtrée et la réservation directe de services.",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200&auto=format&fit=crop",
    tags: ["Kotlin", "Android", "Mobile UX", "Architecture Clean"],
    githubUrl: "https://github.com/Cyberfox2005",
    featured: true,
    features: [
      "Parcours de recherche et réservation de services",
      "Espace dédié aux offres d'emploi et prestataires",
      "UI Android native et fluide en Kotlin",
    ],
  },
  {
    id: "gym-afex",
    title: "GYM-AFEX",
    subtitle: "Gestion de salle de sport",
    category: "mobile",
    description:
      "Application Kotlin de gestion des opérations, des membres et des abonnements d'une salle de sport.",
    longDescription:
      "GYM-AFEX simplifie l'administration des clubs sportifs : inscriptions, suivi des échéances d'abonnement, historique des paiements et gestion des accès quotidiens.",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop",
    tags: ["Kotlin", "Android", "Gestion", "Base de données"],
    githubUrl: "https://github.com/Cyberfox2005",
    featured: true,
    features: [
      "Suivi complet des abonnements et renouvellements",
      "Fiche membre et gestion des opérations quotidiennes",
      "Interface pensée pour une utilisation rapide en accueil",
    ],
  },
  {
    id: "zira3i-ai",
    title: "Zira3i-AI",
    subtitle: "Hackathon GOMYCODE & NVIDIA",
    category: "ai",
    badge: "Certifié",
    description:
      "Projet agricole assisté par intelligence artificielle réalisé en hackathon — certificat de participation GOMYCODE & NVIDIA (sept. 2026).",
    longDescription:
      "Zira3i-AI est un prototype d'agriculture intelligente conçu lors d'un hackathon organisé par GOMYCODE & NVIDIA en septembre 2026. Le projet explore l'usage de l'IA pour accompagner les agriculteurs dans la prise de décision et le suivi des cultures.",
    image:
      "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=1200&auto=format&fit=crop",
    tags: ["IA", "AgriTech", "Hackathon", "GOMYCODE & NVIDIA"],
    githubUrl: "https://github.com/Cyberfox2005",
    featured: true,
    features: [
      "Projet primé par un certificat GOMYCODE & NVIDIA (sept. 2026)",
      "Approche data & IA appliquée au secteur agricole",
      "Conception rapide et démonstration en équipe",
    ],
  },
  {
    id: "online-learning-platform",
    title: "Plateforme E-learning",
    subtitle: "Portails éducatifs & API backend",
    category: "fullstack",
    description:
      "Portails web d'apprentissage en ligne conçus avec React, Tailwind CSS, PHP Laravel et Python : catalogues de cours, progression et API backend.",
    longDescription:
      "Une plateforme e-learning full-stack associant un frontend réactif React + Tailwind CSS et des API backend PHP Laravel / Python pour la gestion des cours, des inscriptions, de la progression des étudiants et des espaces formateurs.",
    image:
      "https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=1200&auto=format&fit=crop",
    tags: ["React", "Tailwind CSS", "PHP Laravel", "Python", "MySQL"],
    liveUrl: "https://cyberfox2005.github.io/Oniline-learning-platform-/",
    githubUrl: "https://github.com/Cyberfox2005/Oniline-learning-platform-",
    featured: true,
    features: [
      "Catalogue dynamique de cours et recherche par catégorie",
      "Suivi des inscriptions et de la progression",
      "API REST sécurisée sous Laravel & Python",
      "Interface responsive optimisée mobile",
    ],
  },
  {
    id: "study-flow-nofyati",
    title: "Study-Flow & Nofyati",
    subtitle: "Productivité étudiante Kotlin",
    category: "mobile",
    description:
      "Suite de productivité étudiante (Pomodoro, notes, tâches, planning hebdomadaire) et application mobile multiplateforme développées en Kotlin.",
    longDescription:
      "Study-Flow et Nofyati accompagnent les étudiants dans leur organisation quotidienne : minuteur Pomodoro intégré, prise de notes structurée, gestionnaire de tâches et planning hebdomadaire synchronisé.",
    image:
      "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=1200&auto=format&fit=crop",
    tags: ["Kotlin", "Android", "Productivité", "Multiplateforme"],
    githubUrl: "https://github.com/Cyberfox2005",
    featured: true,
    features: [
      "Minuteur Pomodoro et suivi du temps d'étude",
      "Gestionnaire de notes et tâches prioritaires",
      "Planning hebdomadaire clair et intuitif",
    ],
  },
  {
    id: "commerce-operations-suite",
    title: "Commerce & Opérations",
    subtitle: "Suite de gestion métier",
    category: "system",
    description:
      "Stock-manager (C++, Kotlin), SupermarketMS (C#), ticket-manager (Java), Food-platform (JS), Hotel-manager (JS) et sun-store (TypeScript).",
    longDescription:
      "Ensemble d'applications métier couvrant le commerce, la logistique et l'hôtellerie :\n\n• Stock-manager (C++, Kotlin) : gestion d'inventaire et de stock.\n• SupermarketMS (C#) : logiciel de gestion de supermarché.\n• ticket-manager (Java) : suivi de tickets et files de support.\n• Food-platform (JavaScript) : plateforme de commande de repas.\n• Hotel-manager (JavaScript) : réservations et gestion hôtelière.\n• sun-store (TypeScript) : boutique e-commerce moderne.",
    image:
      "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=1200&auto=format&fit=crop",
    tags: ["C++", "C#", "Java", "Kotlin", "JavaScript", "TypeScript"],
    githubUrl: "https://github.com/Cyberfox2005/ticket-manager",
    featured: true,
    features: [
      "Stock-manager (C++ / Kotlin) & SupermarketMS (C#)",
      "ticket-manager (Java OOP) avec files de priorité",
      "Food-platform & Hotel-manager (JavaScript)",
      "sun-store (TypeScript) — expérience e-commerce",
    ],
  },
  {
    id: "portfolio-utilities",
    title: "Portfolio & Utilitaires",
    subtitle: "Outils web, mobile & Java",
    category: "frontend",
    description:
      "Abdelouhab-Dev-Frontend (React, Tailwind, TS), Collaboration-team (CSS), SNTF-App, AdhanApp, TechQuiz (Kotlin), ikhtibar-al-t9niya-app et scannerAPP (Java).",
    longDescription:
      "Collection de projets web, utilitaires mobiles et collaborations techniques :\n\n• Abdelouhab-Dev-Frontend : ce portfolio interactif en React, Tailwind CSS et TypeScript.\n• Collaboration-team : coordination d'équipe front-end (CSS).\n• SNTF-App & AdhanApp : utilitaires pratiques du quotidien.\n• TechQuiz mini-project-kotlin-s3 & ikhtibar-al-t9niya-app : applications de quiz techniques.\n• scannerAPP (Java) : utilitaire de scan et traitement.",
    image:
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1200&auto=format&fit=crop",
    tags: ["React", "TypeScript", "Tailwind CSS", "Kotlin", "Java"],
    liveUrl: "https://cyberfox2005.github.io/Abdelouaheb-Dev-frantend/",
    githubUrl: "https://github.com/Cyberfox2005/Abdelouaheb-Dev-frantend",
    featured: true,
    features: [
      "Portfolio trilingue FR / EN / AR avec support RTL",
      "Direction front-end sur Collaboration-team (CSS)",
      "Applications utilitaires : SNTF-App, AdhanApp, scannerAPP",
      "Quiz mobiles : TechQuiz & ikhtibar-al-t9niya-app",
    ],
  },
];
