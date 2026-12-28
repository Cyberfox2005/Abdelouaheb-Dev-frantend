import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Code, Github, Star, Users } from "lucide-react";

interface GitHubData {
  public_repos: number;
  followers: number;
  public_gists: number;
}

export function GitHubStats() {
  const [stats, setStats] = useState<GitHubData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://api.github.com/users/Cyberfox2005")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: GitHubData | null) => {
        if (data && typeof data.public_repos === "number") {
          setStats(data);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading || !stats) return null;

  const cards = [
    { label: "Dépôts GitHub", value: stats.public_repos, icon: Github },
    { label: "Followers", value: stats.followers, icon: Users },
    { label: "Record PHP S3", value: "20/20", icon: Star },
    { label: "Gists", value: stats.public_gists, icon: Code },
  ];

  return (
    <section className="py-14 sm:py-20 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {cards.map((card, i) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="hud-card rounded-2xl p-6 sm:p-7 flex flex-col items-center text-center group"
            >
              <div className="w-11 h-11 rounded-xl bg-brand-gold/10 border border-brand-gold/25 flex items-center justify-center text-brand-gold mb-4 group-hover:scale-105 transition-transform">
                <card.icon className="w-5 h-5" />
              </div>
              <div className="font-display text-3xl sm:text-4xl font-black text-gold-gradient mb-1">
                {card.value}
              </div>
              <div className="text-[11px] text-gray-400 uppercase tracking-wider font-mono">
                {card.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
