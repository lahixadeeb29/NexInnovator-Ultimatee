"use client";
import { useState, useRef, useEffect } from "react";
import { useLang } from "@/lib/store";
import { Send, Bot, User, RotateCcw, Zap } from "lucide-react";

interface Message { role: "user" | "assistant"; content: string; }

const QUICK_EN = [
  "What is an Arduino and how do I start?",
  "Explain how ultrasonic sensors work",
  "What's PID control and why does it matter?",
  "Which robot should I build first on a budget?",
  "How do I program a servo motor?",
  "What's the difference between Arduino and Raspberry Pi?",
  "How does a line follower robot work?",
  "What is ROS2 and do I need it?",
];
const QUICK_BN = [
  "আর্ডুইনো কী এবং কীভাবে শুরু করব?",
  "আল্ট্রাসোনিক সেন্সর কীভাবে কাজ করে?",
  "PID কন্ট্রোল কী এবং কেন গুরুত্বপূর্ণ?",
  "কম বাজেটে কোন রোবট দিয়ে শুরু করব?",
  "সার্ভো মোটর কীভাবে প্রোগ্রাম করব?",
  "Arduino ও Raspberry Pi-এর পার্থক্য কী?",
  "লাইন ফলোয়ার রোবট কীভাবে কাজ করে?",
  "ROS2 কী এবং আমার কি এটা দরকার?",
];

