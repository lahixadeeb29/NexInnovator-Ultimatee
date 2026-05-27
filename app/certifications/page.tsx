"use client";
import { useState } from "react";
import { useLang, useXP, xpToLevel } from "@/lib/store";
import { CERT_QUESTIONS } from "@/lib/platform-data";
import { Award, CheckCircle, XCircle, RotateCcw } from "lucide-react";

type Level = "beginner" | "intermediate" | "advanced";
type Phase = "select" | "quiz" | "result";

function Quiz({ level, onDone }: { level: Level; onDone: (score: number) => void }) {
  const { t } = useLang();
  const qs = CERT_QUESTIONS[level];
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const current = qs[idx];
  const isLast = idx === qs.length - 1;
  const correct = selected === current.ans;

  function confirm() { if (selected === null) return; setConfirmed(true); }
  function next() {
    const newAnswers = [...answers, selected!];
    if (isLast) {
      const score = newAnswers.filter((a, i) => a === qs[i].ans).length;
      onDone(score);
    } else {
      setAnswers(newAnswers);
      setIdx(idx + 1);
      setSelected(null);
      setConfirmed(false);
    }
  }

  return (
    <div style={{ maxWidth: 600, margin: "0 auto" }}>
      {/* Progress */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
          <span style={{ fontFamily: "Orbitron, monospace", fontSize: "0.75rem", color: "var(--cyan)" }}>
            {t(`Question ${idx + 1} of ${qs.length}`, `প্রশ্ন ${idx + 1} / ${qs.length}`)}
          </span>
          <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
            {t(`${level} level`, `${level} স্তর`)}
          </span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${((idx) / qs.length) * 100}%` }} />
        </div>
      </div>

      {/* Question */}
      <div className="nex-glass" style={{ padding: "2rem", marginBottom: "1.5rem" }}>
        <p style={{ fontSize: "1.1rem", lineHeight: 1.6, marginBottom: 0 }}>{current.q}</p>
      </div>

      {/* Options */}
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: "1.5rem" }}>
        {current.opts.map((opt, i) => {
          let bg = "var(--bg-card)", border = "var(--border)", color = "var(--text-sub)";
          if (selected === i) { bg = "rgba(0,212,255,0.1)"; border = "var(--cyan)"; color = "var(--text)"; }
          if (confirmed) {
            if (i === current.ans) { bg = "rgba(16,185,129,0.1)"; border = "var(--emerald)"; color = "var(--emerald)"; }
            else if (selected === i && i !== current.ans) { bg = "rgba(255,77,109,0.1)"; border = "var(--rose)"; color = "var(--rose)"; }
          }
          return (
            <button
              key={i}
              disabled={confirmed}
              onClick={() => setSelected(i)}
              style={{
                padding: "14px 18px", borderRadius: 12, border: `1px solid ${border}`,
                background: bg, color, fontSize: "0.9rem", cursor: confirmed ? "default" : "pointer",
                textAlign: "left", transition: "all 150ms", display: "flex", alignItems: "center", gap: 12,
              }}
            >
              <span style={{ fontFamily: "Orbitron, monospace", fontSize: "0.75rem", color: "inherit", opacity: 0.7 }}>
                {String.fromCharCode(65 + i)}.
              </span>
              {opt}
              {confirmed && i === current.ans && <CheckCircle size={16} style={{ marginLeft: "auto" }} color="var(--emerald)" />}
              {confirmed && selected === i && i !== current.ans && <XCircle size={16} style={{ marginLeft: "auto" }} color="var(--rose)" />}
            </button>
          );
        })}
      </div>

      {/* Actions */}
      {!confirmed ? (
        <button
          className="nex-btn-primary"
          style={{ width: "100%", justifyContent: "center" }}
          onClick={confirm}
          disabled={selected === null}
        >
          {t("Confirm Answer", "উত্তর নিশ্চিত করুন")}
        </button>
      ) : (
        <div>
          <div style={{
            padding: "12px 16px", borderRadius: 10, marginBottom: 12,
            background: correct ? "rgba(16,185,129,0.1)" : "rgba(255,77,109,0.1)",
            border: `1px solid ${correct ? "rgba(16,185,129,0.3)" : "rgba(255,77,109,0.3)"}`,
            color: correct ? "var(--emerald)" : "var(--rose)", fontSize: "0.88rem",
          }}>
            {correct ? "✅ " + t("Correct!", "সঠিক!") : "❌ " + t("Incorrect. The correct answer is highlighted.", "ভুল। সঠিক উত্তর চিহ্নিত করা হয়েছে।")}
          </div>
          <button className="nex-btn-primary" style={{ width: "100%", justifyContent: "center" }} onClick={next}>
            {isLast ? t("See Results →", "ফলাফল দেখুন →") : t("Next Question →", "পরবর্তী প্রশ্ন →")}
          </button>
        </div>
      )}
    </div>
  );
}

export default function Certifications() {
  const { t } = useLang();
  const { xp, addXP } = useXP();
  const level = xpToLevel(xp);
  const [phase, setPhase] = useState<Phase>("select");
  const [chosenLevel, setChosenLevel] = useState<Level>("beginner");
  const [score, setScore] = useState(0);
  const [earnedXP, setEarnedXP] = useState(false);

  function startQuiz(lvl: Level) { setChosenLevel(lvl); setPhase("quiz"); setScore(0); setEarnedXP(false); }
  function handleDone(s: number) {
    setScore(s);
    setPhase("result");
    const bonusXP = s * 50;
    if (!earnedXP) { addXP(bonusXP); setEarnedXP(true); }
  }
  function restart() { setPhase("select"); }

  const CERT_LEVELS = [
    { id: "beginner" as Level, icon: "🌱", label: t("Beginner Certificate", "শিক্ষানবিশ সার্টিফিকেট"), xpReq: 0, questions: 5, desc: t("Basic robotics, Arduino, components", "মৌলিক রোবোটিক্স, আর্ডুইনো, উপাদান"), color: "var(--emerald)", border: "rgba(16,185,129,0.3)" },
    { id: "intermediate" as Level, icon: "⚡", label: t("Intermediate Certificate", "মধ্যবর্তী সার্টিফিকেট"), xpReq: 500, questions: 5, desc: t("PID, sensors, OpenCV, communication", "PID, সেন্সর, OpenCV, যোগাযোগ"), color: "var(--amber)", border: "rgba(240,165,0,0.3)" },
    { id: "advanced" as Level, icon: "🚀", label: t("Advanced Certificate", "উন্নত সার্টিফিকেট"), xpReq: 1500, questions: 5, desc: t("YOLOv8, ROS2, kinematics, AI", "YOLOv8, ROS2, কাইনেমেটিক্স, AI"), color: "var(--rose)", border: "rgba(255,77,109,0.3)" },
  ];

  const totalQs = CERT_QUESTIONS[chosenLevel].length;
  const passed = score >= Math.ceil(totalQs * 0.6);

  return (
    <div className="nex-section" style={{ paddingTop: "3rem" }}>
      <div className="nex-container" style={{ maxWidth: 800 }}>
        {phase === "select" && (
          <>
            <div style={{ textAlign: "center", marginBottom: "3rem" }}>
              <span className="nex-badge badge-violet" style={{ marginBottom: 16, display: "inline-block" }}>
                <Award size={12} /> {t("Certification Center", "সার্টিফিকেশন কেন্দ্র")}
              </span>
              <h1 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", marginBottom: 16 }}>
                {t("Prove Your ", "আপনার ")}
                <span className="gradient-text">{t("Knowledge", "জ্ঞান প্রমাণ করুন")}</span>
              </h1>
              <p style={{ color: "var(--text-sub)", maxWidth: 480, margin: "0 auto" }}>
                {t(
                  "Take a 5-question quiz to earn your NexInnovator certificate. Each correct answer earns 50 XP.",
                  "৫টি প্রশ্নের কুইজ দিয়ে আপনার NexInnovator সার্টিফিকেট অর্জন করুন। প্রতিটি সঠিক উত্তরে ৫০ XP।"
                )}
              </p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1.5rem" }}>
              {CERT_LEVELS.map(cert => {
                const unlocked = xp >= cert.xpReq;
                return (
                  <div key={cert.id} className="nex-card" style={{ opacity: unlocked ? 1 : 0.5, border: `1px solid ${cert.border}`, background: `${cert.color}08` }}>
                    <div style={{ fontSize: "3rem", marginBottom: 16 }}>{cert.icon}</div>
                    <h3 style={{ fontSize: "1rem", marginBottom: 8, color: cert.color }}>{cert.label}</h3>
                    <p style={{ color: "var(--text-muted)", fontSize: "0.82rem", lineHeight: 1.6, marginBottom: 16 }}>{cert.desc}</p>
                    <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginBottom: 16, fontFamily: "Orbitron, monospace" }}>
                      {cert.questions} {t("Questions", "প্রশ্ন")} · 60% {t("to pass", "পাস করতে")} · {unlocked ? "🔓" : `🔒 ${cert.xpReq} XP`}
                    </p>
                    <button
                      className={unlocked ? "nex-btn-primary" : "nex-btn-outline"}
                      style={{ width: "100%", justifyContent: "center" }}
                      onClick={() => unlocked && startQuiz(cert.id)}
                      disabled={!unlocked}
                    >
                      {unlocked ? t("Start Quiz →", "কুইজ শুরু করুন →") : `${cert.xpReq} XP ${t("Required", "প্রয়োজন")}`}
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="nex-card" style={{ marginTop: "2rem", background: "rgba(0,212,255,0.04)", border: "1px solid rgba(0,212,255,0.15)" }}>
              <h3 style={{ marginBottom: 12, fontSize: "1rem", color: "var(--cyan)" }}>📜 {t("How Certification Works", "সার্টিফিকেশন কীভাবে কাজ করে")}</h3>
              <ul style={{ color: "var(--text-sub)", fontSize: "0.85rem", lineHeight: 2, paddingLeft: "1.2rem" }}>
                <li>{t("Answer 5 multiple-choice questions from your chosen level", "আপনার নির্বাচিত স্তরের ৫টি বহুনির্বাচনী প্রশ্নের উত্তর দিন")}</li>
                <li>{t("Score 60% or higher to pass (3 out of 5 correct)", "পাস করতে ৬০% বা তার বেশি পান (৫টির মধ্যে ৩টি সঠিক)")}</li>
                <li>{t("Each correct answer earns 50 XP (max 250 XP per quiz)", "প্রতিটি সঠিক উত্তরে ৫০ XP (প্রতি কুইজে সর্বোচ্চ ২৫০ XP)")}</li>
                <li>{t("Certificates reflect on your dashboard profile", "সার্টিফিকেট আপনার ড্যাশবোর্ড প্রোফাইলে প্রতিফলিত হয়")}</li>
              </ul>
            </div>
          </>
        )}

        {phase === "quiz" && (
          <div>
            <button onClick={restart} className="nex-btn-ghost" style={{ marginBottom: "1.5rem" }}>← {t("Back", "পেছনে")}</button>
            <div style={{ textAlign: "center", marginBottom: "2rem" }}>
              <h2 style={{ fontSize: "1.5rem" }}>{CERT_LEVELS.find(c => c.id === chosenLevel)?.label} {t("Quiz", "কুইজ")}</h2>
            </div>
            <Quiz level={chosenLevel} onDone={handleDone} />
          </div>
        )}

        {phase === "result" && (
          <div style={{ textAlign: "center", maxWidth: 500, margin: "0 auto" }}>
            <div style={{ fontSize: "5rem", marginBottom: 20 }}>{passed ? "🏆" : "📚"}</div>
            <h2 style={{ fontSize: "2rem", marginBottom: 8 }}>
              {passed ? t("Congratulations!", "অভিনন্দন!") : t("Keep Practicing!", "অনুশীলন চালিয়ে যান!")}
            </h2>
            <p style={{ color: "var(--text-sub)", marginBottom: "1.5rem" }}>
              {t(`You scored ${score}/${totalQs}`, `আপনি ${score}/${totalQs} পেয়েছেন`)} — {passed ? t("PASSED ✓", "পাস ✓") : t("TRY AGAIN", "আবার চেষ্টা করুন")}
            </p>

            <div className="nex-glass" style={{ padding: "1.5rem", marginBottom: "2rem" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div>
                  <p style={{ fontSize: "2rem", fontFamily: "Orbitron, monospace", fontWeight: 900, color: "var(--cyan)" }}>{score}/{totalQs}</p>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>{t("Score", "স্কোর")}</p>
                </div>
                <div>
                  <p style={{ fontSize: "2rem", fontFamily: "Orbitron, monospace", fontWeight: 900, color: "var(--amber)" }}>+{score * 50}</p>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>XP {t("Earned", "অর্জিত")}</p>
                </div>
              </div>
            </div>

            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <button className="nex-btn-outline" onClick={restart}>
                <RotateCcw size={16} /> {t("Try Another Level", "অন্য লেভেল চেষ্টা করুন")}
              </button>
              {!passed && (
                <button className="nex-btn-primary" onClick={() => { setPhase("quiz"); setScore(0); setEarnedXP(false); }}>
                  {t("Retry →", "আবার চেষ্টা →")}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
