"use client";
import { useState } from "react";
import { useLang } from "@/lib/store";

const COMMON_ITEMS = [
  "Old Android phone", "Broken laptop", "Old printer", "RC toy car",
  "Old fan", "Webcam", "Cardboard boxes", "DC motors", "Old charger",
  "DVD player", "CRT/LCD monitor", "Old speakers", "Remote control",
  "CCTV camera", "Broken hard drive", "Old keyboard/mouse",
  "9V batteries", "Bottle caps", "Rubber bands", "Hot glue gun",
  "Zip ties", "Copper wire", "Old USB cables", "Old router",
];

const COMMON_ITEMS_BN = [
  "পুরনো অ্যান্ড্রয়েড ফোন", "ভাঙা ল্যাপটপ", "পুরনো প্রিন্টার", "RC খেলনা গাড়ি",
  "পুরনো ফ্যান", "ওয়েবক্যাম", "কার্ডবোর্ড বাক্স", "DC মোটর", "পুরনো চার্জার",
  "DVD প্লেয়ার", "CRT/LCD মনিটর", "পুরনো স্পিকার", "রিমোট কন্ট্রোল",
  "CCTV ক্যামেরা", "ভাঙা হার্ড ড্রাইভ", "পুরনো কীবোর্ড/মাউস",
  "৯V ব্যাটারি", "বোতলের ঢাকনা", "রাবার ব্যান্ড", "হট গ্লু গান",
  "জিপ টাই", "তামার তার", "পুরনো USB কেবল", "পুরনো রাউটার",
];

interface AiResult {
  robots: { name: string; difficulty: string; cost: string; steps: string[]; reason: string }[];
  missing: string[];
  encouragement: string;
}

