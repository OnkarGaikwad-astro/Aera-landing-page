"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  Search,
  Eye,
  Database,
  MessageSquareCode,
  Crosshair,
} from "lucide-react";

const capabilities = [
  {
    name: "Inline @Aurex Mentions",
    desc: "Summon Aurex inside any 1-to-1 or group chat.",
    icon: MessageSquareCode,
  },
  {
    name: "Vision & Context Memory",
    desc: "Analyzes attached/replied images + 4 / 8 / 14 msg memory.",
    icon: Eye,
  },
  {
    name: "768-Dim Vector Search",
    desc: "Cloudflare bge-base-en-v1.5 embeddings in Supabase pgvector.",
    icon: Database,
  },
  {
    name: "Key-Accurate Jump",
    desc: "GlobalKey scroll lands on the exact matched bubble with 1.2s pulse.",
    icon: Crosshair,
  },
];

export default function AIAssistant() {
  return (
    <section id="ai-assistant" className="relative py-28 bg-background overflow-hidden">
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-indigo-accent/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-14 items-center">
          {/* Left Visual: Real Aurex AI Screenshot + Floating Context Chips */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative flex items-center justify-center order-2 lg:order-1"
          >
            <div className="relative">
              <div className="absolute -inset-6 bg-gradient-to-tr from-indigo-accent/25 to-primary/25 rounded-[3.5rem] blur-2xl opacity-60 pointer-events-none" />
              <div className="relative w-[285px] sm:w-[315px] h-[595px] sm:h-[640px] rounded-[2.8rem] border-[7px] border-surface-elevated bg-surface shadow-2xl overflow-hidden ring-1 ring-white/10">
                <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-24 h-5 bg-black/90 rounded-full z-20 border border-white/10" />
                <img
                  src="/screenshots/aurex_latest.png"
                  alt="Aurex AI Assistant Screen"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Floating Chips */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:flex absolute -top-4 -right-10 glass px-4 py-2.5 rounded-2xl border border-white/10 text-xs font-semibold text-white shadow-xl items-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-orbital" />
                <span>Gemini 2.5 Flash</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                className="hidden sm:flex absolute bottom-14 -left-10 glass px-4 py-2.5 rounded-2xl border border-white/10 text-xs font-semibold text-white shadow-xl items-center gap-2"
              >
                <Search className="w-4 h-4 text-success" />
                <span>pgvector Semantic Match</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 order-1 lg:order-2"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-accent/15 border border-indigo-accent/30 text-accent w-fit mb-6">
              <Sparkles className="w-4 h-4" />
              <span className="text-xs font-semibold uppercase tracking-wider">
                Aurex AI &amp; Semantic Vector Search
              </span>
            </div>

            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Intelligence Built Into <br className="hidden md:block" />
              <span className="text-gradient-primary">Every Conversation</span>
            </h2>

            <p className="text-lg text-textSecondary mb-9 leading-relaxed">
              Mention <code className="px-2 py-0.5 rounded-md bg-white/10 text-orbital font-mono text-sm">@Aurex</code> inline in any 1-to-1 or group chat, or open the dedicated{" "}
              <strong className="text-white">Aurex AI Chatbot</strong>. Backed by a FastAPI backend on Vercel, Gemini 2.5 Flash, and 768-dim Cloudflare Workers AI embeddings stored in Supabase{" "}
              <code className="px-2 py-0.5 rounded-md bg-white/10 text-orbital font-mono text-sm">pgvector</code>.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {capabilities.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.name}
                    className="p-5 rounded-2xl glass border border-white/5 hover:border-primary/35 transition-all group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center mb-3.5 group-hover:bg-primary/25 transition-colors">
                      <Icon className="w-5 h-5 text-orbital" />
                    </div>
                    <h3 className="font-display font-semibold text-white mb-1.5">
                      {item.name}
                    </h3>
                    <p className="text-sm text-textSecondary leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
