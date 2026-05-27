"use client";
import { useState, useEffect, useRef } from "react";
import { useLang } from "@/lib/store";
import Link from "next/link";

// ─── Story frames for Lahi ────────────────────────────────
const LAHI_STORY = [
  {
    frame: 1,
    title: "Where it started",
    titleBn: "শুরুটা যেখানে",
    text: "A teenager from Kanaighat, Sylhet — with a broken Arduino kit and an unstoppable drive — began building robots in a room without air conditioning, watching YouTube tutorials until midnight.",
    textBn: "কানাইঘাট, সিলেট থেকে একজন কিশোর — একটি ভাঙা Arduino কিট আর অদম্য মনোবল নিয়ে — মধ্যরাত পর্যন্ত YouTube দেখে রোবট তৈরি শুরু করে।",
    accent: "#00d4ff",
  },
  {
    frame: 2,
    title: "The problem we saw",
    titleBn: "আমরা যে সমস্যা দেখলাম",
    text: "Robotics education in Bangladesh costs ৳50,000+ for basic courses. Most students can't afford it. The knowledge gap between rich and poor was becoming a technology gap.",
    textBn: "বাংলাদেশে রোবোটিক্স শিক্ষার মৌলিক কোর্সেও ৫০,০০০+ টাকা লাগে। বেশিরভাগ শিক্ষার্থী সামর্থ্য রাখে না। ধনী-গরিবের জ্ঞানের ফাঁকটা প্রযুক্তির ফাঁকে পরিণত হচ্ছিল।",
    accent: "#7c3aed",
  },
  {
    frame: 3,
    title: "What we are building",
    titleBn: "আমরা যা তৈরি করছি",
    text: "NexInnovator — the world's most accessible robotics education platform. Free. Bilingual. Built for students with ৳0 budget. Then proven on the world stage.",
    textBn: "NexInnovator — বিশ্বের সবচেয়ে সহজলভ্য রোবোটিক্স শিক্ষা প্ল্যাটফর্ম। বিনামূল্যে। দ্বিভাষিক। শূন্য বাজেটের শিক্ষার্থীদের জন্য। তারপর বিশ্বমঞ্চে প্রমাণিত।",
    accent: "#f0a500",
  },
  {
    frame: 4,
    title: "The future vision",
    titleBn: "ভবিষ্যতের দৃষ্টিভঙ্গি",
    text: "One million students across South Asia and beyond — building robots, solving real problems, representing their nations. The next generation of innovators starts here.",
    textBn: "দক্ষিণ এশিয়া ও তার বাইরে দশ লাখ শিক্ষার্থী — রোবট তৈরি করছে, বাস্তব সমস্যার সমাধান করছে, তাদের জাতিকে প্রতিনিধিত্ব করছে।",
    accent: "#10b981",
  },
];

// Lahi's photos — using placeholder backgrounds that represent real events
// (user will replace with actual image files in /public/founders/)
const LAHI_PHOTOS = [
  { src: "/founders/lahi-profile.jpeg", alt: "Abdur Rahman Lahi — World stage", label: "WYSII Bangkok 2026" },
  { src: "/founders/lahi-award.jpeg", alt: "Bronze Medal — AI-Powered Robot", label: "🥉 Bronze + Panel's Choice Award" },
  { src: "/founders/lahi-delegate.jpeg", alt: "International Delegate", label: "Representing 🇧🇩 Bangladesh" },
  { src: "/founders/lahi-ambassador.jpeg", alt: "Meeting Officials", label: "Bangladesh Embassy Bangkok" },
];

