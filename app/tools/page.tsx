"use client";
import { useState } from "react";
import { useLang } from "@/lib/store";
import { TOOLS } from "@/lib/platform-data";

type Tier = "all" | "budget" | "efficient" | "premium";
type Currency = "BDT" | "USD";

const BDT_TO_USD = 110; // approximate

const TIER_CONFIG = {
  budget: { label: "🟢 Budget", labelBn: "🟢 স্বল্প বাজেট", desc: "Under ৳1,000 / $10", color: "var(--emerald)", border: "rgba(16,185,129,0.3)", bg: "rgba(16,185,129,0.06)" },
  efficient: { label: "🟡 Efficient", labelBn: "🟡 সাশ্রয়ী", desc: "৳1,000–10,000 / $10–90", color: "var(--amber)", border: "rgba(240,165,0,0.3)", bg: "rgba(240,165,0,0.06)" },
  premium: { label: "🔴 Premium", labelBn: "🔴 প্রিমিয়াম", desc: "৳10,000+ / $90+", color: "var(--rose)", border: "rgba(255,77,109,0.3)", bg: "rgba(255,77,109,0.06)" },
};

export default function ToolsPage() {
  const { t, lang } = useLang();
  const [tier, setTier] = useState<Tier>("all");
  const [currency, setCurrency] = useState<Currency>("BDT");

  const filtered = TOOLS.filter(tool => tier === "all" || tool.tier === tier);

  function formatPrice(bdtPrice: string): string {
    if (currency === "BDT") return bdtPrice;
    const num = parseInt(bdtPrice.replace(/[৳,–]/g, "").split("–")[0]);
    if (isNaN(num)) return bdtPrice;
    const usd = Math.round(num / BDT_TO_USD);
    return `~$${usd}`;
  }

  return (
    <div style={{ paddingTop: "3rem", paddingBottom: "5rem" }}>
      <div className="nex-container" style={{ maxWidth: 1100 }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <span className="nex-badge badge-amber" style={{ marginBottom: 16, display: "inline-block" }}>
            🛠️ {t("Tool Ecosystem", "টুল ইকোসিস্টেম")}
          </span>
          <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", marginBottom: 16 }}>
            {t("Right tools for ", "সঠিক বাজেটের জন্য ")}
            <span className="gradient-text">{t("every budget", "সঠিক টুল")}</span>
          </h1>
          <p style={{ color: "var(--text-sub)", maxWidth: 560, margin: "0 auto 1.5rem", lineHeight: 1.8 }}>
            {t(
              "From ৳200 Arduino clones to industrial-grade NVIDIA Jetson. Every tool explained, with local BD sources.",
              "৳২০০ Arduino ক্লোন থেকে শিল্পমানের NVIDIA Jetson পর্যন্ত। প্রতিটি টুল ব্যাখ্যা করা হয়েছে, স্থানীয় BD উৎস সহ।"
            )}
          </p>

          {/* Currency toggle */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 0,
            background: "var(--bg-elevated)", border: "1px solid var(--border)",
            borderRadius: 9999, padding: 4, marginBottom: "1.5rem",
          }}>
            {(["BDT", "USD"] as Currency[]).map(c => (
              <button
                key={c}
                onClick={() => setCurrency(c)}
                style={{
                  padding: "7px 20px", borderRadius: 9999,
                  background: currency === c ? "linear-gradient(135deg, var(--cyan), var(--violet))" : "transparent",
                  border: "none", color: currency === c ? "#fff" : "var(--text-muted)",
                  cursor: "pointer", fontFamily: "Orbitron, monospace", fontSize: "0.78rem",
                  fontWeight: 700, transition: "all 200ms",
                }}
              >
                {c === "BDT" ? "🇧🇩 BDT" : "🌍 USD"}
              </button>
            ))}
          </div>
        </div>

        {/* Tier filter */}
        <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: "2rem", flexWrap: "wrap" }}>
          <button
            onClick={() => setTier("all")}
            className={`nex-tab ${tier === "all" ? "active" : ""}`}
          >
            {t("All Tools", "সব টুল")} ({TOOLS.length})
          </button>
          {(["budget", "efficient", "premium"] as const).map(k => (
            <button
              key={k}
              onClick={() => setTier(k)}
              style={{
                padding: "8px 20px", borderRadius: 9999, border: `1px solid ${tier === k ? TIER_CONFIG[k].color : "var(--border)"}`,
                background: tier === k ? TIER_CONFIG[k].bg : "transparent",
                color: tier === k ? TIER_CONFIG[k].color : "var(--text-muted)",
                cursor: "pointer", fontFamily: "Orbitron, monospace", fontSize: "0.78rem", fontWeight: 700,
              }}
            >
              {lang === "en" ? TIER_CONFIG[k].label : TIER_CONFIG[k].labelBn}
            </button>
          ))}
        </div>

        {/* Tier descriptions */}
        {tier !== "all" && (
          <div style={{
            padding: "14px 20px", marginBottom: "1.5rem",
            background: TIER_CONFIG[tier].bg, border: `1px solid ${TIER_CONFIG[tier].border}`,
            borderRadius: 12, display: "flex", alignItems: "center", gap: 12,
          }}>
            <span style={{ fontSize: "1.4rem" }}>
              {tier === "budget" ? "💡" : tier === "efficient" ? "⚡" : "🚀"}
            </span>
            <div>
              <p style={{ color: TIER_CONFIG[tier].color, fontWeight: 700, fontFamily: "Orbitron, monospace", fontSize: "0.8rem" }}>
                {lang === "en" ? TIER_CONFIG[tier].label : TIER_CONFIG[tier].labelBn} — {TIER_CONFIG[tier].desc}
              </p>
              <p style={{ color: "var(--text-sub)", fontSize: "0.82rem" }}>
                {tier === "budget"
                  ? t("Perfect for students with limited budget. Can build 90% of projects.", "সীমিত বাজেটের শিক্ষার্থীদের জন্য আদর্শ। ৯০% প্রজেক্ট তৈরি করা সম্ভব।")
                  : tier === "efficient"
                  ? t("Best value for money. Professional-grade capabilities at student prices.", "অর্থের সেরা মূল্য। শিক্ষার্থী মূল্যে পেশাদার মানের সক্ষমতা।")
                  : t("Industry and research grade. For competitions and advanced projects.", "শিল্প ও গবেষণামানের। প্রতিযোগিতা এবং উন্নত প্রজেক্টের জন্য।")}
              </p>
            </div>
          </div>
        )}

        {/* Tools Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.2rem" }}>
          {filtered.map(tool => {
            const cfg = TIER_CONFIG[tool.tier as keyof typeof TIER_CONFIG];
            return (
              <div
                key={tool.id}
                className="nex-card"
                style={{
                  borderLeft: `3px solid ${cfg.color}`,
                  background: cfg.bg,
                  borderTop: `1px solid ${cfg.border}`,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                  <span style={{ fontSize: "2rem" }}>{tool.icon}</span>
                  <div style={{ textAlign: "right" }}>
                    <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.68rem", color: "var(--text-muted)" }}>PRICE</p>
                    <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.9rem", color: cfg.color, fontWeight: 700 }}>
                      {formatPrice(tool.price)}
                    </p>
                  </div>
                </div>

                <h3 style={{ fontSize: "1rem", marginBottom: 6 }}>{tool.name}</h3>
                <p style={{ fontSize: "0.83rem", color: "var(--text-sub)", lineHeight: 1.7, marginBottom: 12 }}>{tool.desc}</p>

                {/* Use cases */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 12 }}>
                  {tool.useCases.map(uc => (
                    <span key={uc} style={{
                      padding: "2px 8px", borderRadius: 9999, fontSize: "0.68rem",
                      background: "var(--bg-elevated)", border: "1px solid var(--border)",
                      color: "var(--text-muted)",
                    }}>{uc}</span>
                  ))}
                </div>

                {/* Where to buy in BD */}
                <div style={{
                  padding: "8px 12px", borderRadius: 8,
                  background: "var(--bg-elevated)", border: "1px solid var(--border)",
                }}>
                  <p style={{ fontSize: "0.68rem", color: cfg.color, fontFamily: "Orbitron, monospace", marginBottom: 4 }}>
                    🇧🇩 BUY IN BANGLADESH
                  </p>
                  <p style={{ fontSize: "0.78rem", color: "var(--text-sub)" }}>{tool.bdSource}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Zero Budget note */}
        <div style={{
          marginTop: "3rem", padding: "2rem",
          background: "rgba(16,185,129,0.06)", border: "1px solid rgba(16,185,129,0.2)",
          borderRadius: 20, textAlign: "center",
        }}>
          <p style={{ fontSize: "2rem", marginBottom: 12 }}>♻️</p>
          <h3 style={{ color: "var(--emerald)", marginBottom: 8 }}>
            {t("Zero budget? No problem.", "শূন্য বাজেট? কোনো সমস্যা নেই।")}
          </h3>
          <p style={{ color: "var(--text-sub)", maxWidth: 480, margin: "0 auto 1.5rem", lineHeight: 1.8 }}>
            {t(
              "Learn how to build robots from old phones, broken electronics, and scrap materials. Our Build from Scrap guide shows you how.",
              "পুরনো ফোন, ভাঙা ইলেকট্রনিক্স এবং স্ক্র্যাপ উপকরণ থেকে রোবট তৈরি করতে শিখুন।"
            )}
          </p>
          <a href="/build-from-scrap" className="nex-btn-primary" style={{ textDecoration: "none" }}>
            ♻️ {t("Build from Scrap Guide →", "স্ক্র্যাপ থেকে তৈরির গাইড →")}
          </a>
        </div>
      </div>
    </div>
  );
}
