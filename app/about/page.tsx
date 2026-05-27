"use client";
import { useLang } from "@/lib/store";
import Link from "next/link";
import { Heart, Globe2, BookOpen, Zap, Target, Users } from "lucide-react";

export default function About() {
  const { t } = useLang();

  const TIMELINE = [
    { year: "2024", event: t("NexInnovator founded by two students from Bangladesh", "বাংলাদেশের দুই শিক্ষার্থী কর্তৃক NexInnovator প্রতিষ্ঠা"), color: "var(--cyan)" },
    { year: "2024", event: t("17 robot manuals published with full code", "পূর্ণ কোড সহ ১৭টি রোবট ম্যানুয়াল প্রকাশিত"), color: "var(--violet)" },
    { year: "2024", event: t("NexBot AI launched — Claude-powered Bangla+English tutor", "NexBot AI চালু — Claude-চালিত বাংলা+ইংরেজি শিক্ষক"), color: "var(--amber)" },
    { year: "2025", event: t("Platform reaches thousands of students across South Asia", "প্ল্যাটফর্ম দক্ষিণ এশিয়ার হাজারো শিক্ষার্থীর কাছে পৌঁছায়"), color: "var(--emerald)" },
    { year: "Future", event: t("AI-powered personalized learning paths for every student", "প্রতিটি শিক্ষার্থীর জন্য AI-চালিত ব্যক্তিগতকৃত শিক্ষার পথ"), color: "var(--rose)" },
  ];

  const VALUES = [
    { icon: <Globe2 size={22} />, title: t("Accessible Everywhere", "সর্বত্র সহজলভ্য"), desc: t("Works on slow internet, old phones, any device. No student is left behind because of their connection speed.", "ধীর ইন্টারনেট, পুরনো ফোন, যেকোনো ডিভাইসে কাজ করে।"), color: "var(--cyan)" },
    { icon: <BookOpen size={22} />, title: t("Real Learning", "বাস্তব শিক্ষা"), desc: t("Every manual has actual code, real components, and practical exercises. We teach how to build, not just theory.", "প্রতিটি ম্যানুয়ালে প্রকৃত কোড, বাস্তব উপাদান এবং ব্যবহারিক অনুশীলন রয়েছে।"), color: "var(--emerald)" },
    { icon: <Heart size={22} />, title: t("100% Free Forever", "চিরতরে ১০০% বিনামূল্যে"), desc: t("Education is a human right. No paywalls, no subscriptions, no premium tiers. Everything is free.", "শিক্ষা মানবাধিকার। কোনো পেওয়াল, সাবস্ক্রিপশন বা প্রিমিয়াম টায়ার নেই।"), color: "var(--rose)" },
    { icon: <Target size={22} />, title: t("Bangladesh-First", "বাংলাদেশ-প্রথম"), desc: t("Built for our local context — BDT prices, locally available components, Bangla explanations, relevant projects.", "স্থানীয় প্রেক্ষাপটে তৈরি — টাকায় দাম, স্থানীয়ভাবে পাওয়া যায় এমন উপাদান।"), color: "var(--amber)" },
    { icon: <Zap size={22} />, title: t("AI-Enhanced", "AI-উন্নত"), desc: t("NexBot answers your questions 24/7 in Bangla and English. Like having an expert teacher always available.", "NexBot বাংলা ও ইংরেজিতে ২৪/৭ আপনার প্রশ্নের উত্তর দেয়।"), color: "var(--violet)" },
    { icon: <Users size={22} />, title: t("Community First", "কমিউনিটি-প্রথম"), desc: t("Built by students for students. We understand exactly what it's like to learn robotics from scratch.", "শিক্ষার্থীদের দ্বারা শিক্ষার্থীদের জন্য তৈরি।"), color: "var(--cyan)" },
  ];

  return (
    <div className="nex-section" style={{ paddingTop: "3rem" }}>
      <div className="nex-container" style={{ maxWidth: 860 }}>

        {/* Hero */}
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <div style={{ fontSize: "4rem", marginBottom: 20 }}>🤖</div>
          <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", marginBottom: 16 }}>
            {t("Built with ", "তৈরি হয়েছে ")}
            <span className="gradient-text">{t("passion", "আবেগ দিয়ে")}</span>
            {t(" for every student", ", প্রতিটি শিক্ষার্থীর জন্য")}
          </h1>
          <p style={{ color: "var(--text-sub)", fontSize: "1.1rem", maxWidth: 580, margin: "0 auto", lineHeight: 1.8 }}>
            {t(
              "NexInnovator exists because two students from Bangladesh believed that world-class robotics education should be free and accessible to everyone — not just those who can afford expensive courses.",
              "NexInnovator প্রতিষ্ঠিত হয়েছে কারণ বাংলাদেশের দুজন শিক্ষার্থী বিশ্বাস করেছিল যে বিশ্বমানের রোবোটিক্স শিক্ষা সবার জন্য বিনামূল্যে এবং সহজলভ্য হওয়া উচিত।"
            )}
          </p>
        </div>

        {/* Mission statement */}
        <div className="nex-glass" style={{ padding: "2.5rem", marginBottom: "3rem", textAlign: "center", borderColor: "rgba(0,212,255,0.2)" }}>
          <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.8rem", color: "var(--cyan)", letterSpacing: "0.15em", marginBottom: 16 }}>OUR MISSION</p>
          <p style={{ fontSize: "1.25rem", lineHeight: 1.8, color: "var(--text)", maxWidth: 600, margin: "0 auto" }}>
            {t(
              '"Make every student — regardless of income, location, or background — capable of building and programming robots."',
              '"প্রতিটি শিক্ষার্থীকে — আয়, অবস্থান বা পটভূমি নির্বিশেষে — রোবট তৈরি ও প্রোগ্রাম করতে সক্ষম করা।"'
            )}
          </p>
        </div>

        {/* Founders */}
        <div style={{ marginBottom: "3rem" }}>
          <h2 style={{ fontSize: "1.5rem", marginBottom: "1.5rem", textAlign: "center" }}>
            {t("Meet the Founders", "প্রতিষ্ঠাতাদের সাথে পরিচিত হন")}
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
            {[
              {
                name: "Abdur Rahman Lahi",
                role: t("Co-Founder & Lead Engineer", "সহ-প্রতিষ্ঠাতা ও প্রধান প্রকৌশলী"),
                emoji: "👨‍💻",
                bio: t(
                  "Passionate about making robotics accessible. Builds the technical backbone of NexInnovator — the robot manuals, code, and platform architecture.",
                  "রোবোটিক্স সহজলভ্য করার বিষয়ে উৎসাহী। NexInnovator-এর প্রযুক্তিগত মেরুদণ্ড তৈরি করেন।"
                ),
              },
              {
                name: "Kazi Mahir Adeeb",
                role: t("Co-Founder & Product Director", "সহ-প্রতিষ্ঠাতা ও পণ্য পরিচালক"),
                emoji: "🎨",
                bio: t(
                  "Focused on creating experiences that inspire. Leads the UX, content strategy, and community building for NexInnovator.",
                  "অনুপ্রেরণাদায়ক অভিজ্ঞতা তৈরিতে মনোনিবেশ করেন। UX, কন্টেন্ট স্ট্র্যাটেজি এবং কমিউনিটি গঠনে নেতৃত্ব দেন।"
                ),
              },
            ].map(f => (
              <div key={f.name} className="nex-card">
                <div style={{ fontSize: "3rem", marginBottom: 16 }}>{f.emoji}</div>
                <h3 style={{ fontSize: "1.1rem", color: "var(--cyan)", marginBottom: 4 }}>{f.name}</h3>
                <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.7rem", color: "var(--text-muted)", marginBottom: 16, letterSpacing: "0.05em" }}>{f.role}</p>
                <p style={{ color: "var(--text-sub)", fontSize: "0.88rem", lineHeight: 1.75 }}>{f.bio}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div style={{ marginBottom: "3rem" }}>
          <h2 style={{ fontSize: "1.5rem", marginBottom: "1.5rem", textAlign: "center" }}>
            {t("What We Stand For", "আমরা যা বিশ্বাস করি")}
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1rem" }}>
            {VALUES.map(v => (
              <div key={v.title} className="nex-card" style={{ display: "flex", gap: 16 }}>
                <div style={{ color: v.color, flexShrink: 0, marginTop: 2 }}>{v.icon}</div>
                <div>
                  <h3 style={{ fontSize: "0.95rem", marginBottom: 8, color: v.color }}>{v.title}</h3>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.82rem", lineHeight: 1.7 }}>{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div style={{ marginBottom: "3rem" }}>
          <h2 style={{ fontSize: "1.5rem", marginBottom: "1.5rem", textAlign: "center" }}>
            {t("Our Journey", "আমাদের যাত্রা")}
          </h2>
          <div style={{ borderLeft: "2px solid var(--border)", marginLeft: "1.5rem", paddingLeft: "2rem" }}>
            {TIMELINE.map((item, i) => (
              <div key={i} style={{ position: "relative", marginBottom: "1.5rem" }}>
                <div style={{
                  position: "absolute", left: "-2.6rem", top: 4,
                  width: 12, height: 12, borderRadius: "50%",
                  background: item.color, boxShadow: `0 0 10px ${item.color}`,
                }} />
                <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.72rem", color: item.color, marginBottom: 4 }}>{item.year}</p>
                <p style={{ color: "var(--text-sub)", fontSize: "0.9rem", lineHeight: 1.6 }}>{item.event}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="nex-glass" style={{ padding: "2.5rem", textAlign: "center" }}>
          <h2 style={{ fontSize: "1.8rem", marginBottom: 12 }}>
            {t("Join the ", "যুক্ত হোন ")}
            <span className="gradient-text">{t("Movement", "আন্দোলনে")}</span>
          </h2>
          <p style={{ color: "var(--text-sub)", marginBottom: "1.5rem" }}>
            {t("Start learning robotics today. It's free. It always will be.", "আজই রোবোটিক্স শেখা শুরু করুন। এটি বিনামূল্যে। সবসময় থাকবে।")}
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/learning-hub" className="nex-btn-primary">
              <Zap size={16} /> {t("Start Learning Free", "বিনামূল্যে শিখুন")}
            </Link>
            <Link href="/ai-assistant" className="nex-btn-outline">
              🤖 {t("Talk to NexBot", "NexBot-এর সাথে কথা বলুন")}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
