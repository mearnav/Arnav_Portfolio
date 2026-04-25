"use client";
import { useState, useEffect } from "react";
import { Reveal } from "@/components/portfolio";
import { skillCards } from "@/lib/portfolio-data";

const planetColors = [
  { color: "#3b82f6", glow: "rgba(59,130,246,0.4)", ring: "rgba(59,130,246,0.3)" },
  { color: "#10b981", glow: "rgba(16,185,129,0.4)", ring: "rgba(16,185,129,0.3)" },
  { color: "#8b5cf6", glow: "rgba(139,92,246,0.4)", ring: "rgba(139,92,246,0.3)" },
  { color: "#f59e0b", glow: "rgba(245,158,11,0.4)", ring: "rgba(245,158,11,0.3)" },
  { color: "#ef4444", glow: "rgba(239,68,68,0.4)", ring: "rgba(239,68,68,0.3)" },
  { color: "#06b6d4", glow: "rgba(6,182,212,0.4)", ring: "rgba(6,182,212,0.3)" },
  { color: "#ec4899", glow: "rgba(236,72,153,0.4)", ring: "rgba(236,72,153,0.3)" },
];

const icons = ["⌘", "🧠", "📊", "📈", "🗄️", "☁️", "🧰"];

const blastDirections = [
  { x: "-120px", y: "-100px" }, { x: "120px", y: "-100px" },
  { x: "-150px", y: "0px" },   { x: "150px", y: "0px" },
  { x: "-120px", y: "100px" }, { x: "120px", y: "100px" },
  { x: "0px", y: "-140px" },   { x: "0px", y: "140px" },
  { x: "-80px", y: "-120px" }, { x: "80px", y: "-120px" },
];

