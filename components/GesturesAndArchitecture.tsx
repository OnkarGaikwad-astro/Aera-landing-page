"use client";

import { motion } from "framer-motion";

const gestures = [
  { action: "Double-tap any message", result: "Floating reaction pill bar right above the bubble" },
  { action: "Tap a message bubble", result: "Reveals or hides timestamp below the bubble (zero overlap)" },
  { action: "Tap a reaction pill", result: "Toggles your reaction over Realtime Broadcast" },
  { action: "Swipe right on a message", result: "Quick reply with haptic feedback" },
  { action: "Long-press a message", result: "Copy, reply, edit, delete, or multi-select" },
  { action: "Long-press Send button", result: "Opens Schedule Message picker" },
  { action: "Pull down on Home", result: "Triggers Paper Plane flyover refresh" },
  { action: "Tap username in AppBar", result: "Contact / Group Info, Chat Wallpaper & Remove/Exit" },
  { action: "Tap shield icon in AppBar", result: "Opens Vault Mode (E2EE) controls directly" },
  { action: "Mention @Aurex in chat", result: "Invokes Aurex AI with context memory & vision" },
];

const stack = [
  {
    layer: "Client",
    tech: "Flutter 3 / Dart 3.8+",
    detail: "Android & Web UI, custom painters, 820px+ split-pane layout",
  },
  {
    layer: "Data & Realtime",
    tech: "Supabase + pgvector",
    detail: "Postgres, Media Storage, Realtime Broadcast (Orbit Room, reactions)",
  },
  {
    layer: "Auth & Push",
    tech: "Firebase Auth + FCM v1",
    detail: "Email/Google Sign-In, background call popups & inline replies",
  },
  {
    layer: "Offline Cache",
    tech: "Hive + SyncQueueService",
    detail: "Instant cold starts, ordered outbox retries, Vault keys, wallpapers",
  },
  {
    layer: "AI & Vectors",
    tech: "FastAPI · Gemini 2.5 · Cloudflare",
    detail: "Vercel FastAPI, Gemini 2.5 Flash vision & 768-dim bge-base-en-v1.5",
  },
  {
    layer: "Voice Calling",
    tech: "flutter_webrtc + Metered TURN",
    detail: "P2P & Group voice with NAT/CGNAT traversal up to 48 kHz HD",
  },
];

export default function GesturesAndArchitecture() {
  return (
    <>
      {/* Gestures */}
      <section id="gestures" className="py-24 sm:py-32 border-t border-white/[0.06] bg-[#07080C]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs tracking-[0.16em] text-[#3B82F6] uppercase mb-3">
                05 / Interactions
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#F4F4F0] mb-4">
                Built for muscle memory.
              </h2>
              <p className="text-sm text-[#8A8F98] leading-relaxed">
                Only Live Type &amp; Draw, Voice Call, and <code className="font-mono text-[#F4F4F0]">⋮</code> stay
                visible in the AppBar. Everything else lives cleanly in gestures and sheets.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {gestures.map((g, idx) => (
                <motion.div
                  key={g.action}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, margin: "-20px" }}
                  transition={{ duration: 0.3, delay: idx * 0.02 }}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-6"
                >
                  <span className="font-medium text-sm text-[#F4F4F0]">{g.action}</span>
                  <span className="text-xs sm:text-sm text-[#8A8F98] sm:text-right">{g.result}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Architecture */}
      <section id="architecture" className="py-24 sm:py-32 border-t border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="font-mono text-xs tracking-[0.16em] text-[#3B82F6] uppercase mb-3">
                06 / Architecture
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#F4F4F0]">
                Low-latency stack.
              </h2>
            </div>
            <p className="font-mono text-xs text-[#8A8F98] max-w-sm">
              Async FastAPI BackgroundTasks &bull; 5-min OAuth/API key cache &bull; ThreadPoolExecutor FCM fan-out
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/[0.08]">
            {stack.map((item) => (
              <div
                key={item.layer}
                className="p-6 sm:p-7 border-r border-b border-white/[0.08] bg-[#050608] hover:bg-[#0B0D12] transition-colors"
              >
                <p className="font-mono text-[11px] text-[#3B82F6] uppercase tracking-wider mb-2">
                  {item.layer}
                </p>
                <h3 className="font-display text-lg font-bold text-[#F4F4F0] mb-2">
                  {item.tech}
                </h3>
                <p className="text-sm text-[#8A8F98] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
