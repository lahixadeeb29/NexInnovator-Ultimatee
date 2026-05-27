"use client";
import { useLang } from "@/lib/store";
import Link from "next/link";

const STATS = [
  { value: "৳50,000+", label: "Average cost of robotics courses in Bangladesh", labelBn: "বাংলাদেশে রোবোটিক্স কোর্সের গড় খরচ", color: "var(--rose)" },
  { value: "৳0", label: "Cost of NexInnovator — forever", labelBn: "NexInnovator-এর খরচ — চিরকাল", color: "var(--emerald)" },
  { value: "1B+", label: "Students in developing nations without robotics access", labelBn: "উন্নয়নশীল দেশে রোবোটিক্স সুযোগ বঞ্চিত শিক্ষার্থী", color: "var(--amber)" },
  { value: "2045", label: "By this year, 85% of jobs will require tech literacy", labelBn: "এই বছরের মধ্যে, ৮৫% চাকরিতে প্রযুক্তি সাক্ষরতা প্রয়োজন হবে", color: "var(--cyan)" },
];

const IMPACT_STORIES = [
  {
    icon: "👦",
    name: "A student in Sylhet",
    nameBn: "সিলেটের একজন শিক্ষার্থী",
    story: "Can't afford ৳50,000 for a robotics course. Has an old Arduino clone and a broken phone. With NexInnovator's Build from Scrap guide and NexBot AI, he builds his first robot in 2 days.",
    storyBn: "৳৫০,০০০ কোর্স কিনতে পারে না। কাছে আছে একটি পুরনো Arduino ক্লোন এবং ভাঙা ফোন। NexInnovator-এর স্ক্র্যাপ গাইড এবং NexBot AI-এর সাহায্যে ২ দিনে প্রথম রোবট তৈরি করে।",
    outcome: "Competes in school science fair. Gets scholarship.",
    outcomeBn: "স্কুল সায়েন্স ফেয়ারে অংশ নেয়। বৃত্তি পায়।",
    color: "var(--cyan)",
  },
  {
    icon: "👧",
    name: "A girl in rural Kenya",
    nameBn: "গ্রামীণ কেনিয়ার একটি মেয়ে",
    story: "Access to a basic smartphone and NexInnovator. Uses NexBot AI to ask questions in simple English about her Arduino project. No teacher needed — AI guides her step by step.",
    storyBn: "একটি বেসিক স্মার্টফোন এবং NexInnovator-এ অ্যাক্সেস। Arduino প্রজেক্ট সম্পর্কে সহজ ইংরেজিতে NexBot AI-কে প্রশ্ন করে। কোনো শিক্ষকের দরকার নেই।",
    outcome: "Builds obstacle avoider. Wins regional competition.",
    outcomeBn: "বাধা পরিহার রোবট তৈরি করে। আঞ্চলিক প্রতিযোগিতায় জেতে।",
    color: "var(--emerald)",
  },
  {
    icon: "🧑",
    name: "A college student in Khulna",
    nameBn: "খুলনার একজন কলেজ শিক্ষার্থী",
    story: "Wants to learn AI robotics but university doesn't offer it. Uses NexInnovator's Innovation Lab and advanced manuals. Studies YOLOv8 and SLAM from real textbooks in the Books Library.",
    storyBn: "AI রোবোটিক্স শিখতে চায় কিন্তু বিশ্ববিদ্যালয়ে নেই। NexInnovator-এর Innovation Lab এবং উন্নত ম্যানুয়াল ব্যবহার করে। Books Library থেকে YOLOv8 এবং SLAM পড়ে।",
    outcome: "Gets hired at robotics startup. Earns 3x more.",
    outcomeBn: "রোবোটিক্স স্টার্টআপে নিয়োগ পায়। ৩ গুণ বেশি আয়।",
    color: "var(--violet)",
  },
];

const GLOBAL_CONTEXT = [
  { icon: "🌍", point: "McKinsey estimates 375 million workers will need to change jobs by 2030 due to automation. Robotics literacy is not optional — it's survival.", pointBn: "McKinsey অনুমান করে ২০৩০ সালের মধ্যে অটোমেশনের কারণে ৩৭৫ মিলিয়ন কর্মীকে চাকরি পরিবর্তন করতে হবে।" },
  { icon: "🤖", point: "The global robotics market will reach $260 billion by 2030. South Asian students deserve access to this economy — starting now.", pointBn: "বৈশ্বিক রোবোটিক্স বাজার ২০৩০ সালের মধ্যে $২৬০ বিলিয়নে পৌঁছাবে। দক্ষিণ এশিয়ার শিক্ষার্থীরা এখন থেকেই এই অর্থনীতিতে প্রবেশাধিকার পাওয়ার যোগ্য।" },
  { icon: "📱", point: "There are 5 billion smartphone users worldwide — more than have access to running water. A phone + NexInnovator = full robotics education.", pointBn: "বিশ্বে ৫ বিলিয়ন স্মার্টফোন ব্যবহারকারী আছে। একটি ফোন + NexInnovator = সম্পূর্ণ রোবোটিক্স শিক্ষা।" },
  { icon: "🧠", point: "Knowledge inequality is the deepest inequality. When we fix access to education, we fix everything downstream: poverty, inequality, underdevelopment.", pointBn: "জ্ঞানের বৈষম্য সবচেয়ে গভীর বৈষম্য। শিক্ষার সুযোগ ঠিক করলে, দারিদ্র্য, বৈষম্য, অনুন্নয়ন সব ঠিক হয়।" },
];

