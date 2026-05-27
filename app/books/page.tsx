"use client";
import { useState } from "react";
import { useLang, useXP } from "@/lib/store";
import { BOOKS } from "@/lib/platform-data";

type BookFilter = "all" | "beginner" | "intermediate" | "advanced";
type TopicFilter = "all" | "hardware" | "AI" | "vision" | "ROS" | "mechanics";

const TOPIC_COLORS: Record<string, string> = {
  hardware: "var(--cyan)", AI: "var(--violet)", vision: "var(--amber)",
  ROS: "var(--rose)", mechanics: "var(--emerald)", theory: "var(--text-sub)",
};

export default function BooksPage() {
  const { t } = useLang();
  const { addXP, completedRobots } = useXP();
  const [levelFilter, setLevelFilter] = useState<BookFilter>("all");
  const [topicFilter, setTopicFilter] = useState<TopicFilter>("all");
  const [readBooks, setReadBooks] = useState<string[]>([]);
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = BOOKS.filter(b => {
    const matchLevel = levelFilter === "all" || b.level === levelFilter;
    const matchTopic = topicFilter === "all" || b.topics.includes(topicFilter);
    return matchLevel && matchTopic;
  });

  function markRead(id: string) {
    if (!readBooks.includes(id)) {
      setReadBooks(prev => [...prev, id]);
      addXP(75);
    }
  }

  return (
    <div style={{ paddingTop: "3rem", paddingBottom: "5rem" }}>
      <div className="nex-container" style={{ maxWidth: 1100 }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <span className="nex-badge badge-violet" style={{ marginBottom: 16, display: "inline-block" }}>
            📚 {t("Global Knowledge Library", "বৈশ্বিক জ্ঞান লাইব্রেরি")}
          </span>
          <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", marginBottom: 16 }}>
            {t("Learn from the ", "সেরা বই থেকে ")}
            <span className="gradient-text">{t("World's Best Books", "শিখুন")}</span>
          </h1>
          <p style={{ color: "var(--text-sub)", maxWidth: 560, margin: "0 auto", lineHeight: 1.8 }}>
            {t(
              "Curated robotics textbooks from MIT, Oxford, and global researchers. From total beginner to PhD-level. All free to read.",
              "MIT, অক্সফোর্ড এবং বৈশ্বিক গবেষকদের কিউরেটেড রোবোটিক্স পাঠ্যপুস্তক। একদম শিক্ষানবিশ থেকে PhD স্তর পর্যন্ত।"
            )}
          </p>
          <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 16 }}>
            <div style={{ padding: "6px 16px", background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.3)", borderRadius: 9999 }}>
              <p style={{ fontSize: "0.78rem", color: "var(--emerald)", fontFamily: "Orbitron, monospace" }}>
                {readBooks.length}/{BOOKS.length} {t("Read", "পড়া হয়েছে")} · +{readBooks.length * 75} XP
              </p>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div style={{ display: "flex", gap: 8, marginBottom: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
          {(["all", "beginner", "intermediate", "advanced"] as BookFilter[]).map(f => (
            <button
              key={f}
              onClick={() => setLevelFilter(f)}
              className={`nex-tab ${levelFilter === f ? "active" : ""}`}
            >
              {f === "all" ? t("All Levels", "সব স্তর") : t(f.charAt(0).toUpperCase() + f.slice(1), f === "beginner" ? "শিক্ষানবিশ" : f === "intermediate" ? "মধ্যবর্তী" : "উন্নত")}
            </button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 8, marginBottom: "2rem", flexWrap: "wrap", justifyContent: "center" }}>
          {(["all", "hardware", "AI", "vision", "ROS", "mechanics"] as TopicFilter[]).map(f => (
            <button
              key={f}
              onClick={() => setTopicFilter(f)}
              style={{
                padding: "5px 14px", borderRadius: 9999, fontSize: "0.73rem",
                fontFamily: "Orbitron, monospace", fontWeight: 600, cursor: "pointer",
                border: topicFilter === f ? `1px solid ${TOPIC_COLORS[f] || "var(--cyan)"}` : "1px solid var(--border)",
                background: topicFilter === f ? `${TOPIC_COLORS[f] || "var(--cyan)"}18` : "transparent",
                color: topicFilter === f ? (TOPIC_COLORS[f] || "var(--cyan)") : "var(--text-muted)",
                transition: "all 150ms",
              }}
            >
              {f === "all" ? "All Topics" : f}
            </button>
          ))}
        </div>

        {/* Book Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "1.5rem" }}>
          {filtered.map(book => {
            const isRead = readBooks.includes(book.id);
            const isExpanded = expanded === book.id;

            return (
              <div
                key={book.id}
                className="nex-card"
                style={{
                  display: "flex", flexDirection: "column",
                  borderLeft: `3px solid ${TOPIC_COLORS[book.topics[0]] || "var(--cyan)"}`,
                  opacity: 1, transition: "all 200ms",
                  background: isRead ? "rgba(16,185,129,0.05)" : "var(--bg-card)",
                  borderTop: isRead ? "1px solid rgba(16,185,129,0.2)" : "1px solid var(--border)",
                }}
              >
                {/* Book header */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                  <span style={{ fontSize: "2.5rem" }}>{book.icon}</span>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap", justifyContent: "flex-end" }}>
                    <span className={`nex-badge level-${book.level}`}>{book.level}</span>
                    {book.topics.slice(0, 2).map(topic => (
                      <span key={topic} style={{
                        padding: "2px 8px", borderRadius: 9999, fontSize: "0.65rem",
                        fontFamily: "Orbitron, monospace", fontWeight: 700,
                        background: `${TOPIC_COLORS[topic] || "var(--cyan)"}18`,
                        border: `1px solid ${TOPIC_COLORS[topic] || "var(--cyan)"}30`,
                        color: TOPIC_COLORS[topic] || "var(--cyan)",
                      }}>{topic}</span>
                    ))}
                  </div>
                </div>

                <h3 style={{ fontSize: "1rem", lineHeight: 1.3, marginBottom: 6 }}>{book.title}</h3>
                <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginBottom: 10, fontStyle: "italic" }}>
                  {book.author} · {book.publisher}
                </p>
                <p style={{ fontSize: "0.84rem", color: "var(--text-sub)", lineHeight: 1.7, flex: 1, marginBottom: 14 }}>
                  {book.desc}
                </p>

                {/* Why it matters */}
                <div style={{
                  padding: "10px 14px", marginBottom: 14,
                  background: "var(--bg-elevated)", border: "1px solid var(--border)",
                  borderRadius: 10,
                }}>
                  <p style={{ fontSize: "0.68rem", color: "var(--cyan)", fontFamily: "Orbitron, monospace", marginBottom: 6 }}>
                    💡 WHY IT MATTERS
                  </p>
                  <p style={{ fontSize: "0.8rem", color: "var(--text-sub)", lineHeight: 1.6 }}>
                    {book.whyItMatters}
                  </p>
                </div>

                {/* Key topics */}
                {isExpanded && (
                  <div style={{ marginBottom: 14 }}>
                    <p style={{ fontSize: "0.7rem", color: "var(--text-muted)", fontFamily: "Orbitron, monospace", marginBottom: 8 }}>KEY TOPICS</p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                      {book.keyTopics.map(kp => (
                        <span key={kp} style={{
                          padding: "3px 10px", borderRadius: 9999, fontSize: "0.7rem",
                          background: "var(--bg-elevated)", border: "1px solid var(--border)",
                          color: "var(--text-sub)",
                        }}>{kp}</span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <button
                    onClick={() => setExpanded(isExpanded ? null : book.id)}
                    style={{
                      flex: 1, padding: "9px 12px", borderRadius: 9999,
                      background: "transparent", border: "1px solid var(--border)",
                      color: "var(--text-sub)", cursor: "pointer", fontSize: "0.78rem",
                    }}
                  >
                    {isExpanded ? "Show Less ▲" : "Details ▼"}
                  </button>

                  {book.pdfUrl ? (
                    <a
                      href={book.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => markRead(book.id)}
                      style={{
                        flex: 2, padding: "9px 12px", borderRadius: 9999, textDecoration: "none",
                        background: isRead
                          ? "rgba(16,185,129,0.15)"
                          : "linear-gradient(135deg, var(--cyan), var(--violet))",
                        border: isRead ? "1px solid rgba(16,185,129,0.4)" : "none",
                        color: isRead ? "var(--emerald)" : "#fff",
                        textAlign: "center", fontSize: "0.78rem",
                        fontFamily: "Orbitron, monospace", fontWeight: 700,
                        cursor: "pointer",
                      }}
                    >
                      {isRead ? "✓ READ · +75 XP" : "📖 READ FREE"}
                    </a>
                  ) : (
                    <button
                      onClick={() => markRead(book.id)}
                      style={{
                        flex: 2, padding: "9px 12px", borderRadius: 9999,
                        background: isRead ? "rgba(16,185,129,0.15)" : "linear-gradient(135deg, var(--cyan), var(--violet))",
                        border: isRead ? "1px solid rgba(16,185,129,0.4)" : "none",
                        color: isRead ? "var(--emerald)" : "#fff",
                        fontSize: "0.78rem", fontFamily: "Orbitron, monospace",
                        fontWeight: 700, cursor: "pointer",
                      }}
                    >
                      {isRead ? "✓ STUDIED · +75 XP" : "📖 START READING"}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
