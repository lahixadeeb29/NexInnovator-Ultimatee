"use client";
import { useState } from "react";
import { useLang } from "@/lib/store";

const COUNTRIES = [
  { id: "bd", flag: "🇧🇩", name: "Bangladesh", currency: "BDT", rate: 110, marketLink: "Roboticsbd.com / Techshopbd.com / Old Dhaka electronics" },
  { id: "in", flag: "🇮🇳", name: "India", currency: "INR", rate: 83, marketLink: "Robu.in / RoboElements / Amazon.in / Lamington Road" },
  { id: "pk", flag: "🇵🇰", name: "Pakistan", currency: "PKR", rate: 278, marketLink: "Pakronics / Selectoronics / Hafeez Center Lahore" },
  { id: "ng", flag: "🇳🇬", name: "Nigeria", currency: "NGN", rate: 1500, marketLink: "Robotics Africa / Jumia NG / Computer Village Lagos" },
  { id: "ke", flag: "🇰🇪", name: "Kenya", currency: "KES", rate: 129, marketLink: "RoboKE / Jumia Kenya / Tom Mboya Street Nairobi" },
  { id: "id", flag: "🇮🇩", name: "Indonesia", currency: "IDR", rate: 15600, marketLink: "Tokopedia / Shopee ID / Glodok electronics market Jakarta" },
  { id: "ph", flag: "🇵🇭", name: "Philippines", currency: "PHP", rate: 56, marketLink: "Cytron.io / Shopee PH / Raon electronics Manila" },
  { id: "us", flag: "🇺🇸", name: "USA", currency: "USD", rate: 1, marketLink: "Amazon / Adafruit / SparkFun / DigiKey / Mouser" },
  { id: "uk", flag: "🇬🇧", name: "UK", currency: "GBP", rate: 0.79, marketLink: "Amazon UK / Pimoroni / The PiHut / RS Components" },
  { id: "de", flag: "🇩🇪", name: "Germany", currency: "EUR", rate: 0.92, marketLink: "Amazon DE / Conrad / Reichelt / EXP Tech" },
];

