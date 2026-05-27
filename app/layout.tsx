import type { Metadata } from "next";
import "./globals.css";
import { SiteShell } from "./site-shell";
import { NeuralXWidget } from "./neuralx-widget";

export const metadata: Metadata = {
  title: "NexInnovator — World-Class Robotics Education Platform",
  description: "Learn robotics from Zero to Advanced. Free for everyone. English & Bangla. 17+ robot manuals, AI tutor NexBot, books library, 3D robot lab.",
  keywords: "robotics, arduino, bangladesh, bangla, ai, education, free, coding, engineering, STEM, robot, NexInnovator",
  authors: [{ name: "Abdur Rahman Lahi" }, { name: "Kazi Mahir Adeeb" }],
  openGraph: {
    title: "NexInnovator — Robotics for Every Student",
    description: "Free robotics education — anywhere in the world. English & বাংলা.",
    type: "website",
    siteName: "NexInnovator",
  },
  twitter: {
    card: "summary_large_image",
    title: "NexInnovator Robotics Platform",
    description: "25+ robot projects. AI tutor. Books library. 100% free. English & Bangla.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="icon"
          href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🤖</text></svg>"
        />
        <meta name="theme-color" content="#050d1a" />
      </head>
      <body>
        <SiteShell>{children}</SiteShell>
        <NeuralXWidget />
      </body>
    </html>
  );
}
