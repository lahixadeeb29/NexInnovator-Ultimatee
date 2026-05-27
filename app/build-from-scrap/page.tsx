"use client";
import { useState } from "react";
import { useLang, useXP } from "@/lib/store";

const SCRAP_GUIDES = [
  {
    id: "phone-brain",
    icon: "📱",
    title: "Old Smartphone → Robot Brain",
    titleBn: "পুরনো স্মার্টফোন → রোবট মস্তিষ্ক",
    cost: "৳0",
    difficulty: "intermediate",
    time: "1–2 days",
    what: "Any Android phone (even broken screen works!)",
    whatBn: "যেকোনো অ্যান্ড্রয়েড ফোন (ভাঙা স্ক্রিনও চলবে!)",
    why: "A smartphone has: CPU, GPU, camera, gyroscope, accelerometer, compass, WiFi, Bluetooth, speaker, microphone — more sensors than most Arduino setups combined.",
    whyBn: "একটি স্মার্টফোনে রয়েছে: CPU, GPU, ক্যামেরা, গাইরোস্কোপ, এক্সেলেরোমিটার, কম্পাস, WiFi, Bluetooth — বেশিরভাগ Arduino সেটআপের চেয়ে বেশি সেন্সর।",
    steps: [
      "Install Termux app (free Linux terminal on Android)",
      "Install Python via Termux: `pkg install python`",
      "Use Python + OpenCV for computer vision",
      "Connect to Arduino via USB OTG cable for motor control",
      "Use phone camera for object detection with TFLite",
      "Control via phone's WiFi hotspot from laptop",
    ],
    stepsBn: [
      "Termux অ্যাপ ইনস্টল করুন (Android-এ বিনামূল্যে Linux টার্মিনাল)",
      "Termux দিয়ে Python ইনস্টল করুন: `pkg install python`",
      "কম্পিউটার ভিশনের জন্য Python + OpenCV ব্যবহার করুন",
      "মোটর নিয়ন্ত্রণের জন্য USB OTG কেবল দিয়ে Arduino-এর সাথে সংযুক্ত করুন",
      "TFLite দিয়ে অবজেক্ট ডিটেকশনের জন্য ফোন ক্যামেরা ব্যবহার করুন",
    ],
    projects: ["Face-tracking robot", "Gesture-controlled car", "Voice command bot", "AI vision robot"],
    safetyNote: "Remove battery if damaged. Don't short-circuit. Use USB OTG safely.",
    color: "var(--cyan)",
  },
  {
    id: "laptop-ai",
    icon: "💻",
    title: "Old Laptop → AI Processing Unit",
    titleBn: "পুরনো ল্যাপটপ → AI প্রসেসিং ইউনিট",
    cost: "৳0",
    difficulty: "beginner",
    time: "Few hours",
    what: "Any laptop running Linux or Windows (5+ years old is fine)",
    whatBn: "Linux বা Windows চলে এমন যেকোনো ল্যাপটপ (৫+ বছর পুরনো হলেও ঠিক আছে)",
    why: "Old laptops have processing power that outperforms Raspberry Pi 4. Perfect for running OpenCV, ROS, or training small ML models.",
    whyBn: "পুরনো ল্যাপটপে Raspberry Pi 4-এর চেয়ে বেশি প্রসেসিং পাওয়ার রয়েছে। OpenCV, ROS বা ছোট ML মডেল ট্রেনিং চালানোর জন্য আদর্শ।",
    steps: [
      "Install Ubuntu 22.04 (free) via USB drive",
      "Install ROS2 Humble: `sudo apt install ros-humble-desktop`",
      "Connect Arduino to laptop via USB for hardware control",
      "Use laptop webcam as robot vision camera",
      "Control via WiFi from phone or tablet",
      "Mount laptop on robot chassis using velcro/zip ties",
    ],
    stepsBn: [
      "USB ড্রাইভ দিয়ে Ubuntu 22.04 (বিনামূল্যে) ইনস্টল করুন",
      "ROS2 Humble ইনস্টল করুন: `sudo apt install ros-humble-desktop`",
      "হার্ডওয়্যার নিয়ন্ত্রণের জন্য USB দিয়ে Arduino সংযুক্ত করুন",
    ],
    projects: ["Full ROS2 navigation bot", "SLAM mapping robot", "AI obstacle avoider", "Remote control via web browser"],
    safetyNote: "Check laptop battery health. Don't use near water. Mount securely.",
    color: "var(--violet)",
  },
  {
    id: "motor-salvage",
    icon: "⚙️",
    title: "Broken Electronics → Motors & Sensors",
    titleBn: "ভাঙা ইলেকট্রনিক্স → মোটর ও সেন্সর",
    cost: "৳0",
    difficulty: "beginner",
    time: "1–3 hours",
    what: "Old printers, CD drives, fans, toy cars, broken appliances",
    whatBn: "পুরনো প্রিন্টার, CD ড্রাইভ, ফ্যান, খেলনা গাড়ি, ভাঙা যন্ত্রপাতি",
    why: "Electronics graveyards are treasure chests. One old printer has 2-3 stepper motors, rails, gears — everything for a CNC plotter.",
    whyBn: "ইলেকট্রনিক্স কবরস্থান হলো ধনভান্ডার। একটি পুরনো প্রিন্টারে ২-৩টি স্টেপার মোটর, রেইল, গিয়ার রয়েছে — CNC প্লটারের জন্য সব কিছু।",
    steps: [
      "Old printer → stepper motors + linear rails (perfect for CNC/3D printer)",
      "CD/DVD drive → linear actuator + DC motor (for robotic arm fingers)",
      "Tower fan motor → propeller for drone / boat",
      "Toy car → DC motors + wheels + chassis (direct use!)",
      "Old hard drive → magnet + motor (for magnetic gripper experiments)",
      "Phone charger → 5V power supply for Arduino",
      "USB cable → 5V power + data (cut and rewire)",
    ],
    stepsBn: [
      "পুরনো প্রিন্টার → স্টেপার মোটর + লিনিয়ার রেইল (CNC/3D প্রিন্টারের জন্য আদর্শ)",
      "CD/DVD ড্রাইভ → লিনিয়ার অ্যাকচুয়েটর + DC মোটর",
      "টাওয়ার ফ্যান মোটর → ড্রোন/নৌকার প্রপেলার",
      "খেলনা গাড়ি → DC মোটর + চাকা + চ্যাসিস (সরাসরি ব্যবহার!)",
    ],
    projects: ["DIY CNC plotter from printer", "Robotic arm from CD drives", "Mini drone from fan motors", "Line follower from toy car"],
    safetyNote: "Always discharge capacitors before touching. Wear safety glasses when cutting. Don't use damaged batteries.",
    color: "var(--emerald)",
  },
  {
    id: "cardboard-chassis",
    icon: "📦",
    title: "Cardboard + Zip Ties → Robot Chassis",
    titleBn: "কার্ডবোর্ড + জিপ টাই → রোবট চ্যাসিস",
    cost: "৳50–200",
    difficulty: "beginner",
    time: "2–4 hours",
    what: "Cardboard boxes, zip ties, hot glue, bottle caps for wheels",
    whatBn: "কার্ডবোর্ড বাক্স, জিপ টাই, হট গ্লু, চাকার জন্য বোতলের ঢাকনা",
    why: "The world's most accessible chassis material. Students from Bangladesh to India to Kenya all have access to cardboard. Surprisingly strong when layered.",
    whyBn: "বিশ্বের সবচেয়ে সহজলভ্য চ্যাসিস উপকরণ। বাংলাদেশ থেকে ভারত থেকে কেনিয়া — সবার কাছে কার্ডবোর্ড আছে।",
    steps: [
      "Double-layer cardboard (glue 2 pieces = rigid frame)",
      "Cut motor mount slots → push DC motors through → hot glue",
      "Bottle caps = free wheels (drill center hole, attach to motor shaft)",
      "Arduino + battery taped/zip-tied on top",
      "Waterproof with clear tape or plastic wrap if needed",
      "Add rubber bands around bottle-cap wheels for traction",
    ],
    stepsBn: [
      "দ্বি-স্তর কার্ডবোর্ড (২ টুকরা গ্লু করুন = শক্ত ফ্রেম)",
      "মোটর মাউন্ট স্লট কাটুন → DC মোটর ঢোকান → হট গ্লু",
      "বোতলের ঢাকনা = বিনামূল্যে চাকা (কেন্দ্রে ছিদ্র করুন, মোটর শ্যাফটে লাগান)",
      "Arduino + ব্যাটারি টেপ/জিপ টাই দিয়ে উপরে লাগান",
    ],
    projects: ["Line follower robot", "Obstacle avoider", "Bluetooth car", "Sumo bot (reinforced cardboard)"],
    safetyNote: "Keep away from water. Don't exceed 500g weight. Always test indoors first.",
    color: "var(--amber)",
  },
];

