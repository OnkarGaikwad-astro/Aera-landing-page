"use client";

import { motion } from "framer-motion";
import { Download, ArrowUpRight, ArrowDown } from "lucide-react";
import Link from "next/link";
import ThreeOrbitalBackdrop from "@/components/ThreeOrbitalBackdrop";
import ThreePhoneModel from "@/components/ThreePhoneModel";

const marqueeItems = [
  "VAULT MODE E2EE",
  "ORBIT ROOM LIVE DRAW",
  "VANISH MODE TTL",
  "AUREX AI + PGVECTOR",
  "WEBRTC 48 KHZ VOICE",
  "HIVE OFFLINE SYNC",
  "PAPER PLANE REFRESH",
  "~21 MB SPLIT-ABI APK",
];

export default function Hero() {
  return (
    <section className="relative pt-28 sm:pt-36 pb-10 overflow-hidden bg-hairline-grid">
      {/* Real 3D WebGL Orbital Gyroscope & Starfield */}
      <ThreeOrbitalBackdrop />

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_50%_at_50%_25%,rgba(59,130,246,0.12),transparent_70%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050608] to-transparent z-10" />

      <div className="max-w-6xl mx-auto px-6 relative z-20">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left: Editorial Copy */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-[#0B0D13]/80 border border-white/[0.08] mb-7 backdrop-blur-md"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
              <span className="font-mono text-[11px] tracking-[0.14em] text-[#8E95A2] uppercase">
                Flutter 3.x &middot; Supabase &middot; WebRTC &middot; Gemini 2.5
              </span>
            </motion.div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.65rem] font-extrabold tracking-[-0.04em] leading-[0.94] text-[#F5F3EE] mb-6">
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="block"
                >
                  Across
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="block text-[#7DD3FC]"
                >
                  Space &amp; Time.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-[#8E95A2] max-w-xl mx-auto lg:mx-0 leading-relaxed mb-8"
            >
              An offline-first cross-platform messenger engineered for Android &amp; Web.
              Vault E2EE, self-destructing Vanish chats, Orbit Room live co-typing &amp; drawing,
              semantic vector memory, and WebRTC voice — in a ~21 MB build.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28 }}
              className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-3"
            >
              <Link
                href="https://github.com/OnkarGaikwad-astro/Aera/releases/latest/download/app-release.apk"
                className="inline-flex items-center justify-center gap-2.5 bg-[#F5F3EE] hover:bg-white text-[#050608] px-6 py-3.5 rounded-xl font-semibold text-sm transition-transform active:scale-95 w-full sm:w-auto"
              >
                <Download className="w-4 h-4" />
                <span>Download APK</span>
                <span className="font-mono text-xs text-[#050608]/60">~21 MB</span>
              </Link>

              <Link
                href="https://aera.web.astronkar.in"
                target="_blank"
                className="inline-flex items-center justify-center gap-2 bg-[#0B0D13]/90 hover:bg-[#121620] text-[#F5F3EE] px-6 py-3.5 rounded-xl font-medium text-sm border border-white/[0.1] transition-colors w-full sm:w-auto"
              >
                <span>Open Web App</span>
                <ArrowUpRight className="w-4 h-4 text-[#7DD3FC]" />
              </Link>

              <Link
                href="#playground"
                className="inline-flex items-center justify-center gap-1.5 text-[#8E95A2] hover:text-[#F5F3EE] px-3 py-3 text-sm font-medium transition-colors"
              >
                <span>Try Live</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </Link>
            </motion.div>
          </div>

          {/* Right: Interactive 3D Smartphone Model */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <ThreePhoneModel />
          </motion.div>
        </div>
      </div>

      {/* Seamless Marquee Spec Ticker */}
      <div className="mt-16 border-y border-white/[0.06] bg-[#0B0D13]/60 backdrop-blur-sm py-3.5 overflow-hidden relative z-20">
        <div className="animate-marquee">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-8 px-4">
              <span className="font-mono text-xs tracking-[0.18em] text-[#8E95A2] whitespace-nowrap">
                {item}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6]/60" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
