import type { Metadata } from "next";
import { Space_Grotesk, Manrope } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const body = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "KrishAIWorks | Websites, AI Chatbots, Automation & Practical AI Tools",
  description:
    "KrishAIWorks builds premium websites, AI chatbots and WhatsApp, Gmail and Telegram integrations for businesses, and offers 29 practical AI and utility tools. Websites from ₹4,999.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`${display.variable} ${body.variable} bg-[#0A0A0B] font-[family-name:var(--font-body)] text-white antialiased`}
      >
        {children}
      </body>
    </html>
  );
}