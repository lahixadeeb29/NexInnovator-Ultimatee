# 🤖 NexInnovator v5 — Universal Robotics Operating System

> **"The world's most accessible, immersive, intelligent, and financially inclusive robotics ecosystem."**

**Founded by:**
- 🥉 **Abdur Rahman Lahi** — Bronze + Panel's Choice, WYSII Bangkok 2026 (World Youth STEM Innovation)
- 👑 **Kazi Mahir Adeeb** — Gold, Queen's Commonwealth Essay 2025 · Scholar's Laureate · Lumiere Distinction

---

## 🚀 Run in 3 commands

```bash
npm install
cp .env.example .env.local   # add ANTHROPIC_API_KEY=sk-ant-...
npm run dev                  # open http://localhost:3000
```

## 🌐 Deploy to Vercel

```bash
git init && git add . && git commit -m "🤖 NexInnovator v5"
git remote add origin https://github.com/YOUR_USERNAME/nexinnovator.git
git push -u origin main
# → vercel.com → Import → Add ANTHROPIC_API_KEY → Deploy ✅
```

---

## ✨ 22+ Page Feature Map

| Page | URL | What it does |
|------|-----|-------------|
| 🏠 Homepage | `/` | Animated hero, v5 features, stats, news |
| 📚 Learning Hub | `/learning-hub` | 17+ robots with search & filter |
| 🤖 Robot Detail | `/learning-hub/[id]` | Code · বাংলা guide · Viva Q&A · XP |
| 🧠 NexBot AI | `/ai-assistant` | Claude-powered EN+বাংলা tutor |
| ♻️ **Device Reuse Lab** | `/device-lab` | **Turn old phones/printers into robots** |
| 🤖 **Scrap AI Builder** | `/scrap-ai` | **AI recommends robots from your junk** |
| 🧪 **NexLab Sandbox** | `/nexlab` | **Drag-drop circuit simulator** |
| 🌍 **Global Prices** | `/global-access` | **10 countries, local currencies** |
| 🔬 3D Robot Lab | `/robot-lab` | Interactive animated diagrams, 4 modes |
| 📚 Books Library | `/books` | 10 textbooks + 5 real PDFs included |
| 🛠️ Tool Ecosystem | `/tools` | 14 tools, BDT/USD toggle |
| 🔧 Build from Scrap | `/build-from-scrap` | Step-by-step zero-budget guide |
| 💡 Projects | `/projects` | 36 ideas + EN/বাংলা glossary |
| 🚀 Innovation Lab | `/innovation-lab` | YOLOv8, SLAM, Swarm, Neuromorphic |
| 📊 Dashboard | `/dashboard` | XP, levels, achievements |
| 🏆 Certifications | `/certifications` | 3-level quiz system |
| 🌟 Founders | `/founders` | Cinematic story + real photos |
| 🌍 Why It Matters | `/why-it-matters` | Impact & mission |
| 🎓 Sign Up | `/signup` | Account creation ready |
| ℹ️ About | `/about` | Mission, values, timeline |

**🧠 NEURALX Widget** — floating sidebar on every page previewing `adeeb13.github.io/SEM-CBA`

---

## 📁 Structure

```
nexinnovator-ultimate/
├── app/
│   ├── page.tsx               # v5 Homepage with animated robot
│   ├── layout.tsx             # Root layout + NeuralX widget
│   ├── site-shell.tsx         # Full nav (14-item dropdown) + footer
│   ├── globals.css            # Complete design system
│   ├── neuralx-widget.tsx     # Floating NEURALX sidebar
│   ├── device-lab/            # ♻️ Device Reuse Lab (NEW)
│   ├── scrap-ai/              # 🤖 AI Scrap Recommendation (NEW)
│   ├── nexlab/                # 🧪 Circuit Simulator (NEW)
│   ├── global-access/         # 🌍 Country price system (NEW)
│   ├── robot-lab/             # 🔬 4-mode animated diagrams
│   ├── innovation-lab/        # 🚀 Future tech
│   ├── learning-hub/          # 📚 17+ robot manuals
│   ├── ai-assistant/          # NexBot AI chat
│   ├── books/                 # 10 textbooks
│   ├── tools/                 # Tool ecosystem
│   ├── build-from-scrap/      # Zero-budget guide
│   ├── founders/              # Cinematic founders
│   ├── why-it-matters/        # Impact page
│   ├── signup/                # Account creation
│   ├── dashboard/             # XP + achievements
│   ├── certifications/        # Quiz system
│   ├── projects/              # 36 project ideas
│   └── api/chat/              # Claude AI API route
├── lib/
│   ├── platform-data.ts       # All data (robots, books, tools, etc)
│   └── store.ts               # Zustand XP + language (localStorage)
├── public/
│   ├── founders/              # 9 founder photos (real JPEGs)
│   ├── books/                 # 5 real robotics PDFs
│   └── press/                 # News coverage
├── DEPLOY_GUIDE.html          # Complete deployment guide
└── .env.example
```

---

## 🔑 Environment Variables

```env
ANTHROPIC_API_KEY=sk-ant-your-key-here
```

Get key free: https://console.anthropic.com ($5 free credit)

---

## 🏗️ Tech Stack

| Layer | Tech |
|-------|------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v3 + CSS custom vars |
| State | Zustand v4 (persisted XP + lang) |
| AI | Anthropic Claude 3.5 Haiku |
| 3D/Canvas | Native Canvas 2D API (no heavy deps) |
| Fonts | Orbitron + Inter + JetBrains Mono |
| Deploy | Vercel (free tier) |

---

## 📄 License

MIT License — Free for everyone, forever.

*Built in Bangladesh. Proven on the world stage. For every student on Earth.*
