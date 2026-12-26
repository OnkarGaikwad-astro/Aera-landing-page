"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Sparkles, Crosshair } from "lucide-react";

const queries = [
  {
    id: "flight",
    label: '"boarding pass screenshot"',
    matchId: "msg-2",
    note: "768-dim pgvector cosine match -> GlobalKey scroll + 1.2s pulse",
  },
  {
    id: "dinner",
    label: '"sushi place on Friday"',
    matchId: "msg-1",
    note: "Semantic match without exact keyword overlap",
  },
  {
    id: "aurex",
    label: '"@Aurex summarize"',
    matchId: "msg-3",
    note: "Gemini 2.5 Flash + 8-message summarized context memory",
  },
];

const mockMessages = [
  {
    id: "msg-1",
    sender: "Aarav",
    text: "Let's grab ramen or sashimi near Indiranagar this Friday at 8?",
    time: "19:42",
  },
  {
    id: "msg-2",
    sender: "You",
    text: "Uploaded flight_QR_BLR.png — gate 14 closes at 06:15 AM.",
    time: "20:05",
  },
  {
    id: "msg-3",
    sender: "@Aurex",
    text: "Summary: Friday 8 PM dinner in Indiranagar; Saturday 06:15 AM flight from Gate 14.",
    time: "20:06",
    isAi: true,
  },
];

export default function AIAssistant() {
  const [activeQuery, setActiveQuery] = useState(queries[0]);

  return (
    <section id="ai-assistant" className="relative py-24 sm:py-32 border-t border-white/[0.06] bg-[#07080C]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Real Aurex AI Device Capture */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex justify-center order-2 lg:order-1"
          >
            <div className="relative w-[265px] sm:w-[290px] h-[540px] sm:h-[580px] rounded-[2.4rem] border-[6px] border-[#1F2330] bg-[#050608] shadow-[0_30px_80px_rgba(0,0,0,0.75)] overflow-hidden ring-1 ring-white/10">
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-4 bg-black rounded-full z-20" />
              <img
                src="/screenshots/aurex_latest.png"
                alt="Aurex AI Assistant"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </motion.div>

          {/* Right: Interactive Semantic Search & @Aurex Demo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7 order-1 lg:order-2"
          >
            <p className="font-mono text-xs tracking-[0.16em] text-[#3B82F6] uppercase mb-3">
              03 / Aurex AI &amp; pgvector
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#F4F4F0] mb-5">
              Search by meaning. <br />
              Ask <span className="text-[#93C5FD]">@Aurex</span> inline.
            </h2>
            <p className="text-base text-[#8A8F98] leading-relaxed mb-8 max-w-xl">
              Powered by Gemini 2.5 Flash on FastAPI and 768-dim Cloudflare{" "}
              <code className="font-mono text-xs text-[#F4F4F0] px-1.5 py-0.5 rounded bg-white/[0.06]">
                @cf/baai/bge-base-en-v1.5
              </code>{" "}
              vectors in Supabase <code className="font-mono text-xs text-[#F4F4F0]">pgvector</code>.
              Tap a query below to see Key-Accurate Jump &amp; Highlight in action:
            </p>

            {/* Query Chips */}
            <div className="flex flex-wrap gap-2 mb-5">
              {queries.map((q) => (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setActiveQuery(q)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-mono text-xs border transition-all ${
                    activeQuery.id === q.id
                      ? "bg-[#3B82F6]/15 border-[#3B82F6]/50 text-[#93C5FD]"
                      : "bg-[#0B0D12] border-white/[0.08] text-[#8A8F98] hover:text-[#F4F4F0]"
                  }`}
                >
                  <Search className="w-3 h-3" />
                  <span>{q.label}</span>
                </button>
              ))}
            </div>

            {/* Simulated Thread with Key-Accurate Pulse */}
            <div className="rounded-2xl bg-[#0B0D12] border border-white/[0.08] p-5 space-y-3">
              {mockMessages.map((msg) => {
                const isMatch = activeQuery.matchId === msg.id;
                return (
                  <motion.div
                    key={`${msg.id}-${activeQuery.id}`}
                    animate={
                      isMatch
                        ? {
                            borderColor: [
                              "rgba(59,130,246,0.9)",
                              "rgba(147,197,253,0.4)",
                              "rgba(59,130,246,0.7)",
                            ],
                            scale: [1, 1.01, 1],
                          }
                        : {}
                    }
                    transition={{ duration: 1.2 }}
                    className={`p-3.5 rounded-xl border transition-colors ${
                      isMatch
                        ? "bg-[#3B82F6]/10 border-[#3B82F6]/60"
                        : "bg-[#050608] border-white/[0.05] opacity-60"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#F4F4F0]">
                        {msg.isAi && <Sparkles className="w-3 h-3 text-[#93C5FD]" />}
                        {msg.sender}
                      </span>
                      <span className="font-mono text-[10px] text-[#8A8F98]">{msg.time}</span>
                    </div>
                    <p className="text-sm text-[#F4F4F0]/90">{msg.text}</p>
                  </motion.div>
                );
              })}

              <div className="pt-2 flex items-center gap-2 font-mono text-[11px] text-[#8A8F98]">
                <Crosshair className="w-3.5 h-3.5 text-[#3B82F6]" />
                <span>{activeQuery.note}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
