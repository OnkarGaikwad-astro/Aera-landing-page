"use client";

import { motion } from "framer-motion";
import {
  Hand,
  Layers,
  Database,
  Flame,
  HardDrive,
  Server,
  Sparkles,
  PhoneCall,
  Cpu,
} from "lucide-react";

const gestures = [
  { action: "Double-tap any message", result: "Opens the floating reaction pill bar right above the bubble" },
  { action: "Tap a message bubble", result: "Smoothly reveals/hides the timestamp below the bubble (zero overlap)" },
  { action: "Tap a reaction pill", result: "Toggles your reaction in real time over Broadcast" },
  { action: "Swipe right on a message", result: "Quick reply with haptic feedback" },
  { action: "Long-press a message", result: "Context menu (copy, reply, edit, delete, select)" },
  { action: "Long-press Send button", result: "Opens Schedule Message picker" },
  { action: "Pull down on Home", result: "Triggers custom Paper Plane flyover refresh" },
  { action: "Tap username in AppBar", result: "Opens Contact / Group Info, Chat Wallpaper & Remove/Exit" },
  { action: "Tap shield icon in AppBar", result: "Opens Vault Mode (E2EE) controls directly" },
  { action: "Mention @Aurex in chat", result: "Invokes Aurex AI with context memory & optional image vision" },
];

const stack = [
  {
    layer: "Client Framework",
    tech: "Flutter 3 / Dart 3.8+",
    purpose: "Cross-platform Android & Web UI, custom painters, 820px+ split-pane",
    icon: Layers,
  },
  {
    layer: "Database & Realtime",
    tech: "Supabase + pgvector",
    purpose: "Postgres, Media Storage, Realtime Broadcast (Orbit Room, reactions, typing)",
    icon: Database,
  },
  {
    layer: "Auth & Push Wakes",
    tech: "Firebase Auth + FCM v1",
    purpose: "Email/Google Sign-In, background call popups & inline reply notifications",
    icon: Flame,
  },
  {
    layer: "Local Persistence",
    tech: "Hive + SyncQueueService",
    purpose: "Instant cold starts, offline outbox queue, Vault keys, wallpapers",
    icon: HardDrive,
  },
  {
    layer: "AI & Embeddings",
    tech: "FastAPI · Gemini 2.5 · Cloudflare",
    purpose: "Vercel FastAPI backend, Gemini 2.5 Flash vision & 768-dim bge-base-en-v1.5",
    icon: Server,
  },
  {
    layer: "Voice Calling",
    tech: "flutter_webrtc + Metered TURN",
    purpose: "P2P & Group voice calling with NAT/CGNAT traversal up to 48 kHz HD",
    icon: PhoneCall,
  },
];

export default function GesturesAndArchitecture() {
  return (
    <>
      {/* Interactions & Gestures */}
      <section id="gestures" className="relative py-28 bg-background overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-orbital tracking-widest uppercase mb-3 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
              <Hand className="w-3.5 h-3.5" />
              Interactions &amp; Gestures
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
              Fluid by <span className="text-gradient-primary">Touch</span>
            </h2>
            <p className="text-textSecondary text-lg">
              Every micro-interaction is tuned with haptics, spring curves, and clutter-free AppBar menus.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {gestures.map((g, idx) => (
              <motion.div
                key={g.action}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: idx * 0.03 }}
                className="glass rounded-2xl p-5 border border-white/5 hover:border-primary/30 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4"
              >
                <span className="font-display font-semibold text-white text-sm sm:text-base shrink-0">
                  {g.action}
                </span>
                <span className="text-xs sm:text-sm text-textSecondary sm:text-right">
                  {g.result}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture & Tech Stack */}
      <section id="architecture" className="relative py-28 bg-surface/50 border-t border-white/5 overflow-hidden">
        <div className="absolute right-0 top-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-orbital tracking-widest uppercase mb-3 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
                <Cpu className="w-3.5 h-3.5" />
                Architecture &amp; Stack
              </span>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
                Engineered for <span className="text-gradient-primary">Low Latency</span>
              </h2>
              <p className="text-textSecondary text-lg">
                Offline-first Hive caching paired with Supabase Realtime Broadcast, FastAPI background vector indexing, and Metered TURN WebRTC.
              </p>
            </div>

            <div className="glass px-5 py-3.5 rounded-2xl border border-white/10 text-xs text-textSecondary space-y-1">
              <div className="flex items-center gap-2 text-white font-semibold">
                <Sparkles className="w-4 h-4 text-orbital" />
                <span>FastAPI Backend Optimizations</span>
              </div>
              <p>Async BackgroundTasks &bull; 5-min token cache &bull; ThreadPoolExecutor push fan-out</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {stack.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.layer}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="glass-panel rounded-3xl p-6 border border-white/8 hover:border-primary/35 transition-all"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-orbital" />
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-textSecondary font-medium">
                        {item.layer}
                      </p>
                      <h3 className="font-display font-bold text-white text-base">
                        {item.tech}
                      </h3>
                    </div>
                  </div>
                  <p className="text-sm text-textSecondary leading-relaxed">
                    {item.purpose}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
