import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aera — Across Space & Time",
  description:
    "A fast, offline-first cross-platform messenger built with Flutter for Android & Web. Vault E2EE, Vanish Mode, Orbit Room Live Type & Draw, Aurex AI, and WebRTC Voice Calling.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased">
      <body>{children}</body>
    </html>
  );
}
