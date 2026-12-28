export type SkillCategory = "FullStack" | "UIUX" | "SystemsDB" | "Languages";

export interface SkillItem {
  name: string;
  category: SkillCategory;
  logoId?: string;
  note?: string;
}

export const skillGroups: {
  id: SkillCategory;
  label: string;
  labelEn: string;
  labelAr: string;
  summary: string;
  items: string[];
}[] = [
  {
    id: "FullStack",
    label: "Full-Stack, CMS & Mobile",
    labelEn: "Full-Stack, CMS & Mobile",
    labelAr: "الويب، CMS وتطبيقات الهاتف",
    summary: "Produits web sur mesure, sites WordPress et applications mobiles natives ou multiplateformes.",
    items: [
      "Laravel",
      "WordPress",
      "PHP",
      "React.js",
      "TypeScript",
      "JavaScript",
      "Kotlin",
      "Flutter (Dart)",
      "Jakarta EE",
      "Django",
      "Flask",
      "Spring Boot",
      "Express.js",
    ],
  },
  {
    id: "UIUX",
    label: "Design UI/UX",
    labelEn: "UI/UX Design",
    labelAr: "تصميم واجهات وتجربة المستخدم",
    summary: "Interfaces orientées utilisateur, wireframing, prototypage rapide et intégrations responsives.",
    items: [
      "Design d'interface",
      "Parcours utilisateurs",
      "Wireframing",
      "Prototypage",
      "Interfaces responsives",
      "Tailwind CSS",
      "React",
    ],
  },
  {
    id: "SystemsDB",
    label: "Conception Système & BDD",
    labelEn: "System Design & Databases",
    labelAr: "تصميم الأنظمة وقواعد البيانات",
    summary: "Architectures évolutives, modélisation relationnelle/NoSQL, API REST et conteneurisation.",
    items: [
      "Architecture système",
      "API REST",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Supabase",
      "Docker",
    ],
  },
  {
    id: "Languages",
    label: "Systèmes & Langages",
    labelEn: "Systems & Languages",
    labelAr: "الأنظمة واللغات البرمجية",
    summary: "Programmation bas niveau, POO avancée et administration Linux au quotidien.",
    items: ["C++", "Java", "C#", "HTML/CSS", "Linux (Kali Linux, Ubuntu)"],
  },
];

export const skillsData: SkillItem[] = [
  { name: "Laravel", category: "FullStack", logoId: "Laravel" },
  { name: "WordPress", category: "FullStack", logoId: "WordPress" },
  { name: "PHP", category: "FullStack", logoId: "PHP" },
  { name: "React.js", category: "FullStack", logoId: "React" },
  { name: "TypeScript", category: "FullStack", logoId: "TypeScript" },
  { name: "JavaScript", category: "FullStack", logoId: "JavaScript" },
  { name: "Kotlin", category: "FullStack", logoId: "Kotlin" },
  { name: "Flutter (Dart)", category: "FullStack", logoId: "Flutter" },
  { name: "Django", category: "FullStack", logoId: "Django" },
  { name: "Spring Boot", category: "FullStack", logoId: "SpringBoot" },
  { name: "Express.js", category: "FullStack", logoId: "NodeJS" },
  { name: "Python", category: "FullStack", logoId: "Python" },
  { name: "Tailwind CSS", category: "UIUX", logoId: "TailwindCSS" },
  { name: "PostgreSQL", category: "SystemsDB", logoId: "PostgreSQL" },
  { name: "MySQL", category: "SystemsDB", logoId: "MySQL" },
  { name: "MongoDB", category: "SystemsDB", logoId: "MongoDB" },
  { name: "Supabase", category: "SystemsDB", logoId: "Supabase" },
  { name: "Firebase", category: "SystemsDB", logoId: "Firebase" },
  { name: "Docker", category: "SystemsDB", logoId: "Docker" },
  { name: "Git & GitHub", category: "SystemsDB", logoId: "Git" },
  { name: "C++", category: "Languages", logoId: "Cpp" },
  { name: "Java", category: "Languages", logoId: "Java" },
  { name: "C#", category: "Languages", logoId: "CSharp" },
  { name: "Linux", category: "Languages", logoId: "Linux" },
];

export const spokenLanguages = [
  { name: "Arabe", nameEn: "Arabic", nameAr: "العربية", level: "Langue maternelle", width: 100 },
  {
    name: "Anglais",
    nameEn: "English",
    nameAr: "الإنجليزية",
    level: "B2–C1 · Courant, collaboration technique",
    width: 85,
  },
  {
    name: "Français",
    nameEn: "French",
    nameAr: "الفرنسية",
    level: "A2–B1 · Intermédiaire / technique",
    width: 60,
  },
];
