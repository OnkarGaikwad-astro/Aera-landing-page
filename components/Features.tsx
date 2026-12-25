"use client";

import { motion, Variants } from "framer-motion";
import {
  Shield,
  Timer,
  Rocket,
  Brain,
  PhoneCall,
  Heart,
  Clock,
  Send,
  Palette,
  WifiOff,
} from "lucide-react";

const features = [
  {
    title: "Vault Mode (E2EE)",
    badge: "SHA-256 CTR + HMAC",
    description:
      "Pure-Dart authenticated symmetric encryption (enc:v1) with per-chat passphrases stored locally in Hive and a monochrome shield toggle right in the AppBar.",
    icon: Shield,
    color: "from-blue-500 to-cyan-400",
  },
  {
    title: "Vanish Mode",
    badge: "Offline-Safe TTL",
    description:
      "Zero-migration ephemeral envelopes with a live 1-second countdown inside each bubble. VanishService purges expired messages even after airplane mode.",
    icon: Timer,
    color: "from-indigo-500 to-purple-500",
  },
  {
    title: "Orbit Room — Live Type & Draw",
    badge: "Realtime Broadcast",
    description:
      "Watch every keystroke appear live or sketch together on a normalized Bezier canvas with 6 swatches, 3 brush widths, 2x PNG export & floating emoji reactions.",
    icon: Rocket,
    color: "from-primary to-indigo-accent",
  },
  {
    title: "Aurex AI & Vector Search",
    badge: "Gemini 2.5 + pgvector",
    description:
      "Inline @Aurex mentions with Vision & summarized memory, plus 768-dim Cloudflare bge-base-en-v1.5 semantic search with key-accurate jump & highlight.",
    icon: Brain,
    color: "from-violet-500 to-fuchsia-400",
  },
  {
    title: "Native WebRTC Voice Calling",
    badge: "HD 48 kHz + TURN",
    description:
      "Low-latency 1-to-1 & Group Voice Calls via flutter_webrtc + Metered TURN/STUN, blurred squircle overlay, quick-reply decline & background FCM popups.",
    icon: PhoneCall,
    color: "from-emerald-400 to-teal-500",
  },
  {
    title: "Live Reactions & Timestamps",
    badge: "Spring Pill Bar",
    description:
      "Double-tap any bubble for a floating reaction bar synced over Realtime Broadcast & Hive. Tap any bubble to reveal its timestamp with zero overlap.",
    icon: Heart,
    color: "from-rose-500 to-pink-500",
  },
  {
    title: "Scheduled Messages",
    badge: "Long-Press Send",
    description:
      "Long-press the Send button to schedule any message for later delivery. Stored locally in Hive with a live manage banner and native scheduled bubbles.",
    icon: Clock,
    color: "from-amber-400 to-orange-500",
  },
  {
    title: "Paper Plane Pull-to-Refresh",
    badge: "24-Segment Bezier",
    description:
      "Custom-painted Paper Plane pull-to-refresh with escalating haptic pulse cadence (190ms to 65ms), rubber-band tilt, and a full-screen contrail flyover.",
    icon: Send,
    color: "from-sky-400 to-blue-600",
  },
  {
    title: "Custom Wallpapers & Clean UI",
    badge: "Keyboard-Locked",
    description:
      "7 cosmic presets (Planet, Cosmos, Teal, Aurora, Noir, Dusk) plus gallery images with automatic legibility scrim, keyboard-locked rendering & 820px+ split-pane.",
    icon: Palette,
    color: "from-cyan-400 to-indigo-400",
  },
  {
    title: "Offline-First Sync & Slim Strip",
    badge: "Hive + SyncQueue",
    description:
      "Instant cold starts via Hive local cache, ordered SyncQueueService outbox retries, and an auto-hide NetworkStatusStrip that vanishes once synced.",
    icon: WifiOff,
    color: "from-slate-400 to-blue-400",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 110,
      damping: 16,
    },
  },
};

export default function Features() {
  return (
    <section id="features" className="relative py-28 bg-background overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-primary/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
          >
            <span className="inline-block text-xs font-semibold text-orbital tracking-widest uppercase mb-3 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
              Flagship Features
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-5">
              Zero Bloat. <span className="text-gradient-primary">Every Detail Engineered.</span>
            </h2>
            <p className="text-lg text-textSecondary">
              Built in Flutter &amp; Dart 3.8+ with custom painters, Hive offline persistence, and Supabase Realtime — all inside a ~21 MB split-ABI APK.
            </p>
          </motion.div>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                className={`group relative glass p-7 rounded-3xl transition-all duration-300 hover:shadow-[0_0_40px_-15px_rgba(59,130,246,0.35)] hover:-translate-y-1.5 border border-white/5 hover:border-primary/35 overflow-hidden ${
                  index === 9 ? "sm:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div
                      className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${feature.color} p-[1px] shadow-lg`}
                    >
                      <div className="w-full h-full bg-surface rounded-2xl flex items-center justify-center">
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-textSecondary">
                      {feature.badge}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-white mb-2.5">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-textSecondary leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