export default function Skills() {
  const [hasMounted, setHasMounted] = useState(false);
  const [activePlanet, setActivePlanet] = useState<number | null>(null);
  const [leavingPlanet, setLeavingPlanet] = useState<number | null>(null);
  const [angles, setAngles] = useState<number[]>(skillCards.map(() => 0));

  useEffect(() => {
    setHasMounted(true);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setAngles(prev =>
        prev.map((a, i) => activePlanet === i ? a : (a + 0.4) % 360)
      );
    }, 30);
    return () => clearInterval(interval);
  }, [activePlanet]);

  const handleMouseEnter = (i: number) => {
    setLeavingPlanet(null);
    setActivePlanet(i);
  };

  const handleMouseLeave = (i: number) => {
    setLeavingPlanet(i);
    setActivePlanet(null);
    setTimeout(() => setLeavingPlanet(null), 500);
  };

  if (!hasMounted) return <section id="skills" className="scroll-mt-28 py-24" />;

  return (
    <section id="skills" className="scroll-mt-28 py-24 overflow-hidden">
      <style>{`
        @keyframes chipBlastIn {
          0% { opacity: 0; transform: scale(0) translate(var(--bx), var(--by)); }
          60% { transform: scale(1.15) translate(0, 0); }
          100% { opacity: 1; transform: scale(1) translate(0, 0); }
        }
        @keyframes chipBlastOut {
          0% { opacity: 1; transform: scale(1) translate(0, 0); }
          100% { opacity: 0; transform: scale(0) translate(var(--bx), var(--by)); }
        }
        @keyframes chipPulse {
          0%, 100% { box-shadow: 0 0 6px var(--chip-glow); }
          50% { box-shadow: 0 0 16px var(--chip-glow), 0 0 30px var(--chip-glow); }
        }
        @keyframes starTwinkle {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
        .chip-blast-in {
          animation: chipBlastIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards,
                chipPulse 3s ease-in-out infinite 0.5s;
        }
        .chip-blast-out {
          animation: chipBlastOut 0.4s ease-in forwards;
        }
      `}</style>

      <div className="mx-auto max-w-6xl px-6 text-center">
        <Reveal>
          <span className="text-xs font-semibold tracking-widest text-blue-600">EXPERTISE</span>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900">
            Skills &amp; Technologies
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            From Python, SQL, and data science to AWS, deep learning, and BI dashboards — tools I use to deliver results
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div
            className="mt-16 rounded-3xl overflow-hidden"
            style={{ backgroundColor: "#020817", border: "1px solid rgba(255,255,255,0.06)" }}
          >
            <div className="relative">
              {/* Stars — deterministic */}
              {[...Array(60)].map((_, i) => (
                <div
                  key={i}
                  className="absolute rounded-full bg-white pointer-events-none"
                  style={{
                    width: (i % 2) + 1 + "px",
                    height: (i % 2) + 1 + "px",
                    top: ((i * 17) % 100) + "%",
                    left: ((i * 23) % 100) + "%",
                    animation: `starTwinkle ${(i % 3) + 2}s ease-in-out infinite`,
                    animationDelay: `${i % 3}s`,
                  }}
                />
              ))}

              <div className="relative z-10 divide-y divide-white/5">
                {skillCards.map((card, i) => {
                  const palette = planetColors[i % planetColors.length];
                  const isActive = activePlanet === i;
                  const isLeaving = leavingPlanet === i;
                  const orbitRadius = 100;
                  const numChips = card.chips.length;

                  return (
                    <div
                      key={card.title}
                      className="relative px-8 py-16 transition-all duration-500"
                      style={{
                        backgroundColor: isActive ? "rgba(255,255,255,0.03)" : "transparent",
                      }}
                      onMouseEnter={() => handleMouseEnter(i)}
                      onMouseLeave={() => handleMouseLeave(i)}
                    >
                      <div className="flex flex-col items-center gap-8">

                        {/* Planet + orbit */}
                        <div
                          className="relative flex items-center justify-center"
                          style={{ width: "250px", height: "250px" }}
                        >
                          {/* Orbit rings */}
                          {[1, 0.65].map((scale, ri) => (
                            <div
                              key={ri}
                              className="absolute rounded-full border"
                              style={{
                                width: orbitRadius * 2 * scale + "px",
                                height: orbitRadius * 2 * scale + "px",
                                borderColor: isActive ? palette.ring : "rgba(255,255,255,0.08)",
                                borderStyle: ri === 0 ? "dashed" : "solid",
                                borderWidth: "1px",
                                transition: "border-color 0.3s ease",
                              }}
                            />
                          ))}

                          {/* Orbiting skill chips */}
                          {!isActive && !isLeaving && card.chips.slice(0, 6).map((chip, j) => {
                            const chipAngle = ((angles[i] + (360 / Math.min(numChips, 6)) * j) * Math.PI) / 180;
                            const cx = Math.cos(chipAngle) * orbitRadius;
                            const cy = Math.sin(chipAngle) * orbitRadius;
                            return (
                              <div
                                key={chip}
                                className="absolute flex items-center justify-center rounded-full text-xs font-medium px-2 py-1 whitespace-nowrap"
                                style={{
                                  transform: `translate(calc(${cx}px - 50%), calc(${cy}px - 50%))`,
                                  left: "50%",
                                  top: "50%",
                                  backgroundColor: "rgba(255,255,255,0.06)",
                                  color: palette.color,
                                  border: `1px solid ${palette.color}40`,
                                  fontSize: "10px",
                                  maxWidth: "80px",
                                  overflow: "hidden",
                                  textOverflow: "ellipsis",
                                }}
                              >
                                {chip.length > 8 ? chip.slice(0, 8) + "…" : chip}
                              </div>
                            );
                          })}

                          {/* Planet */}
                          <div
                            className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full text-3xl transition-all duration-300"
                            style={{
                              backgroundColor: palette.color,
                              boxShadow: isActive
                                ? `0 0 40px ${palette.glow}, 0 0 80px ${palette.ring}`
                                : `0 0 15px ${palette.glow}`,
                              transform: isActive ? "scale(1.2)" : "scale(1)",
                            }}
                          >
                            {icons[i % icons.length]}
                          </div>
                        </div>

                        {/* Title + chips */}
                        <div className="text-center w-full max-w-2xl">
                          <div className="flex items-center justify-center gap-3 mb-3">
                            <h3 className="text-2xl font-bold text-white">{card.title}</h3>
                            <span
                              className="text-xs px-2 py-0.5 rounded-full font-medium"
                              style={{
                                backgroundColor: `${palette.color}20`,
                                color: palette.color,
                                border: `1px solid ${palette.color}40`,
                              }}
                            >
                              {card.chips.length} skills
                            </span>
                          </div>

                          {!isActive && !isLeaving && (
                            <p className="text-sm text-slate-600 italic">
                              ✦ Hover to explore skills...
                            </p>
                          )}

                          {(isActive || isLeaving) && (
                            <div className="flex flex-wrap justify-center gap-2 mt-4">
                              {card.chips.map((chip, j) => {
                                const dir = blastDirections[j % blastDirections.length];
                                return (
                                  <span
                                    key={chip}
                                    className={isLeaving ? "chip-blast-out" : "chip-blast-in"}
                                    style={{
                                      display: "inline-flex",
                                      alignItems: "center",
                                      borderRadius: "9999px",
                                      padding: "6px 14px",
                                      fontSize: "12px",
                                      fontWeight: 500,
                                      backgroundColor: `${palette.color}15`,
                                      color: palette.color,
                                      border: `1px solid ${palette.color}50`,
                                      "--chip-glow": palette.glow,
                                      "--bx": dir.x,
                                      "--by": dir.y,
                                      animationDelay: `${j * 0.04}s`,
                                    } as React.CSSProperties}
                                  >
                                    ✦ {chip}
                                  </span>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}