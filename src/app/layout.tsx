import type { Metadata } from "next";
import { Barlow, Fira_Code } from "next/font/google";
import "./globals.css";

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const firaCode = Fira_Code({
  variable: "--font-fira-code",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Belerion",
  description:
    "European AI company specialising in reinforcement learning for defence systems and industrial robotics. AI-driven control for complex, real-world applications.",
  keywords: [
    "AI",
    "Reinforcement Learning",
    "Defence",
    "Robotics",
    "Control Systems",
    "Autonomous Systems",
    "Counter-UAS",
    "Simulation",
    "Belerion",
    "European AI",
  ],
  authors: [{ name: "Belerion" }],
  openGraph: {
    title: "Belerion",
    description:
      "AI-driven control for defence systems and industrial robotics.",
    type: "website",
    url: "https://belerion.ai",
    siteName: "Belerion",
    images: [
      {
        url: "https://belerion.ai/images/belerion_logo_400_400.png",
        alt: "Belerion",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${barlow.variable} ${firaCode.variable} antialiased grain-overlay`}
      >
        {children}
      </body>
    </html>
  );
}
