"use client";
import { useState, useRef, useEffect, useCallback } from "react";
import { useLang, useXP } from "@/lib/store";

// ─── Component palette ────────────────────────────────────────────────────────
const PALETTE = [
  { id: "arduino",    icon: "🧠", label: "Arduino",       color: "#00d4ff", power: 0,   voltage: "5V",  desc: "Microcontroller brain — controls everything" },
  { id: "motor",      icon: "⚙️", label: "DC Motor",      color: "#7c3aed", power: -200, voltage: "6-12V", desc: "Converts electricity to rotation" },
  { id: "servo",      icon: "🔄", label: "Servo Motor",   color: "#7c3aed", power: -100, voltage: "5V",  desc: "Precise angular control 0-180°" },
  { id: "ir",         icon: "👁️", label: "IR Sensor",     color: "#10b981", power: 5,   voltage: "5V",  desc: "Detects black/white lines, objects" },
  { id: "ultrasonic", icon: "📡", label: "Ultrasonic",    color: "#10b981", power: 10,  voltage: "5V",  desc: "Measures distance 2-400cm with sound" },
  { id: "battery",    icon: "🔋", label: "9V Battery",    color: "#f0a500", power: 500, voltage: "9V",  desc: "Power source for all components" },
  { id: "l298n",      icon: "⚡", label: "L298N Driver",  color: "#ff4d6d", power: -20, voltage: "5-35V", desc: "Motor power amplifier bridge" },
  { id: "bluetooth",  icon: "📶", label: "HC-05 BT",      color: "#7c3aed", power: -50, voltage: "3.3V", desc: "Wireless control via smartphone" },
  { id: "lipo",       icon: "⚡", label: "LiPo 3.7V",     color: "#f0a500", power: 2000, voltage: "3.7V", desc: "Rechargeable lithium polymer battery" },
  { id: "led",        icon: "💡", label: "LED",            color: "#f0a500", power: -20, voltage: "2-3V", desc: "Visual indicator / headlight" },
  { id: "mpu6050",   icon: "🧭", label: "IMU MPU6050",   color: "#10b981", power: 3,   voltage: "3.3V", desc: "6-DOF gyroscope + accelerometer" },
  { id: "phone",      icon: "📱", label: "Old Phone",     color: "#00d4ff", power: 0,   voltage: "5V",  desc: "AI brain, camera, sensors — free!" },
  { id: "cardboard",  icon: "📦", label: "Cardboard",     color: "#10b981", power: 0,   voltage: "N/A", desc: "Free chassis material — surprisingly strong" },
  { id: "bottlecap",  icon: "⭕", label: "Bottle Cap",    color: "#10b981", power: 0,   voltage: "N/A", desc: "Free wheels for small robots" },
];

// Quick-build templates
const TEMPLATES = [
  {
    name: "Line Follower",
    nameBn: "লাইন ফলোয়ার",
    icon: "➡️",
    components: ["battery", "arduino", "l298n", "motor", "motor", "ir", "ir"],
    description: "Classic beginner robot — follows a black line",
    cost: "৳350–600",
    xp: 50,
  },
  {
    name: "Obstacle Avoider",
    nameBn: "বাধা পরিহার",
    icon: "🛡️",
    components: ["battery", "arduino", "l298n", "motor", "motor", "ultrasonic", "servo"],
    description: "Scans and avoids obstacles automatically",
    cost: "৳500–800",
    xp: 60,
  },
  {
    name: "Bluetooth Car",
    nameBn: "ব্লুটুথ গাড়ি",
    icon: "📱",
    components: ["battery", "arduino", "l298n", "motor", "motor", "bluetooth"],
    description: "Smartphone controlled wireless robot",
    cost: "৳450–700",
    xp: 55,
  },
  {
    name: "Zero-Budget Rover",
    nameBn: "শূন্য বাজেট রোভার",
    icon: "♻️",
    components: ["lipo", "phone", "motor", "motor", "cardboard", "bottlecap", "ir"],
    description: "Built from scraps — old phone + toy motors + cardboard",
    cost: "৳0–200",
    xp: 100,
  },
  {
    name: "Self-Balancing",
    nameBn: "স্ব-ব্যালেন্সিং",
    icon: "⚖️",
    components: ["lipo", "arduino", "l298n", "motor", "motor", "mpu6050"],
    description: "PID-controlled two-wheel balancer",
    cost: "৳900–1,500",
    xp: 150,
  },
];