export default function BuildFromScrapPage() {
  const { t, lang } = useLang();
  const { addXP } = useXP();
  const [expanded, setExpanded] = useState<string | null>("phone-brain");
  const [completedGuides, setCompletedGuides] = useState<string[]>([]);

  function complete(id: string) {
    if (!completedGuides.includes(id)) {
      setCompletedGuides(prev => [...prev, id]);
      addXP(150);
    }
  }

  return (
    <div style={{ paddingTop: "3rem", paddingBottom: "5rem" }}>
      <div className="nex-container" style={{ maxWidth: 900 }}>
        {/* Hero */}
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <div style={{ fontSize: "3.5rem", marginBottom: 16 }}>♻️</div>
          <span className="nex-badge badge-emerald" style={{ marginBottom: 16, display: "inline-block" }}>
            {t("Zero Budget Engineering", "শূন্য বাজেট ইঞ্জিনিয়ারিং")}
          </span>
          <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", marginBottom: 16 }}>
            {t("Build Robots from ", "রোবট তৈরি করুন ")}
            <span className="gradient-text">{t("Scrap", "স্ক্র্যাপ থেকে")}</span>
          </h1>
          <p style={{ color: "var(--text-sub)", maxWidth: 580, margin: "0 auto 1.5rem", lineHeight: 1.8 }}>
            {t(
              "No money? No problem. Learn how to turn old phones, broken printers, and cardboard boxes into fully functional robots. This is real engineering.",
              "টাকা নেই? কোনো সমস্যা নেই। পুরনো ফোন, ভাঙা প্রিন্টার এবং কার্ডবোর্ড বাক্স থেকে সম্পূর্ণ কার্যকরী রোবট তৈরি করতে শিখুন।"
            )}
          </p>

          {/* Inspiration banner */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 12,
            padding: "14px 24px",
            background: "rgba(0,212,255,0.06)", border: "1px solid rgba(0,212,255,0.2)",
            borderRadius: 16, maxWidth: 600, margin: "0 auto",
          }}>
            <span style={{ fontSize: "1.8rem" }}>🥉</span>
            <p style={{ color: "var(--text-sub)", fontSize: "0.85rem", textAlign: "left", lineHeight: 1.6 }}>
              {t(
                "NexInnovator's founder won a Bronze Medal at WYSII Bangkok 2026 — starting with the same limited resources as you.",
                "NexInnovator-এর প্রতিষ্ঠাতা WYSII ব্যাংকক ২০২৬-এ ব্রোঞ্জ পদক জিতেছেন — আপনার মতো একই সীমিত সম্পদ দিয়ে শুরু করে।"
              )}
            </p>
          </div>
        </div>

        {/* Guides */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          {SCRAP_GUIDES.map(guide => {
            const isOpen = expanded === guide.id;
            const isDone = completedGuides.includes(guide.id);

            return (
              <div
                key={guide.id}
                className="nex-card"
                style={{
                  borderLeft: `3px solid ${guide.color}`,
                  background: isDone ? `${guide.color}06` : "var(--bg-card)",
                }}
              >
                {/* Header */}
                <button
                  onClick={() => setExpanded(isOpen ? null : guide.id)}
                  style={{
                    width: "100%", background: "transparent", border: "none",
                    cursor: "pointer", textAlign: "left",
                    display: "flex", alignItems: "center", gap: 16,
                  }}
                >
                  <span style={{ fontSize: "2.5rem", flexShrink: 0 }}>{guide.icon}</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 6 }}>
                      <span className={`nex-badge level-${guide.difficulty}`}>{guide.difficulty}</span>
                      <span style={{ padding: "2px 10px", borderRadius: 9999, background: `${guide.color}18`, border: `1px solid ${guide.color}30`, color: guide.color, fontSize: "0.68rem", fontFamily: "Orbitron, monospace" }}>
                        {guide.cost}
                      </span>
                      <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", padding: "2px 8px" }}>⏱ {guide.time}</span>
                      {isDone && <span style={{ color: "var(--emerald)", fontSize: "0.75rem" }}>✓ +150 XP</span>}
                    </div>
                    <h3 style={{ fontSize: "1.05rem", color: "var(--text)", lineHeight: 1.3 }}>
                      {lang === "en" ? guide.title : guide.titleBn}
                    </h3>
                  </div>
                  <span style={{ color: guide.color, fontSize: "1.2rem", flexShrink: 0 }}>{isOpen ? "▲" : "▼"}</span>
                </button>

                {/* Expanded content */}
                {isOpen && (
                  <div style={{ marginTop: "1.5rem" }}>
                    {/* What you need */}
                    <div style={{ padding: "12px 16px", background: "var(--bg-elevated)", borderRadius: 10, marginBottom: 16, border: "1px solid var(--border)" }}>
                      <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.7rem", color: guide.color, marginBottom: 8 }}>🔧 WHAT YOU NEED</p>
                      <p style={{ color: "var(--text-sub)", fontSize: "0.88rem" }}>
                        {lang === "en" ? guide.what : guide.whatBn}
                      </p>
                    </div>

                    {/* Why it works */}
                    <div style={{ padding: "12px 16px", background: `${guide.color}08`, border: `1px solid ${guide.color}20`, borderRadius: 10, marginBottom: 16 }}>
                      <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.7rem", color: guide.color, marginBottom: 8 }}>⚡ WHY IT WORKS</p>
                      <p style={{ color: "var(--text-sub)", fontSize: "0.88rem", lineHeight: 1.7 }}>
                        {lang === "en" ? guide.why : guide.whyBn}
                      </p>
                    </div>

                    {/* Steps */}
                    <div style={{ marginBottom: 16 }}>
                      <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.7rem", color: "var(--text-muted)", marginBottom: 12 }}>📋 STEP-BY-STEP</p>
                      <ol style={{ paddingLeft: "1.2rem", color: "var(--text-sub)", lineHeight: 2.2 }}>
                        {(lang === "en" ? guide.steps : guide.stepsBn).map((step, i) => (
                          <li key={i} style={{ fontSize: "0.87rem" }}>{step}</li>
                        ))}
                      </ol>
                    </div>

                    {/* Projects you can build */}
                    <div style={{ marginBottom: 16 }}>
                      <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.7rem", color: "var(--text-muted)", marginBottom: 8 }}>🤖 PROJECTS YOU CAN BUILD</p>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                        {guide.projects.map(p => (
                          <span key={p} style={{
                            padding: "4px 12px", borderRadius: 9999, fontSize: "0.78rem",
                            background: `${guide.color}18`, border: `1px solid ${guide.color}30`,
                            color: guide.color,
                          }}>{p}</span>
                        ))}
                      </div>
                    </div>

                    {/* Safety */}
                    <div style={{
                      padding: "10px 14px", borderRadius: 10, marginBottom: 16,
                      background: "rgba(255,77,109,0.06)", border: "1px solid rgba(255,77,109,0.2)",
                    }}>
                      <p style={{ fontSize: "0.75rem", color: "var(--rose)", fontFamily: "Orbitron, monospace", marginBottom: 4 }}>
                        ⚠️ SAFETY NOTES
                      </p>
                      <p style={{ color: "var(--text-sub)", fontSize: "0.82rem" }}>{guide.safetyNote}</p>
                    </div>

                    {/* Complete button */}
                    <button
                      onClick={() => complete(guide.id)}
                      style={{
                        width: "100%", padding: "12px", borderRadius: 9999,
                        background: isDone ? "rgba(16,185,129,0.1)" : `linear-gradient(135deg, ${guide.color}, var(--violet))`,
                        border: isDone ? "1px solid rgba(16,185,129,0.4)" : "none",
                        color: isDone ? "var(--emerald)" : "#fff",
                        fontFamily: "Orbitron, monospace", fontSize: "0.8rem",
                        fontWeight: 700, cursor: "pointer",
                      }}
                    >
                      {isDone ? "✓ COMPLETED — 150 XP EARNED!" : "✅ MARK COMPLETE — EARN 150 XP"}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
