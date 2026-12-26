import type { Metadata } from "next";
import { Syne, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-syne",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Aera Messenger — Across Space & Time",
  description:
    "Offline-first cross-platform messenger built with Flutter for Android & Web. Vault Mode E2EE, Vanish Mode, Orbit Room Live Type & Draw, Aurex AI, Semantic Vector Search, and WebRTC Voice Calling.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${jakarta.variable} ${jetbrainsMono.variable} scroll-smooth antialiased dark`}
    >
      <body className="font-sans bg-[#050608] text-[#F5F3EE] min-h-screen flex flex-col overflow-x-hidden selection:bg-[#3B82F6]/30 selection:text-white">
        <div className="pointer-events-none fixed inset-0 z-[100] opacity-[0.03] mix-blend-overlay bg-noise" />
        {children}
      </body>
    </html>
  );
}
