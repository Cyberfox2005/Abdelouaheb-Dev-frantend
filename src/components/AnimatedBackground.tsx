import { useMemo } from "react";

export function AnimatedBackground() {
  const stars = useMemo(
    () =>
      Array.from({ length: 48 }).map((_, i) => ({
        id: i,
        top: `${(i * 37.3 + 7) % 100}%`,
        left: `${(i * 61.7 + 13) % 100}%`,
        size: i % 5 === 0 ? 2.5 : i % 3 === 0 ? 1.8 : 1.2,
        duration: 3 + (i % 6) * 0.9,
        delay: (i % 8) * 0.5,
        color: i % 4 === 0 ? "#F5B942" : i % 3 === 0 ? "#C4B5FD" : "#FFFFFF",
      })),
    []
  );

  const dust = useMemo(
    () =>
      Array.from({ length: 14 }).map((_, i) => ({
        id: i,
        top: `${35 + ((i * 29) % 60)}%`,
        left: `${(i * 53 + 9) % 96}%`,
        size: i % 3 === 0 ? 3 : 2,
        duration: 14 + (i % 5) * 4,
        delay: i * 1.1,
        color: i % 2 === 0 ? "rgba(245, 185, 66, 0.7)" : "rgba(168, 85, 247, 0.65)",
      })),
    []
  );

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-[-1] bg-[#05040A]">
      {/* Deep Space Radial Nebula Ambiance */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 78% 18%, rgba(124, 58, 237, 0.16) 0%, rgba(255, 107, 43, 0.06) 42%, transparent 72%), radial-gradient(ellipse 55% 45% at 14% 78%, rgba(245, 185, 66, 0.08) 0%, rgba(109, 40, 217, 0.12) 48%, transparent 75%)",
        }}
      />

      {/* Subtle Architectural Micro-Grid */}
      <div
        className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(245,185,66,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.45) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      {/* Distant Accretion Ring Accent */}
      <div
        className="hidden md:block absolute -top-40 -right-40 w-[640px] h-[640px] rounded-full opacity-[0.14] animate-orbit-slow"
        style={{
          border: "1px solid transparent",
          backgroundImage:
            "conic-gradient(from 0deg, transparent 0deg, rgba(245,185,66,0.8) 70deg, rgba(255,107,43,0.7) 130deg, rgba(168,85,247,0.85) 230deg, transparent 360deg)",
          WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1px))",
          mask: "radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1px))",
        }}
      />

      {/* Twinkling Deep-Space Starfield */}
      {stars.map((star) => (
        <span
          key={star.id}
          className="absolute rounded-full"
          style={{
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            backgroundColor: star.color,
            animation: `twinkle ${star.duration}s ease-in-out ${star.delay}s infinite`,
            boxShadow: star.size > 2 ? `0 0 8px ${star.color}` : undefined,
          }}
        />
      ))}

      {/* Rising Gold & Violet Cosmic Dust */}
      {dust.map((particle) => (
        <span
          key={particle.id}
          className="absolute rounded-full"
          style={{
            top: particle.top,
            left: particle.left,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            backgroundColor: particle.color,
            boxShadow: `0 0 10px ${particle.color}`,
            animation: `drift-dust ${particle.duration}s linear ${particle.delay}s infinite`,
          }}
        />
      ))}

      {/* Soft Horizon Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 40%, transparent 35%, rgba(5,4,10,0.68) 100%)",
        }}
      />
    </div>
  );
}
