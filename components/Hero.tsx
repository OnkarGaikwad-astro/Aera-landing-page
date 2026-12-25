"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Download,
  ChevronRight,
  Shield,
  Sparkles,
  Rocket,
  PhoneCall,
} from "lucide-react";
import Link from "next/link";

const heroScreens = [
  {
    id: "chat",
    label: "1-to-1 Chat & @Aurex",
    src: "/screenshots/chat_latest.png",
  },
  {
    id: "home",
    label: "Home & Paper Plane",
    src: "/screenshots/home_latest.png",
  },
  {
    id: "draw",
    label: "Orbit Room Draw",
    src: "/screenshots/live_draw_latest.png",
  },
];

const techPills = [
  "Flutter 3.x",
  "Supabase + pgvector",
  "WebRTC Voice",
  "Gemini 2.5 Flash",
  "~21 MB Split-ABI",
];

export default function Hero() {
  const [activeScreen, setActiveScreen] = useState(0);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-28 pb-20 overflow-hidden">
      {/* Cosmic Background */}
      <div className="absolute inset-0 w-full h-full bg-background z-0">
        <div className="absolute inset-0 bg-starfield opacity-70" />
        <div className="absolute inset-0 bg-aurora opacity-45 animate-[aurora_60s_linear_infinite]" />

        {/* Orbital Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[720px] bg-primary/15 rounded-full blur-[140px] mix-blend-screen pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[480px] h-[480px] bg-indigo-accent/15 rounded-full blur-[120px] mix-blend-screen pointer-events-none" />

        {/* Subtle Orbital Rings */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full border border-white/[0.03] pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1250px] h-[1250px] rounded-full border border-primary/[0.04] pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12 lg:gap-10 items-center z-10 w-full">
        {/* Left: Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="lg:col-span-7 flex flex-col gap-6 text-center lg:text-left"
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass border border-primary/30 w-fit mx-auto lg:mx-0">
            <span className="flex h-2 w-2 rounded-full bg-orbital animate-pulse" />
            <span className="text-xs font-semibold text-orbital uppercase tracking-widest">
              Across Space &amp; Time &bull; Android &amp; Web
            </span>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.25rem] font-bold tracking-tight text-white leading-[1.06]">
            Messaging Reimagined <br className="hidden sm:block" />
            <span className="text-gradient-primary">Across Space &amp; Time</span>
          </h1>

          <p className="text-lg sm:text-xl text-textSecondary max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            <strong className="text-white font-semibold">Aera</strong> is a fast, aesthetic, offline-first
            messenger engineered with Flutter. It blends{" "}
            <span className="text-white/90">Vault Mode E2EE</span>,{" "}
            <span className="text-white/90">self-destructing Vanish chats</span>,{" "}
            <span className="text-white/90">Orbit Room live co-typing &amp; drawing</span>,{" "}
            <span className="text-white/90">semantic AI memory</span>, and{" "}
            <span className="text-white/90">WebRTC voice calling</span> into a ~21 MB build.
          </p>

          {/* Tech Stack Pills */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
            {techPills.map((pill) => (
              <span
                key={pill}
                className="px-3 py-1 rounded-full text-xs font-medium bg-white/[0.04] border border-white/10 text-textSecondary"
              >
                {pill}
              </span>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-2 justify-center lg:justify-start">
            <Link
              href="https://github.com/OnkarGaikwad-astro/Aera/releases/latest/download/app-release.apk"
              className="group relative inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-primary to-indigo-accent hover:brightness-110 text-white px-8 py-4 rounded-full font-semibold text-base sm:text-lg transition-all shadow-[0_0_40px_-8px_rgba(59,130,246,0.75)] w-full sm:w-auto overflow-hidden"
            >
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:animate-[shimmer_1.4s_infinite]" />
              <Download className="w-5 h-5" />
              <span>Download APK</span>
            </Link>

            <Link
              href="#features"
              className="group inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white px-7 py-4 rounded-full font-medium text-base sm:text-lg transition-all border border-white/10 w-full sm:w-auto"
            >
              <span>Explore Features</span>
              <ChevronRight className="w-5 h-5 text-textSecondary group-hover:translate-x-0.5 group-hover:text-white transition-all" />
            </Link>

            <Link
              href="https://github.com/OnkarGaikwad-astro/Aera"
              target="_blank"
              className="inline-flex items-center justify-center gap-2 text-textSecondary hover:text-white px-4 py-3 rounded-full font-medium text-sm transition-colors"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
              </svg>
              <span>GitHub</span>
            </Link>
          </div>
        </motion.div>

        {/* Right: Interactive 3D Phone Mockup */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.15, type: "spring", stiffness: 60 }}
          className="lg:col-span-5 relative flex flex-col items-center justify-center"
        >
          {/* Phone Frame */}
          <motion.div
            animate={{ y: [-8, 8, -8] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-[290px] sm:w-[310px] h-[610px] sm:h-[640px] rounded-[2.8rem] border-[7px] border-surface-elevated bg-surface shadow-[0_25px_80px_-15px_rgba(37,99,235,0.45)] overflow-hidden z-20 ring-1 ring-white/10"
          >
            {/* Dynamic Island */}
            <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-24 h-5 bg-black/90 rounded-full z-30 border border-white/10" />

            {/* Screen Content */}
            <div className="relative w-full h-full bg-background">
              <AnimatePresence mode="wait">
                <motion.img
                  key={heroScreens[activeScreen].id}
                  src={heroScreens[activeScreen].src}
                  alt={heroScreens[activeScreen].label}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full object-cover object-top"
                />
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Interactive Screen Switcher Pills below phone */}
          <div className="flex items-center gap-2 mt-6 z-30 glass p-1.5 rounded-full border border-white/10">
            {heroScreens.map((scr, idx) => (
              <button
                key={scr.id}
                type="button"
                onClick={() => setActiveScreen(idx)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                  activeScreen === idx
                    ? "bg-primary text-white shadow-md shadow-primary/30"
                    : "text-textSecondary hover:text-white"
                }`}
              >
                {scr.label}
              </button>
            ))}
          </div>

          {/* Floating Feature Cards */}
          <motion.div
            animate={{ y: [8, -8, 8] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="hidden sm:flex absolute top-14 -right-2 lg:-right-6 glass px-4 py-3 rounded-2xl shadow-2xl border border-white/10 z-30 items-center gap-3"
          >
            <div className="w-9 h-9 rounded-xl bg-primary/20 flex items-center justify-center border border-primary/30">
              <Shield className="w-4 h-4 text-orbital" />
            </div>
            <div>
              <p className="text-xs font-semibold text-white">Vault Mode E2EE</p>
              <p className="text-[11px] text-textSecondary">SHA-256 CTR + HMAC</p>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [-10, 10, -10] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
            className="hidden sm:flex absolute top-1/2 -left-4 lg:-left-10 glass px-4 py-3 rounded-2xl shadow-2xl border border-white/10 z-30 items-center gap-3"
          >
            <div className="w-9 h-9 rounded-xl bg-indigo-accent/20 flex items-center justify-center border border-indigo-accent/30">
              <Rocket className="w-4 h-4 text-accent" />
            </div>
            <div>
              <p className="text-xs font-semibold text-white">Orbit Room</p>
              <p className="text-[11px] text-textSecondary">Live Type &amp; Draw</p>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [6, -10, 6] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="hidden sm:flex absolute bottom-24 -right-2 lg:-right-8 glass px-4 py-3 rounded-2xl shadow-2xl border border-white/10 z-30 items-center gap-3"
          >
            <div className="w-9 h-9 rounded-xl bg-success/20 flex items-center justify-center border border-success/30">
              <PhoneCall className="w-4 h-4 text-success" />
            </div>
            <div>
              <p className="text-xs font-semibold text-white">WebRTC Voice</p>
              <p className="text-[11px] text-textSecondary">HD 48 kHz + TURN</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
