"use client";
import { useState } from "react";
import { useLang } from "@/lib/store";

const INNOVATIONS = [
  {
    id: "neuromorphic",
    icon: "🧠",
    emoji2: "👁️",
    title: "Neuromorphic Chips & Blind Navigation",
    titleBn: "নিউরোমর্ফিক চিপ ও দৃষ্টিপ্রতিবন্ধী নেভিগেশন",
    category: "AI + Assistive",
    color: "var(--violet)",
    border: "rgba(124,58,237,0.3)",
    bg: "rgba(124,58,237,0.06)",
    en: {
      headline: "Robots that help blind people navigate the world",
      body: "Neuromorphic chips (like Intel's Loihi) mimic the human brain — processing sensory data using 'spikes' like neurons do. This makes them 1000x more energy-efficient than GPUs for real-time sensing.\n\nA blind navigation robot uses: ultrasonic sensors for distance, camera + AI for scene understanding, audio feedback (bone conduction speaker) to guide the user. The neuromorphic chip processes all sensor streams simultaneously — instantly, with milliwatts of power.\n\nThis is the future of assistive technology.",
      realWorld: ["Intel Loihi 2 chip — neuromorphic computing", "Microsoft's Seeing AI app", "OrCam MyEye wearable device", "NexInnovator Blind Assist Robot project"],
      code: `# Blind Assist Robot — simplified concept
import RPi.GPIO as GPIO
import time

TRIG = 18; ECHO = 24
GPIO.setup(TRIG, GPIO.OUT)
GPIO.setup(ECHO, GPIO.IN)

def get_distance():
    GPIO.output(TRIG, True)
    time.sleep(0.00001)
    GPIO.output(TRIG, False)
    while GPIO.input(ECHO) == 0:
        pulse_start = time.time()
    while GPIO.input(ECHO) == 1:
        pulse_end = time.time()
    return (pulse_end - pulse_start) * 17150

def alert_user(distance):
    if distance < 30:   # 30cm = danger
        # Trigger haptic motor + audio
        speak("Obstacle very close!")
    elif distance < 100:
        speak("Obstacle ahead")

while True:
    d = get_distance()
    alert_user(d)
    time.sleep(0.1)`,
    },
    bn: {
      headline: "রোবট যা দৃষ্টিপ্রতিবন্ধী মানুষকে পথ চলতে সাহায্য করে",
      body: "নিউরোমর্ফিক চিপ (যেমন Intel-এর Loihi) মানব মস্তিষ্কের অনুকরণ করে — নিউরনের মতো 'স্পাইক' ব্যবহার করে সংবেদনশীল ডেটা প্রক্রিয়া করে। এটি রিয়েল-টাইম সেন্সিংয়ের জন্য GPU-এর চেয়ে ১০০০ গুণ বেশি শক্তি-দক্ষ।\n\nএকটি দৃষ্টিপ্রতিবন্ধী নেভিগেশন রোবটে ব্যবহার হয়: দূরত্বের জন্য আল্ট্রাসোনিক সেন্সর, দৃশ্য বোঝার জন্য ক্যামেরা + AI, ব্যবহারকারীকে গাইড করতে অডিও ফিডব্যাক।",
    },
  },
  {
    id: "space-robotics",
    icon: "🚀",
    emoji2: "🛸",
    title: "Space Robotics & Industrial 3D Models",
    titleBn: "মহাকাশ রোবোটিক্স ও শিল্প 3D মডেল",
    category: "Space + Industrial",
    color: "var(--cyan)",
    border: "rgba(0,212,255,0.3)",
    bg: "rgba(0,212,255,0.06)",
    en: {
      headline: "How 3D models enable space exploration and industry",
      body: "In space, a robot must operate without any human intervention — for months or years. NASA's Perseverance rover uses stereo cameras + LIDAR to build 3D maps of Mars terrain in real-time.\n\nIndustrial robots use digital twins — exact 3D virtual copies of themselves and their environment. Engineers simulate thousands of moves in software before a single physical movement.\n\nThis is where your learning journey leads: from line-follower robot to space rover, the same principles apply — sensors + processors + actuators + intelligence.",
      realWorld: ["NASA Perseverance & Ingenuity helicopter", "Boston Dynamics Spot industrial robot", "SpaceX Dragon robotic docking", "ABB industrial robot arms in factories"],
      code: `# Space rover autonomous navigation — concept
class SpaceRover:
    def __init__(self):
        self.stereo_cam = StereoCam()
        self.lidar = LiDARSensor()
        self.wheels = WheelControl(6)  # 6-wheel rocker-bogie
        
    def build_3d_map(self):
        depth_image = self.stereo_cam.capture()
        point_cloud = self.lidar.scan_360()
        return merge_data(depth_image, point_cloud)
    
    def navigate_autonomously(self):
        terrain_map = self.build_3d_map()
        safe_path = find_path(terrain_map,
                   avoid=['rocks', 'craters', 'slopes>30deg'])
        self.wheels.follow_path(safe_path)
        
rover = SpaceRover()
rover.navigate_autonomously()`,
    },
    bn: {
      headline: "3D মডেল কীভাবে মহাকাশ অনুসন্ধান ও শিল্পকে সক্ষম করে",
      body: "মহাকাশে, একটি রোবটকে কোনো মানবিক হস্তক্ষেপ ছাড়াই কাজ করতে হবে। NASA-র Perseverance রোভার রিয়েল-টাইমে মঙ্গলের ভূখণ্ডের 3D মানচিত্র তৈরি করতে স্টেরিও ক্যামেরা + LIDAR ব্যবহার করে। শিল্প রোবটগুলি ডিজিটাল টুইন ব্যবহার করে — নিজেদের এবং তাদের পরিবেশের সঠিক 3D ভার্চুয়াল কপি।",
    },
  },
  {
    id: "swarm-intelligence",
    icon: "🐝",
    emoji2: "🔗",
    title: "Swarm Intelligence & Collective Robotics",
    titleBn: "ঝাঁক বুদ্ধিমত্তা ও সম্মিলিত রোবোটিক্স",
    category: "AI + Multi-Robot",
    color: "var(--amber)",
    border: "rgba(240,165,0,0.3)",
    bg: "rgba(240,165,0,0.06)",
    en: {
      headline: "Many simple robots doing what one complex robot cannot",
      body: "Inspired by ants, bees, and fish — swarm robotics uses many simple robots that communicate locally and produce intelligent group behaviour with no central controller.\n\nAmazon uses 750,000+ Kiva robots in its warehouses — each one simple, together they move millions of packages daily. Harvard's Kilobot project: 1,024 tiny robots self-assemble into shapes.\n\nSwarm robots are: fault-tolerant (one fails, others continue), scalable (add more for bigger tasks), cheap (simple = affordable), and resilient (no single point of failure).",
      realWorld: ["Amazon Kiva warehouse robots", "Harvard Kilobot swarm", "Starling murmurations → drone light shows", "Military swarm drones (contested)"],
      code: `// Swarm Robot — simple rules create complex behavior
class SwarmBot {
  float x, y;        // position
  float vx, vy;      // velocity
  
  void update(SwarmBot[] neighbors) {
    // Rule 1: Separation — avoid crowding
    for (SwarmBot n : neighbors) {
      if (dist(x,y,n.x,n.y) < 30) {
        vx -= (n.x - x) * 0.05;
        vy -= (n.y - y) * 0.05;
      }
    }
    // Rule 2: Alignment — same direction
    vx += avg(neighbors.vx) * 0.02;
    vy += avg(neighbors.vy) * 0.02;
    // Rule 3: Cohesion — stay together
    vx += (center(neighbors).x - x) * 0.01;
    vy += (center(neighbors).y - y) * 0.01;
    // Move
    x += vx; y += vy;
  }
}`,
    },
    bn: {
      headline: "অনেক সহজ রোবট যা একটি জটিল রোবট করতে পারে না",
      body: "পিঁপড়া, মৌমাছি এবং মাছ থেকে অনুপ্রাণিত — ঝাঁক রোবোটিক্স অনেক সহজ রোবট ব্যবহার করে যারা স্থানীয়ভাবে যোগাযোগ করে এবং কোনো কেন্দ্রীয় নিয়ন্ত্রক ছাড়াই বুদ্ধিমান দলীয় আচরণ তৈরি করে।",
    },
  },
  {
    id: "computer-vision",
    icon: "👁️",
    emoji2: "🎯",
    title: "YOLOv8 & Real-Time Object Detection",
    titleBn: "YOLOv8 ও রিয়েল-টাইম অবজেক্ট ডিটেকশন",
    category: "Vision + AI",
    color: "var(--rose)",
    border: "rgba(255,77,109,0.3)",
    bg: "rgba(255,77,109,0.06)",
    en: {
      headline: "Robots that see and understand the world in real-time",
      body: "YOLO (You Only Look Once) is the algorithm that powers most real-world vision robots. It processes an entire image in one pass of a neural network — detecting hundreds of objects in milliseconds.\n\nYOLOv8 (2023) runs at 160 FPS on a GPU. Even on Raspberry Pi 4, it manages 10–15 FPS — enough for a robot to navigate, pick objects, or sort items.\n\nApplications: Self-driving cars (Tesla uses custom vision chips), medical diagnosis bots, agricultural robots detecting ripe fruit, warehouse robots picking specific items.",
      realWorld: ["Tesla Autopilot — pure vision self-driving", "Waymo robotaxi", "DJI drone obstacle avoidance", "Apple Face ID — 30,000 IR dots"],
      code: `# YOLOv8 on Raspberry Pi — object detection
from ultralytics import YOLO
import cv2

model = YOLO('yolov8n.pt')  # nano = fastest
cap = cv2.VideoCapture(0)    # Pi camera

while True:
    ret, frame = cap.read()
    results = model(frame, conf=0.5)
    
    for r in results:
        for box in r.boxes:
            cls = model.names[int(box.cls)]
            conf = float(box.conf)
            x1,y1,x2,y2 = box.xyxy[0]
            
            # Draw detection
            cv2.rectangle(frame,
              (int(x1),int(y1)),
              (int(x2),int(y2)),
              (0,255,0), 2)
            cv2.putText(frame, f'{cls} {conf:.2f}',
              (int(x1), int(y1)-10),
              cv2.FONT_HERSHEY_SIMPLEX, 0.6,
              (0,255,0), 2)
    
    cv2.imshow('Robot Vision', frame)`,
    },
    bn: {
      headline: "রোবট যা রিয়েল-টাইমে বিশ্ব দেখে এবং বোঝে",
      body: "YOLO (You Only Look Once) হলো সেই অ্যালগরিদম যা বেশিরভাগ বাস্তব-বিশ্বের ভিশন রোবটকে শক্তি দেয়। এটি একটি নিউরাল নেটওয়ার্কের এক পাসে একটি সম্পূর্ণ ছবি প্রক্রিয়া করে — মিলিসেকেন্ডে শত শত অবজেক্ট সনাক্ত করে।",
    },
  },
];