function StoryModal({ onClose, lang }: { onClose: () => void; lang: "en" | "bn" }) {
  const [frame, setFrame] = useState(0);
  const current = LAHI_STORY[frame];

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setFrame(f => Math.min(f + 1, LAHI_STORY.length - 1));
      if (e.key === "ArrowLeft") setFrame(f => Math.max(f - 1, 0));
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, zIndex: 9999,
        background: "rgba(3,10,20,0.97)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "1.5rem",
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          maxWidth: 680, width: "100%",
          background: "rgba(10,22,40,0.95)",
          border: `1px solid ${current.accent}40`,
          borderRadius: 24,
          padding: "3rem",
          boxShadow: `0 0 80px ${current.accent}20`,
          position: "relative",
        }}
      >
        {/* Close */}
        <button
          onClick={onClose}
          style={{
            position: "absolute", top: 16, right: 16,
            background: "transparent", border: "1px solid var(--border)",
            borderRadius: 8, color: "var(--text-muted)", cursor: "pointer",
            width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "1rem",
          }}
        >×</button>

        {/* Frame indicator */}
        <div style={{ display: "flex", gap: 6, marginBottom: "2rem" }}>
          {LAHI_STORY.map((_, i) => (
            <div
              key={i}
              onClick={() => setFrame(i)}
              style={{
                flex: 1, height: 3, borderRadius: 9999, cursor: "pointer",
                background: i <= frame ? current.accent : "var(--border)",
                transition: "background 0.4s",
              }}
            />
          ))}
        </div>

        {/* Content */}
        <div style={{ marginBottom: "2rem" }}>
          <p style={{
            fontFamily: "Orbitron, monospace", fontSize: "0.72rem",
            color: current.accent, letterSpacing: "0.15em", marginBottom: 12,
          }}>
            CHAPTER {frame + 1} / {LAHI_STORY.length}
          </p>
          <h2 style={{ fontSize: "2rem", marginBottom: 20, color: "var(--text)" }}>
            {lang === "en" ? current.title : current.titleBn}
          </h2>
          <p style={{
            color: "var(--text-sub)", fontSize: "1.05rem", lineHeight: 1.9,
            fontFamily: "Inter, sans-serif",
          }}>
            {lang === "en" ? current.text : current.textBn}
          </p>
        </div>

        {/* Navigation */}
        <div style={{ display: "flex", gap: 12 }}>
          <button
            onClick={() => setFrame(f => Math.max(f - 1, 0))}
            disabled={frame === 0}
            style={{
              padding: "10px 20px", borderRadius: 9999,
              background: "transparent", border: "1px solid var(--border)",
              color: frame === 0 ? "var(--text-muted)" : "var(--text)",
              cursor: frame === 0 ? "not-allowed" : "pointer",
              opacity: frame === 0 ? 0.4 : 1,
            }}
          >← Prev</button>
          {frame < LAHI_STORY.length - 1 ? (
            <button
              onClick={() => setFrame(f => f + 1)}
              style={{
                padding: "10px 24px", borderRadius: 9999,
                background: `linear-gradient(135deg, ${current.accent}, var(--violet))`,
                border: "none", color: "#fff", cursor: "pointer", flex: 1,
                fontFamily: "Orbitron, monospace", fontSize: "0.78rem", fontWeight: 700,
              }}
            >NEXT CHAPTER →</button>
          ) : (
            <button
              onClick={onClose}
              style={{
                padding: "10px 24px", borderRadius: 9999,
                background: "linear-gradient(135deg, var(--emerald), var(--cyan))",
                border: "none", color: "#fff", cursor: "pointer", flex: 1,
                fontFamily: "Orbitron, monospace", fontSize: "0.78rem", fontWeight: 700,
              }}
            >🚀 THE JOURNEY CONTINUES</button>
          )}
        </div>
      </div>
    </div>
  );
}

function LahiPhotoGallery() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setActive(a => (a + 1) % LAHI_PHOTOS.length), 3000);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{ position: "relative" }}>
      {/* Main photo */}
      <div style={{
        width: "100%", aspectRatio: "3/4", borderRadius: 20,
        overflow: "hidden", position: "relative",
        border: "1px solid rgba(0,212,255,0.2)",
        boxShadow: "0 0 60px rgba(0,212,255,0.1)",
      }}>
        {LAHI_PHOTOS.map((photo, i) => (
          <div
            key={i}
            style={{
              position: "absolute", inset: 0,
              opacity: i === active ? 1 : 0,
              transition: "opacity 0.8s ease",
            }}
          >
            {/* Fallback gradient when image not found */}
            <div style={{
              width: "100%", height: "100%",
              background: `linear-gradient(135deg, #0a1628 0%, #0f1e35 50%, #1a2d4a 100%)`,
              display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center",
            }}>
              <img
                src={photo.src}
                alt={photo.alt}
                style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", inset: 0 }}
                onError={e => { (e.target as HTMLImageElement).style.opacity = "0"; }}
              />
              {/* Overlay gradient */}
              <div style={{
                position: "absolute", bottom: 0, left: 0, right: 0, height: "40%",
                background: "linear-gradient(transparent, rgba(3,10,20,0.9))",
              }} />
            </div>
          </div>
        ))}

        {/* Event label */}
        <div style={{
          position: "absolute", bottom: 14, left: 14, right: 14,
          background: "rgba(10,22,40,0.85)", backdropFilter: "blur(10px)",
          border: "1px solid rgba(0,212,255,0.2)", borderRadius: 10,
          padding: "8px 14px",
        }}>
          <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.65rem", color: "var(--cyan)", letterSpacing: "0.1em" }}>
            {LAHI_PHOTOS[active].label}
          </p>
        </div>
      </div>

      {/* Thumbnail strip */}
      <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
        {LAHI_PHOTOS.map((photo, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            style={{
              flex: 1, aspectRatio: "1", borderRadius: 10, overflow: "hidden",
              border: i === active ? "2px solid var(--cyan)" : "2px solid transparent",
              cursor: "pointer", background: "#0a1628", padding: 0,
              transition: "border-color 0.3s",
            }}
          >
            <img
              src={photo.src}
              alt={photo.alt}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
              onError={e => { (e.target as HTMLImageElement).style.display = "none"; }}
            />
            <div style={{
              width: "100%", height: "100%",
              background: i === active
                ? "linear-gradient(135deg, rgba(0,212,255,0.3), rgba(124,58,237,0.3))"
                : "rgba(10,22,40,0.8)",
            }} />
          </button>
        ))}
      </div>
    </div>
  );
}

