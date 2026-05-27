"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useLang } from "@/lib/store";
import { ROBOTS, PLATFORM_STATS, NEWS } from "@/lib/platform-data";
import { Zap, ChevronRight } from "lucide-react";

function HeroRobot() {
  const [t, setT] = useState(0);
  useEffect(() => { const id = setInterval(() => setT(p => p + 1), 50); return () => clearInterval(id); }, []);
  const glow = 0.4 + Math.sin(t * 0.15) * 0.2;
  const bob = Math.sin(t * 0.12) * 6;
  return (
    <svg width="260" height="300" viewBox="0 0 260 300" style={{ filter:`drop-shadow(0 0 ${20+glow*18}px rgba(0,212,255,${glow}))` }}>
      <g transform={`translate(0,${bob})`}>
        <ellipse cx="130" cy="278" rx="72" ry="11" fill="none" stroke={`rgba(0,212,255,${glow*0.6})`} strokeWidth="1.5"/>
        {/* Body */}
        <rect x="72" y="132" width="116" height="112" rx="15" fill="#0a1628" stroke="#00d4ff" strokeWidth="2"/>
        <rect x="78" y="138" width="104" height="100" rx="11" fill="#0f1e35"/>
        {[162,187,212].map(y=><line key={y} x1="78" y1={y} x2="182" y2={y} stroke="rgba(0,212,255,0.06)" strokeWidth="1"/>)}
        {[110,140,165].map(x=><line key={x} x1={x} y1="138" x2={x} y2="238" stroke="rgba(0,212,255,0.06)" strokeWidth="1"/>)}
        <rect x="97" y="155" width="66" height="36" rx="6" fill="#050d1a" stroke="rgba(0,212,255,0.25)" strokeWidth="1"/>
        {[0,1,2].map(i=><rect key={i} x={102+i*19} y={163} width={13} height={7} rx="2" fill={`rgba(0,212,255,${0.3+i*0.2})`}/>)}
        {[0,1,2].map(i=><rect key={i} x={102+i*19} y={175} width={13} height={5} rx="1" fill={`rgba(124,58,237,${0.2+i*0.15})`}/>)}
        <text x="130" y="213" textAnchor="middle" fontFamily="Orbitron,monospace" fontSize="8" fill="rgba(0,212,255,0.65)" fontWeight="900">NEXINNOVATOR</text>
        <text x="130" y="226" textAnchor="middle" fontFamily="Orbitron,monospace" fontSize="6.5" fill="rgba(255,255,255,0.18)">v5.0 UNIVERSAL OS</text>
        {/* Head */}
        <rect x="85" y="62" width="90" height="72" rx="13" fill="#0a1628" stroke="#7c3aed" strokeWidth="2"/>
        <rect x="91" y="68" width="78" height="60" rx="9" fill="#0f1e35"/>
        {[[98,80,24,17],[136,80,24,17]].map(([x,y,w,h],i)=>(
          <g key={i}>
            <rect x={x} y={y} width={w} height={h} rx="5" fill="#050d1a" stroke={`rgba(0,212,255,${0.4+glow*0.5})`} strokeWidth="1.5"/>
            <rect x={x+4} y={y+3} width={w-8} height={h-6} rx="3" fill={`rgba(0,212,255,${0.75+glow*0.2})`}/>
            <circle cx={x+7} cy={y+6} r="2" fill="rgba(255,255,255,0.9)"/>
          </g>
        ))}
        <rect x="103" y="108" width="54" height="9" rx="4" fill="#050d1a" stroke="rgba(0,212,255,0.25)" strokeWidth="1"/>
        {[0,1,2,3,4].map(i=><rect key={i} x={106+i*10} y={111} width={8} height={3} rx="1" fill={`rgba(0,212,255,${0.25+Math.sin(t*0.2+i)*0.25})`}/>)}
        <line x1="130" y1="62" x2="130" y2="40" stroke="#7c3aed" strokeWidth="2"/>
        <circle cx="130" cy="34" r="6" fill="#050d1a" stroke={`rgba(124,58,237,${0.5+glow*0.5})`} strokeWidth="2"/>
        <circle cx="130" cy="34" r="3" fill={`rgba(124,58,237,${glow})`}/>
        <rect x="115" y="130" width="30" height="7" rx="3" fill="#1a2d4a" stroke="rgba(0,212,255,0.25)" strokeWidth="1"/>
        {/* Arms */}
        <rect x="36" y="140" width="36" height="82" rx="9" fill="#0a1628" stroke="#7c3aed" strokeWidth="1.5"/>
        <rect x="40" y="146" width="28" height="70" rx="7" fill="#0f1e35"/>
        <rect x="38" y="218" width="32" height="18" rx="7" fill="#0a1628" stroke="rgba(124,58,237,0.4)" strokeWidth="1.5"/>
        {[0,1,2].map(i=><rect key={i} x={41+i*9} y={232} width={6} height={11} rx="3" fill="#0f1e35" stroke="rgba(0,212,255,0.15)" strokeWidth="1"/>)}
        <rect x="188" y="140" width="36" height="82" rx="9" fill="#0a1628" stroke="#7c3aed" strokeWidth="1.5"/>
        <rect x="192" y="146" width="28" height="70" rx="7" fill="#0f1e35"/>
        <rect x="190" y="218" width="32" height="18" rx="7" fill="#0a1628" stroke="rgba(124,58,237,0.4)" strokeWidth="1.5"/>
        {[0,1,2].map(i=><rect key={i} x={193+i*9} y={232} width={6} height={11} rx="3" fill="#0f1e35" stroke="rgba(0,212,255,0.15)" strokeWidth="1"/>)}
        {/* Legs */}
        <rect x="88" y="242" width="30" height="28" rx="5" fill="#0a1628" stroke="rgba(0,212,255,0.25)" strokeWidth="1"/>
        <rect x="142" y="242" width="30" height="28" rx="5" fill="#0a1628" stroke="rgba(0,212,255,0.25)" strokeWidth="1"/>
        <rect x="84" y="267" width="36" height="12" rx="6" fill="#0a1628" stroke="rgba(0,212,255,0.35)" strokeWidth="1.5"/>
        <rect x="140" y="267" width="36" height="12" rx="6" fill="#0a1628" stroke="rgba(0,212,255,0.35)" strokeWidth="1.5"/>
        {/* Particles */}
        {[0,1,2,3,4].map(i=>{
          const a=(t*0.08+i*1.26)%(Math.PI*2);
          const r=100+Math.sin(t*0.05+i)*12;
          return <circle key={i} cx={130+Math.cos(a)*r} cy={175+Math.sin(a)*r*0.35} r={2+i%3} fill={["#00d4ff","#7c3aed","#10b981","#f0a500","#ff4d6d"][i]} opacity={0.5+Math.sin(t*0.1+i)*0.3}/>;
        })}
      </g>
    </svg>
  );
}

