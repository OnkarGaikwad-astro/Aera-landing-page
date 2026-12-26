"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, X, Maximize2 } from "lucide-react";

const screens = [
  {
    name: "Home & Paper Plane Refresh",
    caption: "Custom wallpapers, meaning search chips & live previews",
    image: "/screenshots/home_latest.png",
  },
  {
    name: "1-to-1 Chat & @Aurex",
    caption: "Inline @Aurex, link cards, Vault & live reactions",
    image: "/screenshots/chat_latest.png",
  },
  {
    name: "Aurex AI Assistant",
    caption: "Dedicated AI chat with summarized conversation memory",
    image: "/screenshots/aurex_latest.png",
  },
  {
    name: "Orbit Room — Live Type",
    caption: "Character-by-character typing over Realtime Broadcast",
    image: "/screenshots/live_type_latest.png",
  },
  {
    name: "Orbit Room — Live Draw",
    caption: "Normalized Bezier canvas, eraser & 2x PNG export",
    image: "/screenshots/live_draw_latest.png",
  },
  {
    name: "Settings & Wallpapers",
    caption: "AI context, call quality (48 kHz), vanish & wallpaper controls",
    image: "/screenshots/settings_latest.png",
  },
];

export default function Screenshots() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<(typeof screens)[number] | null>(null);

  const scroll = (dir: "left" | "right") => {
    if (containerRef.current) {
      containerRef.current.scrollBy({
        left: dir === "right" ? 320 : -320,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="screenshots" className="relative py-24 sm:py-32 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-6 mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div>
          <p className="font-mono text-xs tracking-[0.16em] text-[#3B82F6] uppercase mb-3">
            04 / Device Captures
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#F4F4F0]">
            Captured straight from Android.
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scroll("left")}
            aria-label="Scroll left"
            className="w-10 h-10 rounded-xl bg-[#0B0D12] border border-white/[0.08] hover:border-white/25 flex items-center justify-center text-[#F4F4F0] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scroll("right")}
            aria-label="Scroll right"
            className="w-10 h-10 rounded-xl bg-[#0B0D12] border border-white/[0.08] hover:border-white/25 flex items-center justify-center text-[#F4F4F0] transition-colors"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div
        ref={containerRef}
        className="flex gap-6 overflow-x-auto px-6 md:px-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))] pb-6 snap-x snap-mandatory hide-scrollbar"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {screens.map((screen, index) => (
          <motion.div
            key={screen.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            onClick={() => setSelected(screen)}
            className="snap-center shrink-0 w-[250px] sm:w-[275px] group cursor-pointer"
          >
            <div className="relative h-[510px] sm:h-[550px] rounded-[2.2rem] border-[5px] border-[#1A1E29] bg-[#0B0D12] overflow-hidden transition-transform duration-300 group-hover:-translate-y-2 ring-1 ring-white/[0.06] group-hover:ring-white/20">
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-3.5 bg-black rounded-full z-20" />
              <img
                src={screen.image}
                alt={screen.name}
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-black/60 backdrop-blur border border-white/15 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20">
                <Maximize2 className="w-3.5 h-3.5 text-white" />
              </div>
            </div>

            <div className="mt-4 px-1">
              <h3 className="font-display font-semibold text-[#F4F4F0] text-sm">
                {screen.name}
              </h3>
              <p className="text-xs text-[#8A8F98] mt-1 leading-relaxed">
                {screen.caption}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-sm w-full bg-[#0B0D12] border border-white/15 rounded-3xl p-4 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close"
                className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-[#1A1E29] border border-white/15 flex items-center justify-center text-white hover:bg-[#3B82F6] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="rounded-2xl overflow-hidden bg-[#050608] max-h-[75vh]">
                <img
                  src={selected.image}
                  alt={selected.name}
                  className="w-full h-full object-contain max-h-[75vh] mx-auto"
                />
              </div>
              <div className="mt-3 text-center">
                <h4 className="font-display font-semibold text-[#F4F4F0] text-base">
                  {selected.name}
                </h4>
                <p className="text-xs text-[#8A8F98] mt-1">{selected.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