export default function FoundersPage() {
  const { t, lang } = useLang();
  const [showStory, setShowStory] = useState(false);
  const [hoverPlay, setHoverPlay] = useState(false);

  return (
    <div style={{ paddingTop: "4rem", paddingBottom: "6rem", background: "var(--bg-deep)", minHeight: "100vh" }}>
      {showStory && <StoryModal onClose={() => setShowStory(false)} lang={lang} />}

      {/* Hero headline */}
      <div className="nex-container" style={{ maxWidth: 1100 }}>
        <div style={{ textAlign: "center", marginBottom: "5rem" }}>
          <p style={{
            fontFamily: "Orbitron, monospace", fontSize: "0.75rem", letterSpacing: "0.2em",
            color: "var(--cyan)", marginBottom: 20, opacity: 0.8,
          }}>
            THE MINDS BEHIND THE MISSION
          </p>
          <h1 style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", lineHeight: 1.1, marginBottom: 20 }}>
            Not just students.{" "}
            <span style={{
              background: "linear-gradient(135deg, var(--cyan), var(--violet), var(--rose))",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>
              World-changers.
            </span>
          </h1>
          <p style={{ color: "var(--text-sub)", fontSize: "1.1rem", maxWidth: 560, margin: "0 auto", lineHeight: 1.8 }}>
            {t(
              "Two young innovators from Bangladesh who proved that access to resources is not a prerequisite for excellence.",
              "বাংলাদেশের দুই তরুণ উদ্ভাবক যারা প্রমাণ করেছে যে সম্পদের সুযোগ শ্রেষ্ঠত্বের পূর্বশর্ত নয়।"
            )}
          </p>
        </div>

        {/* ═══════════════════════════════════════════
            LAHI — CO-FOUNDER 1
        ═══════════════════════════════════════════ */}
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "4rem", alignItems: "start", marginBottom: "7rem",
        }}>
          {/* Photo gallery */}
          <div>
            <LahiPhotoGallery />
          </div>

          {/* Info */}
          <div>
            {/* Identity block */}
            <div style={{ marginBottom: "2rem" }}>
              <div style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                background: "rgba(0,212,255,0.08)", border: "1px solid rgba(0,212,255,0.2)",
                borderRadius: 9999, padding: "5px 14px", marginBottom: 16,
              }}>
                <div style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--cyan)", animation: "pulse-glow 2s infinite" }} />
                <span style={{ fontFamily: "Orbitron, monospace", fontSize: "0.68rem", color: "var(--cyan)", letterSpacing: "0.1em" }}>
                  CO-FOUNDER · LEAD ENGINEER
                </span>
              </div>

              <h2 style={{ fontSize: "2.8rem", lineHeight: 1.1, marginBottom: 8 }}>Abdur Rahman</h2>
              <h2 style={{ fontSize: "2.8rem", lineHeight: 1.1, color: "var(--cyan)", marginBottom: 16 }}>Lahi</h2>
              <p style={{ color: "var(--text-sub)", fontSize: "1rem", lineHeight: 1.7, fontStyle: "italic" }}>
                "Building the robotics future I couldn't access as a student."
              </p>
            </div>

            {/* Awards strip */}
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: "2rem" }}>
              {[
                { icon: "🥉", text: "Bronze Medal — WYSII Bangkok 2026", sub: "World Youth STEM Innovation Invention · Thailand", color: "#CD7F32" },
                { icon: "🏆", text: "Panel's Choice Award", sub: "Special Recognition · WYSII International", color: "var(--amber)" },
                { icon: "🇧🇩", text: "National Representative", sub: "Bangladesh — Robotics & Drone Category · BYSIS", color: "var(--emerald)" },
                { icon: "🤝", text: "Bangladesh Embassy Reception", sub: "Bangkok — Honoured by Ambassador", color: "var(--cyan)" },
              ].map(award => (
                <div key={award.icon} style={{
                  display: "flex", alignItems: "center", gap: 12,
                  padding: "12px 16px",
                  background: "var(--bg-card)", border: "1px solid var(--border)",
                  borderRadius: 12, borderLeft: `3px solid ${award.color}`,
                }}>
                  <span style={{ fontSize: "1.4rem", flexShrink: 0 }}>{award.icon}</span>
                  <div>
                    <p style={{ fontWeight: 700, fontSize: "0.88rem", color: "var(--text)" }}>{award.text}</p>
                    <p style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{award.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Story trigger — cinematic video-style block */}
            <div
              onClick={() => setShowStory(true)}
              onMouseEnter={() => setHoverPlay(true)}
              onMouseLeave={() => setHoverPlay(false)}
              style={{
                position: "relative", width: "100%", height: 180, borderRadius: 16,
                overflow: "hidden", cursor: "pointer",
                background: "linear-gradient(135deg, #030a14 0%, #0a1628 50%, #1a2d4a 100%)",
                border: "1px solid rgba(0,212,255,0.2)",
                transform: hoverPlay ? "scale(1.02)" : "scale(1)",
                transition: "transform 0.4s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.4s",
                boxShadow: hoverPlay ? "0 20px 60px rgba(0,212,255,0.3)" : "0 8px 30px rgba(0,0,0,0.4)",
              }}
            >
              {/* Background image attempt */}
              <img
                src="/founders/lahi-award.jpeg"
                alt="Story"
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.4 }}
                onError={e => { (e.target as HTMLImageElement).style.opacity = "0"; }}
              />

              {/* Gradient overlay */}
              <div style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(135deg, rgba(0,212,255,0.15), rgba(124,58,237,0.25))",
              }} />

              {/* Play button */}
              <div style={{
                position: "absolute", inset: 0,
                display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12,
              }}>
                <div style={{
                  width: 60, height: 60, borderRadius: "50%",
                  background: hoverPlay ? "rgba(0,212,255,0.9)" : "rgba(255,255,255,0.15)",
                  border: "2px solid rgba(255,255,255,0.4)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  backdropFilter: "blur(10px)",
                  transition: "all 0.3s",
                  boxShadow: hoverPlay ? "0 0 30px rgba(0,212,255,0.6)" : "none",
                }}>
                  <div style={{
                    width: 0, height: 0,
                    borderTop: "10px solid transparent",
                    borderBottom: "10px solid transparent",
                    borderLeft: `16px solid ${hoverPlay ? "#050d1a" : "#fff"}`,
                    marginLeft: 4,
                    transition: "border-left-color 0.3s",
                  }} />
                </div>
                <p style={{
                  color: "#fff", fontFamily: "Orbitron, monospace", fontSize: "0.72rem",
                  letterSpacing: "0.15em", opacity: hoverPlay ? 1 : 0.7,
                }}>
                  EXPLORE THE JOURNEY
                </p>
              </div>

              {/* Corner badge */}
              <div style={{
                position: "absolute", top: 14, right: 14,
                background: "rgba(240,165,0,0.15)", border: "1px solid rgba(240,165,0,0.4)",
                borderRadius: 9999, padding: "4px 10px",
              }}>
                <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.62rem", color: "var(--amber)" }}>
                  4 CHAPTERS
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ═══════════════════════════════════════════
            ADEEB — CO-FOUNDER 2
        ═══════════════════════════════════════════ */}
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "4rem", alignItems: "start", marginBottom: "5rem",
        }}>
          {/* Info — left side on desktop */}
          <div style={{ order: 0 }}>
            <div style={{ marginBottom: "2rem" }}>
              <div style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                background: "rgba(124,58,237,0.08)", border: "1px solid rgba(124,58,237,0.25)",
                borderRadius: 9999, padding: "5px 14px", marginBottom: 16,
              }}>
                <div style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--violet)", animation: "pulse-glow 2s 0.5s infinite" }} />
                <span style={{ fontFamily: "Orbitron, monospace", fontSize: "0.68rem", color: "#a78bfa", letterSpacing: "0.1em" }}>
                  CO-FOUNDER · ETHICAL AI ARCHITECT
                </span>
              </div>

              <h2 style={{ fontSize: "2.8rem", lineHeight: 1.1, marginBottom: 8 }}>Kazi Mahir</h2>
              <h2 style={{ fontSize: "2.8rem", lineHeight: 1.1, color: "#a78bfa", marginBottom: 16 }}>Adeeb</h2>
              <p style={{ color: "var(--text-sub)", fontSize: "1rem", lineHeight: 1.7, fontStyle: "italic" }}>
                "Intelligence without ethics is just sophisticated danger."
              </p>
            </div>

            {/* Key achievements */}
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: "2rem" }}>
              {[
                { icon: "👑", text: "Queen's Commonwealth Essay — Gold Award", sub: "Royal Commonwealth Society 2025 · Signed by Sir Ben Okri OBE · 53,434+ entries, 56 nations", color: "#FFD700" },
                { icon: "🎓", text: "Scholar's Laureate — Highest Distinction", sub: "Immerse Education 2026 · 75% Oxford/Cambridge scholarship", color: "#a78bfa" },
                { icon: "🔬", text: "Lumiere Scholars Essay — Distinction", sub: "111 Countries · $500 merit scholarship · Harvard/Stanford/Oxford mentorship", color: "var(--cyan)" },
                { icon: "🎤", text: "TED Summer School — Global Speaking Scholar", sub: "Immerse Education × TED-Ed 2026", color: "var(--rose)" },
                { icon: "📝", text: "CBA Research — SSRN / PhilArchive / Google Scholar", sub: "Constraint-Based Autonomy — ethical AI framework · Sole Author", color: "var(--emerald)" },
                { icon: "🏛️", text: "Stanford Code in Place · TKS Global Accelerator", sub: "Stanford 2026 (66,000+ applicants) · $3,000 USD aid", color: "var(--amber)" },
              ].map(award => (
                <div key={award.icon} style={{
                  display: "flex", alignItems: "flex-start", gap: 12,
                  padding: "12px 16px",
                  background: "var(--bg-card)", border: "1px solid var(--border)",
                  borderRadius: 12, borderLeft: `3px solid ${award.color}`,
                }}>
                  <span style={{ fontSize: "1.3rem", flexShrink: 0, marginTop: 2 }}>{award.icon}</span>
                  <div>
                    <p style={{ fontWeight: 700, fontSize: "0.86rem", color: "var(--text)", marginBottom: 2 }}>{award.text}</p>
                    <p style={{ fontSize: "0.73rem", color: "var(--text-muted)", lineHeight: 1.5 }}>{award.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Research publications */}
            <div style={{
              padding: "1.2rem", background: "rgba(124,58,237,0.06)",
              border: "1px solid rgba(124,58,237,0.2)", borderRadius: 14, marginBottom: "1.5rem",
            }}>
              <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.7rem", color: "#a78bfa", letterSpacing: "0.1em", marginBottom: 12 }}>
                📚 PUBLISHED RESEARCH
              </p>
              {[
                "The Self-Evolving Machine & Constraint-Based Autonomy — SSRN / PhilArchive",
                "Revisiting the Wheatstone Bridge — SSRN",
                "Re-examination of Gauss's Law Inside Charged Spheres — SSRN",
                "Thermodynamics Paper — Co-authoring with Univ. of Oklahoma Professor",
              ].map(p => (
                <p key={p} style={{ fontSize: "0.8rem", color: "var(--text-sub)", marginBottom: 6, display: "flex", gap: 8, lineHeight: 1.5 }}>
                  <span style={{ color: "#a78bfa", flexShrink: 0 }}>›</span> {p}
                </p>
              ))}
            </div>

            {/* Expertise tags */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {["Constraint-Based Autonomy", "Ethical AI Systems", "Global Policy", "Physics Research", "Technical Writing", "HTML/CSS/JS · C · Geant4", "Chess ~1800 Rapid", "CERN Beamline 2026"].map(tag => (
                <span key={tag} style={{
                  padding: "4px 12px", borderRadius: 9999,
                  background: "rgba(124,58,237,0.1)", border: "1px solid rgba(124,58,237,0.2)",
                  color: "#a78bfa", fontSize: "0.73rem", fontFamily: "Orbitron, monospace",
                }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Adeeb photo — right side */}
          <div style={{ order: 1 }}>
            <div style={{
              position: "relative", borderRadius: 20, overflow: "hidden",
              border: "1px solid rgba(124,58,237,0.25)",
              boxShadow: "0 0 60px rgba(124,58,237,0.1)",
            }}>
              <img
                src="/founders/adeeb-profile.jpeg"
                alt="Kazi Mahir Adeeb"
                style={{ width: "100%", aspectRatio: "3/4", objectFit: "cover", objectPosition: "top", display: "block" }}
                onError={e => {
                  const el = e.target as HTMLImageElement;
                  el.style.display = "none";
                  el.parentElement!.style.background = "linear-gradient(135deg, #0a1628, #1a0a35)";
                  el.parentElement!.style.aspectRatio = "3/4";
                  el.parentElement!.style.display = "flex";
                  el.parentElement!.style.alignItems = "center";
                  el.parentElement!.style.justifyContent = "center";
                }}
              />
              {/* Gradient overlay */}
              <div style={{
                position: "absolute", bottom: 0, left: 0, right: 0, height: "35%",
                background: "linear-gradient(transparent, rgba(3,10,20,0.95))",
              }} />
              <div style={{ position: "absolute", bottom: 20, left: 20, right: 20 }}>
                <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.7rem", color: "#a78bfa", letterSpacing: "0.1em" }}>
                  ETHICAL AI ARCHITECT · RESEARCHER
                </p>
                <p style={{ color: "var(--text-muted)", fontSize: "0.75rem", marginTop: 4 }}>
                  Khulna, Bangladesh → Oxford · Stanford · Harvard
                </p>
              </div>
            </div>

            {/* UN / Global orgs */}
            <div style={{
              marginTop: 16, padding: "1rem",
              background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14,
            }}>
              <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.68rem", color: "var(--text-muted)", marginBottom: 10, letterSpacing: "0.08em" }}>
                CERTIFICATIONS & GLOBAL PRESENCE
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {["UNITAR Climate Policy", "UNECE Emissions", "UN CC:Learn", "Paris Agreement", "Quantum Computing", "CERN Geant4", "ICT Olympiad BD"].map(c => (
                  <span key={c} style={{
                    padding: "3px 10px", borderRadius: 9999, fontSize: "0.68rem",
                    background: "var(--bg-elevated)", border: "1px solid var(--border)",
                    color: "var(--text-muted)",
                  }}>{c}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ─── Bottom CTA ─── */}
        <div style={{
          textAlign: "center", padding: "4rem 2rem",
          background: "linear-gradient(135deg, rgba(0,212,255,0.04), rgba(124,58,237,0.06))",
          border: "1px solid rgba(0,212,255,0.1)",
          borderRadius: 24,
        }}>
          <p style={{
            fontFamily: "Orbitron, monospace", fontSize: "0.75rem",
            color: "var(--cyan)", letterSpacing: "0.2em", marginBottom: 16,
          }}>THE MISSION CONTINUES</p>
          <h3 style={{ fontSize: "2rem", marginBottom: 16, lineHeight: 1.3 }}>
            Join the platform they built{" "}
            <span style={{ color: "var(--cyan)" }}>for you.</span>
          </h3>
          <p style={{ color: "var(--text-sub)", maxWidth: 480, margin: "0 auto 2rem", lineHeight: 1.8 }}>
            {t(
              "Built by award-winning innovators from Bangladesh. Designed for students everywhere. Free. Always.",
              "বাংলাদেশের পুরস্কারজয়ী উদ্ভাবকদের দ্বারা তৈরি। সর্বত্র শিক্ষার্থীদের জন্য ডিজাইন করা। বিনামূল্যে। সবসময়।"
            )}
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/signup" className="nex-btn-primary">
              🚀 {t("Join Free", "বিনামূল্যে যোগ দিন")}
            </Link>
            <Link href="/learning-hub" className="nex-btn-outline">
              {t("Start Learning", "শেখা শুরু করুন")}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