const COMPONENTS_GLOBAL = [
  {
    name: "Arduino Uno (or clone)",
    usdPrice: 5,
    local: {
      bd: { price: "৳250–350 (clone) / ৳900 (genuine)", source: "Roboticsbd.com, Shajibazar, Banglabazar" },
      in: { price: "₹300–450 (clone) / ₹800 (genuine)", source: "Robu.in, Amazon.in, Lamington Road Mumbai" },
      pk: { price: "Rs 1,500–2,000", source: "Pakronics.com, Hafeez Center" },
      ng: { price: "₦8,000–12,000", source: "Robotics Africa, Jumia NG" },
      ke: { price: "KSh 650–900", source: "RoboKE, Jumia Kenya" },
      id: { price: "Rp 75,000–120,000", source: "Tokopedia, Shopee" },
      ph: { price: "₱280–400", source: "Cytron.io, Shopee PH" },
      us: { price: "$5–7 (clone) / $25 (genuine)", source: "Amazon, Adafruit" },
      uk: { price: "£4–6 (clone) / £18 (genuine)", source: "Amazon UK, Pimoroni" },
      de: { price: "€5–8 (clone) / €20 (genuine)", source: "Amazon DE, Reichelt" },
    },
  },
  {
    name: "L298N Motor Driver",
    usdPrice: 1.5,
    local: {
      bd: { price: "৳80–150", source: "Roboticsbd.com, Techshopbd.com" },
      in: { price: "₹90–150", source: "Robu.in, Amazon.in" },
      pk: { price: "Rs 500–800", source: "Pakronics, Aliexpress" },
      ng: { price: "₦2,500–4,000", source: "Jumia, Robotics Africa" },
      ke: { price: "KSh 200–300", source: "Jumia Kenya" },
      id: { price: "Rp 25,000–40,000", source: "Tokopedia" },
      ph: { price: "₱80–130", source: "Shopee PH" },
      us: { price: "$1.50–3", source: "Amazon, AliExpress" },
      uk: { price: "£1.50–3", source: "Amazon UK" },
      de: { price: "€1.50–3", source: "Amazon DE, AliExpress" },
    },
  },
  {
    name: "HC-SR04 Ultrasonic Sensor",
    usdPrice: 0.8,
    local: {
      bd: { price: "৳60–100", source: "Roboticsbd.com, Techshopbd.com" },
      in: { price: "₹70–120", source: "Robu.in, Amazon.in" },
      pk: { price: "Rs 350–500", source: "Pakronics" },
      ng: { price: "₦1,500–2,500", source: "Jumia NG" },
      ke: { price: "KSh 130–200", source: "Jumia Kenya" },
      id: { price: "Rp 15,000–25,000", source: "Tokopedia, Shopee" },
      ph: { price: "₱45–75", source: "Cytron, Shopee" },
      us: { price: "$0.80–2", source: "Amazon, Adafruit" },
      uk: { price: "£0.80–2", source: "Amazon UK" },
      de: { price: "€0.80–2", source: "Amazon DE" },
    },
  },
  {
    name: "DC Geared Motor + Wheel",
    usdPrice: 2,
    local: {
      bd: { price: "৳150–250 per pair", source: "Roboticsbd.com, toy stores (repurpose!)" },
      in: { price: "₹180–300 per pair", source: "Robu.in, Amazon.in" },
      pk: { price: "Rs 800–1,200 per pair", source: "Pakronics" },
      ng: { price: "₦3,000–5,000", source: "Jumia NG, RC toy shops" },
      ke: { price: "KSh 260–400", source: "Jumia Kenya" },
      id: { price: "Rp 30,000–50,000", source: "Tokopedia" },
      ph: { price: "₱110–180", source: "Shopee" },
      us: { price: "$2–5 per pair", source: "Amazon, Pololu" },
      uk: { price: "£2–5", source: "Pimoroni, Amazon UK" },
      de: { price: "€2–5", source: "Amazon DE" },
    },
  },
  {
    name: "Raspberry Pi 4 (4GB)",
    usdPrice: 55,
    local: {
      bd: { price: "৳6,000–9,000", source: "Official BD distributors, some Dhaka IT shops" },
      in: { price: "₹6,000–8,000", source: "Amazon.in, Robu.in, RPiShop.in" },
      pk: { price: "Rs 18,000–25,000", source: "Pakronics, import" },
      ng: { price: "₦85,000–120,000", source: "Import via Jumia Global" },
      ke: { price: "KSh 7,500–10,000", source: "Import, ICT shops Nairobi" },
      id: { price: "Rp 900,000–1,300,000", source: "Tokopedia, Shopee" },
      ph: { price: "₱3,200–4,500", source: "Cytron, Shopee" },
      us: { price: "$55–75", source: "Adafruit, SparkFun, Vilros" },
      uk: { price: "£50–65", source: "The PiHut, Pimoroni" },
      de: { price: "€55–70", source: "Amazon DE, EXP Tech" },
    },
  },
];

const FREE_ALTERNATIVES: Record<string, { name: string; replaces: string; how: string }[]> = {
  bd: [
    { name: "Broken RC toy car", replaces: "DC motors + wheels + chassis", how: "৳0 — Almost every family has a broken toy. Motors + wheels + chassis all in one." },
    { name: "Old phone (Android)", replaces: "Arduino + camera + sensors", how: "৳0 — Termux + Python = full robot brain with camera and 6 sensors." },
    { name: "Old printer (HP/Canon)", replaces: "Stepper motors + linear rails", how: "৳0 — Old printers have 2-3 precision stepper motors and full CNC hardware." },
    { name: "Cardboard + bottle caps", replaces: "Chassis + wheels", how: "৳0 — Double-layer cardboard rivals thin aluminum. Bottle caps = perfect wheels." },
  ],
};

