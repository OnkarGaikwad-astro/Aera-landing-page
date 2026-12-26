import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Aera — Across Space & Time",
  description:
    "Offline-first cross-platform messenger built with Flutter. Vault Mode E2EE, Vanish Mode, Orbit Room Live Type & Draw, Aurex AI, Semantic Vector Search, and WebRTC Voice Calling.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} scroll-smooth antialiased dark`}
    >
      <body className="font-sans bg-[#050608] text-[#F4F4F0] min-h-screen flex flex-col overflow-x-hidden selection:bg-[#3B82F6]/30 selection:text-white">
        {/* Subtle tactile film grain overlay */}
        <div className="pointer-events-none fixed inset-0 z-[100] opacity-[0.03] mix-blend-overlay bg-noise" />
        {children}
      </body>
    </html>
  );
}
