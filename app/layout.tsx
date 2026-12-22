import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Farel Febryan - Undergraduate Student",
  description: "Your go-to engineer for Next.js projects",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${jakarta.variable} antialiased`}
        style={{
          backgroundColor: "#0f0f0f",
          color: "#ededed",
          fontFamily: "var(--font-jakarta), sans-serif",
        }}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}