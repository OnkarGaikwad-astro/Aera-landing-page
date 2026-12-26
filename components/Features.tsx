"use client";

import { useState } from "react";
import { motion } from "framer-motion";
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
    id: "01",
    title: "Vault Mode (E2EE)",
    tag: "SHA-256 CTR + HMAC",
    description:
      "Pure-Dart authenticated symmetric encryption (enc:v1) with per-chat Hive passphrases and a monochrome AppBar shield.",
    icon: Shield,
  },
  {
    id: "02",
    title: "Vanish Mode",
    tag: "Offline-Safe TTL",
    description:
      "Zero-migration ephemeral envelopes with a live 1-second countdown and automatic VanishService purge on launch or resume.",
    icon: Timer,
  },
  {
    id: "03",
    title: "Orbit Room — Live Type & Draw",
    tag: "Realtime Broadcast",
    description:
      "Character-by-character co-typing and normalized 0.0–1.0 Bezier sketching with 6 swatches, 3 widths, eraser & 2x PNG export.",
    icon: Rocket,
  },
  {
    id: "04",
    title: "Aurex AI & Vector Search",
    tag: "Gemini 2.5 + pgvector",
    description:
      "Inline @Aurex mentions with Vision & summarized memory, plus 768-dim Cloudflare embeddings for meaning-based message search.",
    icon: Brain,
  },
  {
    id: "05",
    title: "WebRTC Voice Calling",
    tag: "HD 48 kHz + TURN",
    description:
      "1-to-1 & Group Voice Calls via flutter_webrtc + Metered TURN/STUN, squircle overlay, quick-reply decline & FCM call popups.",
    icon: PhoneCall,
  },
  {
    id: "06",
    title: "Live Reactions & Timestamps",
    tag: "Curves.easeOutBack",
    description:
      "Double-tap floating reaction pill bar synced over Broadcast & Hive. Tap any bubble to reveal its timestamp with zero overlap.",
    icon: Heart,
  },
  {
    id: "07",
    title: "Scheduled Messages",
    tag: "Long-Press Send",
    description:
      "Long-press Send to schedule messages for later delivery, stored in Hive with a live manage banner and native scheduled bubbles.",
    icon: Clock,
  },
  {
    id: "08",
    title: "Paper Plane Pull-to-Refresh",
    tag: "24-Segment Bezier",
    description:
      "Escalating haptic cadence (190ms to 65ms) on pull with a full-screen tapering ribbon contrail flyover across your contacts.",
    icon: Send,
  },
  {
    id: "09",
    title: "Custom Wallpapers & Clean UI",
    tag: "Keyboard-Locked",
    description:
      "7 cosmic presets plus gallery images with automatic legibility scrim, keyboard-locked rendering & 820px+ desktop split-pane.",
    icon: Palette,
  },
  {
    id: "10",
    title: "Offline-First Sync & Slim Strip",
    tag: "Hive + SyncQueue",
    description:
      "Instant cold starts via Hive cache, ordered SyncQueueService retries, and an auto-hide NetworkStatusStrip that vanishes once synced.",
    icon: WifiOff,
  },
];

function FeatureCell({
  feature,
  idx,
}: {
  feature: (typeof features)[number];
  idx: number;
}) {
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false });
  const Icon = feature.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35, delay: (idx % 2) * 0.05 }}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setCoords({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          active: true,
        });
      }}
      onPointerLeave={() => setCoords((c) => ({ ...c, active: false }))}
      className="relative group p-6 sm:p-8 border-r border-b border-white/[0.08] bg-[#050608] overflow-hidden"
    >
      {/* Interactive pointer-tracking spotlight */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(320px circle at ${coords.x}px ${coords.y}px, rgba(59, 130, 246, 0.09), transparent 70%)`,
        }}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-[#8E95A2]">{feature.id}</span>
            <motion.div
              whileHover={{ scale: 1.08, rotate: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 18 }}
              className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center group-hover:border-[#7DD3FC]/40 transition-colors"
            >
              <Icon className="w-4 h-4 text-[#F5F3EE] group-hover:text-[#7DD3FC] transition-colors" />
            </motion.div>
          </div>
          <span className="font-mono text-[11px] text-[#8E95A2] px-2 py-0.5 rounded bg-white/[0.03] border border-white/[0.06]">
            {feature.tag}
          </span>
        </div>

        <h3 className="font-display text-xl font-bold text-[#F5F3EE] mb-2">
          {feature.title}
        </h3>
        <p className="text-sm text-[#8E95A2] leading-relaxed">
          {feature.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-32 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-14">
          <p className="font-mono text-xs tracking-[0.16em] text-[#3B82F6] uppercase mb-3">
            02 / Capabilities
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#F5F3EE] mb-4">
            Built without bloat.
          </h2>
          <p className="text-base sm:text-lg text-[#8E95A2]">
            Every feature engineered directly in Dart &amp; Flutter — no heavy wrappers,
            compiled to a ~21 MB split-per-ABI Android APK.
          </p>
        </div>

        <div className="grid md:grid-cols-2 border-t border-l border-white/[0.08]">
          {features.map((feature, idx) => (
            <FeatureCell key={feature.id} feature={feature} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
