"use client";
import { useState } from "react";
import { useLang } from "@/lib/store";
import { Zap } from "lucide-react";

type Step = "info" | "interest" | "done";

const INTERESTS = [
  { id: "beginner", label: "🌱 I'm a complete beginner", labelBn: "🌱 আমি একদম নতুন" },
  { id: "school", label: "🏫 School student (class 6–10)", labelBn: "🏫 স্কুল শিক্ষার্থী (৬-১০ শ্রেণী)" },
  { id: "college", label: "🎓 College/HSC student", labelBn: "🎓 কলেজ/HSC শিক্ষার্থী" },
  { id: "university", label: "🏛️ University student", labelBn: "🏛️ বিশ্ববিদ্যালয় শিক্ষার্থী" },
  { id: "competition", label: "🏆 Preparing for competitions", labelBn: "🏆 প্রতিযোগিতার প্রস্তুতি নিচ্ছি" },
  { id: "maker", label: "🔧 Self-taught maker/tinkerer", labelBn: "🔧 স্ব-শিক্ষিত মেকার" },
];

export default function SignupPage() {
  const { t, lang } = useLang();
  const [step, setStep] = useState<Step>("info");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("Bangladesh");
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);

  function toggleInterest(id: string) {
    setSelectedInterests(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  }

  async function handleSubmit() {
    setSubmitting(true);
    // Simulate API call — connect to your backend/Supabase/Firebase
    await new Promise(r => setTimeout(r, 1500));
    setSubmitting(false);
    setStep("done");
  }

  const COUNTRIES = ["Bangladesh", "India", "Pakistan", "Sri Lanka", "Nepal", "Nigeria", "Kenya", "Indonesia", "Philippines", "Malaysia", "USA", "UK", "Canada", "Australia", "Other"];

  return (
    <div style={{ paddingTop: "4rem", paddingBottom: "5rem", minHeight: "calc(100vh - 64px)", display: "flex", alignItems: "center" }}>
      <div className="nex-container" style={{ maxWidth: 560 }}>
        {/* Done state */}
        {step === "done" && (
          <div style={{ textAlign: "center", padding: "3rem 2rem" }}>
            <div style={{ fontSize: "5rem", marginBottom: 20 }}>🎉</div>
            <h2 style={{ fontSize: "2.2rem", marginBottom: 12 }}>
              {t("Welcome to NexInnovator!", "NexInnovator-এ স্বাগতম!")}
            </h2>
            <p style={{ color: "var(--text-sub)", marginBottom: "2rem", lineHeight: 1.8 }}>
              {t(
                `${name || "Explorer"}, you're now part of the global robotics movement. We'll notify you when your full account and community access goes live.`,
                `${name || "এক্সপ্লোরার"}, আপনি এখন বৈশ্বিক রোবোটিক্স আন্দোলনের অংশ। আপনার পূর্ণ অ্যাকাউন্ট ও কমিউনিটি অ্যাক্সেস চালু হলে আমরা জানাব।`
              )}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <a href="/learning-hub" className="nex-btn-primary" style={{ textDecoration: "none", justifyContent: "center" }}>
                <Zap size={16} /> {t("Start Learning Now →", "এখনই শিখুন →")}
              </a>
              <a href="/ai-assistant" className="nex-btn-outline" style={{ textDecoration: "none", justifyContent: "center" }}>
                🤖 {t("Talk to NexBot AI", "NexBot AI-এর সাথে কথা বলুন")}
              </a>
            </div>

            {/* +50 XP reward */}
            <div style={{
              marginTop: "2rem", padding: "16px",
              background: "rgba(240,165,0,0.08)", border: "1px solid rgba(240,165,0,0.3)",
              borderRadius: 16,
            }}>
              <p style={{ color: "var(--amber)", fontFamily: "Orbitron, monospace", fontSize: "0.85rem" }}>
                ⚡ +50 XP SIGNUP BONUS UNLOCKED
              </p>
              <p style={{ color: "var(--text-muted)", fontSize: "0.8rem", marginTop: 6 }}>
                {t("Check your Dashboard to see your level!", "আপনার লেভেল দেখতে Dashboard চেক করুন!")}
              </p>
            </div>
          </div>
        )}

        {/* Step 1: Info */}
        {step === "info" && (
          <div>
            <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
              <span className="nex-badge badge-cyan" style={{ marginBottom: 16, display: "inline-block" }}>
                🚀 {t("Join Free — No Credit Card", "বিনামূল্যে যোগ দিন — কার্ড নেই")}
              </span>
              <h1 style={{ fontSize: "clamp(2rem, 5vw, 2.8rem)", marginBottom: 12 }}>
                {t("Create Your ", "আপনার ")}
                <span className="gradient-text">{t("Account", "অ্যাকাউন্ট তৈরি করুন")}</span>
              </h1>
              <p style={{ color: "var(--text-sub)", lineHeight: 1.7 }}>
                {t(
                  "Join thousands of students learning robotics for free. English & বাংলা.",
                  "হাজারো শিক্ষার্থীর সাথে বিনামূল্যে রোবোটিক্স শিখুন।"
                )}
              </p>
            </div>

            <div className="nex-glass" style={{ padding: "2rem" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div>
                  <label style={{ fontSize: "0.8rem", color: "var(--text-sub)", fontFamily: "Orbitron, monospace", display: "block", marginBottom: 6 }}>
                    {t("FULL NAME", "পুরো নাম")}
                  </label>
                  <input
                    className="nex-input"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder={t("Your name", "আপনার নাম")}
                  />
                </div>

                <div>
                  <label style={{ fontSize: "0.8rem", color: "var(--text-sub)", fontFamily: "Orbitron, monospace", display: "block", marginBottom: 6 }}>
                    {t("EMAIL ADDRESS", "ইমেইল ঠিকানা")}
                  </label>
                  <input
                    className="nex-input"
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <label style={{ fontSize: "0.8rem", color: "var(--text-sub)", fontFamily: "Orbitron, monospace", display: "block", marginBottom: 6 }}>
                    {t("COUNTRY", "দেশ")}
                  </label>
                  <select
                    className="nex-input"
                    value={country}
                    onChange={e => setCountry(e.target.value)}
                    style={{ cursor: "pointer" }}
                  >
                    {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>

                <button
                  onClick={() => name && email ? setStep("interest") : null}
                  className="nex-btn-primary"
                  style={{ justifyContent: "center", opacity: name && email ? 1 : 0.5, cursor: name && email ? "pointer" : "not-allowed" }}
                >
                  {t("Continue →", "এগিয়ে যান →")}
                </button>
              </div>

              <p style={{ fontSize: "0.73rem", color: "var(--text-muted)", textAlign: "center", marginTop: 16, lineHeight: 1.6 }}>
                {t(
                  "By joining, you get access to all 17+ robot manuals, NexBot AI, XP system, and certifications — 100% free.",
                  "যোগ দিয়ে সব ১৭+ রোবট ম্যানুয়াল, NexBot AI, XP সিস্টেম এবং সার্টিফিকেট পাবেন — ১০০% বিনামূল্যে।"
                )}
              </p>
            </div>
          </div>
        )}

        {/* Step 2: Interests */}
        {step === "interest" && (
          <div>
            <div style={{ textAlign: "center", marginBottom: "2rem" }}>
              <h2 style={{ fontSize: "2rem", marginBottom: 8 }}>
                {t("Tell us about ", "")}
                <span className="gradient-text">{t("yourself", "আপনার সম্পর্কে বলুন")}</span>
              </h2>
              <p style={{ color: "var(--text-sub)" }}>
                {t("Select all that apply", "প্রযোজ্য সব নির্বাচন করুন")}
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: "2rem" }}>
              {INTERESTS.map(interest => {
                const selected = selectedInterests.includes(interest.id);
                return (
                  <button
                    key={interest.id}
                    onClick={() => toggleInterest(interest.id)}
                    style={{
                      padding: "14px 18px", borderRadius: 12, textAlign: "left",
                      border: `1px solid ${selected ? "var(--cyan)" : "var(--border)"}`,
                      background: selected ? "rgba(0,212,255,0.08)" : "var(--bg-card)",
                      color: selected ? "var(--text)" : "var(--text-sub)",
                      cursor: "pointer", fontSize: "0.9rem", transition: "all 150ms",
                      display: "flex", alignItems: "center", gap: 12,
                    }}
                  >
                    <div style={{
                      width: 20, height: 20, borderRadius: 6, flexShrink: 0,
                      border: `2px solid ${selected ? "var(--cyan)" : "var(--border)"}`,
                      background: selected ? "var(--cyan)" : "transparent",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      transition: "all 150ms",
                    }}>
                      {selected && <span style={{ color: "#050d1a", fontSize: "0.75rem", fontWeight: 900 }}>✓</span>}
                    </div>
                    {lang === "en" ? interest.label : interest.labelBn}
                  </button>
                );
              })}
            </div>

            <div style={{ display: "flex", gap: 12 }}>
              <button
                onClick={() => setStep("info")}
                className="nex-btn-ghost"
                style={{ border: "1px solid var(--border)", borderRadius: 9999 }}
              >
                ← {t("Back", "পেছনে")}
              </button>
              <button
                onClick={handleSubmit}
                className="nex-btn-primary"
                style={{ flex: 1, justifyContent: "center", opacity: submitting ? 0.7 : 1 }}
                disabled={submitting}
              >
                {submitting
                  ? t("Creating account...", "অ্যাকাউন্ট তৈরি হচ্ছে...")
                  : t("🚀 Join NexInnovator!", "🚀 NexInnovator-এ যোগ দিন!")}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
