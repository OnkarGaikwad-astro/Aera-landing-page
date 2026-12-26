"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  PenTool,
  Type,
  Shield,
  ShieldOff,
  Timer,
  Send,
  RotateCcw,
  Sparkles,
} from "lucide-react";

const SWATCHES = ["#F4F4F0", "#3B82F6", "#22C55E", "#F59E0B", "#EC4899", "#A855F7"];
const WIDTHS = [
  { label: "S", size: 2.5 },
  { label: "M", size: 5.5 },
  { label: "L", size: 10 },
];
const EMOJIS = ["❤️", "😂", "🔥", "👏", "😮"];

interface FloatingEmoji {
  id: number;
  emoji: string;
  x: number;
}

export default function InteractivePlayground() {
  const [tab, setTab] = useState<"orbit" | "vault" | "plane">("orbit");

  // Orbit Room state
  const [orbitMode, setOrbitMode] = useState<"draw" | "type">("draw");
  const [color, setColor] = useState(SWATCHES[1]);
  const [brushSize, setBrushSize] = useState(WIDTHS[1].size);
  const [typedText, setTypedText] = useState("Hey, sketching our Orbit Room idea in real time...");
  const [floatingEmojis, setFloatingEmojis] = useState<FloatingEmoji[]>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const emojiIdRef = useRef(0);

  // Vault & Vanish state
  const [vaultLocked, setVaultLocked] = useState(false);
  const [vanishSeconds, setVanishSeconds] = useState(10);
  const [vanished, setVanished] = useState(false);

  // Paper Plane state
  const [planeKey, setPlaneKey] = useState(0);
  const [planeFlying, setPlaneFlying] = useState(false);

  // Initialize canvas with a clean starter stroke so it looks alive immediately
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || orbitMode !== "draw" || tab !== "orbit") return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    // Draw a subtle starter orbital curve
    ctx.strokeStyle = "#3B82F6";
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(rect.width * 0.18, rect.height * 0.62);
    ctx.quadraticCurveTo(
      rect.width * 0.5,
      rect.height * 0.22,
      rect.width * 0.82,
      rect.height * 0.52
    );
    ctx.stroke();

    ctx.strokeStyle = "#F4F4F0";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(rect.width * 0.52, rect.height * 0.44, 18, 0, Math.PI * 2);
    ctx.stroke();
  }, [orbitMode, tab]);

  // Vanish countdown ticker
  useEffect(() => {
    if (tab !== "vault" || vanished) return;
    const id = setInterval(() => {
      setVanishSeconds((prev) => {
        if (prev <= 1) {
          setVanished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [tab, vanished]);

  const getPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    lastPointRef.current = getPos(e);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || !lastPointRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx) return;
    const pt = getPos(e);
    ctx.strokeStyle = color;
    ctx.lineWidth = brushSize;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
    lastPointRef.current = pt;
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
    lastPointRef.current = null;
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const spawnEmoji = (emoji: string) => {
    emojiIdRef.current += 1;
    const id = emojiIdRef.current;
    const x = 18 + ((id * 23) % 64);
    setFloatingEmojis((prev) => [...prev.slice(-10), { id, emoji, x }]);
    setTimeout(() => {
      setFloatingEmojis((prev) => prev.filter((item) => item.id !== id));
    }, 1500);
  };

  const triggerPlane = () => {
    setPlaneKey((k) => k + 1);
    setPlaneFlying(true);
    setTimeout(() => setPlaneFlying(false), 1400);
  };

  return (
    <section id="playground" className="relative py-24 sm:py-32 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-xs tracking-[0.16em] text-[#3B82F6] uppercase mb-3">
              01 / Interactive Sandbox
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#F4F4F0]">
              Feel how Aera moves.
            </h2>
          </div>

          {/* Minimal Tab Switcher */}
          <div className="inline-flex p-1 rounded-xl bg-[#0B0D12] border border-white/[0.08] w-fit">
            {[
              { id: "orbit", label: "Orbit Room" },
              { id: "vault", label: "Vault & Vanish" },
              { id: "plane", label: "Paper Plane" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id as "orbit" | "vault" | "plane")}
                className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${
                  tab === item.id
                    ? "bg-[#F4F4F0] text-[#050608] font-semibold"
                    : "text-[#8A8F98] hover:text-[#F4F4F0]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Studio Stage */}
        <div className="rounded-3xl bg-[#0B0D12] border border-white/[0.08] overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.6)]">
          <AnimatePresence mode="wait">
            {tab === "orbit" && (
              <motion.div
                key="orbit"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="grid lg:grid-cols-12"
              >
                {/* Interactive Canvas / Type Pad */}
                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/[0.06]">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <div className="inline-flex p-1 rounded-lg bg-[#050608] border border-white/[0.06]">
                      <button
                        type="button"
                        onClick={() => setOrbitMode("draw")}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                          orbitMode === "draw"
                            ? "bg-[#3B82F6] text-white"
                            : "text-[#8A8F98] hover:text-white"
                        }`}
                      >
                        <PenTool className="w-3.5 h-3.5" />
                        Draw
                      </button>
                      <button
                        type="button"
                        onClick={() => setOrbitMode("type")}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                          orbitMode === "type"
                            ? "bg-[#3B82F6] text-white"
                            : "text-[#8A8F98] hover:text-white"
                        }`}
                      >
                        <Type className="w-3.5 h-3.5" />
                        Type
                      </button>
                    </div>

                    <div className="flex items-center gap-2 font-mono text-[11px] text-[#8A8F98]">
                      <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
                      <span>live_type:$chatId</span>
                    </div>
                  </div>

                  {/* Surface */}
                  <div className="relative h-[280px] sm:h-[320px] rounded-2xl bg-[#050608] border border-white/[0.06] overflow-hidden">
                    {orbitMode === "draw" ? (
                      <>
                        <canvas
                          ref={canvasRef}
                          onPointerDown={handlePointerDown}
                          onPointerMove={handlePointerMove}
                          onPointerUp={handlePointerUp}
                          onPointerLeave={handlePointerUp}
                          className="w-full h-full cursor-crosshair touch-none"
                        />
                        <span className="pointer-events-none absolute top-3 left-3.5 font-mono text-[10px] text-[#8A8F98]/70 uppercase tracking-wider">
                          Drag to sketch &bull; 0.0–1.0 normalized
                        </span>
                      </>
                    ) : (
                      <div className="p-5 h-full flex flex-col justify-between">
                        <div>
                          <div className="font-mono text-[11px] text-[#3B82F6] mb-3">
                            Peer sees every character live:
                          </div>
                          <p className="font-display text-xl sm:text-2xl text-[#F4F4F0] leading-snug break-words">
                            {typedText}
                            <span className="inline-block w-0.5 h-6 bg-[#3B82F6] ml-1 animate-pulse align-middle" />
                          </p>
                        </div>
                        <input
                          type="text"
                          value={typedText}
                          onChange={(e) => setTypedText(e.target.value)}
                          placeholder="Type here to broadcast..."
                          className="w-full bg-[#0B0D12] border border-white/[0.08] rounded-xl px-4 py-2.5 text-sm text-[#F4F4F0] focus:outline-none focus:border-[#3B82F6]"
                        />
                      </div>
                    )}

                    {/* Floating Reactions */}
                    <div className="pointer-events-none absolute inset-0 overflow-hidden">
                      <AnimatePresence>
                        {floatingEmojis.map((item) => (
                          <motion.span
                            key={item.id}
                            initial={{ opacity: 0, y: 260, scale: 0.6 }}
                            animate={{ opacity: [0, 1, 1, 0], y: 20, scale: 1.3 }}
                            transition={{ duration: 1.4, ease: "easeOut" }}
                            style={{ left: `${item.x}%` }}
                            className="absolute text-2xl"
                          >
                            {item.emoji}
                          </motion.span>
                        ))}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Toolbar */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    {orbitMode === "draw" ? (
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1.5">
                          {SWATCHES.map((s) => (
                            <button
                              key={s}
                              type="button"
                              onClick={() => setColor(s)}
                              aria-label={`Select color ${s}`}
                              className={`w-5 h-5 rounded-full transition-transform ${
                                color === s ? "scale-125 ring-2 ring-white/70" : "opacity-75 hover:opacity-100"
                              }`}
                              style={{ backgroundColor: s }}
                            />
                          ))}
                        </div>
                        <div className="h-4 w-px bg-white/10" />
                        <div className="flex items-center gap-1">
                          {WIDTHS.map((w) => (
                            <button
                              key={w.label}
                              type="button"
                              onClick={() => setBrushSize(w.size)}
                              className={`px-2 py-0.5 rounded text-[11px] font-mono ${
                                brushSize === w.size
                                  ? "bg-white/15 text-white"
                                  : "text-[#8A8F98] hover:text-white"
                              }`}
                            >
                              {w.label}
                            </button>
                          ))}
                        </div>
                        <button
                          type="button"
                          onClick={clearCanvas}
                          className="text-xs font-mono text-[#8A8F98] hover:text-white ml-1"
                        >
                          Clear
                        </button>
                      </div>
                    ) : (
                      <span className="font-mono text-xs text-[#8A8F98]">
                        0 Postgres writes / keystroke
                      </span>
                    )}

                    <div className="flex items-center gap-1.5">
                      {EMOJIS.map((em) => (
                        <button
                          key={em}
                          type="button"
                          onClick={() => spawnEmoji(em)}
                          className="w-8 h-8 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.06] text-sm transition-transform active:scale-90"
                        >
                          {em}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: Explanation + Real Screenshot */}
                <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-[#080A0F]">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#F4F4F0] mb-3">
                      Orbit Room
                    </h3>
                    <p className="text-sm text-[#8A8F98] leading-relaxed mb-6">
                      Dedicated real-time space powered 100% by Supabase Realtime Broadcast.
                      Draw on a normalized Bezier canvas with 6 swatches, 3 brush widths,
                      a true <code className="font-mono text-[#93C5FD]">BlendMode.clear</code> eraser,
                      and 2x PNG export straight to chat.
                    </p>
                  </div>

                  <div className="rounded-2xl overflow-hidden border border-white/[0.08] bg-[#050608] max-h-[260px]">
                    <img
                      src={
                        orbitMode === "draw"
                          ? "/screenshots/live_draw_latest.png"
                          : "/screenshots/live_type_latest.png"
                      }
                      alt="Orbit Room real capture"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {tab === "vault" && (
              <motion.div
                key="vault"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/[0.06]"
              >
                {/* Vault Mode Interactive */}
                <div className="p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="font-mono text-xs text-[#3B82F6] uppercase tracking-wider">
                        Vault Mode E2EE
                      </span>
                      <button
                        type="button"
                        onClick={() => setVaultLocked((v) => !v)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                          vaultLocked
                            ? "bg-[#3B82F6]/15 border-[#3B82F6]/40 text-[#93C5FD]"
                            : "bg-white/[0.04] border-white/[0.08] text-[#F4F4F0]"
                        }`}
                      >
                        {vaultLocked ? (
                          <>
                            <Shield className="w-3.5 h-3.5" /> Locked (Ciphertext)
                          </>
                        ) : (
                          <>
                            <ShieldOff className="w-3.5 h-3.5" /> Unlocked (Passphrase)
                          </>
                        )}
                      </button>
                    </div>

                    <div className="p-5 rounded-2xl bg-[#050608] border border-white/[0.06] min-h-[130px] flex items-center">
                      <AnimatePresence mode="wait">
                        {vaultLocked ? (
                          <motion.p
                            key="cipher"
                            initial={{ opacity: 0, filter: "blur(4px)" }}
                            animate={{ opacity: 1, filter: "blur(0px)" }}
                            exit={{ opacity: 0 }}
                            className="font-mono text-xs text-[#8A8F98] break-all leading-relaxed"
                          >
                            enc:v1:9f3a81c4e02b:7d11e8a204f9c6b1:c8e2a941f0b73d28e9401a5c7b2e8810a4f1
                          </motion.p>
                        ) : (
                          <motion.p
                            key="plain"
                            initial={{ opacity: 0, filter: "blur(4px)" }}
                            animate={{ opacity: 1, filter: "blur(0px)" }}
                            exit={{ opacity: 0 }}
                            className="text-base text-[#F4F4F0] leading-relaxed"
                          >
                            “Meet at the observatory at 23:00. Keys are stored locally in Hive.”
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  <p className="mt-5 text-xs text-[#8A8F98] leading-relaxed">
                    Pure-Dart authenticated symmetric encryption built with{" "}
                    <code className="font-mono text-[#F4F4F0]">SHA-256 CTR + HMAC-SHA256</code>.
                    Tap the monochrome shield in the AppBar to lock or manage instantly.
                  </p>
                </div>

                {/* Vanish Mode Interactive */}
                <div className="p-6 sm:p-8 flex flex-col justify-between bg-[#080A0F]">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="font-mono text-xs text-[#3B82F6] uppercase tracking-wider">
                        Vanish Mode TTL
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setVanished(false);
                          setVanishSeconds(10);
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-[#F4F4F0]"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Reset Timer
                      </button>
                    </div>

                    <div className="p-5 rounded-2xl bg-[#050608] border border-white/[0.06] min-h-[130px] flex items-center justify-center">
                      <AnimatePresence mode="wait">
                        {!vanished ? (
                          <motion.div
                            key="bubble"
                            initial={{ opacity: 0, scale: 0.96 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.88, filter: "blur(10px)" }}
                            transition={{ duration: 0.4 }}
                            className="w-full rounded-2xl bg-[#12151E] border border-white/[0.08] p-4 flex items-center justify-between gap-4"
                          >
                            <span className="text-sm text-[#F4F4F0]">
                              This message self-destructs offline or online.
                            </span>
                            <span className="inline-flex items-center gap-1.5 font-mono text-xs px-2.5 py-1 rounded-md bg-[#3B82F6]/15 text-[#93C5FD] shrink-0">
                              <Timer className="w-3.5 h-3.5" />
                              00:{vanishSeconds.toString().padStart(2, "0")}
                            </span>
                          </motion.div>
                        ) : (
                          <motion.div
                            key="gone"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="font-mono text-xs text-[#8A8F98] flex items-center gap-2"
                          >
                            <Sparkles className="w-3.5 h-3.5 text-[#3B82F6]" />
                            Purged by VanishService.sweepNow()
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  <p className="mt-5 text-xs text-[#8A8F98] leading-relaxed">
                    Zero-migration ephemeral envelope with a shared{" "}
                    <code className="font-mono text-[#F4F4F0]">ValueNotifier&lt;int&gt;</code>{" "}
                    1-second tick and offline <code className="font-mono text-[#F4F4F0]">pendingDeletes</code> queue.
                  </p>
                </div>
              </motion.div>
            )}

            {tab === "plane" && (
              <motion.div
                key="plane"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="p-6 sm:p-10 flex flex-col items-center text-center"
              >
                <div className="relative w-full max-w-2xl h-[240px] rounded-2xl bg-[#050608] border border-white/[0.06] overflow-hidden flex items-center justify-center mb-6">
                  {/* Subtle contact list mockup lines */}
                  <div className="w-full max-w-sm space-y-3 px-6 opacity-35">
                    {[1, 2, 3].map((row) => (
                      <div
                        key={row}
                        className="flex items-center gap-3 p-3 rounded-xl bg-[#0B0D12] border border-white/[0.06]"
                      >
                        <div className="w-8 h-8 rounded-full bg-white/10" />
                        <div className="flex-1 space-y-1.5">
                          <div className="h-2.5 w-24 rounded bg-white/20" />
                          <div className="h-2 w-40 rounded bg-white/10" />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Animated Bezier Paper Plane Flyover */}
                  {planeFlying && (
                    <svg
                      key={planeKey}
                      viewBox="0 0 600 220"
                      className="absolute inset-0 w-full h-full pointer-events-none"
                    >
                      <motion.path
                        d="M -40 185 C 140 175, 240 40, 640 30"
                        fill="none"
                        stroke="url(#contrail)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0.9 }}
                        animate={{ pathLength: 1, opacity: [0.9, 0.9, 0] }}
                        transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
                      />
                      <defs>
                        <linearGradient id="contrail" x1="0%" y1="100%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="rgba(59,130,246,0)" />
                          <stop offset="60%" stopColor="rgba(147,197,253,0.7)" />
                          <stop offset="100%" stopColor="#F4F4F0" />
                        </linearGradient>
                      </defs>
                      <motion.g
                        initial={{ offsetDistance: "0%", opacity: 1 }}
                        animate={{ offsetDistance: "100%", opacity: [1, 1, 0] }}
                        transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
                        style={{
                          offsetPath: "path('M -40 185 C 140 175, 240 40, 640 30')",
                          offsetRotate: "auto",
                        }}
                      >
                        <polygon
                          points="-12,-8 14,0 -12,8 -7,0"
                          fill="#F4F4F0"
                        />
                      </motion.g>
                    </svg>
                  )}
                </div>

                <button
                  type="button"
                  onClick={triggerPlane}
                  className="inline-flex items-center gap-2 bg-[#F4F4F0] hover:bg-white text-[#050608] px-6 py-3 rounded-xl font-semibold text-sm transition-transform active:scale-95 mb-4"
                >
                  <Send className="w-4 h-4" />
                  <span>Launch Paper Plane Refresh</span>
                </button>

                <p className="text-xs text-[#8A8F98] max-w-md leading-relaxed">
                  In Aera, pulling down on Home triggers escalating haptic pulses (190ms &rarr; 65ms)
                  and a full-screen 24-segment tapering Bezier contrail flyover across your contacts.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
