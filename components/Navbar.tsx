"use client";

import { useState } from "react";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";

const navLinks = [
  { name: "Playground", href: "#playground" },
  { name: "Features", href: "#features" },
  { name: "Aurex AI", href: "#ai-assistant" },
  { name: "Screens", href: "#screenshots" },
  { name: "Architecture", href: "#architecture" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 32);
  });

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pt-4"
    >
      <div
        className={`max-w-6xl mx-auto rounded-2xl px-4 sm:px-5 py-2.5 flex items-center justify-between transition-all duration-300 ${
          scrolled || open
            ? "bg-[#0B0D12]/85 backdrop-blur-xl border border-white/[0.08] shadow-[0_16px_40px_rgba(0,0,0,0.6)]"
            : "bg-transparent border border-transparent"
        }`}
      >
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg overflow-hidden ring-1 ring-white/15">
            <img src="/logo.png" alt="Aera" className="w-full h-full object-cover" />
          </div>
          <span className="font-display font-bold text-lg tracking-tight text-[#F4F4F0]">
            Aera
          </span>
          <span className="hidden sm:inline-block font-mono text-[11px] text-[#8A8F98] px-1.5 py-0.5 rounded bg-white/[0.04] border border-white/[0.06]">
            v1.0.0
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-xs font-medium tracking-wide text-[#8A8F98] hover:text-[#F4F4F0] transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="https://aera.web.astronkar.in"
            target="_blank"
            className="hidden sm:inline-flex items-center gap-1 text-[#8A8F98] hover:text-[#F4F4F0] px-3 py-2 rounded-xl text-xs font-medium transition-colors"
          >
            <span>Web App</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>

          <Link
            href="https://github.com/OnkarGaikwad-astro/Aera/releases/latest/download/app-release.apk"
            className="hidden sm:inline-flex items-center gap-1.5 bg-[#F4F4F0] hover:bg-white text-[#050608] px-4 py-2 rounded-xl font-semibold text-xs transition-transform active:scale-95"
          >
            <span>Get APK</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="md:hidden w-9 h-9 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-[#F4F4F0]"
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="md:hidden max-w-6xl mx-auto mt-2 rounded-2xl bg-[#0B0D12]/95 backdrop-blur-xl border border-white/[0.08] p-3 flex flex-col gap-1"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                className="px-3.5 py-2.5 rounded-xl text-sm text-[#8A8F98] hover:text-white hover:bg-white/[0.04]"
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="https://github.com/OnkarGaikwad-astro/Aera/releases/latest/download/app-release.apk"
              onClick={() => setOpen(false)}
              className="mt-1 flex items-center justify-center gap-1.5 bg-[#F4F4F0] text-[#050608] py-2.5 rounded-xl font-semibold text-sm"
            >
              <span>Download APK (~21 MB)</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
