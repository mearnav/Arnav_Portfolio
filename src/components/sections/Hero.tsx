"use client";
import { Reveal } from "@/components/portfolio";
import { profile } from "@/lib/portfolio-data";
import TechOrbit from "./TechOrbit";

const shadow = "0 0 8px rgba(3,0,20,1), 0 0 18px rgba(3,0,20,0.95), 0 0 36px rgba(3,0,20,0.85), 0 2px 4px rgba(3,0,20,1)";

export default function Hero() {
  return (
    <div style={{ position: "relative", minHeight: "100vh", marginTop: "-64px", overflow: "hidden" }}>
      <video
        autoPlay muted loop playsInline
        style={{
          position: "absolute",
          top: "calc(84px - 28.125vw)",
          left: 0,
          width: "100%",
          height: "auto",
          aspectRatio: "16 / 9",
          maskImage: "linear-gradient(to bottom, #000 70%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, #000 70%, transparent 100%)",
          transform: "rotate(180deg)",
          zIndex: -2,
          pointerEvents: "none",
        }}
      >
        <source src="/videos/blackhole.webm" type="video/webm" />
      </video>

      <section
        style={{
          position: "relative",
          zIndex: 3,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          paddingTop: "calc(64px + 7rem)",
          paddingBottom: "5rem",
        }}
      >
        <div className="mx-auto grid w-full max-w-[1700px] items-center gap-14 px-6 lg:grid-cols-2 lg:px-8 xl:px-12">
          <div className="text-left">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-1.5 text-sm text-slate-600">
                📍 {profile.location}
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="mt-6 text-5xl font-extrabold tracking-tight text-slate-900 sm:text-6xl xl:text-7xl" style={{ textShadow: shadow }}>
                {profile.name}
              </h1>
            </Reveal>
            <Reveal delay={0.15}>
              <p
                className="mt-3 text-2xl font-semibold sm:text-3xl"
                style={{
                  background: "linear-gradient(90deg, #a78bfa, #60a5fa, #22d3ee)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                {profile.role}
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-xl text-base text-slate-600 sm:text-lg" style={{ textShadow: shadow }}>
                {profile.summary}
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href="#contact" className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800 transition">
                  Get in Touch
                </a>
                <a href="#projects" className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 transition">
                  View Work
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.25} className="lg:justify-self-end lg:pr-4 xl:pr-10">
            <TechOrbit />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