const V5_FEATURES = [
  { icon:"♻️", title:"Device Reuse Lab",   titleBn:"ডিভাইস রিইউজ ল্যাব",   desc:"Turn old phones, printers, toys into robot parts. Zero waste, zero cost.",    href:"/device-lab",    color:"#10b981", badge:"NEW" },
  { icon:"🤖", title:"Scrap AI Builder",   titleBn:"স্ক্র্যাপ AI বিল্ডার",  desc:"Tell AI what you have — it shows exactly which robots you can build now.",   href:"/scrap-ai",      color:"#00d4ff", badge:"AI" },
  { icon:"🧪", title:"NexLab Sandbox",     titleBn:"নেক্সল্যাব স্যান্ডবক্স", desc:"Drag-and-drop circuit builder. Simulate signal flow before spending anything.", href:"/nexlab",        color:"#7c3aed", badge:"LIVE" },
  { icon:"🌍", title:"Global Prices",      titleBn:"গ্লোবাল মূল্য",           desc:"Components priced in BDT, INR, USD, NGN, KES and 6 more local currencies.",   href:"/global-access",  color:"#f0a500", badge:"10 Countries" },
  { icon:"🔬", title:"3D Robot Lab",       titleBn:"৩D রোবট ল্যাব",           desc:"Click any part to see function, code, and real-world use. 4 view modes.",     href:"/robot-lab",     color:"#00d4ff", badge:"3D" },
  { icon:"🚀", title:"Innovation Lab",     titleBn:"উদ্ভাবন ল্যাব",           desc:"YOLOv8, SLAM, swarm robots, neuromorphic AI — made beginner-friendly.",      href:"/innovation-lab", color:"#ff4d6d", badge:"Advanced" },
  { icon:"📚", title:"10 Textbooks",       titleBn:"১০টি পাঠ্যপুস্তক",        desc:"MIT, Oxford, Springer robotics books. 5 real PDFs included — completely free.", href:"/books",         color:"#7c3aed", badge:"Free PDFs" },
  { icon:"🧠", title:"NexBot AI Tutor",    titleBn:"নেক্সবট AI শিক্ষক",       desc:"Claude-powered AI answers robotics questions 24/7 in English & বাংলা.",       href:"/ai-assistant",  color:"#10b981", badge:"Claude AI" },
];

