"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  MessageSquare,
  Sparkles,
  Type,
  PenTool,
  Settings,
  ArrowLeft,
  ArrowRight,
  X,
  Maximize2,
} from "lucide-react";

const screens = [
  {
    name: "Home & Paper Plane Refresh",
    icon: Home,
    color: "from-blue-500 to-cyan-400",
    desc: "Custom wallpapers, meaning search chips & live previews.",
    image: "/screenshots/home_latest.png",
  },
  {
    name: "1-to-1 Chat & @Aurex",
    icon: MessageSquare,
    color: "from-primary to-indigo-accent",
    desc: "Inline @Aurex, link cards, Vault Mode & live reactions.",
    image: "/screenshots/chat_latest.png",
  },
  {
    name: "Aurex AI Assistant",
    icon: Sparkles,
    color: "from-violet-500 to-fuchsia-400",
    desc: "Dedicated AI chat with summarized conversation memory.",
    image: "/screenshots/aurex_latest.png",
  },
  {
    name: "Orbit Room — Live Type",
    icon: Type,
    color: "from-sky-400 to-blue-600",
    desc: "Character-by-character typing over Supabase Realtime Broadcast.",
    image: "/screenshots/live_type_latest.png",
  },
  {
    name: "Orbit Room — Live Draw",
    icon: PenTool,
    color: "from-emerald-400 to-teal-500",
    desc: "Normalized Bezier canvas, BlendMode.clear eraser & 2x PNG export.",
    image: "/screenshots/live_draw_latest.png",
  },
  {
    name: "Settings & Wallpapers",
    icon: Settings,
    color: "from-amber-400 to-orange-500",
    desc: "AI context, call quality (48 kHz), vanish & wallpaper controls.",
    image: "/screenshots/settings_latest.png",
  },
];

export default function Screenshots() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<(typeof screens)[number] | null>(null);

  const scroll = (dir: "left" | "right") => {
    if (containerRef.current) {
      containerRef.current.scrollBy({
        left: dir === "right" ? 340 : -340,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="screenshots" className="relative py-28 bg-surface/40 border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="max-w-2xl"
        >
          <span className="inline-block text-xs font-semibold text-orbital tracking-widest uppercase mb-3 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
            Real Device Captures
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            A Glimpse Inside <span className="text-gradient-primary">Aera</span>
          </h2>
          <p className="text-lg text-textSecondary">
            Captured directly from Android via <code className="text-orbital font-mono text-sm">adb</code>. Click any screen to inspect it full-size.
          </p>
        </motion.div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => scroll("left")}
            aria-label="Scroll screenshots left"
            className="flex items-center justify-center w-11 h-11 rounded-full glass hover:bg-white/10 transition-colors border border-white/10"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <button
            type="button"
            onClick={() => scroll("right")}
            aria-label="Scroll screenshots right"
            className="flex items-center justify-center w-11 h-11 rounded-full glass hover:bg-white/10 transition-colors border border-white/10"
          >
            <ArrowRight className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>

      <div className="relative w-full">
        <div className="absolute top-0 bottom-0 left-0 w-6 md:w-24 bg-gradient-to-r from-background/90 to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-6 md:w-24 bg-gradient-to-l from-background/90 to-transparent z-10 pointer-events-none" />

        <div
          ref={containerRef}
          className="flex gap-7 overflow-x-auto px-6 md:px-24 pb-8 pt-4 snap-x snap-mandatory hide-scrollbar"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {screens.map((screen, index) => {
            const Icon = screen.icon;
            return (
              <motion.div
                key={screen.name}
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                onClick={() => setSelected(screen)}
                className="snap-center shrink-0 w-[260px] sm:w-[290px] group cursor-pointer"
              >
                {/* Device Frame */}
                <div className="relative h-[540px] sm:h-[580px] rounded-[2.4rem] border-[6px] border-surface-elevated bg-surface shadow-2xl overflow-hidden transition-all duration-300 group-hover:-translate-y-2.5 group-hover:shadow-[0_20px_60px_-15px_rgba(59,130,246,0.45)] ring-1 ring-white/10">
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-4 bg-black/90 rounded-full z-20" />
                  <img
                    src={screen.image}
                    alt={screen.name}
                    className="w-full h-full object-cover object-top"
                  />

                  {/* Subtle zoom icon on hover */}
                  <div className="absolute top-4 right-4 w-8 h-8 rounded-full glass border border-white/15 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-30">
                    <Maximize2 className="w-4 h-4 text-white" />
                  </div>
                </div>

                {/* Caption below frame */}
                <div className="mt-4 px-1">
                  <div className="flex items-center gap-2 mb-1">
                    <div className={`w-6 h-6 rounded-lg bg-gradient-to-br ${screen.color} flex items-center justify-center`}>
                      <Icon className="w-3.5 h-3.5 text-white" />
                    </div>
                    <h3 className="font-display font-semibold text-white text-base">
                      {screen.name}
                    </h3>
                  </div>
                  <p className="text-xs text-textSecondary leading-relaxed">
                    {screen.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-md w-full glass-panel rounded-3xl p-4 border border-white/15 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close preview"
                className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-surface-elevated border border-white/15 flex items-center justify-center text-white hover:bg-primary transition-colors z-10"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="rounded-2xl overflow-hidden bg-background max-h-[75vh]">
                <img
                  src={selected.image}
                  alt={selected.name}
                  className="w-full h-full object-contain max-h-[75vh] mx-auto"
                />
              </div>
              <div className="mt-4 text-center px-2">
                <h4 className="font-display font-bold text-white text-lg">
                  {selected.name}
                </h4>
                <p className="text-sm text-textSecondary mt-1">{selected.desc}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
