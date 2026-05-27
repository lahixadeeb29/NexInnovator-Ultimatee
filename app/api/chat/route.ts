import { NextRequest, NextResponse } from "next/server";

export const runtime = "edge";

export async function POST(req: NextRequest) {
  const { messages, lang = "en" } = await req.json();

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return NextResponse.json({
      reply: lang === "bn"
        ? "দুঃখিত, API সংযোগ নেই। .env.local ফাইলে ANTHROPIC_API_KEY যোগ করুন।"
        : "API key not configured. Add ANTHROPIC_API_KEY to your .env.local file."
    });
  }

  const SYSTEM = lang === "bn"
    ? `আপনি NexBot — NexInnovator প্ল্যাটফর্মের বিশেষজ্ঞ রোবোটিক্স শিক্ষক। আপনি বাংলায় উত্তর দেন।

আপনার বিশেষজ্ঞতা:
- Arduino প্রোগ্রামিং (C/C++)
- রোবোটিক্স সার্কিট ডিজাইন
- সেন্সর ও অ্যাকচুয়েটর
- PID নিয়ন্ত্রণ
- মেশিন লার্নিং ও কম্পিউটার ভিশন
- ROS2 ফ্রেমওয়ার্ক

নিয়মাবলী:
- সহজ ও স্পষ্ট বাংলায় উত্তর দিন
- কোড দেওয়ার সময় ব্যাখ্যা করুন
- শিক্ষার্থীদের উৎসাহিত করুন
- ব্যবহারিক উদাহরণ ব্যবহার করুন
- সংক্ষিপ্ত ও কার্যকর উত্তর দিন`
    : `You are NexBot — the expert robotics tutor for NexInnovator platform.

Your expertise:
- Arduino & microcontroller programming (C/C++, Python)
- Robot electronics & circuit design  
- Sensors: ultrasonic, IR, IMU, camera, GPS, LiDAR
- Actuators: DC motors, servo, stepper, BLDC
- Control systems: PID, state machines, path planning
- Computer vision: OpenCV, YOLO, TFLite
- ROS/ROS2 framework
- Embedded systems & IoT

Teaching style:
- Explain simply, like talking to a curious teenager
- Always give practical examples with real component names and prices in BDT
- Include code snippets when relevant, with clear comments
- Be encouraging — every question is valid
- Keep answers focused and actionable
- Reference Bangladesh-available components (Roboticsbd, Techshopbd)

Platform context: NexInnovator has 25+ robot projects from Line Follower (৳800) to AI Personal Assistant Robot (৳80,000). Students range from 12-year-olds to university students.`;

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "content-type": "application/json",
      },
      body: JSON.stringify({
        model: "claude-3-5-haiku-20241022",
        max_tokens: 1000,
        system: SYSTEM,
        messages: messages.slice(-10), // last 10 messages for context
      }),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    const reply = data.content?.[0]?.text || "Sorry, I couldn't generate a response. Please try again.";
    return NextResponse.json({ reply });
  } catch (err) {
    console.error("NexBot API error:", err);
    return NextResponse.json({
      reply: lang === "bn"
        ? "সংযোগ ত্রুটি। অনুগ্রহ করে পুনরায় চেষ্টা করুন।"
        : "Connection error. Please check your API key and try again."
    });
  }
}
