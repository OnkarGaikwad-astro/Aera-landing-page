import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "Aera Messenger — Across Space & Time",
  description:
    "A fast, aesthetic, offline-first cross-platform messenger engineered with Flutter for Android & Web. Featuring Vault Mode E2EE, Vanish Mode, Orbit Room Live Type & Draw, Aurex AI, Semantic Vector Search, and WebRTC Voice Calling.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} scroll-smooth antialiased dark`}
    >
      <body className="font-sans bg-background text-textPrimary min-h-screen flex flex-col overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
