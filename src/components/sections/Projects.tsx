"use client";

import { useState, useEffect } from "react";
import { Reveal } from "@/components/portfolio";
import { projects } from "@/lib/portfolio-data";

const neonColors = [
  { color: "#ff2d78", glow: "rgba(255,45,120,0.6)", dim: "rgba(255,45,120,0.15)" },
  { color: "#00f5ff", glow: "rgba(0,245,255,0.6)", dim: "rgba(0,245,255,0.15)" },
  { color: "#ffe600", glow: "rgba(255,230,0,0.6)", dim: "rgba(255,230,0,0.15)" },
  { color: "#a855f7", glow: "rgba(168,85,247,0.6)", dim: "rgba(168,85,247,0.15)" },
  { color: "#00ff88", glow: "rgba(0,255,136,0.6)", dim: "rgba(0,255,136,0.15)" },
  { color: "#ff6b00", glow: "rgba(255,107,0,0.6)", dim: "rgba(255,107,0,0.15)" },
  { color: "#ff2d78", glow: "rgba(255,45,120,0.6)", dim: "rgba(255,45,120,0.15)" },
];

function NeonCard({ p, i }: { p: (typeof projects)[0]; i: number }) {
  const [hovered, setHovered] = useState(false);
  const neon = neonColors[i % neonColors.length];

  return (
    <div
      className="relative cursor-default transition-all duration-500"
      style={{
        borderRadius: "4px",
        backgroundColor: hovered ? "#050510" : "transparent",
        border: `1px solid ${hovered ? neon.color : "rgba(255,255,255,0.1)"}`,
        padding: "24px",
        boxShadow: hovered
          ? `0 0 10px ${neon.glow}, 0 0 30px ${neon.glow}, 0 0 60px ${neon.dim}, inset 0 0 30px ${neon.dim}`
          : "none",
        transform: hovered ? "translateY(-4px)" : "none",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Scanline effect */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.1) 2px, rgba(0,0,0,0.1) 4px)",
          opacity: 0.5,
        }}
      />

      {/* Corner decorations */}
      {[
        "top-0 left-0 border-t-2 border-l-2",
        "top-0 right-0 border-t-2 border-r-2",
        "bottom-0 left-0 border-b-2 border-l-2",
        "bottom-0 right-0 border-b-2 border-r-2",
      ].map((pos, j) => (
        <div
          key={j}
          className={`absolute w-3 h-3 ${pos} transition-all duration-300`}
          style={{
            borderColor: hovered ? neon.color : "rgba(255,255,255,0.2)",
            boxShadow: hovered ? `0 0 8px ${neon.glow}` : "none",
          }}
        />
      ))}

      {/* Project number */}
      <div
        className="relative text-xs font-mono font-bold tracking-widest mb-4 flex items-center gap-2"
        style={{
          color: hovered ? neon.color : "rgba(255,255,255,0.3)",
          textShadow: hovered ? `0 0 10px ${neon.color}` : "none",
          transition: "all 0.3s ease",
        }}
      >
        <span>{String(i + 1).padStart(2, "0")}</span>
        <span>▶ PROJECT</span>
      </div>

      {/* Neon divider */}
      <div
        className="mb-4 h-px w-full transition-all duration-300"
        style={{
          backgroundColor: hovered ? neon.color : "rgba(255,255,255,0.1)",
          boxShadow: hovered ? `0 0 8px ${neon.glow}` : "none",
        }}
      />

      {/* Title */}
      <h3
        className="relative text-base font-mono font-bold transition-all duration-300"
        style={{
          color: hovered ? "#ffffff" : "rgba(255,255,255,0.7)",
          textShadow: hovered ? `0 0 20px ${neon.color}, 0 0 40px ${neon.dim}` : "none",
          letterSpacing: "0.05em",
        }}
      >
        {p.title}
      </h3>

      {/* Hover hint */}
      {!hovered && (
        <p
          className="mt-2 text-xs font-mono animate-pulse"
          style={{
            color: "rgba(255,255,255,0.7)",
            textShadow: "0 0 8px rgba(255,255,255,0.5)",
          }}
        >
          ▷ hover to expand
        </p>
      )}

      {/* Expanded content */}
      <div
        className="overflow-hidden transition-all duration-500"
        style={{
          maxHeight: hovered ? "600px" : "0px",
          opacity: hovered ? 1 : 0,
        }}
      >
        <p
          className="relative text-xs leading-5 mt-4 font-mono"
          style={{ color: "rgba(255,255,255,0.65)" }}
        >
          {p.desc}
        </p>

        <div className="relative flex flex-wrap gap-2 mt-4">
          {p.tags.map((t, j) => (
            <span
              key={t}
              className="px-2 py-0.5 text-xs font-mono transition-all duration-300"
              style={{
                color: neon.color,
                border: `1px solid ${neon.color}`,
                boxShadow: `0 0 6px ${neon.glow}`,
                borderRadius: "2px",
                textShadow: `0 0 6px ${neon.color}`,
                transitionDelay: `${j * 30}ms`,
                opacity: hovered ? 1 : 0,
                transform: hovered ? "translateY(0)" : "translateY(8px)",
              }}
            >
              #{t}
            </span>
          ))}
        </div>

        {p.code && (
          <div className="relative flex justify-center mt-6">
            <a
              href={p.code}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-mono font-bold text-sm px-6 py-2.5 transition-all duration-300 hover:scale-105"
              style={{
                color: "#050510",
                backgroundColor: neon.color,
                border: `2px solid ${neon.color}`,
                borderRadius: "2px",
                boxShadow: `0 0 15px ${neon.glow}, 0 0 30px ${neon.dim}`,
                textShadow: "none",
                letterSpacing: "0.1em",
              }}
              onClick={e => e.stopPropagation()}
            >
              🐙 [ VIEW CODE ]
            </a>
          </div>
        )}

        <div
          className="relative text-center mt-4 text-xs font-mono animate-pulse"
          style={{
            color: neon.color,
            textShadow: `0 0 8px ${neon.glow}`,
            letterSpacing: "0.1em",
          }}
        >
          ● PRESS START
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  if (!hasMounted) return <section id="projects" className="scroll-mt-28 py-24" />;

  return (
    <section id="projects" className="scroll-mt-28 py-24">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <Reveal>
          <span className="text-xs font-semibold tracking-widest text-blue-600">
            PORTFOLIO
          </span>
          <h2
            className="mt-3 text-4xl font-extrabold tracking-tight"
            style={{
              fontFamily: "monospace",
              color: "#ffffff",
              textShadow: "0 0 20px rgba(0,245,255,0.5), 0 0 40px rgba(0,245,255,0.2)",
            }}
          >
            Featured Projects
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            From data science and GenAI pipelines to computer vision and analytics dashboards, built end-to-end and deployed
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06}>
              <NeonCard p={p} i={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}