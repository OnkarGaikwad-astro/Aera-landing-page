"use client";

import { motion } from "framer-motion";
import { Download as DownloadIcon, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function Download() {
  return (
    <section id="download" className="py-24 sm:py-32 border-t border-white/[0.06] bg-[#07080C]">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-xs tracking-[0.16em] text-[#8A8F98] uppercase mb-5">
            v1.0.0 &middot; Android &amp; Web &middot; ~21 MB Split-ABI APK
          </p>

          <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.04em] text-[#F4F4F0] mb-6">
            Ready when you are.
          </h2>

          <p className="text-base sm:text-lg text-[#8A8F98] max-w-xl mx-auto mb-10">
            Install the lightweight split-per-ABI Android release or inspect the full
            Flutter &amp; Dart source on GitHub.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              href="https://github.com/OnkarGaikwad-astro/Aera/releases/latest/download/app-release.apk"
              className="inline-flex items-center justify-center gap-2.5 bg-[#F4F4F0] hover:bg-white text-[#050608] px-8 py-4 rounded-xl font-semibold text-sm transition-transform active:scale-95 w-full sm:w-auto"
            >
              <DownloadIcon className="w-4 h-4" />
              <span>Download Latest APK</span>
            </Link>

            <Link
              href="https://aera.web.astronkar.in"
              target="_blank"
              className="inline-flex items-center justify-center gap-2 bg-[#0B0D12] hover:bg-[#12151E] text-[#F4F4F0] px-8 py-4 rounded-xl font-medium text-sm border border-white/[0.08] transition-colors w-full sm:w-auto"
            >
              <span>Launch Web App</span>
              <ArrowUpRight className="w-4 h-4 text-[#93C5FD]" />
            </Link>

            <Link
              href="https://github.com/OnkarGaikwad-astro/Aera"
              target="_blank"
              className="inline-flex items-center justify-center gap-2 text-[#8A8F98] hover:text-[#F4F4F0] px-5 py-4 text-sm font-medium transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
