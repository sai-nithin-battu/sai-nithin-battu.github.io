import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sai Nithin Battu — AI Engineer",
  description:
    "AI Engineer taking generative AI, agents, and computer vision from prototype to production. MSc Artificial Intelligence candidate at Teesside University.",
  authors: [{ name: "Sai Nithin Battu" }],
  keywords: [
    "AI Engineer",
    "Generative AI",
    "RAG",
    "Computer Vision",
    "Multi-Agent Systems",
    "Teesside University",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-GB"
      className={`${inter.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-obsidian font-sans text-white">
        <div className="noise" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
