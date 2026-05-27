"use client";
import { useLang, useXP, xpToLevel, xpToNextLevel, xpProgress } from "@/lib/store";
import { ROBOTS, ACHIEVEMENTS } from "@/lib/platform-data";
import { Zap, Trophy, BookOpen, RotateCcw } from "lucide-react";

export default function Dashboard() {
  const { t } = useLang();
  const { xp, completedRobots, resetXP } = useXP();
  const level = xpToLevel(xp);
  const nextLevelXP = xpToNextLevel(xp);
  const prog = xpProgress(xp);

  const beginnerDone = completedRobots.filter(id => ROBOTS.find(r => r.id === id && r.level === "beginner")).length;
  const intermediateDone = completedRobots.filter(id => ROBOTS.find(r => r.id === id && r.level === "intermediate")).length;
  const advancedDone = completedRobots.filter(id => ROBOTS.find(r => r.id === id && r.level === "advanced")).length;
  const totalBeginner = ROBOTS.filter(r => r.level === "beginner").length;
  const totalIntermediate = ROBOTS.filter(r => r.level === "intermediate").length;
  const totalAdvanced = ROBOTS.filter(r => r.level === "advanced").length;

  const TRACKS = [
    { label: t("Beginner", "শিক্ষানবিশ"), done: beginnerDone, total: totalBeginner, color: "var(--emerald)" },
    { label: t("Intermediate", "মধ্যবর্তী"), done: intermediateDone, total: totalIntermediate, color: "var(--amber)" },
    { label: t("Advanced", "উন্নত"), done: advancedDone, total: totalAdvanced, color: "var(--rose)" },
  ];

  return (
    <div className="nex-section" style={{ paddingTop: "3rem" }}>
      <div className="nex-container" style={{ maxWidth: 900 }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 16, marginBottom: "2.5rem" }}>
          <div>
            <span className="nex-badge badge-amber" style={{ marginBottom: 12, display: "inline-block" }}>
              {t("Your Progress", "আপনার অগ্রগতি")}
            </span>
            <h1 style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)" }}>
              {t("Student ", "শিক্ষার্থী ")}
              <span className="gradient-text">{t("Dashboard", "ড্যাশবোর্ড")}</span>
            </h1>
          </div>
          <button
            onClick={() => { if (confirm(t("Reset all progress?", "সমস্ত অগ্রগতি রিসেট করবেন?") )) resetXP(); }}
            style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 14px", background: "transparent", border: "1px solid var(--border)", borderRadius: 8, color: "var(--text-muted)", cursor: "pointer", fontSize: "0.78rem" }}
          >
            <RotateCcw size={12} /> {t("Reset", "রিসেট")}
          </button>
        </div>

        {/* XP Hero Card */}
        <div className="nex-glass" style={{ padding: "2.5rem", marginBottom: "2rem", textAlign: "center", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 0%, rgba(0,212,255,0.08), transparent)", pointerEvents: "none" }} />
          <div style={{ position: "relative" }}>
            <div style={{ fontSize: "4.5rem", fontFamily: "Orbitron, monospace", fontWeight: 900, background: "linear-gradient(135deg, var(--cyan), var(--violet), var(--rose))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", lineHeight: 1 }}>
              {xp.toLocaleString()}
            </div>
            <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", fontFamily: "Orbitron, monospace", letterSpacing: "0.15em", marginBottom: "1.5rem" }}>TOTAL XP</p>

            <div style={{ display: "flex", alignItems: "center", gap: 12, justifyContent: "center", marginBottom: "1rem" }}>
              <span style={{ fontFamily: "Orbitron, monospace", fontWeight: 700, color: "var(--amber)", fontSize: "1rem" }}>LEVEL {level}</span>
              <div style={{ flex: 1, maxWidth: 240, height: 8, background: "var(--border)", borderRadius: 9999, overflow: "hidden" }}>
                <div style={{ width: `${prog}%`, height: "100%", background: "linear-gradient(90deg,var(--cyan),var(--violet))", borderRadius: 9999, transition: "width 0.8s ease" }} />
              </div>
              <span style={{ fontFamily: "Orbitron, monospace", fontWeight: 700, color: "var(--amber)", fontSize: "1rem" }}>LEVEL {level + 1}</span>
            </div>
            <p style={{ color: "var(--text-muted)", fontSize: "0.78rem" }}>
              {t(`${nextLevelXP - xp} XP to next level`, `পরবর্তী লেভেলে ${nextLevelXP - xp} XP প্রয়োজন`)}
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "1rem", marginBottom: "2rem" }}>
          {[
            { icon: "🤖", label: t("Robots Completed", "রোবট সম্পন্ন"), value: completedRobots.length, color: "var(--cyan)" },
            { icon: "📚", label: t("Total Robots", "মোট রোবট"), value: ROBOTS.length, color: "var(--violet)" },
            { icon: "⚡", label: t("Current Level", "বর্তমান লেভেল"), value: level, color: "var(--amber)" },
            { icon: "🏆", label: t("Achievements", "অর্জন"), value: ACHIEVEMENTS.filter(a => xp >= a.xpThreshold).length, color: "var(--rose)" },
          ].map(stat => (
            <div key={stat.label} className="nex-card" style={{ textAlign: "center" }}>
              <div style={{ fontSize: "2rem", marginBottom: 8 }}>{stat.icon}</div>
              <div style={{ fontSize: "2rem", fontFamily: "Orbitron, monospace", fontWeight: 900, color: stat.color, lineHeight: 1 }}>{stat.value}</div>
              <p style={{ color: "var(--text-muted)", fontSize: "0.75rem", marginTop: 6 }}>{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Track Progress */}
        <div className="nex-card" style={{ marginBottom: "2rem" }}>
          <h2 style={{ fontSize: "1.1rem", marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: 10 }}>
            <BookOpen size={18} style={{ color: "var(--cyan)" }} />
            {t("Learning Tracks", "শিক্ষার ট্র্যাক")}
          </h2>
          {TRACKS.map(track => (
            <div key={track.label} style={{ marginBottom: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ color: "var(--text-sub)", fontSize: "0.9rem", fontWeight: 600 }}>{track.label}</span>
                <span style={{ fontFamily: "Orbitron, monospace", fontSize: "0.78rem", color: track.color }}>{track.done}/{track.total}</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{
                  width: `${(track.done / track.total) * 100}%`,
                  background: `linear-gradient(90deg, ${track.color}, ${track.color}99)`,
                }} />
              </div>
            </div>
          ))}
        </div>

        {/* Achievements */}
        <div className="nex-card">
          <h2 style={{ fontSize: "1.1rem", marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: 10 }}>
            <Trophy size={18} style={{ color: "var(--amber)" }} />
            {t("Achievements", "অর্জন")}
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "0.75rem" }}>
            {ACHIEVEMENTS.map(a => {
              const unlocked = xp >= a.xpThreshold;
              return (
                <div key={a.id} style={{
                  padding: "14px 16px", borderRadius: 12,
                  background: unlocked ? "rgba(240,165,0,0.08)" : "var(--bg-elevated)",
                  border: `1px solid ${unlocked ? "rgba(240,165,0,0.3)" : "var(--border)"}`,
                  opacity: unlocked ? 1 : 0.5,
                  display: "flex", alignItems: "center", gap: 12, transition: "all 300ms",
                }}>
                  <span style={{ fontSize: "1.8rem" }}>{a.icon}</span>
                  <div>
                    <p style={{ fontWeight: 700, fontSize: "0.88rem", color: unlocked ? "var(--amber)" : "var(--text-muted)" }}>{a.title}</p>
                    <p style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{a.desc}</p>
                    {!unlocked && <p style={{ fontSize: "0.7rem", color: "var(--text-muted)", fontFamily: "Orbitron, monospace" }}>{a.xpThreshold} XP</p>}
                  </div>
                  {unlocked && <span style={{ marginLeft: "auto", color: "var(--amber)", fontSize: "1.2rem" }}>✓</span>}
                </div>
              );
            })}
          </div>
        </div>

        {/* Completed Robots */}
        {completedRobots.length > 0 && (
          <div className="nex-card" style={{ marginTop: "2rem" }}>
            <h2 style={{ fontSize: "1.1rem", marginBottom: "1.5rem" }}>
              ✅ {t("Completed Robots", "সম্পন্ন রোবট")}
            </h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {completedRobots.map(id => {
                const robot = ROBOTS.find(r => r.id === id);
                if (!robot) return null;
                return (
                  <span key={id} style={{
                    padding: "6px 14px", borderRadius: 9999,
                    background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.3)",
                    color: "var(--emerald)", fontSize: "0.82rem",
                  }}>
                    {robot.icon} {robot.name}
                  </span>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
