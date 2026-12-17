"use client";

import { useEffect, useRef } from "react";

// 3D starfield: points scattered through space, seen with perspective and
// drifting slowly toward the upper-left (same idea as a react-three-fiber
// <Points> sphere, drawn with a plain 2D canvas so no extra packages are needed).
export default function StarField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, raf = 0, last = 0;

    // Stars fill a box and drift toward the upper-left (coming in from the right
    // and bottom-right). They wrap around, so the field never runs out.
    const COUNT = 4000;
    const BX = 2.3, BY = 1.4, BZ = 1.2;
    const VX = -0.015, VY = 0.008; // world units per second
    const pts = new Float32Array(COUNT * 3);
    const seed = new Float32Array(COUNT * 2); // brightness, twinkle phase
    for (let i = 0; i < COUNT; i++) {
      pts[i * 3] = (Math.random() * 2 - 1) * BX;
      pts[i * 3 + 1] = (Math.random() * 2 - 1) * BY;
      pts[i * 3 + 2] = (Math.random() * 2 - 1) * BZ;
      seed[i * 2] = 0.35 + Math.random() * 0.65;
      seed[i * 2 + 1] = Math.random() * Math.PI * 2;
    }

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const CAM = 1; // camera sits 1 unit from the centre, inside the sphere
    const frame = (ms: number) => {
      const dt = last ? Math.min((ms - last) / 1000, 0.05) : 0;
      last = ms;
      if (!reduce) {
        for (let i = 0; i < COUNT; i++) {
          let x = pts[i * 3] + VX * dt;
          let y = pts[i * 3 + 1] + VY * dt;
          if (x < -BX) x += 2 * BX;
          if (y > BY) y -= 2 * BY;
          pts[i * 3] = x;
          pts[i * 3 + 1] = y;
        }
      }
      const f = (h / 2) / Math.tan((75 * Math.PI) / 360); // 75deg vertical fov
      const cx = w / 2, cy = h / 2;
      const t = ms / 1000;

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#ffffff";
      for (let i = 0; i < COUNT; i++) {
        const x2 = pts[i * 3], y1 = pts[i * 3 + 1], z2 = pts[i * 3 + 2];
        const zc = CAM - z2; // distance in front of the camera
        if (zc < 0.08) continue;
        const sx = cx + (x2 * f) / zc;
        const sy = cy - (y1 * f) / zc;
        if (sx < -4 || sx > w + 4 || sy < -4 || sy > h + 4) continue;
        const size = Math.min(3.2, Math.max(0.5, (0.0018 * (h / 2)) / zc));
        const tw = reduce ? 1 : 0.8 + 0.2 * Math.sin(t * 0.9 + seed[i * 2 + 1]);
        ctx.globalAlpha = Math.min(1, seed[i * 2] * tw * (0.55 + 0.45 / zc));
        ctx.beginPath();
        ctx.arc(sx, sy, size, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    };

    resize();
    raf = requestAnimationFrame(frame);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      style={{ position: "fixed", inset: 0, zIndex: -1, pointerEvents: "none" }}
    />
  );
}
