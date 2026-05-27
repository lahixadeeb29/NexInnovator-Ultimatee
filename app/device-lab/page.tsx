"use client";
import { useState } from "react";
import { useLang, useXP } from "@/lib/store";

// ─── Device database ───────────────────────────────────────────────────────
const DEVICES = [
  {
    id: "old-phone",
    icon: "📱",
    name: "Old Android Phone",
    nameBn: "পুরনো অ্যান্ড্রয়েড ফোন",
    availability: "Very common",
    availabilityBn: "অত্যন্ত সাধারণ",
    difficulty: "beginner",
    color: "#00d4ff",
    extractable: [
      { id: "camera", icon: "📷", part: "Camera Module (8-48MP)", partBn: "ক্যামেরা মডিউল", what: "High resolution camera sensor with autofocus", whatBn: "অটোফোকাস সহ উচ্চ রেজোলিউশন ক্যামেরা সেন্সর", extract: "Open back cover → locate camera ribbon cable → gently detach connector", extractBn: "পিছনের কভার খুলুন → ক্যামেরা রিবন কেবল খুঁজুন → সংযোগকারী আলতো করে বিচ্ছিন্ন করুন", projects: ["Face tracking robot", "Object detection AI", "Surveillance bot", "Gesture control"], difficulty: "intermediate", safety: "No high voltage. Handle gently — ribbon cables tear easily.", safetyBn: "কোনো উচ্চ ভোল্টেজ নেই। সাবধানে হ্যান্ডেল করুন।", wiring: "Connect via CSI interface to Raspberry Pi, or use phone camera directly via Termux+OpenCV" },
      { id: "gyroscope", icon: "🧭", part: "Gyroscope + Accelerometer (6-DOF IMU)", partBn: "জাইরোস্কোপ + এক্সেলেরোমিটার", what: "Measures orientation, tilt, and movement in 3D space at 1000Hz", whatBn: "1000Hz-এ 3D স্থানে অভিমুখ, কাত এবং গতি পরিমাপ করে", extract: "Use the entire phone as sensor via app (no extraction needed — most efficient)", extractBn: "অ্যাপের মাধ্যমে পুরো ফোনকে সেন্সর হিসেবে ব্যবহার করুন", projects: ["Self-balancing robot", "Drone stabilizer", "VR controller", "Earthquake detector"], difficulty: "beginner", safety: "No extraction needed — use phone in-situ.", safetyBn: "কোনো নিষ্কাশনের দরকার নেই।", wiring: "Use Android sensor apps → send data via WiFi/USB to Arduino or Raspberry Pi" },
      { id: "battery", icon: "🔋", part: "Li-Po Battery (3.7V, 2000-5000mAh)", partBn: "লি-পো ব্যাটারি", what: "Rechargeable lithium polymer battery — same as used in professional robots", whatBn: "রিচার্জযোগ্য লিথিয়াম পলিমার ব্যাটারি — পেশাদার রোবটে ব্যবহৃত একই", extract: "Remove back cover → locate battery → carefully pry up with plastic tool (NEVER metal)", extractBn: "পিছনের কভার সরান → ব্যাটারি খুঁজুন → প্লাস্টিক টুল দিয়ে সাবধানে তুলুন (কখনো ধাতু নয়)", projects: ["Portable robot power", "Wireless sensor node", "Mini drone power"], difficulty: "beginner", safety: "⚠️ CRITICAL: Never puncture, bend, or short-circuit. Puffed batteries = DANGER. Check voltage before use (should be 3.0-4.2V).", safetyBn: "⚠️ গুরুত্বপূর্ণ: কখনো ছিদ্র করবেন না, বাঁকাবেন না বা শর্ট সার্কিট করবেন না।", wiring: "Use original charging circuit + boost converter for 5V Arduino power" },
      { id: "speaker", icon: "🔊", part: "Speaker (1-2W)", partBn: "স্পিকার", what: "Small but capable speaker for audio feedback in robots", whatBn: "রোবটে অডিও ফিডব্যাকের জন্য ছোট কিন্তু কার্যক্ষম স্পিকার", extract: "Open phone → desolder speaker from PCB using soldering iron", extractBn: "ফোন খুলুন → সোল্ডারিং আয়রন ব্যবহার করে PCB থেকে স্পিকার ডিসোল্ডার করুন", projects: ["Voice robot", "Alert system", "Blind assist audio", "Robot announcer"], difficulty: "beginner", safety: "Low voltage component. Safe to handle.", safetyBn: "কম ভোল্টেজ উপাদান। হ্যান্ডেল করা নিরাপদ।", wiring: "Connect to Arduino via PAM8403 amplifier module (৳80)" },
      { id: "microphone", icon: "🎤", part: "MEMS Microphone", partBn: "MEMS মাইক্রোফোন", what: "Tiny high-quality digital microphone for voice commands", whatBn: "ভয়েস কমান্ডের জন্য ক্ষুদ্র উচ্চমানের ডিজিটাল মাইক্রোফোন", extract: "Locate mic hole on phone → use entire phone as mic input via Termux or app", extractBn: "ফোনে মাইক ছিদ্র খুঁজুন → Termux বা অ্যাপের মাধ্যমে সম্পূর্ণ ফোন ব্যবহার করুন", projects: ["Voice controlled robot", "Sound detection alarm", "Clap switch", "Speech AI robot"], difficulty: "beginner", safety: "No safety concerns.", safetyBn: "কোনো নিরাপত্তা উদ্বেগ নেই।", wiring: "Use Android app to stream audio → process on laptop/Raspberry Pi" },
      { id: "processor", icon: "🧠", part: "ARM Processor (Quad-core 1.4-3GHz)", partBn: "ARM প্রসেসর", what: "More powerful than Raspberry Pi 3 — perfect for AI inference and computer vision", whatBn: "Raspberry Pi 3-এর চেয়ে বেশি শক্তিশালী — AI অনুমান এবং কম্পিউটার ভিশনের জন্য নিখুঁত", extract: "Do NOT extract — use the entire phone as AI processing unit via Termux", extractBn: "নিষ্কাশন করবেন না — Termux-এর মাধ্যমে সম্পূর্ণ ফোনকে AI প্রসেসিং ইউনিট হিসেবে ব্যবহার করুন", projects: ["On-device AI vision", "ROS2 node", "Neural network inference", "Edge AI robot"], difficulty: "advanced", safety: "Keep phone properly cooled during heavy computation.", safetyBn: "ভারী গণনার সময় ফোন ঠান্ডা রাখুন।", wiring: "Termux: install python3, pip, ultralytics → run YOLOv8 directly on phone" },
    ],
    quickStart: "Install Termux → pkg install python → pip install ultralytics → python detect.py — your phone is now an AI robot brain.",
    quickStartBn: "Termux ইনস্টল করুন → pkg install python → pip install ultralytics → python detect.py — আপনার ফোন এখন AI রোবট মস্তিষ্ক।",
    xp: 50,
  },
  {
    id: "old-laptop",
    icon: "💻",
    name: "Old Laptop (5+ years)",
    nameBn: "পুরনো ল্যাপটপ (৫+ বছর)",
    availability: "Common",
    availabilityBn: "সাধারণ",
    difficulty: "beginner",
    color: "#7c3aed",
    extractable: [
      { id: "cpu", icon: "⚡", part: "x86/x64 CPU (Dual/Quad core)", partBn: "x86/x64 CPU", what: "Full PC processor — outperforms Raspberry Pi 4 significantly", whatBn: "সম্পূর্ণ PC প্রসেসর — Raspberry Pi 4-কে উল্লেখযোগ্যভাবে ছাড়িয়ে যায়", extract: "Install Ubuntu 22.04 LTS — use entire laptop as robotics workstation", extractBn: "Ubuntu 22.04 LTS ইনস্টল করুন — সম্পূর্ণ ল্যাপটপকে রোবোটিক্স ওয়ার্কস্টেশন হিসেবে ব্যবহার করুন", projects: ["Full ROS2 navigation", "SLAM mapping", "AI training", "Multi-robot coordination"], difficulty: "beginner", safety: "Ensure good ventilation. Old thermal paste may need replacement.", safetyBn: "ভালো বায়ুচলাচল নিশ্চিত করুন।", wiring: "USB to Arduino for hardware control + WiFi for wireless robot connection" },
      { id: "webcam", icon: "📷", part: "Built-in Webcam (720p-1080p)", partBn: "বিল্ট-ইন ওয়েবক্যাম", what: "USB webcam usable with OpenCV for computer vision", whatBn: "কম্পিউটার ভিশনের জন্য OpenCV-এর সাথে ব্যবহারযোগ্য USB ওয়েবক্যাম", extract: "Use in-place via OpenCV — or unscrew bezel to extract USB webcam module", extractBn: "OpenCV-এর মাধ্যমে ব্যবহার করুন — অথবা USB ওয়েবক্যাম মডিউল বের করতে বেজেল খুলুন", projects: ["Face detection", "Object tracking", "Line follower vision", "Intruder alert"], difficulty: "beginner", safety: "No safety concerns.", safetyBn: "কোনো নিরাপত্তা উদ্বেগ নেই।", wiring: "OpenCV: cap = cv2.VideoCapture(0) — works immediately" },
      { id: "hdd", icon: "💾", part: "HDD DC Motor (12V)", partBn: "HDD DC মোটর", what: "Brushless spindle motor — useful for experiments and small propellers", whatBn: "ব্রাশলেস স্পিন্ডল মোটর — পরীক্ষা-নিরীক্ষা এবং ছোট প্রপেলারের জন্য দরকারী", extract: "Open HDD (Torx screws) → locate spindle motor → desolder 3 wire connections", extractBn: "HDD খুলুন (Torx স্ক্রু) → স্পিন্ডল মোটর খুঁজুন → 3টি তার সংযোগ ডিসোল্ডার করুন", projects: ["Magnetic gripper", "Small fan", "Wind turbine experiment", "BLDC motor study"], difficulty: "advanced", safety: "⚠️ Internal platters are sharp. Handle with gloves. Strong magnets inside.", safetyBn: "⚠️ ভেতরের প্লেটারগুলো তীক্ষ্ণ। গ্লাভস পরুন।", wiring: "BLDC motor requires ESC controller — or use as permanent magnet study" },
      { id: "keyboard", icon: "⌨️", part: "Keyboard Matrix (Switch array)", partBn: "কীবোর্ড ম্যাট্রিক্স", what: "Button matrix — 100+ switches perfect for robot control panels", whatBn: "বাটন ম্যাট্রিক্স — রোবট কন্ট্রোল প্যানেলের জন্য ১০০+ সুইচ", extract: "Remove keyboard → trace ribbon cable → connect to Arduino via matrix scanning", extractBn: "কীবোর্ড সরান → রিবন কেবল ট্রেস করুন → ম্যাট্রিক্স স্ক্যানিংয়ের মাধ্যমে Arduino-এর সাথে সংযুক্ত করুন", projects: ["Custom robot controller", "Multi-function control panel", "Accessible input device"], difficulty: "intermediate", safety: "Low voltage. No safety concerns.", safetyBn: "কম ভোল্টেজ। কোনো নিরাপত্তা উদ্বেগ নেই।", wiring: "Keypad.h library for Arduino matrix scanning" },
    ],
    quickStart: "Boot Ubuntu → sudo apt install ros-humble-desktop → connect Arduino via USB → full ROS2 robotics in 20 minutes.",
    quickStartBn: "Ubuntu বুট করুন → sudo apt install ros-humble-desktop → USB দিয়ে Arduino সংযুক্ত করুন → ২০ মিনিটে সম্পূর্ণ ROS2 রোবোটিক্স।",
    xp: 60,
  },
  {
    id: "old-printer",
    icon: "🖨️",
    name: "Old Inkjet/Laser Printer",
    nameBn: "পুরনো ইংকজেট/লেজার প্রিন্টার",
    availability: "Common",
    availabilityBn: "সাধারণ",
    difficulty: "intermediate",
    color: "#10b981",
    extractable: [
      { id: "stepper", icon: "⚙️", part: "Stepper Motors (2-3 units)", partBn: "স্টেপার মোটর", what: "Precision stepper motors — same as used in professional CNC machines and 3D printers", whatBn: "নির্ভুল স্টেপার মোটর — পেশাদার CNC মেশিন এবং 3D প্রিন্টারে ব্যবহৃত একই", extract: "Open printer case → locate black cylinder motors → unscrew mounts → cut wires 10cm from motor", extractBn: "প্রিন্টার কেস খুলুন → কালো সিলিন্ডার মোটর খুঁজুন → মাউন্ট খুলুন → মোটর থেকে ১০সেমি তার কাটুন", projects: ["DIY CNC plotter", "Homemade 3D printer", "Robot arm", "Precision positioning system"], difficulty: "intermediate", safety: "Unplug before opening. Capacitors may hold charge — discharge by shorting briefly.", safetyBn: "খোলার আগে আনপ্লাগ করুন। ক্যাপাসিটরে চার্জ থাকতে পারে।", wiring: "A4988 stepper driver (৳150) + Arduino → CNC Shield available for ৳400" },
      { id: "linear-rail", icon: "📏", part: "Linear Rails + Belt Drive", partBn: "লিনিয়ার রেইল + বেল্ট ড্রাইভ", what: "Precision linear motion system — the mechanical heart of CNC machines", whatBn: "নির্ভুল লিনিয়ার মোশন সিস্টেম — CNC মেশিনের যান্ত্রিক হৃদয়", extract: "Remove printer carriage assembly → extract full rail system with motor attached", extractBn: "প্রিন্টার ক্যারেজ অ্যাসেম্বলি সরান → মোটর সহ সম্পূর্ণ রেইল সিস্টেম বের করুন", projects: ["XY plotter", "Drawing robot", "PCB drilling machine", "Laser engraver base"], difficulty: "intermediate", safety: "Check for sharp metal edges. File down if needed.", safetyBn: "তীক্ষ্ণ ধাতব প্রান্ত পরীক্ষা করুন।", wiring: "Bolt rails to plywood/acrylic base → connect steppers to CNC shield" },
      { id: "dc-motors", icon: "🔄", part: "Paper Feed DC Motors (2-4 units)", partBn: "পেপার ফিড DC মোটর", what: "Small but torquey DC motors with built-in gear reduction", whatBn: "বিল্ট-ইন গিয়ার রিডাকশন সহ ছোট কিন্তু শক্তিশালী DC মোটর", extract: "Locate paper roller motors → cut 15cm wires → extract with gear assembly intact", extractBn: "পেপার রোলার মোটর খুঁজুন → ১৫সেমি তার কাটুন → গিয়ার অ্যাসেম্বলি অক্ষত রেখে বের করুন", projects: ["Line follower wheels", "Small rover", "Automatic door", "Conveyor belt"], difficulty: "beginner", safety: "No safety concerns after unplugging.", safetyBn: "আনপ্লাগের পরে কোনো নিরাপত্তা উদ্বেগ নেই।", wiring: "L298N motor driver → Arduino PWM control" },
    ],
    quickStart: "One old printer = full CNC plotter. Steppers + rails + Arduino CNC Shield + GRBL firmware = drawing robot for ৳500 in extra parts.",
    quickStartBn: "একটি পুরনো প্রিন্টার = সম্পূর্ণ CNC প্লটার। স্টেপার + রেইল + Arduino CNC Shield + GRBL ফার্মওয়্যার = ৫০০ টাকায় ড্রয়িং রোবট।",
    xp: 75,
  },
  {
    id: "old-toy",
    icon: "🚗",
    name: "RC Toy Car / Robot Toy",
    nameBn: "RC খেলনা গাড়ি / রোবট খেলনা",
    availability: "Very common",
    availabilityBn: "অত্যন্ত সাধারণ",
    difficulty: "beginner",
    color: "#f0a500",
    extractable: [
      { id: "dc-wheels", icon: "🔘", part: "DC Geared Motors + Wheels (complete)", partBn: "DC গিয়ার্ড মোটর + চাকা", what: "Ready-to-use motor+wheel assemblies — the hardest part of building a wheeled robot, already done", whatBn: "রেডি-টু-ইউজ মোটর+চাকা অ্যাসেম্বলি — চাকাওয়ালা রোবট তৈরির সবচেয়ে কঠিন অংশ, ইতিমধ্যে সম্পন্ন", extract: "Open toy → locate motor-wheel assemblies → cut wires 20cm from motors → keep chassis if usable", extractBn: "খেলনা খুলুন → মোটর-চাকা অ্যাসেম্বলি খুঁজুন → মোটর থেকে ২০সেমি তার কাটুন", projects: ["Line follower", "Obstacle avoider", "Bluetooth car", "ANY wheeled robot"], difficulty: "beginner", safety: "Small batteries may be inside — dispose properly.", safetyBn: "ভেতরে ছোট ব্যাটারি থাকতে পারে — সঠিকভাবে নিষ্পত্তি করুন।", wiring: "Connect directly to L298N → Arduino. No modification needed." },
      { id: "rf-receiver", icon: "📡", part: "RF/IR Remote Control System", partBn: "RF/IR রিমোট কন্ট্রোল সিস্টেম", what: "Pre-built wireless control system — free wireless communication for your robot", whatBn: "প্রি-বিল্ট ওয়্যারলেস কন্ট্রোল সিস্টেম", extract: "Extract PCB with RF/IR receiver → identify motor control outputs → bridge to new motors", extractBn: "RF/IR রিসিভার সহ PCB বের করুন → মোটর কন্ট্রোল আউটপুট সনাক্ত করুন", projects: ["Wireless robot", "Remote sensor", "Custom RC vehicle"], difficulty: "advanced", safety: "No safety concerns.", safetyBn: "কোনো নিরাপত্তা উদ্বেগ নেই।", wiring: "Use IR library to decode signals → trigger Arduino actions" },
    ],
    quickStart: "RC car chassis + Arduino + HC-05 Bluetooth = professional-grade robot for ৳300 in extra parts. The hardest part (chassis+wheels) is FREE.",
    quickStartBn: "RC গাড়ির চ্যাসিস + Arduino + HC-05 ব্লুটুথ = ৩০০ টাকায় পেশাদার মানের রোবট।",
    xp: 40,
  },
  {
    id: "old-fan",
    icon: "🌀",
    name: "Ceiling/Table Fan",
    nameBn: "সিলিং/টেবিল ফ্যান",
    availability: "Very common",
    availabilityBn: "অত্যন্ত সাধারণ",
    difficulty: "advanced",
    color: "#ff4d6d",
    extractable: [
      { id: "ac-motor", icon: "⚡", part: "AC Induction Motor (40-80W)", partBn: "AC ইন্ডাকশন মোটর", what: "Powerful AC motor — suitable for large-scale robotics experiments with proper control", whatBn: "শক্তিশালী AC মোটর — সঠিক নিয়ন্ত্রণ সহ বড় রোবোটিক্স পরীক্ষার জন্য উপযুক্ত", extract: "Unplug completely → wait 10 minutes → open motor housing → extract stator+rotor assembly", extractBn: "সম্পূর্ণরূপে আনপ্লাগ করুন → ১০ মিনিট অপেক্ষা করুন → মোটর হাউজিং খুলুন", projects: ["Wind turbine experiment", "Large robot joint", "Industrial arm motor study"], difficulty: "advanced", safety: "⚠️ HIGH VOLTAGE DANGER. AC motors operate at 220V. Only work when FULLY UNPLUGGED. Use VFD (Variable Frequency Drive) for safe speed control.", safetyBn: "⚠️ উচ্চ ভোল্টেজ বিপদ। AC মোটর ২২০V-এ চলে। সম্পূর্ণ আনপ্লাগ করলেই কাজ করুন।", wiring: "Requires VFD inverter for speed control — NOT suitable for Arduino direct control" },
      { id: "blades", icon: "🔄", part: "Fan Blades (Propeller shape)", partBn: "ফ্যান ব্লেড", what: "Pre-shaped airfoil blades suitable for wind turbine and drone experiments", whatBn: "বায়ু টারবাইন এবং ড্রোন পরীক্ষার জন্য উপযুক্ত প্রি-শেপড এয়ারফয়েল ব্লেড", extract: "Unscrew center bolt → pull blade assembly off shaft", extractBn: "কেন্দ্রীয় বোল্ট খুলুন → শ্যাফট থেকে ব্লেড অ্যাসেম্বলি টেনে বের করুন", projects: ["Wind energy demonstration", "Drone propeller study", "Ventilation robot", "Anemometer"], difficulty: "beginner", safety: "Keep away from fingers when spinning. Balance check required.", safetyBn: "ঘোরার সময় আঙুল দূরে রাখুন।", wiring: "Attach to BLDC motor via shaft coupler" },
    ],
    quickStart: "Fan blades + BLDC motor (from printer) + ESC = drone propulsion study system. Learn aerospace engineering for FREE.",
    quickStartBn: "ফ্যানের ব্লেড + BLDC মোটর + ESC = ড্রোন প্রপালশন স্টাডি সিস্টেম।",
    xp: 80,
  },
  {
    id: "webcam-cctv",
    icon: "📹",
    name: "Old Webcam / CCTV Camera",
    nameBn: "পুরনো ওয়েবক্যাম / CCTV ক্যামেরা",
    availability: "Common",
    availabilityBn: "সাধারণ",
    difficulty: "beginner",
    color: "#00d4ff",
    extractable: [
      { id: "vision-sensor", icon: "👁️", part: "USB Vision Sensor (VGA-1080p)", partBn: "USB ভিশন সেন্সর", what: "Direct plug-and-play vision sensor — works with OpenCV, YOLOv8, face detection immediately", whatBn: "ডাইরেক্ট প্লাগ-এন্ড-প্লে ভিশন সেন্সর — OpenCV, YOLOv8, ফেস ডিটেকশনের সাথে তাৎক্ষণিকভাবে কাজ করে", extract: "Plug directly into Raspberry Pi or laptop USB — no extraction needed", extractBn: "সরাসরি Raspberry Pi বা ল্যাপটপ USB-এ প্লাগ করুন — কোনো নিষ্কাশনের দরকার নেই", projects: ["Object detection robot", "Face tracking camera", "Security robot", "Self-driving prototype"], difficulty: "beginner", safety: "No safety concerns.", safetyBn: "কোনো নিরাপত্তা উদ্বেগ নেই।", wiring: "cv2.VideoCapture(0) in Python — instant computer vision" },
    ],
    quickStart: "Webcam + Raspberry Pi + YOLOv8 = real-time object detection robot. No buying anything. 30 minutes setup.",
    quickStartBn: "ওয়েবক্যাম + Raspberry Pi + YOLOv8 = রিয়েল-টাইম অবজেক্ট ডিটেকশন রোবট।",
    xp: 35,
  },
  {
    id: "cardboard-materials",
    icon: "📦",
    name: "Cardboard + Household Materials",
    nameBn: "কার্ডবোর্ড + গৃহস্থালি উপকরণ",
    availability: "Universal — everyone has this",
    availabilityBn: "সর্বজনীন — সবার কাছে আছে",
    difficulty: "beginner",
    color: "#10b981",
    extractable: [
      { id: "chassis", icon: "🏗️", part: "Structural Chassis Frame", partBn: "স্ট্রাকচারাল চ্যাসিস ফ্রেম", what: "Double-layered cardboard is surprisingly rigid — used in MIT and NASA student projects", whatBn: "ডাবল-লেয়ার কার্ডবোর্ড আশ্চর্যজনকভাবে দৃঢ় — MIT এবং NASA ছাত্র প্রজেক্টে ব্যবহৃত", extract: "Cut to shape → double-layer with hot glue → reinforce corners with popsicle sticks", extractBn: "আকৃতি অনুযায়ী কাটুন → হট গ্লু দিয়ে ডাবল-লেয়ার করুন → কোণগুলো আইসক্রিম স্টিক দিয়ে শক্ত করুন", projects: ["ANY wheeled robot", "Robot arm base", "Sensor housing", "Complete robot body"], difficulty: "beginner", safety: "Flammable — keep away from heat sources.", safetyBn: "দাহ্য — তাপ উৎস থেকে দূরে রাখুন।", wiring: "N/A — structural only" },
      { id: "bottle-wheels", icon: "⭕", part: "Bottle Cap Wheels", partBn: "বোতলের ঢাকনা চাকা", what: "Round, free, available everywhere — perfect low-friction wheels for small robots", whatBn: "গোল, বিনামূল্যে, সর্বত্র পাওয়া যায় — ছোট রোবটের জন্য নিখুঁত কম-ঘর্ষণ চাকা", extract: "Collect bottle caps → drill center hole same size as motor shaft → press-fit or glue", extractBn: "বোতলের ঢাকনা সংগ্রহ করুন → মোটর শ্যাফটের মতো কেন্দ্রে ছিদ্র করুন → প্রেস-ফিট বা গ্লু", projects: ["Line follower", "Mini rover", "Obstacle avoider — any small wheeled robot"], difficulty: "beginner", safety: "No concerns.", safetyBn: "কোনো উদ্বেগ নেই।", wiring: "N/A — mechanical only" },
    ],
    quickStart: "Cardboard + bottle caps + bamboo skewers + rubber bands = complete robot chassis. Cost: ৳0. Build time: 2 hours.",
    quickStartBn: "কার্ডবোর্ড + বোতলের ঢাকনা + বাঁশের কাঠি + রাবার ব্যান্ড = সম্পূর্ণ রোবট চ্যাসিস। খরচ: ৳০।",
    xp: 30,
  },
];

