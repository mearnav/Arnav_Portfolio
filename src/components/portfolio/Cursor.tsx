"use client";
import { useEffect, useState } from "react";

export default function Cursor() {
  const [hasMounted, setHasMounted] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [follower, setFollower] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setHasMounted(true);
  }, []);

  useEffect(() => {
    const move = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  useEffect(() => {
    let animId: number;
    const animate = () => {
      setFollower(prev => {
        const dx = pos.x - prev.x;
        const dy = pos.y - prev.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const speed = dist > 7 ? 0.35 : 0.18;
        return {
          x: prev.x + dx * speed,
          y: prev.y + dy * speed,
        };
      });
      animId = requestAnimationFrame(animate);
    };
    animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, [pos]);

  if (!hasMounted) return null;

  return (
    <>
      <style>{`* { cursor: none !important; }`}</style>

      {/* Grey circle */}
      <div style={{
        position: "fixed",
        left: follower.x,
        top: follower.y,
        width: 22,
        height: 22,
        borderRadius: "50%",
        background: "rgba(150,150,150,0.5)",
        transform: "translate(-50%, -50%)",
        pointerEvents: "none",
        zIndex: 9998,
      }} />

      {/* White dot */}
      <div style={{
        position: "fixed",
        left: pos.x,
        top: pos.y,
        width: 8,
        height: 8,
        borderRadius: "50%",
        background: "white",
        transform: "translate(-50%, -50%)",
        pointerEvents: "none",
        zIndex: 9999,
      }} />
    </>
  );
}