interface PlacedComponent {
  id: string;
  type: string;
  x: number;
  y: number;
  connected: string[];
}

export default function NexLabPage() {
  const { t, lang } = useLang();
  const { addXP } = useXP();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [placed, setPlaced] = useState<PlacedComponent[]>([]);
  const [dragging, setDragging] = useState<string | null>(null);
  const [selected, setSelected] = useState<PlacedComponent | null>(null);
  const [mode, setMode] = useState<"build" | "simulate" | "signal">("build");
  const [simRunning, setSimRunning] = useState(false);
  const [simTime, setSimTime] = useState(0);
  const [activeTemplate, setActiveTemplate] = useState<typeof TEMPLATES[0] | null>(null);
  const [completedBuilds, setCompletedBuilds] = useState<Set<string>>(new Set());
  const animRef = useRef<number>(0);
  const tRef = useRef(0);

  // Power calculation
  const totalPower = placed.reduce((sum, p) => {
    const comp = PALETTE.find(c => c.id === p.type);
    return sum + (comp?.power || 0);
  }, 0);

  const hasBattery = placed.some(p => p.type === "battery" || p.type === "lipo");
  const hasController = placed.some(p => p.type === "arduino" || p.type === "phone");
  const canSimulate = hasBattery && hasController && placed.length >= 3;

  // Canvas draw
  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    const W = canvas.width;
    const H = canvas.height;
    tRef.current += 0.04;
    const tick = tRef.current;

    ctx.clearRect(0, 0, W, H);

    // Background
    ctx.fillStyle = "#050d1a";
    ctx.fillRect(0, 0, W, H);

    // Grid
    ctx.strokeStyle = "rgba(0,212,255,0.04)";
    ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 30) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 0; y < H; y += 30) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

    // Draw connections (wires) between components
    if (placed.length >= 2 && (mode === "simulate" || mode === "signal")) {
      for (let i = 0; i < placed.length - 1; i++) {
        const a = placed[i];
        const b = placed[i + 1];
        const compA = PALETTE.find(c => c.id === a.type);
        const compB = PALETTE.find(c => c.id === b.type);

        if (mode === "signal" && simRunning) {
          // Animated signal flow
          const progress = (tick * 0.8 + i * 0.3) % 1;
          const mx = a.x + (b.x - a.x) * progress + 35;
          const my = a.y + (b.y - a.y) * progress + 35;

          ctx.strokeStyle = compA?.color || "#00d4ff";
          ctx.lineWidth = 2;
          ctx.setLineDash([8, 6]);
          ctx.lineDashOffset = -tick * 15;
          ctx.beginPath();
          ctx.moveTo(a.x + 35, a.y + 35);
          ctx.lineTo(b.x + 35, b.y + 35);
          ctx.stroke();
          ctx.setLineDash([]);

          // Signal packet
          ctx.fillStyle = compA?.color || "#00d4ff";
          ctx.shadowColor = compA?.color || "#00d4ff";
          ctx.shadowBlur = 12;
          ctx.beginPath();
          ctx.arc(mx, my, 5, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        } else {
          ctx.strokeStyle = `${compA?.color || "#1a2d4a"}50`;
          ctx.lineWidth = 1.5;
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.moveTo(a.x + 35, a.y + 35);
          ctx.lineTo(b.x + 35, b.y + 35);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      }
    }

    // Draw placed components
    placed.forEach((comp, idx) => {
      const palette = PALETTE.find(c => c.id === comp.type)!;
      if (!palette) return;

      const isSelected = selected?.id === comp.id;
      const isAnimated = simRunning && mode !== "build";

      // Glow when selected or simulating
      if (isSelected || isAnimated) {
        ctx.shadowColor = palette.color;
        ctx.shadowBlur = isSelected ? 20 : 10 + Math.sin(tick * 3 + idx) * 5;
      }

      // Box
      ctx.fillStyle = isSelected ? `${palette.color}25` : `${palette.color}10`;
      ctx.strokeStyle = isSelected ? palette.color : `${palette.color}80`;
      ctx.lineWidth = isSelected ? 2 : 1.5;
      ctx.beginPath();
      ctx.roundRect(comp.x, comp.y, 70, 70, 10);
      ctx.fill();
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Icon
      ctx.font = "22px serif";
      ctx.textAlign = "center";
      ctx.fillStyle = "#fff";
      ctx.fillText(palette.icon, comp.x + 35, comp.y + 30);

      // Label
      ctx.font = "bold 8px 'Orbitron', monospace";
      ctx.fillStyle = palette.color;
      ctx.fillText(palette.label.substring(0, 8), comp.x + 35, comp.y + 62);

      // Power indicator bar
      if (palette.power !== 0) {
        const barW = 50;
        const filled = Math.min(1, Math.abs(palette.power) / 500);
        ctx.fillStyle = "rgba(255,255,255,0.1)";
        ctx.fillRect(comp.x + 10, comp.y + 66, barW, 3);
        ctx.fillStyle = palette.power > 0 ? "#10b981" : "#ff4d6d";
        ctx.fillRect(comp.x + 10, comp.y + 66, barW * filled, 3);
      }

      // Simulation pulse animation
      if (isAnimated) {
        const pulse = Math.abs(Math.sin(tick * 2 + idx * 0.7));
        ctx.strokeStyle = `${palette.color}${Math.round(pulse * 80).toString(16).padStart(2, "0")}`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(comp.x - 4, comp.y - 4, 78, 78, 14);
        ctx.stroke();
      }
    });

    // Status overlay
    if (simRunning) {
      ctx.fillStyle = "rgba(16,185,129,0.08)";
      ctx.fillRect(0, 0, W, H);
      ctx.font = "bold 10px 'Orbitron', monospace";
      ctx.fillStyle = "rgba(16,185,129,0.6)";
      ctx.textAlign = "left";
      ctx.fillText(`SIMULATION RUNNING — ${Math.round(simTime)}s`, 12, H - 12);
    }

    // Empty state
    if (placed.length === 0) {
      ctx.font = "14px 'Orbitron', monospace";
      ctx.fillStyle = "rgba(0,212,255,0.25)";
      ctx.textAlign = "center";
      ctx.fillText(t("← Drag components here to build", "← উপাদান টেনে এখানে আনুন"), W / 2, H / 2 - 10);
      ctx.font = "11px 'Inter', sans-serif";
      ctx.fillStyle = "rgba(255,255,255,0.15)";
      ctx.fillText(t("Or use a Quick Template below", "অথবা নিচের Quick Template ব্যবহার করুন"), W / 2, H / 2 + 16);
    }

    if (mode === "build" || !simRunning) {
      animRef.current = requestAnimationFrame(draw);
    } else {
      animRef.current = requestAnimationFrame(draw);
    }
  }, [placed, selected, mode, simRunning, simTime, t]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;
    animRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animRef.current);
  }, [draw]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (simRunning) {
      interval = setInterval(() => setSimTime(prev => prev + 0.1), 100);
    }
    return () => clearInterval(interval);
  }, [simRunning]);

  // Canvas click to select
  function handleCanvasClick(e: React.MouseEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const hit = placed.find(c => mx >= c.x && mx <= c.x + 70 && my >= c.y && my <= c.y + 70);
    setSelected(hit || null);
  }

  // Drop onto canvas
  function handleCanvasDrop(e: React.DragEvent<HTMLCanvasElement>) {
    e.preventDefault();
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    const type = e.dataTransfer.getData("component");
    if (!type) return;
    const x = Math.round((e.clientX - rect.left - 35) / 30) * 30;
    const y = Math.round((e.clientY - rect.top - 35) / 30) * 30;
    setPlaced(prev => [...prev, { id: `${type}-${Date.now()}`, type, x: Math.max(0, x), y: Math.max(0, y), connected: [] }]);
    setSimRunning(false);
  }

  // Load template
  function loadTemplate(tmpl: typeof TEMPLATES[0]) {
    setActiveTemplate(tmpl);
    setSimRunning(false);
    setSimTime(0);
    setSelected(null);
    const cols = Math.ceil(Math.sqrt(tmpl.components.length));
    const newPlaced = tmpl.components.map((type, i) => ({
      id: `${type}-${i}-${Date.now()}`,
      type,
      x: 30 + (i % cols) * 100,
      y: 30 + Math.floor(i / cols) * 100,
      connected: [],
    }));
    setPlaced(newPlaced);
  }

  function startSim() {
    if (!canSimulate) return;
    setMode("signal");
    setSimRunning(true);
    setSimTime(0);
  }

  function stopSim() {
    setSimRunning(false);
    setMode("build");
    setSimTime(0);
  }

  function completeBuild() {
    if (activeTemplate && !completedBuilds.has(activeTemplate.name)) {
      setCompletedBuilds(prev => new Set([...prev, activeTemplate.name]));
      addXP(activeTemplate.xp);
    } else if (!activeTemplate) {
      addXP(30);
    }
  }

  const selectedPalette = selected ? PALETTE.find(c => c.id === selected.type) : null;

  return (
    <div style={{ paddingTop: "3rem", paddingBottom: "5rem" }}>
      <div className="nex-container" style={{ maxWidth: 1200 }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <span className="nex-badge badge-violet" style={{ display: "inline-block", marginBottom: 14 }}>
            🧪 {t("NexLab — Universal Robotics Sandbox", "নেক্সল্যাব — ইউনিভার্সাল রোবোটিক্স স্যান্ডবক্স")}
          </span>
          <h1 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", marginBottom: 10 }}>
            {t("Drag. Drop. ", "টেনে আনুন। ফেলুন। ")}
            <span className="gradient-text">{t("Simulate.", "সিমুলেট করুন।")}</span>
          </h1>
          <p style={{ color: "var(--text-sub)", maxWidth: 500, margin: "0 auto" }}>
            {t("Build any robot virtually before spending a single taka. Simulate signal flow, check power budget, validate your design.", "একটি টাকাও খরচ করার আগে ভার্চুয়ালি রোবট তৈরি করুন।")}
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "200px 1fr 220px", gap: "1rem" }}>

          {/* Left: Component palette */}
          <div>
            <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.65rem", color: "var(--cyan)", letterSpacing: "0.1em", marginBottom: 10 }}>
              COMPONENTS
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {PALETTE.map(comp => (
                <div
                  key={comp.id}
                  draggable
                  onDragStart={e => { e.dataTransfer.setData("component", comp.id); setDragging(comp.id); }}
                  onDragEnd={() => setDragging(null)}
                  style={{
                    padding: "8px 10px", borderRadius: 10, cursor: "grab",
                    background: dragging === comp.id ? `${comp.color}20` : "var(--bg-card)",
                    border: `1px solid ${dragging === comp.id ? comp.color : "var(--border)"}`,
                    display: "flex", alignItems: "center", gap: 8,
                    transition: "all 100ms", userSelect: "none",
                  }}
                >
                  <span style={{ fontSize: "1.1rem", flexShrink: 0 }}>{comp.icon}</span>
                  <div style={{ minWidth: 0 }}>
                    <p style={{ fontSize: "0.72rem", fontWeight: 700, color: comp.color, lineHeight: 1.2 }}>{comp.label}</p>
                    <p style={{ fontSize: "0.6rem", color: "var(--text-muted)", lineHeight: 1.3 }}>{comp.voltage}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Center: Canvas */}
          <div>
            {/* Toolbar */}
            <div style={{ display: "flex", gap: 8, marginBottom: 8, alignItems: "center", flexWrap: "wrap" }}>
              {(["build", "simulate", "signal"] as const).map(m => (
                <button
                  key={m}
                  onClick={() => { setMode(m); if (m !== "signal") setSimRunning(false); }}
                  style={{
                    padding: "6px 14px", borderRadius: 9999,
                    border: `1px solid ${mode === m ? "var(--cyan)" : "var(--border)"}`,
                    background: mode === m ? "rgba(0,212,255,0.12)" : "transparent",
                    color: mode === m ? "var(--cyan)" : "var(--text-muted)",
                    cursor: "pointer", fontSize: "0.72rem", fontFamily: "Orbitron, monospace",
                  }}
                >
                  {m === "build" ? "🔧 Build" : m === "simulate" ? "▶ Simulate" : "⚡ Signal"}
                </button>
              ))}
              <div style={{ flex: 1 }} />
              <button
                onClick={() => { setPlaced([]); setSelected(null); setSimRunning(false); setActiveTemplate(null); }}
                style={{ padding: "6px 12px", borderRadius: 9999, border: "1px solid var(--border)", background: "transparent", color: "var(--text-muted)", cursor: "pointer", fontSize: "0.7rem" }}
              >
                🗑️ Clear
              </button>
              {canSimulate && !simRunning && (
                <button onClick={startSim} style={{ padding: "6px 16px", borderRadius: 9999, background: "linear-gradient(135deg, var(--emerald), var(--cyan))", border: "none", color: "#fff", cursor: "pointer", fontSize: "0.72rem", fontFamily: "Orbitron, monospace", fontWeight: 700 }}>
                  ▶ RUN
                </button>
              )}
              {simRunning && (
                <button onClick={stopSim} style={{ padding: "6px 16px", borderRadius: 9999, background: "rgba(255,77,109,0.15)", border: "1px solid rgba(255,77,109,0.4)", color: "var(--rose)", cursor: "pointer", fontSize: "0.72rem", fontFamily: "Orbitron, monospace" }}>
                  ⏹ STOP
                </button>
              )}
            </div>

            {/* Canvas */}
            <div style={{
              position: "relative", borderRadius: 16, overflow: "hidden",
              border: `1px solid ${simRunning ? "rgba(16,185,129,0.4)" : "var(--border)"}`,
              boxShadow: simRunning ? "0 0 30px rgba(16,185,129,0.15)" : "none",
              transition: "box-shadow 0.5s",
            }}>
              <canvas
                ref={canvasRef}
                onClick={handleCanvasClick}
                onDrop={handleCanvasDrop}
                onDragOver={e => e.preventDefault()}
                style={{ width: "100%", height: 400, display: "block", cursor: "crosshair" }}
              />
              {simRunning && (
                <div style={{
                  position: "absolute", top: 10, right: 10,
                  background: "rgba(16,185,129,0.15)", border: "1px solid rgba(16,185,129,0.3)",
                  borderRadius: 8, padding: "5px 12px",
                }}>
                  <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.65rem", color: "var(--emerald)" }}>
                    🟢 LIVE — {simTime.toFixed(1)}s
                  </p>
                </div>
              )}
            </div>

            {/* Power budget */}
            <div style={{ marginTop: 10, display: "flex", gap: 10, flexWrap: "wrap" }}>
              <div style={{ flex: 1, padding: "8px 14px", background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 10, display: "flex", gap: 10, alignItems: "center" }}>
                <span style={{ fontSize: "0.72rem", color: "var(--text-muted)", fontFamily: "Orbitron, monospace" }}>POWER BUDGET</span>
                <div style={{ flex: 1, height: 6, background: "var(--border)", borderRadius: 9999, overflow: "hidden" }}>
                  <div style={{ width: `${Math.min(100, (Math.max(0, totalPower) / 2000) * 100)}%`, height: "100%", background: totalPower >= 0 ? "var(--emerald)" : "var(--rose)", borderRadius: 9999 }} />
                </div>
                <span style={{ fontSize: "0.72rem", fontFamily: "Orbitron, monospace", color: totalPower >= 0 ? "var(--emerald)" : "var(--rose)" }}>
                  {totalPower >= 0 ? "+" : ""}{totalPower}mA
                </span>
              </div>
              <div style={{ padding: "8px 14px", background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 10 }}>
                <span style={{ fontSize: "0.72rem", color: "var(--text-muted)", fontFamily: "Orbitron, monospace" }}>COMPONENTS: </span>
                <span style={{ fontSize: "0.72rem", color: "var(--cyan)", fontFamily: "Orbitron, monospace" }}>{placed.length}</span>
              </div>
              {canSimulate && (
                <button onClick={completeBuild} style={{ padding: "8px 14px", borderRadius: 10, background: "rgba(240,165,0,0.12)", border: "1px solid rgba(240,165,0,0.3)", color: "var(--amber)", cursor: "pointer", fontSize: "0.72rem", fontFamily: "Orbitron, monospace" }}>
                  ✓ CLAIM XP
                </button>
              )}
            </div>

            {/* Quick templates */}
            <div style={{ marginTop: 14 }}>
              <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.65rem", color: "var(--text-muted)", marginBottom: 8 }}>QUICK TEMPLATES</p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {TEMPLATES.map(tmpl => (
                  <button
                    key={tmpl.name}
                    onClick={() => loadTemplate(tmpl)}
                    style={{
                      padding: "7px 14px", borderRadius: 9999, fontSize: "0.72rem",
                      border: `1px solid ${activeTemplate?.name === tmpl.name ? "var(--cyan)" : "var(--border)"}`,
                      background: activeTemplate?.name === tmpl.name ? "rgba(0,212,255,0.1)" : "transparent",
                      color: activeTemplate?.name === tmpl.name ? "var(--cyan)" : "var(--text-muted)",
                      cursor: "pointer",
                    }}
                  >
                    {tmpl.icon} {lang === "en" ? tmpl.name : tmpl.nameBn}
                    {completedBuilds.has(tmpl.name) && <span style={{ marginLeft: 4, color: "var(--emerald)" }}>✓</span>}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Info panel */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {/* Selected component detail */}
            {selectedPalette ? (
              <div className="nex-card" style={{ borderLeft: `3px solid ${selectedPalette.color}` }}>
                <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.62rem", color: selectedPalette.color, marginBottom: 6 }}>SELECTED</p>
                <p style={{ fontSize: "1rem", fontWeight: 700, marginBottom: 6 }}>{selectedPalette.label}</p>
                <p style={{ fontSize: "0.78rem", color: "var(--text-sub)", lineHeight: 1.6, marginBottom: 10 }}>{selectedPalette.desc}</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                  {[
                    { k: "Voltage", v: selectedPalette.voltage },
                    { k: "Current", v: `${Math.abs(selectedPalette.power)}mA` },
                    { k: "Type", v: selectedPalette.power > 0 ? "Power Source" : selectedPalette.power === 0 ? "Passive" : "Consumer" },
                  ].map(row => (
                    <div key={row.k} style={{ display: "flex", justifyContent: "space-between", padding: "5px 0", borderBottom: "1px solid var(--border-sub)" }}>
                      <span style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>{row.k}</span>
                      <span style={{ fontSize: "0.72rem", color: selectedPalette.color, fontFamily: "Orbitron, monospace" }}>{row.v}</span>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => { setPlaced(prev => prev.filter(c => c.id !== selected!.id)); setSelected(null); }}
                  style={{ marginTop: 10, width: "100%", padding: "6px", borderRadius: 8, background: "rgba(255,77,109,0.1)", border: "1px solid rgba(255,77,109,0.2)", color: "var(--rose)", cursor: "pointer", fontSize: "0.7rem" }}
                >
                  🗑️ Remove
                </button>
              </div>
            ) : (
              <div style={{ padding: "1.5rem", background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, textAlign: "center" }}>
                <p style={{ fontSize: "1.8rem", marginBottom: 8 }}>🖱️</p>
                <p style={{ color: "var(--text-muted)", fontSize: "0.78rem", lineHeight: 1.6 }}>
                  {t("Drag components from left panel onto the canvas, then click to select.", "বাম প্যানেল থেকে উপাদান ক্যানভাসে টেনে আনুন, তারপর সিলেক্ট করতে ক্লিক করুন।")}
                </p>
              </div>
            )}

            {/* Build validation */}
            <div className="nex-card">
              <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.62rem", color: "var(--text-muted)", marginBottom: 10 }}>BUILD CHECK</p>
              {[
                { label: t("Power source", "পাওয়ার সোর্স"), ok: hasBattery },
                { label: t("Controller", "কন্ট্রোলার"), ok: hasController },
                { label: t("3+ components", "৩+ উপাদান"), ok: placed.length >= 3 },
                { label: t("Balanced power", "সুষম পাওয়ার"), ok: totalPower >= 0 },
              ].map(check => (
                <div key={check.label} style={{ display: "flex", justifyContent: "space-between", padding: "5px 0", borderBottom: "1px solid var(--border-sub)" }}>
                  <span style={{ fontSize: "0.72rem", color: "var(--text-sub)" }}>{check.label}</span>
                  <span style={{ fontSize: "0.72rem", color: check.ok ? "var(--emerald)" : "var(--rose)" }}>
                    {check.ok ? "✓" : "✗"}
                  </span>
                </div>
              ))}
              <p style={{
                marginTop: 10, fontSize: "0.72rem", fontFamily: "Orbitron, monospace",
                color: canSimulate ? "var(--emerald)" : "var(--text-muted)",
                textAlign: "center",
              }}>
                {canSimulate ? "✅ READY TO SIMULATE" : "⚠️ ADD MORE COMPONENTS"}
              </p>
            </div>

            {/* Active template info */}
            {activeTemplate && (
              <div style={{ padding: "12px", background: `rgba(0,212,255,0.06)`, border: "1px solid rgba(0,212,255,0.2)", borderRadius: 12 }}>
                <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.6rem", color: "var(--cyan)", marginBottom: 6 }}>TEMPLATE LOADED</p>
                <p style={{ fontSize: "0.85rem", fontWeight: 700, marginBottom: 4 }}>{lang === "en" ? activeTemplate.name : activeTemplate.nameBn}</p>
                <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginBottom: 6 }}>{activeTemplate.description}</p>
                <p style={{ fontSize: "0.68rem", color: "var(--emerald)", fontFamily: "Orbitron, monospace" }}>💰 {activeTemplate.cost} · ⚡ +{activeTemplate.xp} XP</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
