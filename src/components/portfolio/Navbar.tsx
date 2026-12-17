"use client";

import React, { useEffect, useState } from "react";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Education", href: "#education" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [hasMounted, setHasMounted] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState<string | null>(null);
  const [clickedLink, setClickedLink] = useState<string | null>(null);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const aboutEl = document.querySelector("#about");
      const aboutTop = aboutEl ? aboutEl.getBoundingClientRect().top : Infinity;

      if (window.scrollY < 100 || aboutTop > 200) {
        setActiveLink(null);
        return;
      }

      let current: string | null = null;

      navLinks.forEach(({ href }) => {
        const el = document.querySelector(href);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight / 2 && rect.bottom >= 80) {
          current = href;
        }
      });

      setActiveLink(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    setClickedLink(href);
    setActiveLink(href);
    setTimeout(() => setClickedLink(null), 600);
    const el = document.querySelector(href);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (!hasMounted) return <header className="sticky top-0 z-50 w-full h-16" />;

  return (
    <header
      className={[
        "sticky top-0 z-50 w-full border-b transition-all duration-300",
        isScrolled
          ? "bg-slate-950/80 backdrop-blur border-slate-800"
          : "bg-[rgba(3,0,20,0.55)] backdrop-blur-md border-white/5",
      ].join(" ")}
    >
      <style>{`
        @keyframes navPing {
          0% { transform: scale(1); opacity: 1; }
          100% { transform: scale(2.5); opacity: 0; }
        }
        @keyframes navSlideIn {
          from { opacity: 0; transform: scaleX(0); }
          to { opacity: 1; transform: scaleX(1); }
        }
        .nav-underline {
          position: absolute;
          bottom: -2px;
          left: 0;
          right: 0;
          height: 2px;
          background: #3b82f6;
          border-radius: 2px;
          box-shadow: 0 0 8px rgba(59,130,246,0.8);
          transform-origin: center;
          animation: navSlideIn 0.3s ease forwards;
        }
        @keyframes gradientSweep {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes hireRing {
          0% { transform: scale(1); opacity: 0.8; }
          100% { transform: scale(1.4); opacity: 0; }
        }
      `}</style>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">

        {/* Logo */}
        <button
          onClick={() => {
            setActiveLink(null);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="relative font-semibold tracking-tight text-white transition-all duration-300 hover:text-blue-400"
          style={{ letterSpacing: "0.1em" }}
        >
          AS
          <span
            className="absolute -top-0.5 -right-0.5 h-1.5 w-1.5 rounded-full bg-blue-500"
            style={{ boxShadow: "0 0 6px rgba(59,130,246,0.8)" }}
          />
        </button>

        {/* Nav links */}
        <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-[rgba(8,6,28,0.8)] px-2 py-1 text-sm backdrop-blur md:flex">
          {navLinks.map((item) => {
            const isActive = activeLink === item.href;
            const isClicked = clickedLink === item.href;

            return (
              <button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className="relative px-3 py-1.5 rounded-lg transition-all duration-300 group"
                style={{
                  color: isActive ? "#ffffff" : "rgba(255,255,255,0.85)",
                  backgroundColor: isActive ? "rgba(59,130,246,0.1)" : "transparent",
                }}
              >
                {isClicked && (
                  <span
                    className="absolute inset-0 rounded-lg"
                    style={{
                      backgroundColor: "rgba(59,130,246,0.2)",
                      animation: "navPing 0.6s ease-out forwards",
                    }}
                  />
                )}
                <span
                  className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  style={{ backgroundColor: "rgba(255,255,255,0.06)" }}
                />
                <span
                  className="relative font-medium transition-all duration-200 group-hover:text-white"
                  style={{ textShadow: isActive ? "0 0 12px rgba(59,130,246,0.6)" : "none" }}
                >
                  {item.name}
                </span>
                {isActive && <span className="nav-underline" />}
                <span
                  className="absolute -top-0.5 left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-blue-500 opacity-0 group-hover:opacity-100 transition-all duration-200"
                  style={{ boxShadow: "0 0 4px rgba(59,130,246,0.8)" }}
                />
              </button>
            );
          })}
        </nav>

        {/* Hire Me button */}
        <button
          onClick={() => scrollToSection("#contact")}
          className="relative rounded-full px-4 py-2 text-sm font-semibold text-white transition-all duration-300 overflow-hidden group hover:scale-105 active:scale-95"
          style={{
            backgroundColor: "#0f172a",
            border: "1px solid rgba(59,130,246,0.4)",
            boxShadow: "0 0 12px rgba(59,130,246,0.15)",
          }}
        >
          <span
            className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500"
            style={{
              background: "linear-gradient(90deg, rgba(59,130,246,0.3), rgba(139,92,246,0.3), rgba(59,130,246,0.3))",
              backgroundSize: "200% 100%",
              animation: "gradientSweep 1.5s ease infinite",
            }}
          />
          <span
            className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100"
            style={{
              border: "1px solid rgba(59,130,246,0.6)",
              animation: "hireRing 1s ease-out infinite",
            }}
          />
          <span className="relative inline-flex items-center gap-1.5 group-hover:text-blue-300 transition-colors duration-300">
            <span
              className="inline-block transition-all duration-300 group-hover:animate-bounce"
              style={{ animationDuration: "0.6s" }}
            >
              👋
            </span>
            Hire Me
          </span>
        </button>

      </div>
    </header>
  );
}