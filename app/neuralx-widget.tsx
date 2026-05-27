"use client";
import { useState, useEffect } from "react";
import { useLang } from "@/lib/store";

export function NeuralXWidget() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [pulse, setPulse] = useState(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setPulse(p => (p + 1) % 3), 800);
    return () => clearInterval(t);
  }, []);

  return (
    <>
      {/* Floating trigger button */}
      <div
        style={{
          position: "fixed",
          right: 0,
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 999,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
        }}
      >
        {/* Collapsed tab */}
        {!open && (
          <button
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onClick={() => setOpen(true)}
            style={{
              background: "linear-gradient(180deg, #7c3aed, #00d4ff)",
              border: "none",
              borderRadius: "12px 0 0 12px",
              padding: "16px 10px",
              cursor: "pointer",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8,
              boxShadow: hovered
                ? "0 0 30px rgba(124,58,237,0.6), -4px 0 20px rgba(0,212,255,0.3)"
                : "0 0 20px rgba(124,58,237,0.4)",
              transition: "all 0.3s ease",
              transform: hovered ? "translateX(-4px)" : "translateX(0)",
            }}
          >
            {/* Pulsing dots */}
            {[0, 1, 2].map(i => (
              <div
                key={i}
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: pulse === i ? "#fff" : "rgba(255,255,255,0.4)",
                  transition: "background 0.3s",
                }}
              />
            ))}
            <div style={{ writingMode: "vertical-rl", textOrientation: "mixed", transform: "rotate(180deg)" }}>
              <span style={{
                fontFamily: "Orbitron, monospace",
                fontSize: "0.6rem",
                fontWeight: 900,
                color: "#fff",
                letterSpacing: "0.12em",
              }}>
                NEURALX
              </span>
            </div>
            <span style={{ fontSize: "1rem" }}>🧠</span>
            <div style={{ writingMode: "vertical-rl", textOrientation: "mixed", transform: "rotate(180deg)" }}>
              <span style={{
                fontFamily: "Orbitron, monospace",
                fontSize: "0.55rem",
                color: "rgba(255,255,255,0.8)",
                letterSpacing: "0.1em",
              }}>
                RESEARCH
              </span>
            </div>
          </button>
        )}

        {/* Expanded panel */}
        {open && (
          <div
            style={{
              width: 340,
              background: "rgba(5,13,26,0.97)",
              border: "1px solid rgba(124,58,237,0.4)",
              borderRight: "none",
              borderRadius: "16px 0 0 16px",
              boxShadow: "0 0 60px rgba(124,58,237,0.25), 0 20px 60px rgba(0,0,0,0.6)",
              overflow: "hidden",
              animation: "slideInRight 0.35s cubic-bezier(0.34,1.56,0.64,1)",
            }}
          >
            {/* Header */}
            <div style={{
              padding: "14px 16px",
              background: "linear-gradient(135deg, rgba(124,58,237,0.3), rgba(0,212,255,0.15))",
              borderBottom: "1px solid rgba(124,58,237,0.3)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 8,
                  background: "linear-gradient(135deg, #7c3aed, #00d4ff)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "1rem",
                  boxShadow: "0 0 12px rgba(124,58,237,0.6)",
                }}>🧠</div>
                <div>
                  <p style={{
                    fontFamily: "Orbitron, monospace", fontSize: "0.8rem",
                    fontWeight: 900, color: "#fff", letterSpacing: "0.08em",
                  }}>NEURALX</p>
                  <p style={{ fontSize: "0.62rem", color: "rgba(255,255,255,0.5)", fontFamily: "Orbitron, monospace" }}>
                    SEM · CBA RESEARCH SYSTEM
                  </p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                style={{
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 6, width: 28, height: 28,
                  color: "rgba(255,255,255,0.6)", cursor: "pointer",
                  fontSize: "0.9rem", display: "flex", alignItems: "center", justifyContent: "center",
                }}
              >×</button>
            </div>

            {/* Preview iframe */}
            <div style={{ position: "relative", height: 220, overflow: "hidden" }}>
              <iframe
                src="https://adeeb13.github.io/SEM-CBA/"
                style={{
                  width: "133%",
                  height: "133%",
                  border: "none",
                  transform: "scale(0.75)",
                  transformOrigin: "top left",
                  pointerEvents: "none",
                }}
                title="NEURALX SEM-CBA Research"
                loading="lazy"
              />
              {/* Overlay to prevent iframe interaction inside panel */}
              <div style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(to bottom, transparent 60%, rgba(5,13,26,0.9) 100%)",
              }} />
              <div style={{
                position: "absolute", bottom: 10, left: 12,
                background: "rgba(5,13,26,0.85)", backdropFilter: "blur(8px)",
                border: "1px solid rgba(124,58,237,0.3)",
                borderRadius: 8, padding: "4px 10px",
              }}>
                <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.6rem", color: "#a78bfa" }}>
                  🔴 LIVE PREVIEW
                </p>
              </div>
            </div>

            {/* Info */}
            <div style={{ padding: "14px 16px" }}>
              <div style={{ marginBottom: 12 }}>
                <p style={{
                  fontFamily: "Orbitron, monospace", fontSize: "0.65rem",
                  color: "#a78bfa", letterSpacing: "0.12em", marginBottom: 6,
                }}>ABOUT THIS PROJECT</p>
                <p style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.7)", lineHeight: 1.7 }}>
                  {t(
                    "NEURALX is a 3D interactive research presentation built by co-founder Kazi Mahir Adeeb. It visualizes the SEM Adaptive Efficiency System — a Constraint-Based Autonomy framework at the intersection of AI and Physics.",
                    "NEURALX হলো সহ-প্রতিষ্ঠাতা কাজী মাহির আদিব নির্মিত একটি ৩D ইন্টারেক্টিভ গবেষণা উপস্থাপনা। এটি AI ও পদার্থবিজ্ঞানের সংযোগস্থলে SEM অ্যাডাপটিভ দক্ষতা সিস্টেম ভিজুয়ালাইজ করে।"
                  )}
                </p>
              </div>

              {/* Tags */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 14 }}>
                {["Three.js 3D", "Constraint-Based Autonomy", "AI × Physics", "Interactive Research", "SEM System"].map(tag => (
                  <span key={tag} style={{
                    padding: "3px 8px", borderRadius: 9999, fontSize: "0.62rem",
                    fontFamily: "Orbitron, monospace",
                    background: "rgba(124,58,237,0.12)",
                    border: "1px solid rgba(124,58,237,0.25)",
                    color: "#a78bfa",
                  }}>{tag}</span>
                ))}
              </div>

              {/* Stats row */}
              <div style={{
                display: "grid", gridTemplateColumns: "1fr 1fr 1fr",
                gap: 8, marginBottom: 14,
              }}>
                {[
                  { v: "360°", l: "3D View" },
                  { v: "60fps", l: "Real-time" },
                  { v: "6", l: "Sections" },
                ].map(s => (
                  <div key={s.l} style={{
                    textAlign: "center", padding: "8px",
                    background: "rgba(124,58,237,0.08)",
                    border: "1px solid rgba(124,58,237,0.2)",
                    borderRadius: 8,
                  }}>
                    <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.85rem", color: "#a78bfa", fontWeight: 900 }}>{s.v}</p>
                    <p style={{ fontSize: "0.6rem", color: "rgba(255,255,255,0.5)" }}>{s.l}</p>
                  </div>
                ))}
              </div>

              {/* CTA buttons */}
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <a
                  href="https://adeeb13.github.io/SEM-CBA/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                    padding: "10px", borderRadius: 10,
                    background: "linear-gradient(135deg, #7c3aed, #00d4ff)",
                    color: "#fff", textDecoration: "none",
                    fontFamily: "Orbitron, monospace", fontSize: "0.72rem",
                    fontWeight: 700, letterSpacing: "0.08em",
                    transition: "all 0.2s",
                    boxShadow: "0 4px 20px rgba(124,58,237,0.3)",
                  }}
                  onMouseEnter={e => (e.currentTarget.style.boxShadow = "0 8px 30px rgba(124,58,237,0.5)")}
                  onMouseLeave={e => (e.currentTarget.style.boxShadow = "0 4px 20px rgba(124,58,237,0.3)")}
                >
                  🚀 {t("LAUNCH NEURALX EXPERIENCE", "নিউরালX অভিজ্ঞতা চালু করুন")}
                </a>
                <a
                  href="https://adeeb13.github.io/SEM-CBA/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                    padding: "8px", borderRadius: 10,
                    background: "transparent",
                    border: "1px solid rgba(124,58,237,0.3)",
                    color: "#a78bfa", textDecoration: "none",
                    fontFamily: "Orbitron, monospace", fontSize: "0.65rem",
                    letterSpacing: "0.06em",
                  }}
                >
                  🔗 github.com/Adeeb13
                </a>
              </div>

              {/* Founder credit */}
              <div style={{
                marginTop: 12, padding: "8px 12px",
                background: "rgba(0,212,255,0.04)",
                border: "1px solid rgba(0,212,255,0.1)",
                borderRadius: 8,
                display: "flex", alignItems: "center", gap: 8,
              }}>
                <span style={{ fontSize: "1rem" }}>👨‍💻</span>
                <p style={{ fontSize: "0.68rem", color: "rgba(255,255,255,0.5)", lineHeight: 1.5 }}>
                  {t(
                    "Built by Kazi Mahir Adeeb — Co-Founder & Ethical AI Architect",
                    "নির্মিত কাজী মাহির আদিব দ্বারা — সহ-প্রতিষ্ঠাতা ও এথিক্যাল AI আর্কিটেক্ট"
                  )}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes slideInRight {
          from { transform: translateX(100%); opacity: 0; }
          to   { transform: translateX(0);    opacity: 1; }
        }
      `}</style>
    </>
  );
}
