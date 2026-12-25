"use client";

import { motion } from "framer-motion";
import { Download as DownloadIcon, Smartphone, Globe } from "lucide-react";
import Link from "next/link";

export default function Download() {
  return (
    <section id="download" className="relative py-28 bg-background overflow-hidden flex justify-center">
      <div className="absolute inset-0 bg-aurora opacity-25" />

      <div className="max-w-5xl w-full mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, type: "spring", stiffness: 60 }}
          className="relative glass-panel rounded-[2.75rem] p-10 md:p-16 text-center overflow-hidden border border-primary/30 shadow-[0_0_100px_-20px_rgba(59,130,246,0.4)]"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-[600px] bg-gradient-to-b from-primary/25 via-indigo-accent/10 to-transparent blur-3xl -z-10" />

          <div className="inline-flex flex-wrap items-center justify-center gap-2.5 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-7 backdrop-blur-md">
            <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-white">
              <Smartphone className="w-4 h-4 text-orbital" />
              Android &amp; Web
            </span>
            <span className="w-1 h-1 rounded-full bg-white/40" />
            <span className="text-xs sm:text-sm text-textSecondary">v1.0.0</span>
            <span className="w-1 h-1 rounded-full bg-white/40" />
            <span className="text-xs sm:text-sm text-orbital font-medium">~21 MB Split-ABI APK</span>
          </div>

          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-5 tracking-tight">
            Launch Aera Today
          </h2>

          <p className="text-lg sm:text-xl text-textSecondary max-w-2xl mx-auto mb-10">
            Experience Vault E2EE, Vanish Mode, Orbit Room co-typing &amp; drawing, Aurex AI, and WebRTC voice calling — built with zero unnecessary bloat.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="https://github.com/OnkarGaikwad-astro/Aera/releases/latest/download/app-release.apk"
              className="group relative inline-flex items-center justify-center gap-3 bg-white text-background px-9 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(255,255,255,0.35)] w-full sm:w-auto"
            >
              <DownloadIcon className="w-5 h-5" />
              <span>Download Latest APK</span>
            </Link>

            <Link
              href="https://github.com/OnkarGaikwad-astro/Aera"
              target="_blank"
              className="inline-flex items-center justify-center gap-2.5 glass hover:bg-white/10 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all border border-white/15 w-full sm:w-auto"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
              </svg>
              <span>Source on GitHub</span>
            </Link>
          </div>

          <div className="mt-8 flex items-center justify-center gap-2 text-xs text-textSecondary">
            <Globe className="w-3.5 h-3.5 text-orbital" />
            <span>Built with Flutter 3.x &bull; Split-per-ABI release build</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
