"use client";
import { useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { useLang, useXP } from "@/lib/store";
import { ROBOTS } from "@/lib/platform-data";
import { ArrowLeft, Copy, Check, Zap, BookOpen, Code2, MessageSquare, Globe } from "lucide-react";

type Tab = "overview" | "code" | "bangla" | "viva";

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }}
      style={{
        display: "flex", alignItems: "center", gap: 6, padding: "6px 14px",
        background: copied ? "rgba(16,185,129,0.15)" : "var(--bg-elevated)",
        border: `1px solid ${copied ? "var(--emerald)" : "var(--border)"}`,
        borderRadius: 8, color: copied ? "var(--emerald)" : "var(--text-muted)",
        fontSize: "0.78rem", cursor: "pointer", transition: "all 200ms",
        fontFamily: "Orbitron, monospace",
      }}
    >
      {copied ? <><Check size={12} /> COPIED</> : <><Copy size={12} /> COPY</>}
    </button>
  );
}

export default function RobotDetailPage({ params }: { params: { id: string } }) {
  const { id } = params;
  const robot = ROBOTS.find(r => r.id === id);
  if (!robot) notFound();

  const { t, lang } = useLang();
  const { markRobotComplete, completedRobots } = useXP();
  const [tab, setTab] = useState<Tab>("overview");
  const [vivaAnswers, setVivaAnswers] = useState<Record<number, boolean>>({});
  const isCompleted = completedRobots.includes(robot.id);

  const TABS: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: "overview", label: t("Overview", "সারসংক্ষেপ"), icon: <BookOpen size={14} /> },
    { id: "code",     label: t("Code", "কোড"),           icon: <Code2 size={14} /> },
    { id: "bangla",   label: "বাংলা গাইড",               icon: <Globe size={14} /> },
    { id: "viva",     label: t("Viva Q&A", "ভাইভা"),    icon: <MessageSquare size={14} /> },
  ];

  const LEVEL_COLOR: Record<string, string> = {
    beginner: "var(--emerald)",
    intermediate: "var(--amber)",
    advanced: "var(--rose)",
  };
  const color = LEVEL_COLOR[robot.level];

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "2.5rem 1.5rem 5rem" }}>
      {/* Back */}
      <Link href="/learning-hub" style={{
        display: "inline-flex", alignItems: "center", gap: 8,
        color: "var(--text-muted)", textDecoration: "none", fontSize: "0.85rem",
        marginBottom: "1.5rem", transition: "color 150ms",
      }}>
        <ArrowLeft size={16} /> {t("Back to Learning Hub", "লার্নিং হাবে ফিরে যান")}
      </Link>

      {/* Header card */}
      <div className="nex-glass" style={{ padding: "2rem", marginBottom: "1.5rem", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -60, right: -60, width: 200, height: 200, borderRadius: "50%", background: `radial-gradient(circle, ${color}20, transparent)`, pointerEvents: "none" }} />

        <div style={{ display: "flex", alignItems: "flex-start", gap: "1.5rem", flexWrap: "wrap" }}>
          <div style={{ fontSize: "3.5rem", lineHeight: 1 }}>{robot.icon}</div>
          <div style={{ flex: 1, minWidth: 240 }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 12 }}>
              <span className={`nex-badge level-${robot.level}`} style={{ padding: "4px 12px" }}>{robot.level}</span>
              <span className="nex-badge badge-cyan">⚡ {robot.difficulty}</span>
              <span className="nex-badge" style={{ background: "rgba(0,212,255,0.08)", color: "var(--text-sub)", border: "1px solid var(--border)" }}>⏱ {robot.time}</span>
              <span className="nex-badge" style={{ background: "rgba(16,185,129,0.08)", color: "var(--emerald)", border: "1px solid rgba(16,185,129,0.2)" }}>💰 {robot.budget}</span>
            </div>
            <h1 style={{ fontSize: "clamp(1.5rem, 4vw, 2.2rem)", marginBottom: 10 }}>{robot.name}</h1>
            <p style={{ color: "var(--text-sub)", lineHeight: 1.7 }}>{robot.desc}</p>
          </div>

          {/* XP claim */}
          <div style={{ textAlign: "center" }}>
            {isCompleted ? (
              <div style={{ padding: "12px 24px", background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.3)", borderRadius: 9999, color: "var(--emerald)", fontFamily: "Orbitron, monospace", fontSize: "0.8rem", fontWeight: 700 }}>
                ✓ {t("COMPLETED", "সম্পন্ন")}
              </div>
            ) : (
              <button
                className="nex-btn-primary"
                onClick={() => markRobotComplete(robot.id)}
                style={{ flexDirection: "column", gap: 4, padding: "12px 20px" }}
              >
                <Zap size={18} />
                <span style={{ fontSize: "0.7rem" }}>{t("Claim 100 XP", "১০০ XP নিন")}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 6, marginBottom: "1.5rem", flexWrap: "wrap" }}>
        {TABS.map(tabItem => (
          <button
            key={tabItem.id}
            onClick={() => setTab(tabItem.id)}
            className={`nex-tab ${tab === tabItem.id ? "active" : ""}`}
            style={{ display: "flex", alignItems: "center", gap: 6 }}
          >
            {tabItem.icon} {tabItem.label}
          </button>
        ))}
      </div>

      {/* OVERVIEW */}
      {tab === "overview" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
          <div className="nex-card" style={{ gridColumn: "1 / -1" }}>
            <h2 style={{ fontSize: "1.1rem", marginBottom: 16 }}>
              🔧 {t("Components Required", "প্রয়োজনীয় উপাদানসমূহ")}
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 10 }}>
              {robot.components.map((comp, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center", gap: 10,
                  padding: "10px 14px", background: "var(--bg-elevated)",
                  border: "1px solid var(--border)", borderRadius: 10,
                }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: color, flexShrink: 0 }} />
                  <span style={{ fontSize: "0.85rem", color: "var(--text-sub)" }}>{comp}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="nex-card">
            <h2 style={{ fontSize: "1.1rem", marginBottom: 16 }}>📊 {t("Project Info", "প্রজেক্ট তথ্য")}</h2>
            {[
              { label: "Budget", value: robot.budget, col: "var(--emerald)" },
              { label: "Build Time", value: robot.time, col: "var(--cyan)" },
              { label: "Difficulty", value: robot.difficulty, col: color },
              { label: "Level", value: robot.level, col: color },
              { label: "XP Reward", value: "100 XP", col: "var(--amber)" },
            ].map(row => (
              <div key={row.label} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid var(--border-sub)" }}>
                <span style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>{row.label}</span>
                <span style={{ color: row.col, fontWeight: 600, fontFamily: "Orbitron, monospace", fontSize: "0.82rem" }}>{row.value}</span>
              </div>
            ))}
          </div>

          <div className="nex-card">
            <h2 style={{ fontSize: "1.1rem", marginBottom: 16 }}>⚙️ {t("How It Works", "কীভাবে কাজ করে")}</h2>
            <p style={{ color: "var(--text-sub)", fontSize: "0.88rem", lineHeight: 1.8, marginBottom: 16 }}>{robot.desc}</p>
            <div style={{ padding: 14, background: "var(--bg-elevated)", borderRadius: 10, border: "1px solid var(--border)" }}>
              <p style={{ fontSize: "0.78rem", color: "var(--cyan)", fontFamily: "Orbitron, monospace", marginBottom: 8 }}>LEARNING OUTCOME</p>
              <p style={{ fontSize: "0.83rem", color: "var(--text-sub)", lineHeight: 1.7 }}>
                {t(
                  "After completing this project, you will understand the key electronics and programming concepts needed for real-world robotics.",
                  "এই প্রজেক্ট সম্পন্ন করার পর, আপনি বাস্তব রোবোটিক্সের জন্য প্রয়োজনীয় মূল ধারণাগুলি বুঝতে পারবেন।"
                )}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* CODE */}
      {tab === "code" && (
        <div className="nex-card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <h2 style={{ fontSize: "1.1rem", display: "flex", alignItems: "center", gap: 10 }}>
              <Code2 size={18} style={{ color: "var(--cyan)" }} />
              {t("Full Arduino Code", "পূর্ণ আর্ডুইনো কোড")}
            </h2>
            <CopyButton text={robot.code} />
          </div>
          <div className="code-block">{robot.code}</div>
          <div style={{ marginTop: 16, padding: 14, background: "rgba(0,212,255,0.04)", border: "1px solid rgba(0,212,255,0.15)", borderRadius: 10 }}>
            <p style={{ fontSize: "0.78rem", color: "var(--cyan)", fontFamily: "Orbitron, monospace", marginBottom: 8 }}>💡 HOW TO UPLOAD</p>
            <ol style={{ color: "var(--text-sub)", fontSize: "0.83rem", lineHeight: 2, paddingLeft: "1.2rem" }}>
              <li>{t("Download Arduino IDE from arduino.cc/en/software", "arduino.cc/en/software থেকে Arduino IDE ডাউনলোড করুন")}</li>
              <li>{t("Copy the code above → Paste into Arduino IDE", "উপরের কোড কপি করুন → Arduino IDE-তে পেস্ট করুন")}</li>
              <li>{t("Tools → Board → Arduino Uno (or your board)", "Tools → Board → Arduino Uno (বা আপনার বোর্ড)")}</li>
              <li>{t("Tools → Port → select your COM port", "Tools → Port → আপনার COM পোর্ট নির্বাচন করুন")}</li>
              <li>{t("Click Upload ▶ and wait for 'Done uploading'", "Upload ▶ চাপুন এবং 'Done uploading' আসা পর্যন্ত অপেক্ষা করুন")}</li>
            </ol>
          </div>
        </div>
      )}

      {/* BANGLA */}
      {tab === "bangla" && (
        <div className="nex-card">
          <h2 style={{ fontSize: "1.1rem", marginBottom: 20 }}>🇧🇩 বাংলা গাইড — {robot.name}</h2>
          <div style={{
            fontSize: "1rem", lineHeight: 2.1, color: "var(--text-sub)",
            padding: "1.5rem", background: "var(--bg-elevated)",
            border: "1px solid var(--border)", borderRadius: 12,
          }}>
            {robot.bangla}
          </div>
          <div style={{ marginTop: 20, padding: 16, background: "rgba(124,58,237,0.06)", border: "1px solid rgba(124,58,237,0.2)", borderRadius: 12 }}>
            <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.75rem", color: "var(--violet)", marginBottom: 12 }}>📋 ধাপে ধাপে নির্দেশিকা</p>
            <ol style={{ color: "var(--text-sub)", fontSize: "0.88rem", lineHeight: 2.1, paddingLeft: "1.2rem" }}>
              <li>সার্কিট ডায়াগ্রাম অনুযায়ী সমস্ত সংযোগ তৈরি করুন</li>
              <li>সমস্ত উপাদান সঠিকভাবে সংযুক্ত করুন এবং পাওয়ার দেওয়ার আগে চেক করুন</li>
              <li>Arduino IDE খুলুন এবং কোড ট্যাব থেকে কোড কপি করুন</li>
              <li>Arduino বোর্ড USB দিয়ে কম্পিউটারে সংযুক্ত করুন</li>
              <li>Tools → Board ও Port সঠিকভাবে সেট করুন</li>
              <li>Upload ▶ বাটনে ক্লিক করুন এবং আপলোড হওয়ার জন্য অপেক্ষা করুন</li>
              <li>রোবটটি পরীক্ষা করুন এবং প্রয়োজনে সেন্সর ক্যালিব্রেট করুন</li>
              <li>সফল হলে NexInnovator-এ ১০০ XP দাবি করুন! 🎉</li>
            </ol>
          </div>
        </div>
      )}

      {/* VIVA */}
      {tab === "viva" && (
        <div className="nex-card">
          <h2 style={{ fontSize: "1.1rem", marginBottom: 8 }}>
            💬 {t("Viva Questions & Answers", "ভাইভা প্রশ্ন ও উত্তর")}
          </h2>
          <p style={{ color: "var(--text-muted)", fontSize: "0.83rem", marginBottom: 20 }}>
            {t("Click each question to reveal the answer.", "উত্তর দেখতে প্রতিটি প্রশ্নে ক্লিক করুন।")}
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {robot.viva.map((question, i) => (
              <div key={i} style={{ border: "1px solid var(--border)", borderRadius: 12, overflow: "hidden" }}>
                <button
                  onClick={() => setVivaAnswers(prev => ({ ...prev, [i]: !prev[i] }))}
                  style={{
                    width: "100%", padding: "14px 18px",
                    background: vivaAnswers[i] ? "rgba(0,212,255,0.06)" : "var(--bg-elevated)",
                    border: "none", cursor: "pointer", display: "flex",
                    justifyContent: "space-between", alignItems: "center",
                    color: "var(--text)", fontFamily: "Inter, sans-serif",
                    fontSize: "0.9rem", textAlign: "left", gap: 12,
                  }}
                >
                  <span>
                    <strong style={{ color: "var(--cyan)", fontFamily: "Orbitron, monospace", fontSize: "0.75rem" }}>Q{i + 1}. </strong>
                    {question}
                  </span>
                  <span style={{ color: "var(--cyan)", fontSize: "1.2rem", flexShrink: 0 }}>
                    {vivaAnswers[i] ? "▲" : "▼"}
                  </span>
                </button>
                {vivaAnswers[i] && (
                  <div style={{ padding: "14px 18px", background: "rgba(0,212,255,0.03)", borderTop: "1px solid var(--border-sub)" }}>
                    <p style={{ color: "var(--text-sub)", fontSize: "0.87rem", lineHeight: 1.8 }}>
                      💡 {t(
                        "Study this concept carefully — it commonly appears in robotics exams and interviews. Research further on Arduino documentation and robotics textbooks.",
                        "এই ধারণাটি মনোযোগ দিয়ে পড়ুন — রোবোটিক্স পরীক্ষা ও ইন্টারভিউতে প্রায়ই আসে। Arduino ডকুমেন্টেশন ও রোবোটিক্স পাঠ্যপুস্তকে আরও গবেষণা করুন।"
                      )}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
          {!isCompleted && (
            <div style={{ marginTop: 24, textAlign: "center" }}>
              <button className="nex-btn-primary" onClick={() => markRobotComplete(robot.id)}>
                <Zap size={16} /> {t("Mark as Complete — Earn 100 XP", "সম্পন্ন হিসেবে চিহ্নিত করুন — ১০০ XP অর্জন করুন")}
              </button>
            </div>
          )}
        </div>
      )}

      {/* Navigation: prev / next */}
      <div style={{ marginTop: 32, display: "flex", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
        {(() => {
          const idx = ROBOTS.findIndex(r => r.id === id);
          const prev = ROBOTS[idx - 1];
          const next = ROBOTS[idx + 1];
          return (
            <>
              {prev ? (
                <Link href={`/learning-hub/${prev.id}`} className="nex-btn-outline" style={{ fontSize: "0.82rem" }}>
                  ← {prev.icon} {prev.name}
                </Link>
              ) : <div />}
              {next && (
                <Link href={`/learning-hub/${next.id}`} className="nex-btn-primary" style={{ fontSize: "0.82rem" }}>
                  {next.icon} {next.name} →
                </Link>
              )}
            </>
          );
        })()}
      </div>
    </div>
  );
}
