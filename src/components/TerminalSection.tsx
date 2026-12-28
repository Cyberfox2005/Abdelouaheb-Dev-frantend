import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Terminal } from "lucide-react";

export function TerminalSection() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<{ cmd: string; result: string | string[] }[]>([
    {
      cmd: "whoami",
      result: "ABDO · Abdelouaheb Benachi (CYBERFOX2005) — Full-Stack Developer, UI/UX Designer & Systems Architect",
    },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  const commands: Record<string, string | string[]> = {
    help: [
      "Commandes disponibles :",
      "  whoami     - Identité & profil",
      "  skills     - Stack technique",
      "  projects   - Projets sélectionnés",
      "  experience - Ooredoo & Freelance",
      "  contact    - Email, téléphone & liens",
      "  clear      - Effacer le terminal",
    ],
    whoami:
      "Abdelouaheb Benachi (ABDO / CYBERFOX2005) — BTS Développement Web & Mobile (Institut d'Ouled Fayet). Record 20/20 en PHP natif (S3). Futur stagiaire Ooredoo (fév. 2027).",
    skills: [
      "Full-Stack & Mobile : Laravel, WordPress, PHP, React.js, TypeScript, Kotlin, Flutter (Dart), Jakarta EE, Django, Spring Boot, Express.js",
      "UI/UX               : Design d'interface, wireframing, prototypage, Tailwind CSS",
      "Systèmes & BDD      : API REST, PostgreSQL, MySQL, MongoDB, Supabase, Docker",
      "Langages & OS       : C++, Java, C#, HTML/CSS, Linux (Kali Linux, Ubuntu)",
    ],
    projects: [
      "  - Écosystème CareLink (Jakarta EE, Kotlin, React, Dart)",
      "  - ClinicFlow & ClinicCore (TypeScript, Kotlin)",
      "  - Nadhif — Smart Waste & Recycling (Flutter, Firebase)",
      "  - DARAK & GYM-AFEX (Kotlin)",
      "  - Zira3i-AI (Hackathon GOMYCODE & NVIDIA, sept. 2026)",
      "  - Plateforme E-learning (React, Tailwind, Laravel, Python)",
      "  - Study-Flow & Nofyati (Kotlin)",
    ],
    experience: [
      "  - Fév. 2027    : Stagiaire de fin d'études — Ooredoo",
      "  - 2025–Présent : Freelance Full-Stack, WordPress & Mobile (Upwork, Mostaql مستقل & clients directs)",
    ],
    contact: [
      "  - Email    : ben689533@gmail.com",
      "  - Tél.     : 0553 12 01 73",
      "  - Lieu     : Khanchala / Alger, Algérie",
      "  - GitHub   : https://github.com/Cyberfox2005",
      "  - LinkedIn : https://www.linkedin.com/in/abdelouhab-benachi-4628632b0/",
    ],
    "sudo hire abdo": "ACCÈS ACCORDÉ : Disponible sur Upwork, Mostaql (مستقل) et en direct — ben689533@gmail.com",
  };

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      setHistory([]);
    } else {
      const result = commands[cmd] || `Commande introuvable : ${cmd}. Tapez 'help' pour la liste.`;
      setHistory((prev) => [...prev, { cmd, result }]);
    }
    setInput("");
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  return (
    <section className="py-16 sm:py-20 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="hud-card rounded-2xl overflow-hidden shadow-2xl"
        >
          {/* Terminal Header */}
          <div className="bg-white/[0.03] px-5 py-3 flex items-center justify-between border-b border-brand-gold/15">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-amber" />
              <span className="w-2.5 h-2.5 rounded-full bg-brand-gold" />
              <span className="w-2.5 h-2.5 rounded-full bg-brand-violet" />
              <span className="ml-3 text-xs font-mono text-gray-400 flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-brand-gold" />
                abdo@cyberfox2005 — zsh
              </span>
            </div>
            <span className="text-[10px] text-brand-lavender/70 font-mono">help · skills · contact</span>
          </div>

          {/* Terminal Body */}
          <div
            ref={scrollRef}
            role="log"
            aria-live="polite"
            className="p-6 sm:p-7 h-[300px] overflow-y-auto font-mono text-xs sm:text-sm space-y-4 custom-scrollbar text-left"
          >
            {history.map((item, i) => (
              <div key={i} className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-brand-gold">❯</span>
                  <span className="text-white">{item.cmd}</span>
                </div>
                <div className="text-gray-300 pl-4 whitespace-pre-wrap leading-relaxed">
                  {Array.isArray(item.result)
                    ? item.result.map((line, j) => <div key={j}>{line}</div>)
                    : item.result}
                </div>
              </div>
            ))}

            <form onSubmit={handleCommand} className="flex items-center gap-2">
              <span className="text-brand-gold">❯</span>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                aria-label="Commande du terminal"
                className="bg-transparent border-none outline-none text-white w-full p-0 placeholder:text-gray-600"
                placeholder="tapez 'help'..."
              />
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
