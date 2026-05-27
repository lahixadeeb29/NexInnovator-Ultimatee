"use client";
import { useState } from "react";
import { useLang } from "@/lib/store";
import { PROJECTS, VOCAB_EN_BN } from "@/lib/platform-data";
import { BookOpen, Trophy, GraduationCap, Globe } from "lucide-react";

type ProjectTab = "school" | "college" | "hackathon" | "vocab";

const TAB_CONFIG = [
  { id: "school" as ProjectTab,    label: "School Projects",    labelBn: "স্কুল প্রজেক্ট",    icon: <BookOpen size={15} />,       color: "var(--emerald)", badge: "badge-emerald" },
  { id: "college" as ProjectTab,   label: "College Projects",   labelBn: "কলেজ প্রজেক্ট",    icon: <GraduationCap size={15} />,  color: "var(--cyan)",    badge: "badge-cyan" },
  { id: "hackathon" as ProjectTab, label: "Hackathon Ideas",    labelBn: "হ্যাকাথন আইডিয়া",  icon: <Trophy size={15} />,         color: "var(--rose)",    badge: "badge-rose" },
  { id: "vocab" as ProjectTab,     label: "Glossary EN/বাংলা", labelBn: "পরিভাষা শব্দকোষ",   icon: <Globe size={15} />,          color: "var(--violet)",  badge: "badge-violet" },
];

const PROJECT_EMOJIS = {
  school: ["🚦","🌱","🌡️","🎲","📏","🚨","🎵","💡","🐾","🌤️","🤥","🎶"],
  college: ["🅿️","🎹","🔑","⛽","🗑️","🦯","❤️","🌊","☀️","✏️","💧","🍺"],
  hackathon: ["♻️","🤟","🗺️","🌾","🌊","🦾","🌫️","🚁","🦮","🌊","🏚️","🦁"],
};

export default function ProjectsPage() {
  const { t, lang } = useLang();
  const [tab, setTab] = useState<ProjectTab>("school");

  return (
    <div className="nex-section" style={{ paddingTop: "3rem" }}>
      <div className="nex-container">
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <span className="nex-badge badge-amber" style={{ marginBottom: 16, display: "inline-block" }}>
            💡 {t("Project Ideas", "প্রজেক্ট আইডিয়া")}
          </span>
          <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", marginBottom: 16 }}>
            {t("Build ", "তৈরি করুন ")}
            <span className="gradient-text">{t("Real Projects", "বাস্তব প্রজেক্ট")}</span>
          </h1>
          <p style={{ color: "var(--text-sub)", maxWidth: 540, margin: "0 auto", lineHeight: 1.8 }}>
            {t(
              "36 project ideas organized by education level — school, college, and hackathon. Plus a complete robotics glossary in English & Bangla.",
              "শিক্ষার স্তর অনুযায়ী ৩৬টি প্রজেক্ট আইডিয়া — স্কুল, কলেজ এবং হ্যাকাথন। সাথে বাংলা-ইংরেজি রোবোটিক্স পরিভাষা।"
            )}
          </p>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 8, marginBottom: "2rem", flexWrap: "wrap", justifyContent: "center" }}>
          {TAB_CONFIG.map(item => (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`nex-tab ${tab === item.id ? "active" : ""}`}
              style={{ display: "flex", alignItems: "center", gap: 8 }}
            >
              {item.icon}
              {lang === "en" ? item.label : item.labelBn}
            </button>
          ))}
        </div>

        {/* School / College / Hackathon */}
        {tab !== "vocab" && (
          <div>
            {(() => {
              const cfg = TAB_CONFIG.find(c => c.id === tab)!;
              const items = PROJECTS[tab as "school" | "college" | "hackathon"];
              const emojis = PROJECT_EMOJIS[tab as "school" | "college" | "hackathon"];
              const descriptions: Record<ProjectTab, [string, string]> = {
                school: ["Perfect for class 6–10. Low cost, easy components.", "৬-১০ শ্রেণীর জন্য উপযুক্ত। কম খরচ, সহজ উপাদান।"],
                college: ["For HSC, diploma & undergraduate students.", "এইচএসসি, ডিপ্লোমা ও আন্ডারগ্র্যাড শিক্ষার্থীদের জন্য।"],
                hackathon: ["Award-winning potential. Solve real-world problems.", "পুরস্কারজয়ী সম্ভাবনা। বাস্তব সমস্যার সমাধান।"],
                vocab: ["", ""],
              };
              const [descEn, descBn] = descriptions[tab];

              return (
                <>
                  <div style={{
                    padding: "16px 20px", marginBottom: "1.5rem",
                    background: `${cfg.color}10`, border: `1px solid ${cfg.color}30`,
                    borderRadius: 12, display: "flex", alignItems: "center", gap: 12,
                  }}>
                    <span className={`nex-badge ${cfg.badge}`}>{lang === "en" ? cfg.label : cfg.labelBn}</span>
                    <p style={{ color: "var(--text-sub)", fontSize: "0.85rem" }}>
                      {lang === "en" ? descEn : descBn}
                    </p>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "1rem" }}>
                    {items.map((name, i) => (
                      <div key={i} className="nex-card" style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                        <span style={{ fontSize: "1.8rem", flexShrink: 0 }}>{emojis[i] || "🤖"}</span>
                        <div>
                          <p style={{ fontWeight: 600, marginBottom: 4, lineHeight: 1.3, fontSize: "0.92rem" }}>{name}</p>
                          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                            <span className={`nex-badge ${cfg.badge}`} style={{ fontSize: "0.65rem" }}>
                              {lang === "en" ? cfg.label.split(" ")[0] : cfg.labelBn.split(" ")[0]}
                            </span>
                            <span style={{ fontSize: "0.7rem", color: cfg.color, fontFamily: "Orbitron, monospace" }}>
                              +{tab === "school" ? 50 : tab === "college" ? 100 : 200} XP
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              );
            })()}
          </div>
        )}

        {/* Vocab / Glossary */}
        {tab === "vocab" && (
          <div>
            <div style={{ padding: "16px 20px", marginBottom: "1.5rem", background: "rgba(124,58,237,0.08)", border: "1px solid rgba(124,58,237,0.25)", borderRadius: 12 }}>
              <p style={{ color: "var(--violet)", fontFamily: "Orbitron, monospace", fontSize: "0.75rem", marginBottom: 6 }}>ROBOTICS GLOSSARY</p>
              <p style={{ color: "var(--text-sub)", fontSize: "0.85rem" }}>
                {t("30 essential robotics terms in English & Bangla. Perfect for studying and viva preparation.", "ইংরেজি ও বাংলায় ৩০টি অপরিহার্য রোবোটিক্স পরিভাষা।")}
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "0.75rem" }}>
              {VOCAB_EN_BN.map(([en, bn], i) => (
                <div key={i} style={{
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                  padding: "12px 16px", background: "var(--bg-card)",
                  border: "1px solid var(--border)", borderRadius: 10,
                }}>
                  <span style={{ color: "var(--cyan)", fontFamily: "Orbitron, monospace", fontSize: "0.82rem", fontWeight: 600 }}>{en}</span>
                  <span style={{ color: "var(--text-sub)", fontSize: "0.88rem" }}>{bn}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