export default function AIAssistant() {
  const { t, lang } = useLang();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  async function send(text?: string) {
    const msg = (text || input).trim();
    if (!msg || loading) return;

    const userMsg: Message = { role: "user", content: msg };
    const updated = [...messages, userMsg];
    setMessages(updated);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updated, lang }),
      });
      const data = await res.json();
      setMessages(prev => [...prev, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages(prev => [...prev, { role: "assistant", content: t("Connection error. Please try again.", "সংযোগ ত্রুটি। আবার চেষ্টা করুন।") }]);
    } finally {
      setLoading(false);
    }
  }

  function handleKey(e: React.KeyboardEvent) {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); }
  }

  const quickQs = lang === "bn" ? QUICK_BN : QUICK_EN;

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 64px)", maxWidth: 820, margin: "0 auto", padding: "0 1rem" }}>
      {/* Header */}
      <div style={{ padding: "1.5rem 0 1rem", borderBottom: "1px solid var(--border)", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{
            width: 48, height: 48, borderRadius: 14,
            background: "linear-gradient(135deg, var(--cyan), var(--violet))",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 0 20px rgba(0,212,255,0.3)",
            animation: "pulse-glow 3s ease-in-out infinite",
          }}>
            <Bot size={24} color="#fff" />
          </div>
          <div>
            <h1 style={{ fontSize: "1.3rem", marginBottom: 2 }}>
              {t("NexBot", "নেক্সবট")} <span className="gradient-text">AI</span>
            </h1>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--emerald)", animation: "pulse-glow 2s infinite" }} />
              <span style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
                {t("Online — Claude AI — Answers in English & বাংলা", "অনলাইন — Claude AI — বাংলা ও ইংরেজিতে উত্তর")}
              </span>
            </div>
          </div>

          {messages.length > 0 && (
            <button
              onClick={() => setMessages([])}
              style={{ marginLeft: "auto", background: "transparent", border: "1px solid var(--border)", borderRadius: 8, padding: "6px 12px", color: "var(--text-muted)", cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontSize: "0.78rem" }}
            >
              <RotateCcw size={12} /> {t("Clear", "মুছুন")}
            </button>
          )}
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: "auto", padding: "1.5rem 0" }}>
        {messages.length === 0 && (
          <div style={{ textAlign: "center", padding: "2rem 0" }}>
            <div style={{ fontSize: "4rem", marginBottom: 16 }}>🤖</div>
            <h2 style={{ fontSize: "1.4rem", marginBottom: 8 }}>
              {t("Hi! I'm NexBot", "হ্যালো! আমি নেক্সবট")}
            </h2>
            <p style={{ color: "var(--text-sub)", maxWidth: 480, margin: "0 auto 2rem", lineHeight: 1.7 }}>
              {t(
                "Your AI robotics tutor. Ask me anything about robots, circuits, code, or which project to build next.",
                "আপনার AI রোবোটিক্স শিক্ষক। রোবট, সার্কিট, কোড বা কোন প্রজেক্ট তৈরি করবেন সে সম্পর্কে জিজ্ঞাসা করুন।"
              )}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
              {quickQs.map(q => (
                <button
                  key={q}
                  onClick={() => send(q)}
                  style={{
                    padding: "8px 16px", background: "var(--bg-card)",
                    border: "1px solid var(--border)", borderRadius: 9999,
                    color: "var(--text-sub)", fontSize: "0.82rem", cursor: "pointer",
                    transition: "all 150ms", textAlign: "left",
                  }}
                  onMouseEnter={e => { (e.target as HTMLButtonElement).style.borderColor = "var(--cyan)"; (e.target as HTMLButtonElement).style.color = "var(--cyan)"; }}
                  onMouseLeave={e => { (e.target as HTMLButtonElement).style.borderColor = "var(--border)"; (e.target as HTMLButtonElement).style.color = "var(--text-sub)"; }}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, i) => (
          <div key={i} style={{
            display: "flex", gap: 14, marginBottom: 20,
            flexDirection: msg.role === "user" ? "row-reverse" : "row",
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10, flexShrink: 0,
              background: msg.role === "assistant"
                ? "linear-gradient(135deg, var(--cyan), var(--violet))"
                : "var(--bg-elevated)",
              border: "1px solid var(--border)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              {msg.role === "assistant" ? <Bot size={18} color="#fff" /> : <User size={18} color="var(--text-sub)" />}
            </div>
            <div style={{
              maxWidth: "78%",
              padding: "12px 16px",
              background: msg.role === "user" ? "rgba(0,212,255,0.08)" : "var(--bg-card)",
              border: `1px solid ${msg.role === "user" ? "rgba(0,212,255,0.2)" : "var(--border)"}`,
              borderRadius: msg.role === "user" ? "16px 4px 16px 16px" : "4px 16px 16px 16px",
              color: "var(--text)",
              fontSize: "0.9rem", lineHeight: 1.75,
              whiteSpace: "pre-wrap",
            }}>
              {msg.content}
            </div>
          </div>
        ))}

        {loading && (
          <div style={{ display: "flex", gap: 14, marginBottom: 20 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: "linear-gradient(135deg, var(--cyan), var(--violet))",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <Bot size={18} color="#fff" />
            </div>
            <div style={{
              padding: "14px 18px", background: "var(--bg-card)",
              border: "1px solid var(--border)", borderRadius: "4px 16px 16px 16px",
              display: "flex", gap: 6, alignItems: "center",
            }}>
              {[0, 1, 2].map(j => (
                <div key={j} style={{
                  width: 7, height: 7, borderRadius: "50%",
                  background: "var(--cyan)", opacity: 0.6,
                  animation: `pulse-glow 1s ease-in-out ${j * 200}ms infinite`,
                }} />
              ))}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div style={{ padding: "1rem 0 1.5rem", borderTop: "1px solid var(--border)", flexShrink: 0 }}>
        <div style={{ display: "flex", gap: 10 }}>
          <textarea
            ref={inputRef}
            rows={1}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKey}
            placeholder={t("Ask NexBot anything about robotics...", "রোবোটিক্স সম্পর্কে NexBot-কে যেকোনো প্রশ্ন করুন...")}
            className="nex-input"
            style={{ flex: 1, resize: "none", borderRadius: 12, fontFamily: "Inter, sans-serif" }}
          />
          <button
            onClick={() => send()}
            disabled={!input.trim() || loading}
            style={{
              padding: "0 20px",
              background: "linear-gradient(135deg, var(--cyan), var(--violet))",
              border: "none", borderRadius: 12, cursor: "pointer",
              opacity: (!input.trim() || loading) ? 0.4 : 1,
              transition: "opacity 200ms",
            }}
          >
            <Send size={20} color="#fff" />
          </button>
        </div>
        <p style={{ fontSize: "0.72rem", color: "var(--text-muted)", marginTop: 8, textAlign: "center" }}>
          <Zap size={10} style={{ display: "inline", marginRight: 4 }} />
          {t("Powered by Claude AI · English & বাংলা supported", "Claude AI দ্বারা চালিত · বাংলা ও ইংরেজি সমর্থিত")}
        </p>
      </div>
    </div>
  );
}