export default function WhyItMattersPage() {
  const { t, lang } = useLang();
  return (
    <div style={{ paddingTop: "3rem", paddingBottom: "5rem" }}>
      <div className="nex-container" style={{ maxWidth: 900 }}>

        {/* Hero */}
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <div style={{ fontSize: "4rem", marginBottom: 20 }}>🌍</div>
          <h1 style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", lineHeight: 1.1, marginBottom: 20 }}>
            {t("Why This Platform ", "এই প্ল্যাটফর্ম কেন ")}
            <span className="gradient-text">{t("Matters", "গুরুত্বপূর্ণ")}</span>
          </h1>
          <p style={{ color: "var(--text-sub)", fontSize: "1.15rem", maxWidth: 580, margin: "0 auto", lineHeight: 1.9 }}>
            {t(
              "This isn't about building a product. It's about ensuring that a student's zip code doesn't determine their access to the future.",
              "এটি একটি পণ্য তৈরির বিষয়ে নয়। এটি নিশ্চিত করার বিষয়ে যে একজন শিক্ষার্থীর অবস্থান তার ভবিষ্যতে প্রবেশাধিকার নির্ধারণ না করুক।"
            )}
          </p>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem", marginBottom: "4rem" }}>
          {STATS.map(stat => (
            <div key={stat.value} className="nex-card" style={{ textAlign: "center", borderTop: `3px solid ${stat.color}` }}>
              <p style={{ fontSize: "2.2rem", fontFamily: "Orbitron, monospace", fontWeight: 900, color: stat.color, marginBottom: 8 }}>
                {stat.value}
              </p>
              <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", lineHeight: 1.5 }}>
                {lang === "en" ? stat.label : stat.labelBn}
              </p>
            </div>
          ))}
        </div>

        {/* The Problem */}
        <div className="nex-glass" style={{ padding: "2.5rem", marginBottom: "3rem", borderColor: "rgba(255,77,109,0.2)" }}>
          <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.72rem", color: "var(--rose)", letterSpacing: "0.15em", marginBottom: 16 }}>
            THE PROBLEM
          </p>
          <h2 style={{ fontSize: "1.8rem", marginBottom: 20, lineHeight: 1.3 }}>
            {t("A student in Silicon Valley and a student in Sylhet", "সিলিকন ভ্যালির একজন শিক্ষার্থী এবং সিলেটের একজন শিক্ষার্থী")}
            <span style={{ color: "var(--rose)" }}> {t("should have the same chance.", " সমান সুযোগ পাওয়া উচিত।")}</span>
          </h2>
          <p style={{ color: "var(--text-sub)", lineHeight: 1.9, fontSize: "1rem", marginBottom: 16 }}>
            {t(
              "Today, they don't. A robotics education that costs $500 in the US costs ৳50,000 in Bangladesh — but the average monthly income is ৳15,000. That's 3 months of salary for one course.",
              "আজ তারা পায় না। মার্কিন যুক্তরাষ্ট্রে $৫০০ খরচ করা একটি রোবোটিক্স শিক্ষা বাংলাদেশে ৳৫০,০০০ — কিন্তু গড় মাসিক আয় ৳১৫,০০০। একটি কোর্সের জন্য ৩ মাসের বেতন।"
            )}
          </p>
          <p style={{ color: "var(--text-sub)", lineHeight: 1.9, fontSize: "1rem" }}>
            {t(
              "NexInnovator exists to close that gap. Completely. Permanently. By putting world-class robotics education into the pocket of anyone with a smartphone.",
              "NexInnovator সেই ফাঁক বন্ধ করতে তৈরি। সম্পূর্ণভাবে। স্থায়ীভাবে। স্মার্টফোন আছে এমন যে কারো পকেটে বিশ্বমানের রোবোটিক্স শিক্ষা রেখে।"
            )}
          </p>
        </div>

        {/* Impact Stories */}
        <h2 style={{ fontSize: "1.8rem", marginBottom: "1.5rem", textAlign: "center" }}>
          {t("What changes when access is free", "সুযোগ বিনামূল্যে হলে কী পরিবর্তন হয়")}
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem", marginBottom: "4rem" }}>
          {IMPACT_STORIES.map(story => (
            <div key={story.name} className="nex-card" style={{ display: "flex", gap: 20, alignItems: "flex-start", borderLeft: `3px solid ${story.color}` }}>
              <span style={{ fontSize: "2.5rem", flexShrink: 0 }}>{story.icon}</span>
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: "1rem", color: story.color, marginBottom: 8 }}>
                  {lang === "en" ? story.name : story.nameBn}
                </h3>
                <p style={{ color: "var(--text-sub)", fontSize: "0.88rem", lineHeight: 1.8, marginBottom: 10 }}>
                  {lang === "en" ? story.story : story.storyBn}
                </p>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 14px", background: `${story.color}15`, border: `1px solid ${story.color}30`, borderRadius: 9999 }}>
                  <span style={{ color: story.color, fontSize: "0.78rem", fontWeight: 700, fontFamily: "Orbitron, monospace" }}>
                    OUTCOME: {lang === "en" ? story.outcome : story.outcomeBn}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Global context */}
        <h2 style={{ fontSize: "1.8rem", marginBottom: "1.5rem" }}>
          {t("The world needs this — now", "বিশ্বের এটি এখনই দরকার")}
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: "3rem" }}>
          {GLOBAL_CONTEXT.map((item, i) => (
            <div key={i} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
              <span style={{ fontSize: "1.8rem", flexShrink: 0, marginTop: 2 }}>{item.icon}</span>
              <p style={{ color: "var(--text-sub)", lineHeight: 1.8, fontSize: "0.95rem" }}>
                {lang === "en" ? item.point : item.pointBn}
              </p>
            </div>
          ))}
        </div>

        {/* The proof */}
        <div className="nex-glass" style={{ padding: "2.5rem", marginBottom: "3rem", borderColor: "rgba(240,165,0,0.2)" }}>
          <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.72rem", color: "var(--amber)", letterSpacing: "0.15em", marginBottom: 16 }}>
            PROOF OF CONCEPT
          </p>
          <h2 style={{ fontSize: "1.5rem", marginBottom: 16 }}>
            {t("We're not theorizing. We've proven it.", "আমরা তত্ত্ব দিচ্ছি না। আমরা প্রমাণ করেছি।")}
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem" }}>
            {[
              { icon: "🥉", text: t("Bronze Medal at WYSII Bangkok — world competition", "WYSII ব্যাংককে ব্রোঞ্জ পদক — বিশ্ব প্রতিযোগিতা"), color: "#CD7F32" },
              { icon: "🏆", text: t("Panel's Choice Award — special recognition", "প্যানেলের পছন্দ পুরস্কার — বিশেষ স্বীকৃতি"), color: "var(--amber)" },
              { icon: "👑", text: t("Gold — Queen's Commonwealth Essay (53,434 entries)", "গোল্ড — কুইন্স কমনওয়েলথ রচনা (৫৩,৪৩৪ এন্ট্রি)"), color: "#FFD700" },
              { icon: "🔬", text: t("Research published on SSRN / PhilArchive / Google Scholar", "SSRN / PhilArchive / Google Scholar-এ গবেষণা প্রকাশিত"), color: "var(--violet)" },
            ].map(item => (
              <div key={item.icon} style={{ display: "flex", gap: 12, alignItems: "flex-start", padding: "12px 14px", background: "var(--bg-elevated)", border: "1px solid var(--border)", borderRadius: 12 }}>
                <span style={{ fontSize: "1.5rem", flexShrink: 0 }}>{item.icon}</span>
                <p style={{ color: item.color, fontSize: "0.82rem", lineHeight: 1.5, fontWeight: 600 }}>{item.text}</p>
              </div>
            ))}
          </div>
          <p style={{ color: "var(--text-sub)", lineHeight: 1.8, marginTop: 20, fontSize: "0.95rem" }}>
            {t(
              "The founders of NexInnovator are students from Bangladesh who achieved world-level recognition — built on the same foundation of free learning they're now providing to everyone. This is not charity. It is engineering the future.",
              "NexInnovator-এর প্রতিষ্ঠাতারা বাংলাদেশের শিক্ষার্থী যারা বিশ্বমানের স্বীকৃতি অর্জন করেছে — একই বিনামূল্যে শিক্ষার ভিত্তিতে যা তারা এখন সবার জন্য প্রদান করছে। এটি দাতব্য নয়। এটি ভবিষ্যৎ প্রকৌশল।"
            )}
          </p>
        </div>

        {/* CTA */}
        <div style={{ textAlign: "center" }}>
          <p style={{ color: "var(--text-sub)", marginBottom: "2rem", fontSize: "1.1rem", lineHeight: 1.8 }}>
            {t("Every student who learns robotics on NexInnovator is proof that access is possible.", "NexInnovator-এ রোবোটিক্স শেখা প্রতিটি শিক্ষার্থী প্রমাণ যে সুযোগ সম্ভব।")}
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/signup" className="nex-btn-primary" style={{ textDecoration: "none" }}>
              🚀 {t("Be part of the solution →", "সমাধানের অংশ হোন →")}
            </Link>
            <Link href="/founders" className="nex-btn-outline" style={{ textDecoration: "none" }}>
              🌟 {t("Meet the Founders", "প্রতিষ্ঠাতাদের সাথে দেখা করুন")}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