export default function GlobalAccessPage() {
  const { t, lang } = useLang();
  const [country, setCountry] = useState("bd");
  const selected = COUNTRIES.find(c => c.id === country)!;
  const freeAlts = FREE_ALTERNATIVES[country] || FREE_ALTERNATIVES.bd;

  function localPrice(comp: typeof COMPONENTS_GLOBAL[0]): string {
    const local = comp.local[country as keyof typeof comp.local];
    return local?.price || `~$${comp.usdPrice} USD equivalent`;
  }
  function localSource(comp: typeof COMPONENTS_GLOBAL[0]): string {
    const local = comp.local[country as keyof typeof comp.local];
    return local?.source || "Check local electronics markets";
  }

  return (
    <div style={{ paddingTop: "3rem", paddingBottom: "5rem" }}>
      <div className="nex-container" style={{ maxWidth: 1000 }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <span className="nex-badge badge-cyan" style={{ display: "inline-block", marginBottom: 16 }}>
            🌍 {t("Global Accessibility System", "গ্লোবাল অ্যাক্সেসিবিলিটি সিস্টেম")}
          </span>
          <h1 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", marginBottom: 14 }}>
            {t("Robotics costs in ", "রোবোটিক্স খরচ ")}
            <span className="gradient-text">{t("your country", "আপনার দেশে")}</span>
          </h1>
          <p style={{ color: "var(--text-sub)", maxWidth: 540, margin: "0 auto", lineHeight: 1.8 }}>
            {t("Every price converted to your local currency. Every component listed with your local suppliers. Build where you are.", "প্রতিটি মূল্য আপনার স্থানীয় মুদ্রায় রূপান্তরিত। প্রতিটি উপাদান আপনার স্থানীয় সরবরাহকারী সহ তালিকাভুক্ত।")}
          </p>
        </div>

        {/* Country selector */}
        <div style={{ marginBottom: "2rem" }}>
          <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.68rem", color: "var(--text-muted)", marginBottom: 10, textAlign: "center" }}>
            SELECT YOUR COUNTRY / REGION
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
            {COUNTRIES.map(c => (
              <button
                key={c.id}
                onClick={() => setCountry(c.id)}
                style={{
                  padding: "8px 16px", borderRadius: 9999, fontSize: "0.82rem",
                  border: `1px solid ${country === c.id ? "var(--cyan)" : "var(--border)"}`,
                  background: country === c.id ? "rgba(0,212,255,0.1)" : "var(--bg-card)",
                  color: country === c.id ? "var(--cyan)" : "var(--text-sub)",
                  cursor: "pointer", transition: "all 150ms",
                  fontWeight: country === c.id ? 700 : 400,
                }}
              >
                {c.flag} {c.name}
              </button>
            ))}
          </div>
        </div>

        {/* Market info banner */}
        <div style={{
          padding: "14px 20px", marginBottom: "2rem",
          background: "rgba(0,212,255,0.06)", border: "1px solid rgba(0,212,255,0.2)",
          borderRadius: 14, display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap",
        }}>
          <span style={{ fontSize: "2rem" }}>{selected.flag}</span>
          <div style={{ flex: 1 }}>
            <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.75rem", color: "var(--cyan)", marginBottom: 4 }}>
              {selected.name} — {selected.currency}
            </p>
            <p style={{ fontSize: "0.82rem", color: "var(--text-sub)" }}>
              📍 {t("Local markets:", "স্থানীয় বাজার:")} {selected.marketLink}
            </p>
          </div>
          <div style={{ fontFamily: "Orbitron, monospace", fontSize: "0.78rem", color: "var(--amber)" }}>
            $1 ≈ {selected.currency === "USD" ? "1" : selected.rate.toLocaleString()} {selected.currency}
          </div>
        </div>

        {/* Component price table */}
        <h2 style={{ fontSize: "1.3rem", marginBottom: "1rem" }}>
          🛒 {t("Local Component Prices", "স্থানীয় উপাদানের মূল্য")}
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: "2.5rem" }}>
          {COMPONENTS_GLOBAL.map(comp => (
            <div key={comp.name} style={{
              display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap",
              padding: "14px 18px", background: "var(--bg-card)",
              border: "1px solid var(--border)", borderRadius: 12,
            }}>
              <div style={{ flex: 2, minWidth: 180 }}>
                <p style={{ fontWeight: 600, fontSize: "0.9rem", marginBottom: 2 }}>{comp.name}</p>
                <p style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>
                  📍 {localSource(comp)}
                </p>
              </div>
              <div style={{ flex: 1, minWidth: 120 }}>
                <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.85rem", color: "var(--emerald)", fontWeight: 700 }}>
                  {localPrice(comp)}
                </p>
                <p style={{ fontSize: "0.68rem", color: "var(--text-muted)" }}>~${comp.usdPrice} USD</p>
              </div>
            </div>
          ))}
        </div>

        {/* Free alternatives */}
        <h2 style={{ fontSize: "1.3rem", marginBottom: "1rem" }}>
          ♻️ {t("Free Alternatives — Build from Scrap", "বিনামূল্যে বিকল্প — স্ক্র্যাপ থেকে তৈরি")}
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1rem", marginBottom: "2.5rem" }}>
          {freeAlts.map(alt => (
            <div key={alt.name} style={{
              padding: "16px", background: "rgba(16,185,129,0.06)",
              border: "1px solid rgba(16,185,129,0.25)", borderRadius: 14,
              borderLeft: "3px solid var(--emerald)",
            }}>
              <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.62rem", color: "var(--emerald)", marginBottom: 6 }}>FREE ALTERNATIVE</p>
              <p style={{ fontWeight: 700, fontSize: "0.9rem", marginBottom: 4 }}>{alt.name}</p>
              <p style={{ fontSize: "0.75rem", color: "var(--cyan)", marginBottom: 6 }}>Replaces: {alt.replaces}</p>
              <p style={{ fontSize: "0.78rem", color: "var(--text-sub)", lineHeight: 1.6 }}>{alt.how}</p>
            </div>
          ))}
        </div>

        {/* Total cost calculator */}
        <div style={{
          padding: "2rem", background: "rgba(0,212,255,0.04)",
          border: "1px solid rgba(0,212,255,0.15)", borderRadius: 20, textAlign: "center",
        }}>
          <h3 style={{ fontSize: "1.3rem", marginBottom: 10 }}>
            {t("A complete starter robot in ", "একটি সম্পূর্ণ স্টার্টার রোবট ")}
            {selected.flag} {selected.name}
          </h3>
          <p style={{ color: "var(--text-sub)", marginBottom: "1.5rem", lineHeight: 1.7 }}>
            {t(
              "Line follower robot: Arduino clone + L298N + IR sensors x2 + DC motors x2 + chassis",
              "লাইন ফলোয়ার রোবট: Arduino ক্লোন + L298N + IR সেন্সর x2 + DC মোটর x2 + চ্যাসিস"
            )}
          </p>
          <div style={{ display: "inline-flex", gap: 20, flexWrap: "wrap", justifyContent: "center" }}>
            <div style={{ textAlign: "center" }}>
              <p style={{ fontFamily: "Orbitron, monospace", fontSize: "2rem", color: "var(--rose)", fontWeight: 900 }}>
                {country === "bd" ? "৳700" : country === "in" ? "₹850" : country === "us" ? "$8" : country === "uk" ? "£7" : "~$8 equiv."}
              </p>
              <p style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>Budget build</p>
            </div>
            <div style={{ fontSize: "1.5rem", color: "var(--text-muted)", display: "flex", alignItems: "center" }}>→</div>
            <div style={{ textAlign: "center" }}>
              <p style={{ fontFamily: "Orbitron, monospace", fontSize: "2rem", color: "var(--emerald)", fontWeight: 900 }}>৳0</p>
              <p style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>Scrap build</p>
            </div>
          </div>
          <p style={{ color: "var(--text-muted)", fontSize: "0.8rem", marginTop: "1rem" }}>
            {t("Use old toy car chassis + Arduino clone + scrap wiring = complete robot", "পুরনো খেলনা গাড়ির চ্যাসিস + Arduino ক্লোন + স্ক্র্যাপ ওয়্যারিং = সম্পূর্ণ রোবট")}
          </p>
        </div>
      </div>
    </div>
  );
}
