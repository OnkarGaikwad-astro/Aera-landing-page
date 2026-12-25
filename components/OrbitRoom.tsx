"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Type, PenTool, Sparkles, PhoneCall, Send, Zap } from "lucide-react";

const modes = [
  {
    id: "type",
    label: "Live Type Mode",
    icon: Type,
    image: "/screenshots/live_type_latest.png",
    headline: "Character-by-Character Co-Typing",
    description:
      "Watch every single letter appear simultaneously across devices over Supabase Realtime Broadcast (live_type:$chatId) — with zero Postgres writes per keystroke, live typing status, late-joiner sync, and one-tap copy or clear.",
    highlights: [
      "100% Supabase Realtime Broadcast",
      "Zero Postgres writes per keystroke",
      "Late-joiner state sync & one-time push invite",
      "One-tap Send to Chat as text",
    ],
  },
  {
    id: "draw",
    label: "Live Draw Mode",
    icon: PenTool,
    image: "/screenshots/live_draw_latest.png",
    headline: "Normalized Quadratic-Bezier Canvas",
    description:
      "Sketch together in real time on a normalized 0.0–1.0 canvas that scales cleanly across any screen aspect ratio. Includes 6 color swatches, 3 brush widths, a true BlendMode.clear eraser over translucent wallpapers, undo, and 2x PNG export.",
    highlights: [
      "Normalized 0.0–1.0 quadratic-Bezier strokes",
      "6 swatches, 3 brush widths & BlendMode.clear eraser",
      "Live floating emoji reactions (❤️ 😂 🔥 👏 😮)",
      "Integrated Voice Call toggle & 2x PNG Send to Chat",
    ],
  },
];

export default function OrbitRoom() {
  const [activeMode, setActiveMode] = useState<"type" | "draw">("draw");
  const current = modes.find((m) => m.id === activeMode) ?? modes[0];

  return (
    <section id="orbit-room" className="relative py-28 bg-surface/60 border-y border-white/5 overflow-hidden">
      <div className="absolute -right-40 top-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute -left-40 bottom-1/4 w-[450px] h-[450px] bg-indigo-accent/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left: Interactive Mode Details */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/25 text-orbital mb-6">
              <Zap className="w-4 h-4" />
              <span className="text-xs font-semibold uppercase tracking-wider">
                Orbit Room &bull; LiveTypePage
              </span>
            </div>

            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">
              Co-Type &amp; Co-Draw in <span className="text-gradient-primary">Real Time</span>
            </h2>

            <p className="text-lg text-textSecondary mb-8 leading-relaxed">
              Step into an orbital shared canvas with your peer. Powered by Supabase Realtime Broadcast, Orbit Room syncs every keystroke, Bezier stroke, and floating emoji reaction instantaneously.
            </p>

            {/* Mode Toggle */}
            <div className="inline-flex p-1.5 rounded-2xl glass border border-white/10 mb-8">
              {modes.map((mode) => {
                const Icon = mode.icon;
                const isActive = activeMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setActiveMode(mode.id as "type" | "draw")}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                      isActive
                        ? "bg-gradient-to-r from-primary to-indigo-accent text-white shadow-lg shadow-primary/25"
                        : "text-textSecondary hover:text-white"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{mode.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Mode Card */}
            <div className="glass-panel rounded-3xl p-7 border border-white/10">
              <h3 className="font-display text-2xl font-bold text-white mb-3">
                {current.headline}
              </h3>
              <p className="text-sm sm:text-base text-textSecondary leading-relaxed mb-6">
                {current.description}
              </p>

              <div className="grid sm:grid-cols-2 gap-3">
                {current.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-white/90 bg-white/[0.03] px-3.5 py-2.5 rounded-xl border border-white/5"
                  >
                    <Sparkles className="w-4 h-4 text-orbital shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center gap-4 text-xs text-textSecondary">
                <span className="inline-flex items-center gap-1.5">
                  <PhoneCall className="w-3.5 h-3.5 text-success" />
                  Integrated Voice Call Toggle
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Send className="w-3.5 h-3.5 text-orbital" />
                  One-tap Send to Chat
                </span>
                <span>❤️ 😂 🔥 👏 😮 Live Reactions</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Real Device Screenshot */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 flex justify-center"
          >
            <div className="relative">
              <div className="absolute -inset-6 bg-gradient-to-tr from-primary/25 to-indigo-accent/25 rounded-[3.5rem] blur-2xl opacity-60 pointer-events-none" />
              <div className="relative w-[290px] sm:w-[320px] h-[600px] sm:h-[650px] rounded-[2.8rem] border-[7px] border-surface-elevated bg-surface shadow-2xl overflow-hidden ring-1 ring-white/10">
                <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-24 h-5 bg-black/90 rounded-full z-20 border border-white/10" />
                <AnimatePresence mode="wait">
                  <motion.img
                    key={current.image}
                    src={current.image}
                    alt={current.label}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28 }}
                    className="w-full h-full object-cover object-top"
                  />
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