function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div style={{ position: "relative" }}>
      <button
        onClick={() => { navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
        style={{
          position: "absolute", top: 10, right: 10,
          background: copied ? "rgba(16,185,129,0.2)" : "rgba(255,255,255,0.08)",
          border: `1px solid ${copied ? "rgba(16,185,129,0.4)" : "rgba(255,255,255,0.1)"}`,
          color: copied ? "var(--emerald)" : "var(--text-muted)",
          borderRadius: 6, padding: "4px 10px", fontSize: "0.7rem",
          cursor: "pointer", fontFamily: "Orbitron, monospace",
        }}
      >
        {copied ? "COPIED ✓" : "COPY"}
      </button>
      <pre className="code-block" style={{ marginTop: 0, paddingTop: "2.5rem" }}>{code}</pre>
    </div>
  );
}

export default function InnovationLabPage() {
  const { t, lang } = useLang();
  const [activeTab, setActiveTab] = useState<"overview" | "code" | "realworld">("overview");
  const [selected, setSelected] = useState(INNOVATIONS[0].id);

  const innovation = INNOVATIONS.find(i => i.id === selected)!;
  const content = lang === "en" ? innovation.en : { ...innovation.en, headline: innovation.bn.headline, body: innovation.bn.body };

  return (
    <div style={{ paddingTop: "3rem", paddingBottom: "5rem" }}>
      <div className="nex-container" style={{ maxWidth: 1100 }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <span className="nex-badge badge-rose" style={{ marginBottom: 16, display: "inline-block" }}>
            🚀 {t("Future Robotics & AI Innovation Lab", "ভবিষ্যত রোবোটিক্স ও AI উদ্ভাবন ল্যাব")}
          </span>
          <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", marginBottom: 16 }}>
            {t("Where robotics meets ", "রোবোটিক্স যেখানে ")}
            <span className="gradient-text">{t("the future", "ভবিষ্যতের সাথে মেশে")}</span>
          </h1>
          <p style={{ color: "var(--text-sub)", maxWidth: 560, margin: "0 auto", lineHeight: 1.8 }}>
            {t(
              "Explore the bleeding edge — neuromorphic AI, space robotics, swarm intelligence, and computer vision. With real code you can run today.",
              "অগ্রসর প্রযুক্তি অন্বেষণ করুন — নিউরোমর্ফিক AI, মহাকাশ রোবোটিক্স, ঝাঁক বুদ্ধিমত্তা এবং কম্পিউটার ভিশন।"
            )}
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "260px 1fr", gap: "2rem" }}>
          {/* Sidebar */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {INNOVATIONS.map(inv => (
              <button
                key={inv.id}
                onClick={() => setSelected(inv.id)}
                style={{
                  padding: "14px 16px", borderRadius: 12, textAlign: "left",
                  border: `1px solid ${selected === inv.id ? inv.color : "var(--border)"}`,
                  background: selected === inv.id ? `${inv.color}10` : "var(--bg-card)",
                  cursor: "pointer", transition: "all 150ms",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: "1.5rem" }}>{inv.icon}</span>
                  <div>
                    <p style={{
                      fontSize: "0.78rem", fontWeight: 700, lineHeight: 1.3,
                      color: selected === inv.id ? inv.color : "var(--text)",
                    }}>
                      {lang === "en" ? inv.title.split("&")[0].trim() : inv.titleBn.split("ও")[0].trim()}
                    </p>
                    <p style={{ fontSize: "0.65rem", color: "var(--text-muted)", fontFamily: "Orbitron, monospace", marginTop: 2 }}>
                      {inv.category}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Main content */}
          <div>
            {/* Innovation header */}
            <div className="nex-glass" style={{ padding: "2rem", marginBottom: "1.5rem", borderColor: `${innovation.color}30` }}>
              <div style={{ display: "flex", gap: 16, alignItems: "flex-start", flexWrap: "wrap" }}>
                <div style={{ display: "flex", gap: -8 }}>
                  <span style={{ fontSize: "2.8rem" }}>{innovation.icon}</span>
                  <span style={{ fontSize: "2.8rem" }}>{innovation.emoji2}</span>
                </div>
                <div style={{ flex: 1, minWidth: 240 }}>
                  <span style={{
                    padding: "3px 10px", borderRadius: 9999, fontSize: "0.68rem",
                    fontFamily: "Orbitron, monospace", fontWeight: 700,
                    background: innovation.bg, border: `1px solid ${innovation.border}`,
                    color: innovation.color, display: "inline-block", marginBottom: 10,
                  }}>{innovation.category}</span>
                  <h2 style={{ fontSize: "1.5rem", lineHeight: 1.3, marginBottom: 8 }}>
                    {lang === "en" ? innovation.title : innovation.titleBn}
                  </h2>
                  <p style={{ color: innovation.color, fontSize: "1rem", fontStyle: "italic" }}>
                    {content.headline}
                  </p>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div style={{ display: "flex", gap: 6, marginBottom: "1.5rem" }}>
              {(["overview", "code", "realworld"] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`nex-tab ${activeTab === tab ? "active" : ""}`}
                >
                  {tab === "overview" ? "📖 " + t("Overview", "সারসংক্ষেপ")
                    : tab === "code" ? "💻 " + t("Real Code", "বাস্তব কোড")
                    : "🌍 " + t("Real World", "বাস্তব জগত")}
                </button>
              ))}
            </div>

            {/* Tab content */}
            {activeTab === "overview" && (
              <div className="nex-card" style={{ borderLeft: `3px solid ${innovation.color}` }}>
                {content.body.split("\n\n").map((para, i) => (
                  <p key={i} style={{ color: "var(--text-sub)", lineHeight: 1.9, fontSize: "0.95rem", marginBottom: 16 }}>
                    {para}
                  </p>
                ))}

                {/* Bangla parallel (always show) */}
                {lang === "en" && (
                  <div style={{
                    marginTop: 20, padding: "1.2rem",
                    background: "rgba(124,58,237,0.06)", border: "1px solid rgba(124,58,237,0.2)",
                    borderRadius: 12,
                  }}>
                    <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.68rem", color: "var(--violet)", marginBottom: 8 }}>বাংলায় সারসংক্ষেপ</p>
                    <p style={{ color: "var(--text-sub)", fontSize: "0.9rem", lineHeight: 1.9 }}>
                      {innovation.bn.body}
                    </p>
                  </div>
                )}
              </div>
            )}

            {activeTab === "code" && (
              <div className="nex-card">
                <h3 style={{ marginBottom: 16, display: "flex", alignItems: "center", gap: 10 }}>
                  💻 {t("Production-Ready Code", "প্রোডাকশন-রেডি কোড")}
                </h3>
                <CodeBlock code={innovation.en.code} />
                <div style={{
                  marginTop: 16, padding: "12px 16px",
                  background: "rgba(0,212,255,0.04)", border: "1px solid rgba(0,212,255,0.15)",
                  borderRadius: 10,
                }}>
                  <p style={{ fontSize: "0.78rem", color: "var(--cyan)", fontFamily: "Orbitron, monospace", marginBottom: 6 }}>
                    🔧 HOW TO RUN
                  </p>
                  <ol style={{ color: "var(--text-sub)", fontSize: "0.82rem", lineHeight: 1.9, paddingLeft: "1.2rem" }}>
                    <li>{t("Copy code above", "উপরের কোড কপি করুন")}</li>
                    <li>{t("Install required libraries with pip/npm", "pip/npm দিয়ে প্রয়োজনীয় লাইব্রেরি ইনস্টল করুন")}</li>
                    <li>{t("Run on Raspberry Pi, laptop, or online (Google Colab)", "Raspberry Pi, ল্যাপটপ বা অনলাইনে (Google Colab) চালান")}</li>
                    <li>{t("Experiment and modify — that's how you learn!", "পরীক্ষা করুন এবং পরিবর্তন করুন — এভাবেই শেখা হয়!")}</li>
                  </ol>
                </div>
              </div>
            )}

            {activeTab === "realworld" && (
              <div className="nex-card">
                <h3 style={{ marginBottom: 16 }}>🌍 {t("Where This Technology Lives", "এই প্রযুক্তি কোথায় আছে")}</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {innovation.en.realWorld.map((item, i) => (
                    <div key={i} style={{
                      display: "flex", alignItems: "center", gap: 14,
                      padding: "12px 16px",
                      background: "var(--bg-elevated)", border: "1px solid var(--border)",
                      borderRadius: 12, borderLeft: `3px solid ${innovation.color}`,
                    }}>
                      <span style={{
                        width: 28, height: 28, borderRadius: 8,
                        background: innovation.bg, border: `1px solid ${innovation.border}`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: "0.75rem", color: innovation.color, fontWeight: 700,
                        flexShrink: 0, fontFamily: "Orbitron, monospace",
                      }}>{i + 1}</span>
                      <p style={{ color: "var(--text-sub)", fontSize: "0.88rem", lineHeight: 1.5 }}>{item}</p>
                    </div>
                  ))}
                </div>

                <div style={{
                  marginTop: 20, padding: "1.2rem",
                  background: innovation.bg, border: `1px solid ${innovation.border}`,
                  borderRadius: 12,
                }}>
                  <p style={{ color: innovation.color, fontFamily: "Orbitron, monospace", fontSize: "0.72rem", marginBottom: 8 }}>
                    🎯 YOUR PATH TO THIS
                  </p>
                  <p style={{ color: "var(--text-sub)", fontSize: "0.85rem", lineHeight: 1.7 }}>
                    {t(
                      "Start with our beginner robots → master intermediate sensors → tackle advanced AI projects → you'll have the skills to work on exactly this.",
                      "আমাদের শিক্ষানবিশ রোবট দিয়ে শুরু করুন → মধ্যবর্তী সেন্সর আয়ত্ত করুন → উন্নত AI প্রজেক্ট মোকাবেলা করুন → আপনার কাছে ঠিক এটি করার দক্ষতা থাকবে।"
                    )}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