export default function ScrapAIPage() {
  const { t, lang } = useLang();
  const [selected, setSelected] = useState<string[]>([]);
  const [custom, setCustom] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AiResult | null>(null);
  const [budget, setBudget] = useState("0");

  const items = lang === "bn" ? COMMON_ITEMS_BN : COMMON_ITEMS;

  function toggle(item: string) {
    setSelected(prev => prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]);
  }

  async function analyze() {
    if (selected.length === 0 && !custom.trim()) return;
    setLoading(true);
    setResult(null);

    const allItems = [...selected, ...(custom.trim() ? custom.split(",").map(s => s.trim()) : [])];

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lang,
          messages: [{
            role: "user",
            content: `You are NexBot, an expert robotics engineer. A student has these items available:
${allItems.join(", ")}
Budget for extra parts: $${budget} USD (approx ৳${Math.round(Number(budget) * 110)} BDT)

Respond ONLY with a JSON object (no markdown, no explanation outside JSON):
{
  "robots": [
    {
      "name": "Robot name",
      "difficulty": "beginner/intermediate/advanced",
      "cost": "Extra cost needed in BDT",
      "reason": "Why these items work for this robot (1-2 sentences)",
      "steps": ["Step 1", "Step 2", "Step 3", "Step 4"]
    }
  ],
  "missing": ["One cheap item that would unlock many more projects"],
  "encouragement": "One powerful sentence in ${lang === "bn" ? "Bangla" : "English"} inspiring them to start building"
}

Generate 3-5 realistic robots they can actually build. Be specific about which of their items are used. Keep steps practical.`,
          }],
        }),
      });
      const data = await res.json();
      const text = data.reply || "";
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        setResult(JSON.parse(jsonMatch[0]));
      } else {
        // Fallback result
        setResult({
          robots: [
            { name: "Obstacle Avoiding Robot", difficulty: "beginner", cost: "৳350", reason: "Your motors and cardboard make a perfect chassis.", steps: ["Build cardboard chassis", "Attach DC motors", "Wire ultrasonic sensor", "Upload Arduino code"] },
            { name: "Bluetooth Controlled Car", difficulty: "beginner", cost: "৳400", reason: "Phone + motors = wireless robot.", steps: ["Mount motors on chassis", "Connect HC-05 module", "Install Bluetooth app", "Upload control code"] },
          ],
          missing: ["Arduino Uno clone (৳250) — unlocks 90% of all projects"],
          encouragement: "You already have what it takes. Start today.",
        });
      }
    } catch {
      setResult({
        robots: [
          { name: "Line Follower Robot", difficulty: "beginner", cost: "৳300", reason: "Classic robot buildable with minimal parts.", steps: ["Get IR sensors (৳80)", "Build cardboard chassis", "Wire L298N motor driver", "Upload line-following code"] },
        ],
        missing: ["Arduino Uno clone (৳250)"],
        encouragement: t("Every expert was once a beginner with scraps. You are already a robot builder.", "প্রতিটি বিশেষজ্ঞ একসময় স্ক্র্যাপ নিয়ে শুরু করেছিলেন। আপনি ইতিমধ্যে একজন রোবট নির্মাতা।"),
      });
    } finally {
      setLoading(false);
    }
  }

  const DIFF_COLOR: Record<string, string> = { beginner: "var(--emerald)", intermediate: "var(--amber)", advanced: "var(--rose)" };
  const DIFF_BADGE: Record<string, string> = { beginner: "badge-emerald", intermediate: "badge-amber", advanced: "badge-rose" };

  return (
    <div style={{ paddingTop: "3rem", paddingBottom: "5rem" }}>
      <div className="nex-container" style={{ maxWidth: 900 }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <div style={{ fontSize: "3.5rem", marginBottom: 16 }}>🤖</div>
          <span className="nex-badge badge-cyan" style={{ display: "inline-block", marginBottom: 16 }}>
            🧠 {t("AI Robot Recommendation Engine", "AI রোবট সুপারিশ ইঞ্জিন")}
          </span>
          <h1 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", marginBottom: 16 }}>
            {t("Tell AI what you have.", "AI-কে বলুন আপনার কাছে কী আছে।")}
            <br />
            <span className="gradient-text">{t("It tells you what to build.", "এটি বলবে কী তৈরি করবেন।")}</span>
          </h1>
          <p style={{ color: "var(--text-sub)", maxWidth: 520, margin: "0 auto", lineHeight: 1.8 }}>
            {t(
              "Select everything you have access to — no matter how broken or old. Our AI will find the robots you can build RIGHT NOW.",
              "আপনার কাছে যা আছে তা নির্বাচন করুন — যত পুরনো বা ভাঙাই হোক না কেন। আমাদের AI এখনই তৈরি করতে পারবেন এমন রোবট খুঁজে দেবে।"
            )}
          </p>
        </div>

        <div className="nex-glass" style={{ padding: "2rem", marginBottom: "2rem" }}>
          {/* Budget selector */}
          <div style={{ marginBottom: "1.5rem" }}>
            <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.72rem", color: "var(--cyan)", marginBottom: 12 }}>
              💰 {t("EXTRA BUDGET (for missing parts)", "অতিরিক্ত বাজেট (অনুপস্থিত অংশের জন্য)")}
            </p>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {[["0", "৳0 — Zero Budget"], ["3", "$3 / ৳330"], ["10", "$10 / ৳1,100"], ["25", "$25 / ৳2,750"], ["50", "$50+"]].map(([val, label]) => (
                <button
                  key={val}
                  onClick={() => setBudget(val)}
                  style={{
                    padding: "7px 16px", borderRadius: 9999, fontSize: "0.75rem",
                    fontFamily: "Orbitron, monospace",
                    border: `1px solid ${budget === val ? "var(--cyan)" : "var(--border)"}`,
                    background: budget === val ? "rgba(0,212,255,0.12)" : "transparent",
                    color: budget === val ? "var(--cyan)" : "var(--text-muted)",
                    cursor: "pointer",
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Item selector */}
          <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.72rem", color: "var(--cyan)", marginBottom: 12 }}>
            🔧 {t("SELECT WHAT YOU HAVE", "আপনার কাছে যা আছে নির্বাচন করুন")} ({selected.length} {t("selected", "নির্বাচিত")})
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginBottom: "1.5rem" }}>
            {items.map((item, i) => {
              const en = COMMON_ITEMS[i];
              const isSelected = selected.includes(en);
              return (
                <button
                  key={en}
                  onClick={() => toggle(en)}
                  style={{
                    padding: "6px 14px", borderRadius: 9999, fontSize: "0.78rem",
                    border: `1px solid ${isSelected ? "var(--emerald)" : "var(--border)"}`,
                    background: isSelected ? "rgba(16,185,129,0.12)" : "var(--bg-elevated)",
                    color: isSelected ? "var(--emerald)" : "var(--text-muted)",
                    cursor: "pointer", transition: "all 100ms",
                    fontWeight: isSelected ? 700 : 400,
                  }}
                >
                  {isSelected ? "✓ " : ""}{item}
                </button>
              );
            })}
          </div>

          {/* Custom input */}
          <div style={{ marginBottom: "1.5rem" }}>
            <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.68rem", color: "var(--text-muted)", marginBottom: 8 }}>
              + {t("ADD YOUR OWN (comma separated)", "নিজেরটা যোগ করুন (কমা দিয়ে আলাদা করুন)")}
            </p>
            <input
              className="nex-input"
              value={custom}
              onChange={e => setCustom(e.target.value)}
              placeholder={t("e.g. old router, broken headphones, bicycle wheel...", "যেমন: পুরনো রাউটার, ভাঙা হেডফোন, সাইকেলের চাকা...")}
            />
          </div>

          {/* Analyze button */}
          <button
            onClick={analyze}
            disabled={loading || (selected.length === 0 && !custom.trim())}
            className="nex-btn-primary"
            style={{
              width: "100%", justifyContent: "center", padding: "14px",
              fontSize: "0.9rem", opacity: loading || (selected.length === 0 && !custom.trim()) ? 0.5 : 1,
            }}
          >
            {loading ? (
              <>
                <span style={{ animation: "spin 1s linear infinite", display: "inline-block" }}>⚙️</span>
                {" "}{t("AI is analyzing your items...", "AI আপনার আইটেম বিশ্লেষণ করছে...")}
              </>
            ) : (
              <>🤖 {t("Show me what I can build →", "আমি কী তৈরি করতে পারি দেখাও →")}</>
            )}
          </button>
        </div>

        {/* Results */}
        {result && (
          <div style={{ animation: "fadeUp 0.5s ease" }}>
            {/* Encouragement */}
            <div style={{
              padding: "1.5rem", marginBottom: "1.5rem", textAlign: "center",
              background: "rgba(0,212,255,0.06)", border: "1px solid rgba(0,212,255,0.2)",
              borderRadius: 16,
            }}>
              <p style={{ fontSize: "1.1rem", color: "var(--cyan)", fontStyle: "italic", lineHeight: 1.7 }}>
                "{result.encouragement}"
              </p>
            </div>

            {/* Robot suggestions */}
            <h2 style={{ fontSize: "1.3rem", marginBottom: "1rem" }}>
              🤖 {t(`${result.robots.length} Robots You Can Build Now`, `${result.robots.length}টি রোবট যা আপনি এখনই তৈরি করতে পারবেন`)}
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1rem", marginBottom: "2rem" }}>
              {result.robots.map((robot, i) => (
                <div
                  key={i}
                  className="nex-card"
                  style={{ borderLeft: `3px solid ${DIFF_COLOR[robot.difficulty] || "var(--cyan)"}` }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                    <span className={`nex-badge ${DIFF_BADGE[robot.difficulty] || "badge-cyan"}`}>{robot.difficulty}</span>
                    <span style={{ fontFamily: "Orbitron, monospace", fontSize: "0.72rem", color: "var(--emerald)" }}>
                      {robot.cost} extra
                    </span>
                  </div>
                  <h3 style={{ fontSize: "1rem", marginBottom: 8 }}>{robot.name}</h3>
                  <p style={{ fontSize: "0.82rem", color: "var(--text-sub)", lineHeight: 1.6, marginBottom: 12 }}>{robot.reason}</p>
                  <div>
                    <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.62rem", color: "var(--text-muted)", marginBottom: 6 }}>BUILD STEPS</p>
                    <ol style={{ paddingLeft: "1.1rem", color: "var(--text-sub)", fontSize: "0.78rem", lineHeight: 2 }}>
                      {robot.steps.map((step, j) => <li key={j}>{step}</li>)}
                    </ol>
                  </div>
                </div>
              ))}
            </div>

            {/* Missing items */}
            {result.missing?.length > 0 && (
              <div style={{
                padding: "1.2rem 1.5rem",
                background: "rgba(240,165,0,0.06)", border: "1px solid rgba(240,165,0,0.25)",
                borderRadius: 14,
              }}>
                <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.68rem", color: "var(--amber)", marginBottom: 8 }}>
                  💡 {t("ONE ITEM THAT UNLOCKS EVERYTHING", "একটি আইটেম যা সব কিছু আনলক করে")}
                </p>
                {result.missing.map((item, i) => (
                  <p key={i} style={{ color: "var(--text-sub)", fontSize: "0.88rem", lineHeight: 1.6 }}>→ {item}</p>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
      <style>{`
        @keyframes fadeUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
