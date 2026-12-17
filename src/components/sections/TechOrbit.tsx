"use client";

import type { ComponentType, CSSProperties } from "react";
import {
  SiPython, SiPandas, SiNumpy, SiScikitlearn, SiTensorflow, SiPytorch,
  SiPostgresql, SiDocker, SiGit, SiStreamlit, SiSpringboot, SiOpencv, SiJupyter, SiOpenjdk, SiAngular,
} from "react-icons/si";

type Item = { name: string; Icon?: ComponentType<{ style?: CSSProperties }>; color: string; text?: string };

const outer: Item[] = [
  { name: "TensorFlow", Icon: SiTensorflow, color: "#FF6F00" },
  { name: "PyTorch", Icon: SiPytorch, color: "#EE4C2C" },
  { name: "scikit-learn", Icon: SiScikitlearn, color: "#F7931E" },
  { name: "Pandas", Icon: SiPandas, color: "#E70488" },
  { name: "AWS", text: "aws", color: "#FF9900" },
  { name: "Docker", Icon: SiDocker, color: "#2496ED" },
  { name: "PostgreSQL", Icon: SiPostgresql, color: "#5b8dd6" },
  { name: "Streamlit", Icon: SiStreamlit, color: "#FF4B4B" },
  { name: "Spring Boot", Icon: SiSpringboot, color: "#6DB33F" },
  { name: "Java", Icon: SiOpenjdk, color: "#ED8B00" },
];
const inner: Item[] = [
  { name: "NumPy", Icon: SiNumpy, color: "#4DABCF" },
  { name: "OpenCV", Icon: SiOpencv, color: "#7d63f0" },
  { name: "Git", Icon: SiGit, color: "#F05032" },
  { name: "Jupyter", Icon: SiJupyter, color: "#F37626" },
  { name: "Angular", Icon: SiAngular, color: "#DD0031" },
];

function Tile({ item, size, spin }: { item: Item; size: string; spin: string }) {
  const { Icon } = item;
  return (
    <div
      title={item.name}
      className="tech-tile"
      style={{
        width: size,
        aspectRatio: "1",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "22%",
        background: "rgba(255,255,255,0.06)",
        border: "1px solid rgba(255,255,255,0.12)",
        boxShadow: "0 8px 30px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.08)",
        backdropFilter: "blur(6px)",
        animation: spin,
      }}
    >
      {Icon ? (
        <Icon style={{ width: "52%", height: "52%", color: item.color }} />
      ) : (
        <span style={{ color: item.color, fontWeight: 800, fontSize: "clamp(14px, 2.2vw, 22px)", letterSpacing: "-0.02em" }}>
          {item.text}
        </span>
      )}
    </div>
  );
}

function Ring({ items, radius, size, duration, reverse }: { items: Item[]; radius: number; size: string; duration: number; reverse?: boolean }) {
  const dir = reverse ? "reverse" : "normal";
  const counter = reverse ? "normal" : "reverse";
  return (
    <div style={{ position: "absolute", inset: 0, animation: `techSpin ${duration}s linear infinite ${dir}` }}>
      {items.map((item, i) => {
        const a = (i / items.length) * Math.PI * 2 - Math.PI / 2;
        return (
          <div
            key={item.name}
            style={{
              position: "absolute",
              left: `${50 + radius * Math.cos(a)}%`,
              top: `${50 + radius * Math.sin(a)}%`,
              width: size,
              transform: "translate(-50%, -50%)",
            }}
          >
            <Tile item={item} size="100%" spin={`techSpin ${duration}s linear infinite ${counter}`} />
          </div>
        );
      })}
    </div>
  );
}

export default function TechOrbit() {
  return (
    <div style={{ position: "relative", width: "min(440px, 84vw)", aspectRatio: "1", margin: "0 auto" }}>
      <style>{`
        @keyframes techSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @media (prefers-reduced-motion: reduce) { .tech-tile, .tech-tile * { animation: none !important; } }
      `}</style>

      <svg viewBox="0 0 100 100" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} aria-hidden="true">
        <g fill="none" stroke="rgba(255,255,255,0.09)" strokeWidth="0.25">
          <circle cx="50" cy="50" r="46" />
          <circle cx="50" cy="50" r="30" />
          <circle cx="50" cy="50" r="14" />
          <line x1="50" y1="2" x2="50" y2="98" />
          <line x1="2" y1="50" x2="98" y2="50" />
          <line x1="16" y1="16" x2="84" y2="84" />
          <line x1="84" y1="16" x2="16" y2="84" />
        </g>
      </svg>

      <div style={{ position: "absolute", inset: 0, animation: "none" }}>
        <Ring items={outer} radius={46} size="12%" duration={90} />
        <Ring items={inner} radius={27} size="12%" duration={70} reverse />
        <div style={{ position: "absolute", left: "50%", top: "50%", width: "15%", transform: "translate(-50%, -50%)" }}>
          <Tile item={{ name: "Python", Icon: SiPython, color: "#FFD43B" }} size="100%" spin="none" />
        </div>
      </div>
    </div>
  );
}