const LEVEL_COLOR = { beginner: "var(--emerald)", intermediate: "var(--amber)", advanced: "var(--rose)" };
const LEVEL_BADGE = { beginner: "badge-emerald", intermediate: "badge-amber", advanced: "badge-rose" };

export default function DeviceLabPage() {
  const { t, lang } = useLang();
  const { addXP } = useXP();
  const [selected, setSelected] = useState(DEVICES[0]);
  const [activePart, setActivePart] = useState<typeof DEVICES[0]["extractable"][0] | null>(null);
  const [unlocked, setUnlocked] = useState<Set<string>>(new Set());

  function unlock(deviceId: string, partId: string) {
    const key = `${deviceId}:${partId}`;
    if (!unlocked.has(key)) {
      setUnlocked(prev => new Set(Array.from(prev).concat(key)));
      addXP(20);
    }
  }

  return (
    <div style={{ paddingTop: "3rem", paddingBottom: "5rem", background: "var(--bg-deep)", minHeight: "100vh" }}>
      <div className="nex-container" style={{ maxWidth: 1100 }}>

        {/* Hero */}
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <div style={{ marginBottom: 16 }}>
            <span style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "6px 16px", borderRadius: 9999,
              background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.3)",
              fontFamily: "Orbitron, monospace", fontSize: "0.72rem", color: "var(--emerald)",
              letterSpacing: "0.12em",
            }}>
              ♻️ UNIVERSAL DEVICE REUSE LAB
            </span>
          </div>
          <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", lineHeight: 1.1, marginBottom: 16 }}>
            {t("You already have ", "আপনার কাছে ইতিমধ্যে আছে ")}
            <span style={{
              background: "linear-gradient(135deg, var(--emerald), var(--cyan))",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>
              {t("everything you need.", "যা দরকার তার সব কিছু।")}
            </span>
          </h1>
          <p style={{ color: "var(--text-sub)", fontSize: "1.05rem", maxWidth: 580, margin: "0 auto 1.5rem", lineHeight: 1.9 }}>
            {t(
              "Every old phone, broken printer, and cardboard box is a robotics component waiting to be discovered. Click any device to explore what you can build.",
              "প্রতিটি পুরনো ফোন, ভাঙা প্রিন্টার এবং কার্ডবোর্ড বাক্স একটি রোবোটিক্স উপাদান যা আবিষ্কারের অপেক্ষায়।"
            )}
          </p>
          <div style={{
            display: "inline-flex", gap: 6, padding: "10px 20px",
            background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.2)",
            borderRadius: 12, flexWrap: "wrap", justifyContent: "center",
          }}>
            {["old phone", "broken printer", "RC toy", "cardboard", "old fan", "webcam"].map(item => (
              <span key={item} style={{
                padding: "3px 10px", borderRadius: 9999, fontSize: "0.72rem",
                background: "rgba(16,185,129,0.12)", color: "var(--emerald)",
                border: "1px solid rgba(16,185,129,0.25)", fontFamily: "Orbitron, monospace",
              }}>+ {item}</span>
            ))}
            <span style={{ color: "var(--emerald)", fontSize: "0.78rem", fontWeight: 700, padding: "3px 8px" }}>
              = {t("robots", "রোবট")} 🤖
            </span>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "280px 1fr", gap: "1.5rem" }}>
          {/* Device selector */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <p style={{
              fontFamily: "Orbitron, monospace", fontSize: "0.68rem",
              color: "var(--text-muted)", letterSpacing: "0.12em", marginBottom: 6,
            }}>SELECT A DEVICE</p>
            {DEVICES.map(device => (
              <button
                key={device.id}
                onClick={() => { setSelected(device); setActivePart(null); }}
                style={{
                  padding: "12px 14px", borderRadius: 12, textAlign: "left",
                  border: `1px solid ${selected.id === device.id ? device.color : "var(--border)"}`,
                  background: selected.id === device.id ? `${device.color}12` : "var(--bg-card)",
                  cursor: "pointer", transition: "all 150ms",
                  display: "flex", alignItems: "center", gap: 12,
                }}
              >
                <span style={{ fontSize: "1.6rem", flexShrink: 0 }}>{device.icon}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{
                    fontSize: "0.82rem", fontWeight: 700, lineHeight: 1.3,
                    color: selected.id === device.id ? device.color : "var(--text)",
                  }}>
                    {lang === "en" ? device.name : device.nameBn}
                  </p>
                  <p style={{ fontSize: "0.65rem", color: "var(--text-muted)", marginTop: 2 }}>
                    {lang === "en" ? device.availability : device.availabilityBn}
                  </p>
                </div>
                <span className={`nex-badge level-${device.difficulty}`} style={{ fontSize: "0.55rem", padding: "2px 6px", flexShrink: 0 }}>
                  {device.difficulty}
                </span>
              </button>
            ))}
          </div>

          {/* Main content */}
          <div>
            {/* Device header */}
            <div className="nex-glass" style={{
              padding: "1.5rem", marginBottom: "1.5rem",
              borderColor: `${selected.color}30`,
              boxShadow: `0 0 40px ${selected.color}10`,
            }}>
              <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
                <div style={{ fontSize: "3.5rem" }}>{selected.icon}</div>
                <div style={{ flex: 1 }}>
                  <h2 style={{ fontSize: "1.5rem", color: selected.color, marginBottom: 4 }}>
                    {lang === "en" ? selected.name : selected.nameBn}
                  </h2>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 10 }}>
                    <span className={`nex-badge level-${selected.difficulty}`}>{selected.difficulty}</span>
                    <span style={{
                      padding: "2px 10px", borderRadius: 9999, fontSize: "0.68rem",
                      background: "rgba(240,165,0,0.12)", border: "1px solid rgba(240,165,0,0.25)",
                      color: "var(--amber)", fontFamily: "Orbitron, monospace",
                    }}>
                      ⚡ +{selected.xp} XP
                    </span>
                    <span style={{
                      padding: "2px 10px", borderRadius: 9999, fontSize: "0.68rem",
                      background: `${selected.color}12`, border: `1px solid ${selected.color}25`,
                      color: selected.color, fontFamily: "Orbitron, monospace",
                    }}>
                      {selected.extractable.length} {t("components", "উপাদান")}
                    </span>
                  </div>
                  <div style={{
                    padding: "10px 14px", background: `${selected.color}08`,
                    border: `1px solid ${selected.color}20`, borderRadius: 10,
                  }}>
                    <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.62rem", color: selected.color, marginBottom: 4 }}>
                      ⚡ QUICK START
                    </p>
                    <p style={{ fontSize: "0.8rem", color: "var(--text-sub)", lineHeight: 1.6 }}>
                      {lang === "en" ? selected.quickStart : selected.quickStartBn}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Extractable components grid */}
            <p style={{
              fontFamily: "Orbitron, monospace", fontSize: "0.68rem",
              color: "var(--text-muted)", letterSpacing: "0.12em", marginBottom: 12,
            }}>
              EXTRACTABLE COMPONENTS — CLICK TO EXPLORE
            </p>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
              gap: 10, marginBottom: "1.5rem",
            }}>
              {selected.extractable.map(part => {
                const isActive = activePart?.id === part.id;
                const isUnlocked = unlocked.has(`${selected.id}:${part.id}`);
                return (
                  <button
                    key={part.id}
                    onClick={() => {
                      setActivePart(isActive ? null : part);
                      unlock(selected.id, part.id);
                    }}
                    style={{
                      padding: "14px", borderRadius: 12, textAlign: "left",
                      border: `1px solid ${isActive ? selected.color : isUnlocked ? `${selected.color}50` : "var(--border)"}`,
                      background: isActive ? `${selected.color}15` : isUnlocked ? `${selected.color}06` : "var(--bg-card)",
                      cursor: "pointer", transition: "all 200ms",
                    }}
                  >
                    <div style={{ fontSize: "1.8rem", marginBottom: 8 }}>{part.icon}</div>
                    <p style={{
                      fontSize: "0.78rem", fontWeight: 700, lineHeight: 1.3,
                      color: isActive ? selected.color : "var(--text)", marginBottom: 4,
                    }}>
                      {lang === "en" ? part.part : part.partBn}
                    </p>
                    <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                      <span className={`nex-badge level-${part.difficulty}`} style={{ fontSize: "0.55rem", padding: "1px 6px" }}>
                        {part.difficulty}
                      </span>
                      {isUnlocked && (
                        <span style={{ fontSize: "0.6rem", color: "var(--emerald)" }}>+20 XP ✓</span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Component detail panel */}
            {activePart && (
              <div className="nex-card" style={{
                borderLeft: `3px solid ${selected.color}`,
                background: `${selected.color}06`,
                animation: "fadeIn 0.3s ease",
              }}>
                <div style={{ display: "flex", gap: 14, alignItems: "flex-start", flexWrap: "wrap" }}>
                  <span style={{ fontSize: "2.5rem" }}>{activePart.icon}</span>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: "1.1rem", color: selected.color, marginBottom: 8 }}>
                      {lang === "en" ? activePart.part : activePart.partBn}
                    </h3>
                    <p style={{ color: "var(--text-sub)", fontSize: "0.88rem", lineHeight: 1.7, marginBottom: 16 }}>
                      {lang === "en" ? activePart.what : activePart.whatBn}
                    </p>
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 12, marginBottom: 14 }}>
                  {/* How to extract */}
                  <div style={{ padding: "12px 14px", background: "var(--bg-elevated)", border: "1px solid var(--border)", borderRadius: 10 }}>
                    <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.65rem", color: "var(--cyan)", marginBottom: 8 }}>🔧 HOW TO EXTRACT</p>
                    <p style={{ fontSize: "0.82rem", color: "var(--text-sub)", lineHeight: 1.7 }}>
                      {lang === "en" ? activePart.extract : activePart.extractBn}
                    </p>
                  </div>
                  {/* Wiring */}
                  <div style={{ padding: "12px 14px", background: "var(--bg-elevated)", border: "1px solid var(--border)", borderRadius: 10 }}>
                    <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.65rem", color: selected.color, marginBottom: 8 }}>⚡ WIRING / INTEGRATION</p>
                    <p style={{ fontSize: "0.82rem", color: "var(--text-sub)", lineHeight: 1.7 }}>{activePart.wiring}</p>
                  </div>
                </div>

                {/* Safety warning */}
                <div style={{
                  padding: "10px 14px", borderRadius: 10, marginBottom: 14,
                  background: activePart.safety.includes("⚠️") ? "rgba(255,77,109,0.08)" : "rgba(16,185,129,0.06)",
                  border: `1px solid ${activePart.safety.includes("⚠️") ? "rgba(255,77,109,0.3)" : "rgba(16,185,129,0.2)"}`,
                }}>
                  <p style={{
                    fontFamily: "Orbitron, monospace", fontSize: "0.65rem", marginBottom: 6,
                    color: activePart.safety.includes("⚠️") ? "var(--rose)" : "var(--emerald)",
                  }}>
                    {activePart.safety.includes("⚠️") ? "⚠️ SAFETY WARNING" : "✓ SAFETY STATUS"}
                  </p>
                  <p style={{ fontSize: "0.82rem", color: "var(--text-sub)", lineHeight: 1.6 }}>
                    {lang === "en" ? activePart.safety : activePart.safetyBn}
                  </p>
                </div>

                {/* Projects */}
                <div>
                  <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.65rem", color: "var(--text-muted)", marginBottom: 8 }}>
                    🤖 ROBOTS YOU CAN BUILD WITH THIS
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {activePart.projects.map(proj => (
                      <span key={proj} style={{
                        padding: "4px 12px", borderRadius: 9999, fontSize: "0.75rem",
                        background: `${selected.color}12`,
                        border: `1px solid ${selected.color}25`,
                        color: selected.color,
                      }}>{proj}</span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom inspiration */}
        <div style={{
          marginTop: "3rem", padding: "2.5rem",
          background: "linear-gradient(135deg, rgba(16,185,129,0.06), rgba(0,212,255,0.04))",
          border: "1px solid rgba(16,185,129,0.2)", borderRadius: 20, textAlign: "center",
        }}>
          <p style={{ fontSize: "2rem", marginBottom: 16 }}>🏆</p>
          <h3 style={{ fontSize: "1.5rem", marginBottom: 12 }}>
            {t("The ", "বিশ্বের সেরা উদ্ভাবকরা ")}
            <span style={{ color: "var(--emerald)" }}>
              {t("world's greatest innovators", "")}
            </span>
            {t(" started with scrap.", " স্ক্র্যাপ দিয়ে শুরু করেছিলেন।")}
          </h3>
          <p style={{ color: "var(--text-sub)", maxWidth: 580, margin: "0 auto 1.5rem", lineHeight: 1.8, fontSize: "0.95rem" }}>
            {t(
              "Steve Jobs built his first computer in a garage. NASA built early prototypes with off-the-shelf parts. Your journey begins with whatever you have right now.",
              "স্টিভ জবস একটি গ্যারেজে তার প্রথম কম্পিউটার তৈরি করেছিলেন। NASA প্রাথমিক প্রোটোটাইপ অফ-দ্য-শেলফ পার্টস দিয়ে তৈরি করেছিল। আপনার যাত্রা এখনই যা আছে তা দিয়ে শুরু হয়।"
            )}
          </p>
          <a href="/scrap-ai" className="nex-btn-primary" style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8 }}>
            🤖 {t("AI: What can I build with MY devices?", "AI: আমার ডিভাইস দিয়ে কী তৈরি করতে পারি?")}
          </a>
        </div>
      </div>
      <style>{`@keyframes fadeIn { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }`}</style>
    </div>
  );
}
