"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang, useXP, xpToLevel, xpProgress } from "@/lib/store";
import { Menu, X, Zap, Globe, ChevronDown } from "lucide-react";

const NAV_PRIMARY = [
  { href: "/learning-hub",   en: "Learning Hub",  bn: "লার্নিং হাব" },
  { href: "/ai-assistant",   en: "NexBot AI",     bn: "নেক্সবট AI" },
  { href: "/dashboard",      en: "Dashboard",     bn: "ড্যাশবোর্ড" },
];

const NAV_DROPDOWN = [
  { href: "/device-lab",      en: "Device Reuse Lab",    bn: "ডিভাইস রিইউজ ল্যাব",   icon: "♻️" },
  { href: "/scrap-ai",        en: "Scrap AI Builder",    bn: "স্ক্র্যাপ AI বিল্ডার",  icon: "🤖" },
  { href: "/nexlab",          en: "NexLab Sandbox",      bn: "নেক্সল্যাব স্যান্ডবক্স", icon: "🧪" },
  { href: "/global-access",   en: "Global Prices",       bn: "গ্লোবাল মূল্য",          icon: "🌍" },
  { href: "/robot-lab",       en: "3D Robot Lab",        bn: "৩D রোবট ল্যাব",          icon: "🔬" },
  { href: "/innovation-lab",  en: "Innovation Lab",      bn: "উদ্ভাবন ল্যাব",          icon: "🚀" },
  { href: "/books",           en: "Books Library",       bn: "বই লাইব্রেরি",            icon: "📚" },
  { href: "/tools",           en: "Tool Ecosystem",      bn: "টুল ইকোসিস্টেম",         icon: "🛠️" },
  { href: "/projects",        en: "Project Ideas",       bn: "প্রজেক্ট আইডিয়া",        icon: "💡" },
  { href: "/build-from-scrap",en: "Build from Scrap",    bn: "স্ক্র্যাপ থেকে তৈরি",    icon: "🔧" },
  { href: "/certifications",  en: "Certifications",      bn: "সার্টিফিকেট",             icon: "🏆" },
  { href: "/why-it-matters",  en: "Why It Matters",      bn: "কেন গুরুত্বপূর্ণ",        icon: "🌍" },
  { href: "/founders",        en: "Our Story",           bn: "আমাদের গল্প",             icon: "🌟" },
  { href: "/about",           en: "About",               bn: "সম্পর্কে",                icon: "ℹ️" },
];

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const { lang, toggleLang, t } = useLang();
  const { xp } = useXP();
  const level = xpToLevel(xp);
  const prog = xpProgress(xp);
  const pathname = usePathname();

  const allMobile = [
    ...NAV_PRIMARY,
    ...NAV_DROPDOWN.map(({ icon: _i, ...r }) => r),
    { href: "/signup", en: "🚀 Join Free", bn: "🚀 বিনামূল্যে যোগ দিন" },
  ];

  return (
    <>
      <header style={{
        position:"sticky",top:0,zIndex:1000,
        background:"rgba(5,13,26,0.92)",backdropFilter:"blur(24px)",
        borderBottom:"1px solid rgba(26,45,74,0.8)",
      }}>
        <div className="nex-container" style={{display:"flex",alignItems:"center",height:64,gap:12}}>
          <Link href="/" style={{textDecoration:"none",display:"flex",alignItems:"center",gap:10,flexShrink:0}}>
            <div style={{width:36,height:36,borderRadius:10,background:"linear-gradient(135deg,var(--cyan),var(--violet))",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.1rem",boxShadow:"0 0 16px rgba(0,212,255,0.3)"}}>🤖</div>
            <span style={{fontFamily:"Orbitron,monospace",fontWeight:900,fontSize:"0.95rem",color:"var(--text)"}}>Nex<span style={{color:"var(--cyan)"}}>Innovator</span></span>
          </Link>

          <nav style={{display:"flex",gap:2,alignItems:"center"}} className="hidden-mobile">
            {NAV_PRIMARY.map(item=>(
              <Link key={item.href} href={item.href} style={{padding:"6px 12px",borderRadius:8,textDecoration:"none",fontSize:"0.81rem",fontWeight:500,transition:"all 150ms",whiteSpace:"nowrap",color:pathname===item.href?"var(--cyan)":"var(--text-sub)",background:pathname===item.href?"rgba(0,212,255,0.1)":"transparent",border:pathname===item.href?"1px solid rgba(0,212,255,0.2)":"1px solid transparent"}}>
                {lang==="en"?item.en:item.bn}
              </Link>
            ))}
            <div style={{position:"relative"}} onMouseEnter={()=>setDropOpen(true)} onMouseLeave={()=>setDropOpen(false)}>
              <button style={{padding:"6px 12px",borderRadius:8,background:dropOpen?"rgba(0,212,255,0.1)":"transparent",border:dropOpen?"1px solid rgba(0,212,255,0.2)":"1px solid transparent",color:dropOpen?"var(--cyan)":"var(--text-sub)",fontSize:"0.81rem",fontWeight:500,cursor:"pointer",display:"flex",alignItems:"center",gap:4,transition:"all 150ms"}}>
                {t("Explore","অন্বেষণ")} <ChevronDown size={12}/>
              </button>
              {dropOpen&&(
                <div style={{position:"absolute",top:"calc(100% + 8px)",left:0,background:"rgba(10,22,40,0.98)",backdropFilter:"blur(20px)",border:"1px solid var(--border)",borderRadius:16,padding:8,minWidth:240,zIndex:100,boxShadow:"0 20px 60px rgba(0,0,0,0.5)"}}>
                  {NAV_DROPDOWN.map(item=>(
                    <Link key={item.href} href={item.href} onClick={()=>setDropOpen(false)} style={{display:"flex",alignItems:"center",gap:10,padding:"9px 14px",borderRadius:10,textDecoration:"none",color:pathname===item.href?"var(--cyan)":"var(--text-sub)",background:pathname===item.href?"rgba(0,212,255,0.08)":"transparent",transition:"all 100ms",fontSize:"0.83rem"}}>
                      <span style={{fontSize:"1rem",flexShrink:0}}>{item.icon}</span>
                      {lang==="en"?item.en:item.bn}
                    </Link>
                  ))}
                  <div style={{borderTop:"1px solid var(--border)",margin:"8px 0"}}/>
                  <Link href="/signup" onClick={()=>setDropOpen(false)} style={{display:"flex",alignItems:"center",gap:10,padding:"10px 14px",borderRadius:10,textDecoration:"none",background:"linear-gradient(135deg,rgba(0,212,255,0.15),rgba(124,58,237,0.15))",border:"1px solid rgba(0,212,255,0.2)",color:"var(--cyan)",fontSize:"0.83rem",fontWeight:700,fontFamily:"Orbitron,monospace"}}>
                    🚀 {t("Join Free","বিনামূল্যে যোগ দিন")}
                  </Link>
                </div>
              )}
            </div>
          </nav>

          <div style={{display:"flex",gap:8,alignItems:"center",marginLeft:"auto"}}>
            <div className="hidden-mobile" style={{display:"flex",alignItems:"center",gap:6,padding:"5px 12px",background:"var(--bg-elevated)",border:"1px solid var(--border)",borderRadius:9999}}>
              <Zap size={12} color="var(--amber)"/>
              <span style={{fontSize:"0.72rem",color:"var(--amber)",fontFamily:"Orbitron,monospace",fontWeight:700}}>Lv.{level}</span>
              <div style={{width:36,height:4,background:"var(--border)",borderRadius:9999,overflow:"hidden"}}>
                <div style={{width:`${prog}%`,height:"100%",background:"linear-gradient(90deg,var(--cyan),var(--violet))",borderRadius:9999,transition:"width 0.5s"}}/>
              </div>
              <span style={{fontSize:"0.68rem",color:"var(--text-muted)",fontFamily:"Orbitron,monospace"}}>{xp}xp</span>
            </div>
            <button onClick={toggleLang} style={{display:"flex",alignItems:"center",gap:5,padding:"6px 12px",background:"transparent",border:"1px solid var(--border)",borderRadius:8,color:"var(--cyan)",fontSize:"0.75rem",cursor:"pointer",fontFamily:"Orbitron,monospace",fontWeight:600}}>
              <Globe size={12}/> {lang==="en"?"বাংলা":"EN"}
            </button>
            <Link href="/signup" className="hidden-mobile nex-btn-primary" style={{padding:"7px 16px",fontSize:"0.75rem",textDecoration:"none"}}>
              {t("Join Free","যোগ দিন")}
            </Link>
            <button onClick={()=>setMenuOpen(!menuOpen)} className="show-mobile" style={{background:"transparent",border:"1px solid var(--border)",borderRadius:8,color:"var(--text)",cursor:"pointer",padding:"6px",display:"flex"}}>
              {menuOpen?<X size={20}/>:<Menu size={20}/>}
            </button>
          </div>
        </div>

        {menuOpen&&(
          <div style={{padding:"1rem 1.5rem 1.5rem",display:"flex",flexDirection:"column",gap:4,borderTop:"1px solid var(--border)",background:"rgba(5,13,26,0.98)",maxHeight:"80vh",overflowY:"auto"}}>
            {allMobile.map(item=>(
              <Link key={item.href} href={item.href} onClick={()=>setMenuOpen(false)} style={{padding:"10px 14px",borderRadius:8,textDecoration:"none",fontSize:"0.9rem",color:pathname===item.href?"var(--cyan)":"var(--text-sub)",background:pathname===item.href?"rgba(0,212,255,0.1)":"transparent"}}>
                {lang==="en"?item.en:item.bn}
              </Link>
            ))}
          </div>
        )}
      </header>

      <main style={{minHeight:"calc(100vh - 64px)"}}>{children}</main>

      <footer style={{borderTop:"1px solid var(--border)",padding:"3rem 0",background:"var(--bg-deep)"}}>
        <div className="nex-container">
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:"2rem",marginBottom:"2rem"}}>
            <div>
              <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}>
                <span style={{fontSize:"1.4rem"}}>🤖</span>
                <span style={{fontFamily:"Orbitron,monospace",fontWeight:900,color:"var(--text)",fontSize:"0.9rem"}}>Nex<span style={{color:"var(--cyan)"}}>Innovator</span></span>
              </div>
              <p style={{fontSize:"0.78rem",color:"var(--text-muted)",lineHeight:1.7,maxWidth:220}}>
                {t("World-class robotics education. Free forever.","বিশ্বমানের রোবোটিক্স শিক্ষা। চিরকাল বিনামূল্যে।")}
              </p>
              <p style={{fontSize:"0.72rem",color:"var(--text-muted)",marginTop:10}}>
                {t("Abdur Rahman Lahi & Kazi Mahir Adeeb","আবদুর রহমান লাহি ও কাজী মাহির আদিব")}
              </p>
              <div style={{display:"flex",gap:6,marginTop:10,flexWrap:"wrap"}}>
                <span style={{fontSize:"0.62rem",padding:"2px 8px",borderRadius:9999,background:"rgba(205,127,50,0.1)",border:"1px solid rgba(205,127,50,0.3)",color:"#CD7F32"}}>🥉 WYSII Bangkok</span>
                <span style={{fontSize:"0.62rem",padding:"2px 8px",borderRadius:9999,background:"rgba(255,215,0,0.1)",border:"1px solid rgba(255,215,0,0.3)",color:"#FFD700"}}>👑 QCE Gold</span>
              </div>
            </div>
            <div>
              <p style={{fontFamily:"Orbitron,monospace",fontSize:"0.72rem",color:"var(--cyan)",marginBottom:12,letterSpacing:"0.1em"}}>LEARN</p>
              {[{href:"/learning-hub",l:t("Robot Manuals","রোবট ম্যানুয়াল")},{href:"/books",l:t("Books Library","বই লাইব্রেরি")},{href:"/ai-assistant",l:"NexBot AI"},{href:"/certifications",l:t("Certifications","সার্টিফিকেট")}].map(x=>(<Link key={x.href} href={x.href} style={{display:"block",marginBottom:8,fontSize:"0.8rem",color:"var(--text-muted)",textDecoration:"none"}}>{x.l}</Link>))}
            </div>
            <div>
              <p style={{fontFamily:"Orbitron,monospace",fontSize:"0.72rem",color:"var(--violet)",marginBottom:12,letterSpacing:"0.1em"}}>BUILD</p>
              {[{href:"/device-lab",l:t("Device Lab","ডিভাইস ল্যাব")},{href:"/scrap-ai",l:t("Scrap AI","স্ক্র্যাপ AI")},{href:"/nexlab",l:"NexLab"},{href:"/global-access",l:t("Global Access","গ্লোবাল অ্যাক্সেস")},{href:"/build-from-scrap",l:t("Scrap Guide","স্ক্র্যাপ গাইড")}].map(x=>(<Link key={x.href} href={x.href} style={{display:"block",marginBottom:8,fontSize:"0.8rem",color:"var(--text-muted)",textDecoration:"none"}}>{x.l}</Link>))}
            </div>
            <div>
              <p style={{fontFamily:"Orbitron,monospace",fontSize:"0.72rem",color:"var(--amber)",marginBottom:12,letterSpacing:"0.1em"}}>PLATFORM</p>
              {[{href:"/dashboard",l:t("Dashboard","ড্যাশবোর্ড")},{href:"/founders",l:t("Our Story","আমাদের গল্প")},{href:"/about",l:t("About","সম্পর্কে")},{href:"/signup",l:t("Join Free","বিনামূল্যে যোগ দিন")}].map(x=>(<Link key={x.href} href={x.href} style={{display:"block",marginBottom:8,fontSize:"0.8rem",color:"var(--text-muted)",textDecoration:"none"}}>{x.l}</Link>))}
            </div>
          </div>
          <div style={{borderTop:"1px solid var(--border)",paddingTop:"1.5rem",display:"flex",flexWrap:"wrap",justifyContent:"space-between",alignItems:"center",gap:12}}>
            <p style={{fontSize:"0.73rem",color:"var(--text-muted)"}}>{t("Free robotics education for the world 🌍 · Made in Bangladesh","বিশ্বের জন্য বিনামূল্যে রোবোটিক্স শিক্ষা 🌍 · বাংলাদেশে তৈরি")}</p>
            <p style={{fontSize:"0.73rem",color:"var(--text-muted)"}}>© 2025–2026 NexInnovator. MIT License.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