const NUMBERS = [
  { n:"৳0",   l:"Cost to start",   lBn:"শুরুর খরচ",          c:"#10b981" },
  { n:"22+",  l:"Platform pages",  lBn:"প্ল্যাটফর্ম পেজ",    c:"#00d4ff" },
  { n:"10",   l:"Free textbooks",  lBn:"বিনামূল্যে বই",       c:"#7c3aed" },
  { n:"17+",  l:"Robot manuals",   lBn:"রোবট ম্যানুয়াল",    c:"#f0a500" },
  { n:"10",   l:"Countries",       lBn:"দেশ",                 c:"#ff4d6d" },
  { n:"∞",    l:"Possible builds", lBn:"সম্ভাব্য নির্মাণ",   c:"#10b981" },
];

export default function HomePage() {
  const { t, lang } = useLang();
  const featured = ROBOTS.slice(0,3);

  return (
    <div style={{overflowX:"hidden"}}>

      {/* HERO */}
      <section style={{minHeight:"100vh",display:"flex",alignItems:"center",background:"var(--bg-deep)",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",inset:0,backgroundImage:"linear-gradient(rgba(0,212,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(0,212,255,0.03) 1px,transparent 1px)",backgroundSize:"40px 40px"}}/>
        <div style={{position:"absolute",top:"20%",left:"8%",width:400,height:400,borderRadius:"50%",background:"radial-gradient(circle,rgba(0,212,255,0.06),transparent)",pointerEvents:"none"}}/>
        <div style={{position:"absolute",bottom:"15%",right:"8%",width:320,height:320,borderRadius:"50%",background:"radial-gradient(circle,rgba(124,58,237,0.07),transparent)",pointerEvents:"none"}}/>

        <div className="nex-container" style={{position:"relative",zIndex:1,padding:"6rem 1.5rem 4rem"}}>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",gap:"4rem",alignItems:"center"}}>
            <div>
              <div style={{display:"inline-flex",alignItems:"center",gap:8,padding:"5px 14px",borderRadius:9999,background:"rgba(0,212,255,0.08)",border:"1px solid rgba(0,212,255,0.2)",marginBottom:24}}>
                <span style={{width:7,height:7,borderRadius:"50%",background:"var(--cyan)",animation:"pulse-glow 2s infinite",display:"inline-block"}}/>
                <span style={{fontFamily:"Orbitron,monospace",fontSize:"0.62rem",color:"var(--cyan)",letterSpacing:"0.12em"}}>NEXINNOVATOR v5 — UNIVERSAL ROBOTICS OS</span>
              </div>

              <h1 style={{fontSize:"clamp(2.4rem,5vw,4.2rem)",lineHeight:1.05,marginBottom:20,fontWeight:900}}>
                {t("Build Robots.","রোবট তৈরি করুন।")}<br/>
                <span style={{background:"linear-gradient(135deg,var(--cyan),var(--violet))",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>
                  {t("From Anything.","যেকোনো কিছু থেকে।")}
                </span><br/>
                <span style={{color:"rgba(255,255,255,0.75)",fontSize:"0.8em"}}>
                  {t("From Anywhere.","যেকোনো জায়গা থেকে।")}
                </span>
              </h1>

              <p style={{fontSize:"1.05rem",color:"var(--text-sub)",lineHeight:1.85,marginBottom:28,maxWidth:460}}>
                {t("Old phone? Broken printer? Cardboard box? That's enough. NexInnovator turns every student into a robot builder — zero money required.","পুরনো ফোন? ভাঙা প্রিন্টার? কার্ডবোর্ড? এটাই যথেষ্ট। NexInnovator প্রতিটি শিক্ষার্থীকে রোবট নির্মাতায় পরিণত করে — শূন্য টাকায়।")}
              </p>

              <div style={{display:"flex",gap:12,flexWrap:"wrap",marginBottom:28}}>
                <Link href="/scrap-ai" className="nex-btn-primary" style={{textDecoration:"none",display:"inline-flex",alignItems:"center",gap:8}}>
                  🤖 {t("What can I build? →","আমি কী তৈরি করতে পারি? →")}
                </Link>
                <Link href="/learning-hub" className="nex-btn-outline" style={{textDecoration:"none"}}>
                  📚 {t("Start Learning","শেখা শুরু করুন")}
                </Link>
              </div>

              <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
                {[{i:"🥉",l:"WYSII Bangkok Bronze"},{i:"👑",l:"QCE Gold 53K+ entries"},{i:"🇧🇩",l:"Made in Bangladesh"}].map(item=>(
                  <div key={item.l} style={{display:"flex",alignItems:"center",gap:6,padding:"4px 12px",background:"var(--bg-elevated)",border:"1px solid var(--border)",borderRadius:9999}}>
                    <span style={{fontSize:"0.9rem"}}>{item.i}</span>
                    <span style={{fontFamily:"Orbitron,monospace",fontSize:"0.56rem",color:"var(--text-muted)"}}>{item.l}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{display:"flex",justifyContent:"center"}}>
              <HeroRobot/>
            </div>
          </div>
        </div>
      </section>

      {/* NUMBERS */}
      <section style={{background:"var(--bg-card)",borderTop:"1px solid var(--border)",borderBottom:"1px solid var(--border)",padding:"2rem 0"}}>
        <div className="nex-container">
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(110px,1fr))",gap:"0.5rem"}}>
            {NUMBERS.map(n=>(
              <div key={n.l} style={{textAlign:"center",padding:"1rem 0.5rem"}}>
                <p style={{fontFamily:"Orbitron,monospace",fontSize:"clamp(1.4rem,3vw,2.2rem)",fontWeight:900,color:n.c,lineHeight:1,marginBottom:4}}>{n.n}</p>
                <p style={{fontSize:"0.68rem",color:"var(--text-muted)"}}>{lang==="en"?n.l:n.lBn}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* V5 FEATURES */}
      <section className="nex-section">
        <div className="nex-container">
          <div style={{textAlign:"center",marginBottom:"3rem"}}>
            <p style={{fontFamily:"Orbitron,monospace",fontSize:"0.68rem",color:"var(--cyan)",letterSpacing:"0.15em",marginBottom:12}}>PLATFORM v5 — UNIVERSAL ROBOTICS OS</p>
            <h2 style={{fontSize:"clamp(2rem,5vw,3rem)",marginBottom:14}}>
              {t("Everything. ","সবকিছু। ")}
              <span className="gradient-text">{t("For everyone.","সবার জন্য।")}</span>
            </h2>
            <p style={{color:"var(--text-sub)",maxWidth:520,margin:"0 auto",lineHeight:1.75}}>
              {t("22+ pages. Every barrier removed. Zero budget to professional robotics — one platform.","২২+ পেজ। প্রতিটি বাধা দূর। শূন্য বাজেট থেকে পেশাদার রোবোটিক্স।")}
            </p>
          </div>

          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(270px,1fr))",gap:"1rem"}}>
            {V5_FEATURES.map(f=>(
              <Link key={f.href} href={f.href} style={{textDecoration:"none"}}>
                <div className="nex-card" style={{height:"100%",display:"flex",flexDirection:"column",cursor:"pointer",position:"relative",overflow:"hidden"}}>
                  <div style={{position:"absolute",top:12,right:12,padding:"2px 8px",borderRadius:9999,background:`${f.color}18`,border:`1px solid ${f.color}30`,fontSize:"0.58rem",fontFamily:"Orbitron,monospace",color:f.color,fontWeight:700}}>
                    {f.badge}
                  </div>
                  <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:10}}>
                    <div style={{width:42,height:42,borderRadius:11,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.4rem",background:`${f.color}10`,border:`1px solid ${f.color}22`,flexShrink:0}}>
                      {f.icon}
                    </div>
                    <h3 style={{fontSize:"0.92rem",lineHeight:1.3,color:"var(--text)"}}>{lang==="en"?f.title:f.titleBn}</h3>
                  </div>
                  <p style={{fontSize:"0.8rem",color:"var(--text-sub)",lineHeight:1.65,flex:1}}>{f.desc}</p>
                  <div style={{display:"flex",alignItems:"center",gap:4,color:f.color,fontSize:"0.7rem",marginTop:12,fontFamily:"Orbitron,monospace"}}>
                    {t("EXPLORE","অন্বেষণ")} <ChevronRight size={11}/>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ZERO BUDGET CTA */}
      <section style={{background:"var(--bg-card)",borderTop:"1px solid var(--border)",padding:"5rem 0"}}>
        <div className="nex-container" style={{maxWidth:780}}>
          <div style={{textAlign:"center",padding:"3rem 2rem",background:"linear-gradient(135deg,rgba(16,185,129,0.06),rgba(0,212,255,0.04))",border:"1px solid rgba(16,185,129,0.2)",borderRadius:24}}>
            <div style={{fontSize:"3rem",marginBottom:18}}>♻️</div>
            <h2 style={{fontSize:"clamp(1.8rem,4vw,2.8rem)",marginBottom:14,lineHeight:1.2}}>
              {t('"I cannot afford robotics."','"আমি রোবোটিক্স কিনতে পারব না।"')}<br/>
              <span style={{color:"var(--emerald)",fontSize:"0.68em"}}>{t("We just solved that.","আমরা সেটা সমাধান করেছি।")}</span>
            </h2>
            <p style={{color:"var(--text-sub)",fontSize:"1rem",lineHeight:1.85,maxWidth:520,margin:"0 auto 2rem"}}>
              {t("Device Reuse Lab turns old phones and printers into robots. Scrap AI tells you what to build today. Global Access finds parts near you at local prices.","ডিভাইস রিইউজ ল্যাব পুরনো ফোন ও প্রিন্টারকে রোবটে পরিণত করে। Scrap AI বলে আজই কী তৈরি করবেন।")}
            </p>
            <div style={{display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap"}}>
              <Link href="/device-lab" className="nex-btn-primary" style={{textDecoration:"none"}}>♻️ {t("Open Device Lab","ডিভাইস ল্যাব খুলুন")}</Link>
              <Link href="/scrap-ai" className="nex-btn-outline" style={{textDecoration:"none"}}>🤖 {t("Ask the AI","AI-কে জিজ্ঞাসা করুন")}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED ROBOTS */}
      <section className="nex-section">
        <div className="nex-container">
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:"2rem",flexWrap:"wrap",gap:12}}>
            <div>
              <p style={{fontFamily:"Orbitron,monospace",fontSize:"0.65rem",color:"var(--violet)",letterSpacing:"0.12em",marginBottom:8}}>ROBOT LIBRARY</p>
              <h2 style={{fontSize:"1.8rem"}}>{t("Start building today","আজই তৈরি শুরু করুন")}</h2>
            </div>
            <Link href="/learning-hub" className="nex-btn-ghost" style={{textDecoration:"none"}}>{t("All 17+ robots →","সব ১৭+ রোবট →")}</Link>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))",gap:"1.2rem"}}>
            {featured.map(robot=>(
              <Link key={robot.id} href={`/learning-hub/${robot.id}`} style={{textDecoration:"none"}}>
                <div className="nex-card" style={{cursor:"pointer"}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
                    <div style={{display:"flex",alignItems:"center",gap:10}}>
                      <span style={{fontSize:"2rem"}}>{robot.icon}</span>
                      <span className={`nex-badge level-${robot.level}`}>{robot.level}</span>
                    </div>
                    <span style={{fontFamily:"Orbitron,monospace",fontSize:"0.65rem",color:"var(--emerald)"}}>{robot.budget}</span>
                  </div>
                  <h3 style={{fontSize:"1rem",marginBottom:8}}>{robot.name}</h3>
                  <p style={{fontSize:"0.8rem",color:"var(--text-sub)",lineHeight:1.65,marginBottom:12}}>{robot.desc}</p>
                  <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>
                    {robot.components.slice(0,3).map(c=>(
                      <span key={c} style={{padding:"2px 8px",borderRadius:9999,fontSize:"0.62rem",background:"var(--bg-elevated)",border:"1px solid var(--border)",color:"var(--text-muted)"}}>{c}</span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* NEWS */}
      <section style={{background:"var(--bg-card)",borderTop:"1px solid var(--border)",padding:"5rem 0"}}>
        <div className="nex-container">
          <div style={{textAlign:"center",marginBottom:"2rem"}}>
            <p style={{fontFamily:"Orbitron,monospace",fontSize:"0.65rem",color:"var(--rose)",letterSpacing:"0.12em",marginBottom:8}}>NEWS</p>
            <h2 style={{fontSize:"1.8rem"}}>{t("From the founders","প্রতিষ্ঠাতাদের থেকে")}</h2>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:"1.2rem"}}>
            {NEWS.map((n,i)=>(
              <div key={i} className="nex-card">
                <div style={{display:"flex",gap:10,marginBottom:12}}>
                  <span style={{padding:"2px 10px",borderRadius:9999,fontSize:"0.62rem",fontFamily:"Orbitron,monospace",background:"rgba(255,77,109,0.12)",border:"1px solid rgba(255,77,109,0.25)",color:"var(--rose)"}}>{n.tag}</span>
                  <span style={{fontSize:"0.7rem",color:"var(--text-muted)"}}>{n.date}</span>
                </div>
                <h3 style={{fontSize:"0.9rem",marginBottom:8}}>{lang==="en"?n.title:n.titleBn}</h3>
                <p style={{fontSize:"0.78rem",lineHeight:1.7,color:"var(--text-muted)"}}>{lang==="en"?n.desc:n.descBn}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="nex-section">
        <div className="nex-container" style={{maxWidth:680}}>
          <div style={{textAlign:"center",padding:"4rem 2rem",background:"linear-gradient(135deg,rgba(0,212,255,0.05),rgba(124,58,237,0.07))",border:"1px solid rgba(0,212,255,0.12)",borderRadius:28}}>
            <div style={{fontSize:"2.8rem",marginBottom:18}}>🌍</div>
            <h2 style={{fontSize:"clamp(2rem,4vw,3rem)",marginBottom:14,lineHeight:1.2}}>
              {t("No money.","টাকা নেই।")}<br/>
              {t("No lab.","ল্যাব নেই।")}<br/>
              <span className="gradient-text">{t("No excuse.","কোনো অজুহাত নেই।")}</span>
            </h2>
            <p style={{color:"var(--text-sub)",fontSize:"1rem",maxWidth:460,margin:"0 auto 2rem",lineHeight:1.85}}>
              {t("If you can read this, you have enough to start building robots. NexInnovator v5 removes every barrier. The rest is up to you.","আপনি যদি এটি পড়তে পারেন, তাহলে রোবট তৈরি শুরু করার জন্য যথেষ্ট আছে।")}
            </p>
            <div style={{display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap"}}>
              <Link href="/signup" className="nex-btn-primary" style={{textDecoration:"none",display:"inline-flex",alignItems:"center",gap:8}}>
                <Zap size={15}/> {t("Join Free — Start Now","বিনামূল্যে যোগ দিন")}
              </Link>
              <Link href="/why-it-matters" className="nex-btn-outline" style={{textDecoration:"none"}}>
                🌍 {t("Why This Matters","কেন গুরুত্বপূর্ণ")}
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
