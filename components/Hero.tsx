"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Download, ArrowUpRight, ArrowDown } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Scroll-linked parallax for the 3-phone editorial fan
  const leftX = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const leftRotate = useTransform(scrollYProgress, [0, 1], [-9, -15]);
  const rightX = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const rightRotate = useTransform(scrollYProgress, [0, 1], [9, 15]);
  const centerY = useTransform(scrollYProgress, [0, 1], [0, -35]);

  return (
    <section
      ref={sectionRef}
      className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden bg-hairline-grid"
    >
      {/* Subtle radial vignette over grid */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_20%,rgba(59,130,246,0.12),transparent_70%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050608] to-transparent" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Top Editorial Copy */}
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.08] mb-7"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6]" />
            <span className="font-mono text-[11px] tracking-[0.16em] text-[#8A8F98] uppercase">
              Flutter 3.x &middot; Supabase &middot; WebRTC &middot; Gemini 2.5
            </span>
          </motion.div>

          <h1 className="font-display text-5xl sm:text-7xl lg:text-[5.25rem] font-bold tracking-[-0.04em] leading-[0.95] text-[#F4F4F0] mb-6">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                Across Space
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="block text-[#93C5FD]"
              >
                &amp; Time.
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-[#8A8F98] max-w-xl mx-auto leading-relaxed mb-9"
          >
            An offline-first messenger for Android &amp; Web. Encrypted Vault chats,
            self-destructing Vanish messages, Orbit Room live co-typing &amp; drawing,
            semantic vector memory, and WebRTC voice — in a ~21 MB build.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3.5"
          >
            <Link
              href="https://github.com/OnkarGaikwad-astro/Aera/releases/latest/download/app-release.apk"
              className="inline-flex items-center justify-center gap-2.5 bg-[#F4F4F0] hover:bg-white text-[#050608] px-7 py-3.5 rounded-xl font-semibold text-sm transition-all active:scale-95 shadow-[0_0_0_1px_rgba(255,255,255,0.2)] w-full sm:w-auto"
            >
              <Download className="w-4 h-4" />
              <span>Download APK</span>
              <span className="font-mono text-xs text-[#050608]/60">~21 MB</span>
            </Link>

            <Link
              href="https://aera.web.astronkar.in"
              target="_blank"
              className="inline-flex items-center justify-center gap-2 bg-[#0B0D12] hover:bg-[#12151E] text-[#F4F4F0] px-7 py-3.5 rounded-xl font-medium text-sm border border-white/[0.08] transition-colors w-full sm:w-auto"
            >
              <span>Open Web App</span>
              <ArrowUpRight className="w-4 h-4 text-[#93C5FD]" />
            </Link>

            <Link
              href="#playground"
              className="inline-flex items-center justify-center gap-1.5 text-[#8A8F98] hover:text-[#F4F4F0] px-4 py-3 text-sm font-medium transition-colors"
            >
              <span>Interactive Demo</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </Link>
          </motion.div>
        </div>

        {/* Scroll-Linked 3-Phone Fan Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 sm:mt-20 relative flex items-center justify-center h-[430px] sm:h-[540px]"
        >
          {/* Left Device: Home */}
          <motion.div
            style={{ x: leftX, rotate: leftRotate }}
            className="hidden sm:block absolute -translate-x-44 md:-translate-x-56 translate-y-6 w-[220px] md:w-[250px] h-[440px] md:h-[500px] rounded-[2.2rem] border-[5px] border-[#1A1E29] bg-[#0B0D12] shadow-2xl overflow-hidden opacity-85 hover:opacity-100 transition-opacity z-10"
          >
            <img
              src="/screenshots/home_latest.png"
              alt="Aera Home Screen"
              className="w-full h-full object-cover object-top"
            />
          </motion.div>

          {/* Center Device: 1-to-1 Chat & @Aurex */}
          <motion.div
            style={{ y: centerY }}
            className="relative w-[245px] sm:w-[265px] md:w-[285px] h-[480px] sm:h-[520px] md:h-[550px] rounded-[2.4rem] border-[6px] border-[#222736] bg-[#0B0D12] shadow-[0_30px_90px_rgba(0,0,0,0.85)] overflow-hidden z-20 ring-1 ring-white/10"
          >
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-4 bg-black rounded-full z-30" />
            <img
              src="/screenshots/chat_latest.png"
              alt="Aera Chat Interface"
              className="w-full h-full object-cover object-top"
            />
          </motion.div>

          {/* Right Device: Orbit Room Live Draw */}
          <motion.div
            style={{ x: rightX, rotate: rightRotate }}
            className="hidden sm:block absolute translate-x-44 md:translate-x-56 translate-y-6 w-[220px] md:w-[250px] h-[440px] md:h-[500px] rounded-[2.2rem] border-[5px] border-[#1A1E29] bg-[#0B0D12] shadow-2xl overflow-hidden opacity-85 hover:opacity-100 transition-opacity z-10"
          >
            <img
              src="/screenshots/live_draw_latest.png"
              alt="Orbit Room Live Draw"
              className="w-full h-full object-cover object-top"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
