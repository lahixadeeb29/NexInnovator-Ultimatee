"use client";
import { useState } from "react";
import Link from "next/link";
import { useLang } from "@/lib/store";
import { ROBOTS, type RobotLevel } from "@/lib/platform-data";
import { Search, Filter } from "lucide-react";

const LEVEL_COLOR: Record<RobotLevel, string> = {
  beginner: "badge-emerald",
  intermediate: "badge-amber",
  advanced: "badge-rose",
};

const DIFF_BAR_COLOR: Record<RobotLevel, string> = {
  beginner: "var(--emerald)",
  intermediate: "var(--amber)",
  advanced: "var(--rose)",
};

export default function LearningHub() {
  const { t, lang } = useLang();
  const [filter, setFilter] = useState<"all" | RobotLevel>("all");
  const [search, setSearch] = useState("");

  const filtered = ROBOTS.filter(r => {
    const matchLevel = filter === "all" || r.level === filter;
    const matchSearch = r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.desc.toLowerCase().includes(search.toLowerCase());
    return matchLevel && matchSearch;
  });

  const counts = {
    all: ROBOTS.length,
    beginner: ROBOTS.filter(r => r.level === "beginner").length,
    intermediate: ROBOTS.filter(r => r.level === "intermediate").length,
    advanced: ROBOTS.filter(r => r.level === "advanced").length,
  };

  return (
    <div className="nex-section" style={{ paddingTop: "3rem" }}>
      <div className="nex-container">
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <div style={{ marginBottom: 16 }}>
            <span className="nex-badge badge-violet">
              {t("Robot Library", "রোবট লাইব্রেরি")}
            </span>
          </div>
          <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", marginBottom: 16 }}>
            {t("Learn. Build. ", "শিখুন। তৈরি করুন। ")}
            <span className="gradient-text">{t("Master.", "আয়ত্ত করুন।")}</span>
          </h1>
          <p style={{ color: "var(--text-sub)", fontSize: "1.05rem", maxWidth: 580, margin: "0 auto 2rem" }}>
            {t(
              "25+ complete robot manuals with full Arduino/Python code, components list, and viva questions.",
              "পূর্ণ আর্ডুইনো/পাইথন কোড, উপাদান তালিকা এবং ভাইভা প্রশ্ন সহ ২৫+ রোবট ম্যানুয়াল।"
            )}
          </p>

          {/* Search */}
          <div style={{ position: "relative", maxWidth: 480, margin: "0 auto 1.5rem" }}>
            <Search size={16} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
            <input
              className="nex-input"
              style={{ paddingLeft: 44, borderRadius: 9999 }}
              placeholder={t("Search robots...", "রোবট খুঁজুন...")}
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          {/* Filter tabs */}
          <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
            {(["all", "beginner", "intermediate", "advanced"] as const).map(lvl => (
              <button
                key={lvl}
                className={`nex-tab ${filter === lvl ? "active" : ""}`}
                onClick={() => setFilter(lvl)}
              >
                {lvl === "all"
                  ? t(`All Levels (${counts.all})`, `সব লেভেল (${counts.all})`)
                  : lvl === "beginner"
                  ? t(`Beginner (${counts.beginner})`, `শিক্ষানবিশ (${counts.beginner})`)
                  : lvl === "intermediate"
                  ? t(`Intermediate (${counts.intermediate})`, `মধ্যবর্তী (${counts.intermediate})`)
                  : t(`Advanced (${counts.advanced})`, `উন্নত (${counts.advanced})`)}
              </button>
            ))}
          </div>
        </div>

        {/* Results count */}
        <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: 8 }}>
          <Filter size={14} />
          {t(`${filtered.length} robots found`, `${filtered.length}টি রোবট পাওয়া গেছে`)}
        </p>

        {/* Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "1.5rem" }}>
          {filtered.map((robot, i) => {
            const diffNum = parseInt(robot.difficulty);
            return (
              <Link key={robot.id} href={`/learning-hub/${robot.id}`} style={{ textDecoration: "none" }}>
                <div className="nex-card animate-fade-up" style={{ height: "100%", display: "flex", flexDirection: "column", cursor: "pointer", animationDelay: `${i * 40}ms` }}>
                  {/* Top row */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <span style={{ fontSize: "2rem" }}>{robot.icon}</span>
                      <span className={`nex-badge ${LEVEL_COLOR[robot.level]}`}>{robot.level}</span>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <p style={{ fontSize: "0.72rem", color: "var(--text-muted)", fontFamily: "Orbitron, monospace" }}>DIFFICULTY</p>
                      {/* Difficulty dots */}
                      <div style={{ display: "flex", gap: 3, justifyContent: "flex-end", marginTop: 4 }}>
                        {Array.from({ length: 10 }).map((_, j) => (
                          <div key={j} style={{
                            width: 6, height: 6, borderRadius: 1,
                            background: j < diffNum ? DIFF_BAR_COLOR[robot.level] : "var(--border)",
                            transition: "background 0.2s",
                          }} />
                        ))}
                      </div>
                    </div>
                  </div>

                  <h3 style={{ fontSize: "1.05rem", marginBottom: 10, lineHeight: 1.3 }}>{robot.name}</h3>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-sub)", lineHeight: 1.65, flex: 1, marginBottom: 16 }}>{robot.desc}</p>

                  {/* Stats */}
                  <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 14 }}>
                    <div>
                      <p style={{ fontSize: "0.68rem", color: "var(--text-muted)", fontFamily: "Orbitron, monospace" }}>💰 BUDGET</p>
                      <p style={{ fontSize: "0.82rem", color: "var(--emerald)", fontWeight: 600 }}>{robot.budget}</p>
                    </div>
                    <div>
                      <p style={{ fontSize: "0.68rem", color: "var(--text-muted)", fontFamily: "Orbitron, monospace" }}>⏱ TIME</p>
                      <p style={{ fontSize: "0.82rem", color: "var(--cyan)" }}>{robot.time}</p>
                    </div>
                    <div>
                      <p style={{ fontSize: "0.68rem", color: "var(--text-muted)", fontFamily: "Orbitron, monospace" }}>⚡ DIFF</p>
                      <p style={{ fontSize: "0.82rem", color: DIFF_BAR_COLOR[robot.level] }}>{robot.difficulty}</p>
                    </div>
                  </div>

                  {/* Components preview */}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                    {robot.components.slice(0, 3).map(c => (
                      <span key={c} style={{
                        fontSize: "0.68rem", padding: "2px 8px", borderRadius: 9999,
                        background: "var(--bg-elevated)", border: "1px solid var(--border)", color: "var(--text-muted)",
                      }}>{c}</span>
                    ))}
                    {robot.components.length > 3 && (
                      <span style={{ fontSize: "0.68rem", color: "var(--text-muted)", padding: "2px 4px" }}>
                        +{robot.components.length - 3} {t("more", "আরো")}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "5rem 0", color: "var(--text-muted)" }}>
            <p style={{ fontSize: "3rem", marginBottom: 16 }}>🔍</p>
            <p>{t("No robots found. Try a different search.", "কোনো রোবট পাওয়া যায়নি। অন্য কিছু খুঁজুন।")}</p>
          </div>
        )}
      </div>
    </div>
  );
}
