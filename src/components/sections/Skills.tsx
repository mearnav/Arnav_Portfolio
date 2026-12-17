"use client";
import { useState, useEffect, useRef } from "react";
import { Reveal } from "@/components/portfolio";
import { skillCards } from "@/lib/portfolio-data";

const categoryColors = [
  { color: "#3b82f6", glow: "rgba(59,130,246,0.6)", prompt: "python@ds" },
  { color: "#10b981", glow: "rgba(16,185,129,0.6)", prompt: "analyst@bi" },
  { color: "#8b5cf6", glow: "rgba(139,92,246,0.6)", prompt: "ml@engine" },
  { color: "#f59e0b", glow: "rgba(245,158,11,0.6)", prompt: "data@sci" },
  { color: "#ef4444", glow: "rgba(239,68,68,0.6)", prompt: "sql@db" },
  { color: "#06b6d4", glow: "rgba(6,182,212,0.6)", prompt: "aws@cloud" },
  { color: "#ec4899", glow: "rgba(236,72,153,0.6)", prompt: "dev@tools" },
];

const icons = ["⌘","🧠","📊","📈","🗄️","☁️","🧰"];

function TerminalCard({ card, colorIdx }: { card: typeof skillCards[0]; colorIdx: number }) {
  const [hovered, setHovered]         = useState(false);
  const [visibleCount, setVisibleCount] = useState(0);
  const [typedChars, setTypedChars]   = useState(0);
  const [phase, setPhase]             = useState<"idle"|"typing-cmd"|"showing">("idle");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const palette  = categoryColors[colorIdx % categoryColors.length];
  const command  = `list --skills ${card.title.toLowerCase().replace(/\s+/g, "-")}`;

  const clear = () => { if (timerRef.current) clearTimeout(timerRef.current); };

  useEffect(() => {
    clear();
    if (hovered) {
      setPhase("typing-cmd");
      setTypedChars(0);
      setVisibleCount(0);
    } else {
      setPhase("idle");
      setTypedChars(0);
      setVisibleCount(0);
    }
  }, [hovered]);

  // Type command character by character
  useEffect(() => {
    if (phase !== "typing-cmd") return;
    if (typedChars < command.length) {
      timerRef.current = setTimeout(() => setTypedChars(c => c + 1), 38);
    } else {
      timerRef.current = setTimeout(() => setPhase("showing"), 200);
    }
    return clear;
  }, [phase, typedChars, command.length]);

  // Show skills one by one
  useEffect(() => {
    if (phase !== "showing") return;
    if (visibleCount < card.chips.length) {
      timerRef.current = setTimeout(() => setVisibleCount(c => c + 1), 80);
    }
    return clear;
  }, [phase, visibleCount, card.chips.length]);

  return (
    <div
      className="relative rounded-lg overflow-hidden transition-all duration-300 cursor-default"
      style={{
        border: `1px solid ${hovered ? palette.color + "60" : "rgba(255,255,255,0.08)"}`,
        background: hovered ? "#0a0a14" : "rgba(6,6,18,0.92)",
        boxShadow: hovered
          ? `0 0 28px ${palette.glow.replace("0.6","0.12")}, inset 0 0 40px rgba(0,0,0,0.4)`
          : "none",
        backdropFilter: "blur(6px)",
        fontFamily: "'Courier New', Courier, monospace",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Title bar */}
      <div
        className="flex items-center gap-2 px-4 py-2.5"
        style={{
          background: hovered ? `${palette.color}18` : "rgba(255,255,255,0.03)",
          borderBottom: `1px solid ${hovered ? palette.color + "30" : "rgba(255,255,255,0.06)"}`,
        }}
      >
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full" style={{ background: "#ff5f57" }} />
          <div className="w-3 h-3 rounded-full" style={{ background: "#febc2e" }} />
          <div className="w-3 h-3 rounded-full" style={{ background: "#28c840" }} />
        </div>
        <span className="text-xs ml-2 flex-1 text-center" style={{ color: "rgba(255,255,255,0.35)" }}>
          {palette.prompt}@arnav-portfolio ~ zsh
        </span>
        <span className="text-lg">{icons[colorIdx % 7]}</span>
      </div>

      {/* Terminal body */}
      <div className="px-4 py-4" style={{ minHeight: "230px" }}>

        {/* Idle state */}
        {!hovered && (
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span style={{ color: palette.color }}>❯</span>
              <span className="text-slate-500 text-sm animate-pulse">_</span>
            </div>
            <div className="mt-3 text-center pt-4">
              <div className="inline-flex flex-col items-center gap-2">
                <span className="text-2xl">{icons[colorIdx % 7]}</span>
                <span className="font-bold text-white text-sm">{card.title}</span>
                <span className="text-xs" style={{ color: palette.color }}>
                  {card.chips.length} skills
                </span>
                <span className="text-xs text-slate-600 animate-pulse mt-1">
                  hover to run
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Hovered — terminal running */}
        {hovered && (
          <div className="flex flex-col gap-1">
            {/* Typed command */}
            <div className="flex items-center gap-2 text-sm mb-2">
              <span style={{ color: palette.color }} className="font-bold">❯</span>
              <span style={{ color: palette.color }}>
                {command.slice(0, typedChars)}
              </span>
              {phase === "typing-cmd" && (
                <span
                  className="inline-block w-2 h-4 ml-0.5"
                  style={{
                    background: palette.color,
                    animation: "termBlink 0.6s step-end infinite",
                  }}
                />
              )}
            </div>

            {/* Output header */}
            {phase === "showing" && (
              <div className="text-xs mb-2" style={{ color: "rgba(255,255,255,0.3)" }}>
                ── {card.title} ── {card.chips.length} found ──
              </div>
            )}

            {/* Skills printing one by one */}
            <div className="flex flex-wrap gap-1.5">
              {card.chips.slice(0, visibleCount).map((chip) => (
                <span
                  key={chip}
                  className="text-xs px-2 py-0.5 rounded font-mono"
                  style={{
                    color: palette.color,
                    background: `${palette.color}15`,
                    border: `1px solid ${palette.color}40`,
                    textShadow: `0 0 6px ${palette.glow}`,
                    animation: "termFadeIn 0.15s ease-out forwards",
                  }}
                >
                  ✓ {chip}
                </span>
              ))}
              {/* Running cursor */}
              {phase === "showing" && visibleCount < card.chips.length && (
                <span
                  className="inline-block w-2 h-5 self-center"
                  style={{
                    background: palette.color,
                    animation: "termBlink 0.5s step-end infinite",
                  }}
                />
              )}
            </div>

            {/* Done */}
            {phase === "showing" && visibleCount === card.chips.length && (
              <div className="mt-3 text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
                <span style={{ color: palette.color }}>✔</span> process exited with code 0
              </div>
            )}
          </div>
        )}
      </div>

      {/* Status bar */}
      <div
        className="px-4 py-1.5 flex items-center justify-between text-xs"
        style={{
          borderTop: `1px solid ${hovered ? palette.color + "25" : "rgba(255,255,255,0.05)"}`,
          background: hovered ? `${palette.color}08` : "transparent",
        }}
      >
        <span style={{ color: palette.color }}>● {card.title}</span>
        <span className="text-slate-600">utf-8  zsh</span>
      </div>

      <style>{`
        @keyframes termBlink  { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes termFadeIn { from{opacity:0;transform:translateX(-4px)} to{opacity:1;transform:none} }
      `}</style>
    </div>
  );
}

export default function Skills() {
  const [hasMounted, setHasMounted] = useState(false);
  useEffect(() => { setHasMounted(true); }, []);
  if (!hasMounted) return <section id="skills" className="scroll-mt-28 py-24" />;

  return (
    <section id="skills" className="scroll-mt-28 py-24 overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <Reveal>
          <span className="text-xs font-semibold tracking-widest text-blue-600">EXPERTISE</span>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-white">
            Skills &amp; Technologies
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-400">
            From Python, SQL, and data science to AWS, deep learning, and BI dashboards — tools I use to deliver results
          </p>
        </Reveal>

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillCards.map((card, i) => (
            <Reveal key={card.title} delay={i * 0.07}>
              <TerminalCard card={card} colorIdx={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}