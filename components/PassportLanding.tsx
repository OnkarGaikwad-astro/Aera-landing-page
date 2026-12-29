"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, ArrowLeft, ArrowRight, Download, Menu, X } from "lucide-react";
import BuilderPassport from "@/components/BuilderPassport";

const SCREENS = [
  {
    name: "Home & Paper Plane Refresh",
    tag: "PAPER PLANE",
    desc: "Custom wallpapers, meaning search chips & live previews.",
    src: "/screenshots/home_latest.png",
  },
  {
    name: "1-to-1 Chat & @Aurex",
    tag: "VAULT E2EE",
    desc: "Inline @Aurex, link cards, Vault shield & live reactions.",
    src: "/screenshots/chat_latest.png",
  },
  {
    name: "Aurex AI Assistant",
    tag: "GEMINI 2.5",
    desc: "Dedicated AI chat with summarized conversation memory.",
    src: "/screenshots/aurex_latest.png",
  },
  {
    name: "Orbit Room — Live Type",
    tag: "BROADCAST",
    desc: "Character-by-character typing over Supabase Realtime.",
    src: "/screenshots/live_type_latest.png",
  },
  {
    name: "Orbit Room — Live Draw",
    tag: "BEZIER CANVAS",
    desc: "Normalized canvas, 6 swatches, eraser & 2x PNG export.",
    src: "/screenshots/live_draw_latest.png",
  },
  {
    name: "Settings & Wallpapers",
    tag: "48 KHZ VOICE",
    desc: "AI context, call quality, vanish & wallpaper controls.",
    src: "/screenshots/settings_latest.png",
  },
];

const GESTURES = [
  { action: "Double-tap any message", result: "Floating reaction pill bar right above the bubble" },
  { action: "Tap a message bubble", result: "Reveals or hides timestamp below the bubble" },
  { action: "Swipe right on a message", result: "Quick reply with haptic feedback" },
  { action: "Long-press Send button", result: "Opens Schedule Message picker (Hive)" },
  { action: "Pull down on Home", result: "Paper Plane Bezier flyover refresh" },
  { action: "Tap shield in AppBar", result: "Opens Vault Mode (E2EE) controls directly" },
];

export default function PassportLanding() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [zoomIdx, setZoomIdx] = useState<number | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (zoomIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomIdx(null);
      if (e.key === "ArrowRight") setZoomIdx((i) => (i === null ? null : (i + 1) % SCREENS.length));
      if (e.key === "ArrowLeft") setZoomIdx((i) => (i === null ? null : (i - 1 + SCREENS.length) % SCREENS.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoomIdx]);

  const zoomScreen = zoomIdx !== null ? SCREENS[zoomIdx] : null;

  return (
    <div
      className="relative min-h-screen w-full overflow-x-clip"
      style={{ backgroundColor: "#24573f" }}
    >
      {/* Cutting Mat Grid + Vignette */}
      <div className="pointer-events-none fixed inset-0 cutting-mat-grid z-0" />
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 35%, rgba(255,255,255,0.08) 0%, rgba(8,24,16,0.48) 100%)",
        }}
      />

      {/* Dappled Tree-Leaf Shadows */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none fixed inset-0 w-full h-full z-30 opacity-20 leaf-shadows"
      >
        <defs>
          <filter id="leafBlurMain">
            <feGaussianBlur stdDeviation="28" />
          </filter>
        </defs>
        <g filter="url(#leafBlurMain)" fill="#05170e">
          <ellipse cx="130" cy="110" rx="150" ry="70" transform="rotate(-22 130 110)" />
          <ellipse cx="280" cy="240" rx="115" ry="55" transform="rotate(14 280 240)" />
          <ellipse cx="990" cy="130" rx="170" ry="75" transform="rotate(18 990 130)" />
          <ellipse cx="1090" cy="400" rx="140" ry="85" transform="rotate(-28 1090 400)" />
          <ellipse cx="110" cy="560" rx="145" ry="75" transform="rotate(-12 110 560)" />
          <ellipse cx="900" cy="660" rx="165" ry="70" transform="rotate(12 900 660)" />
        </g>
      </svg>

      {/* ==================== NAVBAR ==================== */}
      <header className="sticky top-0 z-40 px-4 sm:px-8 pt-4">
        <div className="max-w-6xl mx-auto rounded-2xl bg-[#f5f2eb]/95 backdrop-blur-md border border-black/10 shadow-lg overflow-hidden text-[#181a1f]">
          <motion.div
            style={{ scaleX }}
            className="h-[2.5px] w-full origin-left bg-gradient-to-r from-[#3649d9] via-[#e95d62] to-[#f4c430]"
          />
          <div className="px-4 sm:px-6 py-2.5 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2.5">
            <img
              src="/logo.png"
              alt="Aera"
              className="w-8 h-8 rounded-lg object-cover ring-1 ring-black/10"
            />
            <span className="font-serif-editorial font-semibold text-xl tracking-tight">
              aera.
            </span>
            <span className="hidden sm:inline-block font-mono text-[10px] px-2 py-0.5 rounded-full bg-[#181a1f]/8 text-[#181a1f]/75">
              v1.0.0
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7 font-mono text-xs tracking-wider uppercase">
            <a href="#passport" className="hover:text-[#3649d9] transition-colors">
              Passport
            </a>
            <a href="#screens" className="hover:text-[#3649d9] transition-colors">
              Screens
            </a>
            <a href="#capabilities" className="hover:text-[#3649d9] transition-colors">
              Features
            </a>
            <a href="#download" className="hover:text-[#3649d9] transition-colors">
              Download
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="https://aera.web.astronkar.in"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#3649d9] hover:underline px-2.5 py-1.5"
            >
              <span>WEB APP</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://github.com/OnkarGaikwad-astro/Aera/releases/latest/download/app-release.apk"
              className="hidden sm:inline-flex items-center gap-1.5 bg-[#181a1f] hover:bg-black text-white px-4 py-2 rounded-xl font-mono text-xs font-semibold transition-transform active:scale-95"
            >
              <Download className="w-3.5 h-3.5" />
              <span>GET APK</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenu((v) => !v)}
              aria-label="Toggle menu"
              className="md:hidden w-9 h-9 rounded-xl bg-black/5 flex items-center justify-center"
            >
              {mobileMenu ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenu && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="md:hidden max-w-6xl mx-auto mt-2 rounded-2xl bg-[#f5f2eb] border border-black/10 shadow-xl p-4 flex flex-col gap-2 font-mono text-xs uppercase text-[#181a1f]"
            >
              <a href="#passport" onClick={() => setMobileMenu(false)} className="py-2 px-3 rounded-lg hover:bg-black/5">
                Passport
              </a>
              <a href="#screens" onClick={() => setMobileMenu(false)} className="py-2 px-3 rounded-lg hover:bg-black/5">
                Screens
              </a>
              <a href="#capabilities" onClick={() => setMobileMenu(false)} className="py-2 px-3 rounded-lg hover:bg-black/5">
                Features
              </a>
              <a
                href="https://aera.web.astronkar.in"
                target="_blank"
                rel="noreferrer"
                className="py-2 px-3 rounded-lg text-[#3649d9] font-semibold"
              >
                Open Web App &nearr;
              </a>
              <a
                href="https://github.com/OnkarGaikwad-astro/Aera/releases/latest/download/app-release.apk"
                className="py-2.5 px-3 rounded-xl bg-[#181a1f] text-white text-center font-semibold"
              >
                Download APK (~21 MB)
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ==================== HERO SECTION ==================== */}
      <section id="top" className="relative z-10 max-w-6xl mx-auto px-6 pt-14 pb-20 sm:pt-20 sm:pb-28">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left: Editorial Hero Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 text-white"
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-black/25 border border-white/15 font-mono text-[11px] tracking-[0.14em] uppercase mb-6">
              <span className="w-2 h-2 rounded-full bg-[#7ad7b2] animate-pulse" />
              <span>Flutter 3.x &middot; Supabase &middot; WebRTC &middot; Gemini 2.5</span>
            </div>

            <h1 className="font-condensed text-6xl sm:text-7xl lg:text-[5.5rem] font-extrabold tracking-tight leading-[0.88] text-[#fff6ea] mb-4">
              AERA MESSENGER.
              <span className="block font-serif-editorial italic font-normal text-4xl sm:text-5xl lg:text-6xl text-[#f4c430] mt-2">
                made to be kept.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-white/85 max-w-xl leading-relaxed mb-8">
              An offline-first cross-platform messenger for Android &amp; Web. Vault Mode E2EE,
              self-destructing Vanish chats, Orbit Room live co-typing &amp; drawing, 768-dim
              pgvector AI memory, and 48 kHz WebRTC voice — packed into a ~21 MB build.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3.5">
              <a
                href="https://github.com/OnkarGaikwad-astro/Aera/releases/latest/download/app-release.apk"
                className="inline-flex items-center justify-center gap-2.5 bg-[#f5f2eb] hover:bg-white text-[#181a1f] px-7 py-3.5 rounded-xl font-mono text-xs font-bold tracking-[0.12em] uppercase shadow-xl transition-transform active:scale-95"
              >
                <Download className="w-4 h-4" />
                <span>Download APK (~21 MB)</span>
              </a>

              <a
                href="https://aera.web.astronkar.in"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#3649d9] hover:bg-[#2c3cc0] text-white px-7 py-3.5 rounded-xl font-mono text-xs font-bold tracking-[0.12em] uppercase shadow-xl transition-colors"
              >
                <span>Open Web App</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href="#passport"
                className="inline-flex items-center justify-center gap-2 bg-black/25 hover:bg-black/35 text-white px-6 py-3.5 rounded-xl font-mono text-xs tracking-[0.12em] uppercase border border-white/20 transition-colors"
              >
                <span>Flip Passport &darr;</span>
              </a>
            </div>
          </motion.div>

          {/* Right: Tactile Leather Passport + Peeking Screenshot */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-5 flex justify-center"
          >
            <a
              href="#passport"
              className="group relative w-[300px] sm:w-[340px] h-[410px] sm:h-[450px] block"
            >
              {/* Peeking Real Screenshot Card */}
              <div className="absolute -top-6 -right-4 sm:-right-8 w-44 rounded-xl bg-[#f5f2eb] p-2 shadow-2xl rotate-6 group-hover:rotate-12 group-hover:translate-x-2 transition-all duration-300 z-0">
                <img
                  src="/screenshots/chat_latest.png"
                  alt="Aera Chat Preview"
                  className="w-full h-52 object-cover object-top rounded-lg"
                />
              </div>

              {/* Peeking Red Hello Sticker */}
              <div className="absolute bottom-8 -left-5 sm:-left-8 bg-[#e95d62] text-white rounded-xl px-4 py-2 shadow-xl -rotate-12 group-hover:-rotate-6 transition-transform z-20">
                <div className="font-mono text-[8px] tracking-widest uppercase">
                  HELLO &bull; v1.0.0
                </div>
                <div className="bg-white text-[#181a1f] rounded px-2.5 py-0.5 mt-1 font-serif-editorial italic font-semibold text-sm">
                  Aera Messenger
                </div>
              </div>

              {/* Cobalt Leather Cover */}
              <div className="relative z-10 w-full h-full rounded-r-2xl rounded-l-md leather-cover shadow-[0_30px_70px_rgba(0,0,0,0.45)] p-7 flex flex-col justify-between text-[#eef2ff] border border-white/10 group-hover:-translate-y-1.5 transition-transform duration-300">
                <div className="absolute inset-y-0 left-4 w-2 bg-black/25 border-x border-white/10" />

                <div className="flex justify-between items-start font-mono text-[10px] tracking-[0.16em] opacity-85 pl-3">
                  <span>AERA</span>
                  <div className="text-center">
                    <div className="font-condensed text-2xl font-bold leading-none text-white">
                      FIELD
                    </div>
                    <div className="font-condensed text-2xl font-bold leading-none text-white/95">
                      PASSPORT
                    </div>
                  </div>
                  <span>2026</span>
                </div>

                {/* Aera App Icon */}
                <div className="my-auto mx-auto pl-2 flex items-center justify-center">
                  <img
                    src="/logo.png"
                    alt="Aera Messenger Icon"
                    className="w-32 h-32 object-contain drop-shadow-[0_14px_26px_rgba(0,0,0,0.45)]"
                  />
                </div>

                <div className="text-center font-mono text-[10px] tracking-[0.2em] opacity-85 pl-3">
                  CLICK TO EXPLORE &darr;
                </div>
              </div>
            </a>
          </motion.div>
        </div>
      </section>

      {/* ==================== INTERACTIVE 3D PASSPORT SECTION ==================== */}
      <section id="passport" className="relative z-10 py-10 sm:py-16 border-t border-white/15">
        <div className="max-w-6xl mx-auto px-6 text-center mb-2">
          <span className="inline-block font-mono text-[11px] tracking-[0.2em] text-[#f4c430] uppercase mb-2">
            Interactive Field Book
          </span>
          <h2 className="font-condensed text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            FLIP THROUGH AERA.
          </h2>
          <p className="text-sm text-white/75 mt-1">
            Click pages, stamp capability visas, cycle real captures, or sketch live in Orbit Room.
          </p>
        </div>

        <BuilderPassport />
      </section>

      {/* ==================== REAL SCREENS GALLERY (WARM PAPER SPREAD) ==================== */}
      <section id="screens" className="relative z-10 bg-[#f5f2eb] paper-grain text-[#181a1f] py-20 sm:py-28 border-y border-black/10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <span className="px-2.5 py-1 rounded-full bg-[#181a1f] text-white font-mono text-[10px] tracking-[0.16em] uppercase">
                N&deg; 02 &bull; Real Android Captures
              </span>
              <h2 className="font-condensed text-5xl sm:text-6xl font-extrabold tracking-tight mt-4 leading-none">
                6 SCREENS, ZERO BLOAT.
              </h2>
            </div>
            <p className="font-serif-editorial italic text-lg text-[#181a1f]/75 max-w-md">
              Captured directly via adb. Click any screen to inspect full-size.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {SCREENS.map((scr, idx) => (
              <motion.div
                key={scr.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                onClick={() => setZoomIdx(idx)}
                className="group cursor-pointer bg-white rounded-2xl p-4 shadow-md hover:shadow-2xl border border-black/5 transition-all hover:-translate-y-1.5"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#3649d9]/10 text-[#3649d9] font-semibold">
                    {scr.tag}
                  </span>
                  <span className="font-mono text-[10px] text-black/40">
                    0{idx + 1}
                  </span>
                </div>
                <div className="rounded-xl bg-[#101828] overflow-hidden mx-auto w-[180px] aspect-[9/19.5] shadow-inner">
                  <img
                    src={scr.src}
                    alt={scr.name}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <h3 className="font-condensed text-2xl font-bold mt-4 tracking-tight">
                  {scr.name}
                </h3>
                <p className="text-xs text-[#181a1f]/70 mt-1">{scr.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== COLOR-BLOCKED CAPABILITIES & ARCHITECTURE ==================== */}
      <section id="capabilities" className="relative z-10 max-w-6xl mx-auto px-6 py-20 sm:py-28">
        <div className="mb-12 text-white">
          <span className="font-mono text-[11px] tracking-[0.2em] text-[#7ad7b2] uppercase">
            Stamped Capabilities
          </span>
          <h2 className="font-condensed text-5xl sm:text-6xl font-extrabold tracking-tight mt-2">
            EVERY DETAIL ENGINEERED.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Coral Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45 }}
            whileHover={{ y: -4 }}
            className="rounded-3xl bg-[#e95d62] paper-grain text-[#181a1f] p-8 shadow-xl flex flex-col justify-between transition-shadow hover:shadow-2xl"
          >
            <div>
              <span className="px-2.5 py-0.5 rounded-full bg-[#181a1f] text-white font-mono text-[10px]">
                SECURITY &amp; PRIVACY
              </span>
              <div className="font-condensed text-7xl font-extrabold leading-none mt-5">
                E2EE
              </div>
              <h3 className="font-serif-editorial text-2xl mt-2 mb-4">
                Vault &amp; Vanish Mode
              </h3>
              <p className="text-sm leading-relaxed text-[#181a1f]/85">
                Pure-Dart SHA-256 CTR + HMAC-SHA256 encryption with local Hive passphrases,
                plus offline-safe self-destructing Vanish bubbles with a live 1s countdown.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-black/15 font-mono text-[10px] tracking-wider uppercase">
              enc:v1 &bull; VanishService.sweepNow()
            </div>
          </motion.div>

          {/* Mustard Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: 0.08 }}
            whileHover={{ y: -4 }}
            className="rounded-3xl bg-[#f4c430] paper-grain text-[#181a1f] p-8 shadow-xl flex flex-col justify-between transition-shadow hover:shadow-2xl"
          >
            <div>
              <span className="px-2.5 py-0.5 rounded-full bg-[#181a1f] text-white font-mono text-[10px]">
                AUREX AI &amp; SEARCH
              </span>
              <div className="font-condensed text-7xl font-extrabold leading-none mt-5">
                768D
              </div>
              <h3 className="font-serif-editorial text-2xl mt-2 mb-4">
                Gemini 2.5 + pgvector
              </h3>
              <p className="text-sm leading-relaxed text-[#181a1f]/85">
                Inline @Aurex mentions with image vision &amp; summarized memory (4/8/14 msgs),
                paired with Cloudflare bge-base-en-v1.5 embeddings for meaning-based search.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-black/15 font-mono text-[10px] tracking-wider uppercase">
              GlobalKey Jump &bull; 1.2s Highlight Pulse
            </div>
          </motion.div>

          {/* Cobalt Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: 0.16 }}
            whileHover={{ y: -4 }}
            className="rounded-3xl bg-[#3f51e5] paper-grain text-white p-8 shadow-xl flex flex-col justify-between transition-shadow hover:shadow-2xl"
          >
            <div>
              <span className="px-2.5 py-0.5 rounded-full bg-white text-[#181a1f] font-mono text-[10px]">
                REALTIME &amp; VOICE
              </span>
              <div className="font-condensed text-7xl font-extrabold leading-none mt-5 text-[#f4c430]">
                48 kHz
              </div>
              <h3 className="font-serif-editorial text-2xl mt-2 mb-4">
                Orbit Room &amp; WebRTC
              </h3>
              <p className="text-sm leading-relaxed text-white/85">
                Live character-by-character typing and normalized Bezier drawing over Supabase
                Broadcast, plus P2P &amp; group WebRTC calls with Metered TURN &amp; FCM wakes.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/20 font-mono text-[10px] tracking-wider uppercase">
              Hive Outbox &bull; Paper Plane Refresh
            </div>
          </motion.div>
        </div>

        {/* Gestures Paper Strip */}
        <div className="mt-8 rounded-3xl bg-[#f5f2eb] paper-grain text-[#181a1f] p-8 sm:p-10 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <h3 className="font-condensed text-3xl font-extrabold tracking-tight">
              BUILT FOR MUSCLE MEMORY.
            </h3>
            <span className="font-mono text-[10px] tracking-[0.16em] text-[#3649d9] uppercase">
              Interactions &amp; Gestures
            </span>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {GESTURES.map((g) => (
              <div
                key={g.action}
                className="p-4 rounded-xl bg-white border border-black/5 flex flex-col justify-between"
              >
                <span className="font-condensed text-lg font-bold text-[#3649d9]">
                  {g.action}
                </span>
                <span className="text-xs text-[#181a1f]/75 mt-1">{g.result}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== DEVELOPER TRIBUTE (PASSPORT ID CARD) ==================== */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 pb-16">
        <div className="rounded-3xl bg-[#f5f2eb] paper-grain text-[#181a1f] p-8 sm:p-12 shadow-2xl border border-black/10 relative overflow-hidden">
          <div className="grid md:grid-cols-12 gap-8 items-center">
            {/* Developer Photo */}
            <div className="md:col-span-4 flex flex-col items-center md:items-start">
              <div className="relative">
                <div className="bg-[#3649d9] p-2.5 rounded-xl shadow-lg -rotate-2">
                  <img
                    src="/developer.png"
                    alt="Onkar Gaikwad (Astro)"
                    className="w-44 h-52 object-cover object-top rounded-lg"
                  />
                </div>
                <div className="absolute -bottom-3 -right-4 rotate-6 bg-[#e95d62] text-white px-3 py-1 rounded-lg font-mono text-[10px] font-bold tracking-wider shadow-md">
                  ASTRO &bull; CREATOR
                </div>
              </div>
            </div>

            {/* Developer Bio & Links */}
            <div className="md:col-span-8">
              <span className="px-2.5 py-1 rounded-full bg-[#181a1f] text-white font-mono text-[10px] tracking-[0.16em] uppercase">
                N&deg; 07 &bull; Developer Tribute
              </span>
              <h2 className="font-condensed text-4xl sm:text-5xl font-extrabold tracking-tight text-[#3649d9] mt-4 leading-none">
                ONKAR GAIKWAD (ASTRO)
              </h2>
              <p className="font-serif-editorial italic text-lg text-[#181a1f]/80 mt-2">
                Architect &amp; sole creator of Aera Messenger.
              </p>
              <p className="text-sm text-[#181a1f]/80 leading-relaxed mt-3 max-w-xl">
                Built with ❤️ &amp; Flutter from the ground up — custom-painted Paper Plane physics,
                pure-Dart SHA-256 CTR Vault E2EE, Orbit Room Realtime Broadcast, 768-dim pgvector
                semantic search, and native WebRTC voice calling, all shipped in ~21 MB.
              </p>

              {/* Passport MRZ Strip */}
              <div className="mt-5 bg-[#e8e3d8] p-3 rounded-lg font-mono text-[10px] tracking-[0.11em] text-[#181a1f]/75 leading-relaxed overflow-x-auto">
                <div>P&lt;ASTRO&lt;&lt;ONKAR&lt;GAIKWAD&lt;&lt;FLUTTER&lt;ARCHITECT&lt;&lt;&lt;</div>
                <div>AERA2026&lt;&lt;CREATOR&lt;&lt;SUPABASE&lt;&lt;WEBRTC&lt;&lt;GEMINI&lt;01</div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href="https://github.com/OnkarGaikwad-astro"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#181a1f] hover:bg-black text-white font-mono text-xs font-semibold transition-colors"
                >
                  <span>GITHUB @ONKARGAIKWAD-ASTRO</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/onk4r/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#181a1f]/25 hover:bg-black/5 text-[#181a1f] font-mono text-xs font-semibold transition-colors"
                >
                  <span>LINKEDIN /IN/ONK4R</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== DOWNLOAD / SHIP SECTION ==================== */}
      <section id="download" className="relative z-10 max-w-5xl mx-auto px-6 pb-20">
        <div className="rounded-3xl bg-[#f5f2eb] paper-grain text-[#181a1f] p-8 sm:p-14 shadow-2xl border border-black/10 flex flex-col md:flex-row items-center justify-between gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="px-2.5 py-1 rounded-full bg-[#181a1f] text-white font-mono text-[10px] tracking-[0.14em]">
                EXIT 2026 &bull; v1.0.0
              </span>
              <div className="w-11 h-11 rounded-full gold-seal shadow flex flex-col items-center justify-center text-[#3a2805] font-mono text-[7px] font-bold leading-tight border border-[#fff3c4]">
                <span>VERIFIED</span>
                <span className="text-[10px] font-condensed">2026</span>
              </div>
            </div>
            <h2 className="font-condensed text-5xl sm:text-6xl font-extrabold text-[#e95d62] leading-[0.88] tracking-tight">
              READY TO
              <br />
              LAUNCH AERA?
            </h2>
            <p className="font-serif-editorial text-lg text-[#181a1f]/75 mt-4 max-w-md">
              Run the Web App instantly in your browser or install the ~21 MB split-per-ABI Android APK.
            </p>
          </div>

          <div className="w-full md:w-80 space-y-3">
            <a
              href="https://aera.web.astronkar.in"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-[#3649d9] hover:bg-[#2c3cc0] text-white font-mono text-xs font-bold tracking-[0.14em] uppercase shadow-lg transition-colors"
            >
              <span>OPEN WEB APP</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="https://github.com/OnkarGaikwad-astro/Aera/releases/latest/download/app-release.apk"
              className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-[#181a1f] hover:bg-black text-white font-mono text-xs font-bold tracking-[0.14em] uppercase transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>DOWNLOAD APK (~21 MB)</span>
            </a>
            <a
              href="https://github.com/OnkarGaikwad-astro/Aera"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-[#181a1f]/25 hover:bg-black/5 text-[#181a1f] font-mono text-xs font-bold tracking-[0.14em] uppercase transition-colors"
            >
              <span>SOURCE ON GITHUB</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ==================== FOOTER ==================== */}
      <footer className="relative z-10 border-t border-white/15 py-8 px-6 text-white/80">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs">
          <div className="flex items-center gap-2">
            <span className="font-serif-editorial text-lg text-white">aera.</span>
            <span>&bull; Built with Flutter by Onkar Gaikwad (Astro)</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="https://aera.web.astronkar.in" target="_blank" rel="noreferrer" className="hover:text-white">
              aera.web.astronkar.in
            </a>
            <a href="https://github.com/OnkarGaikwad-astro/Aera" target="_blank" rel="noreferrer" className="hover:text-white">
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/onk4r/" target="_blank" rel="noreferrer" className="hover:text-white">
              LinkedIn
            </a>
          </div>
        </div>
      </footer>

      {/* ==================== SCREEN ZOOM MODAL ==================== */}
      <AnimatePresence>
        {zoomScreen && zoomIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomIdx(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              key={zoomScreen.src}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-fit max-w-[92vw] bg-[#f5f2eb] text-[#181a1f] rounded-3xl p-4 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setZoomIdx(null)}
                aria-label="Close"
                className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-[#181a1f] text-white flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="rounded-2xl bg-[#101828] overflow-hidden mx-auto w-fit">
                <img
                  src={zoomScreen.src}
                  alt={zoomScreen.name}
                  className="max-h-[70vh] w-auto object-contain block"
                />
              </div>
              <div className="mt-3 flex items-center justify-between gap-4 px-1">
                <button
                  type="button"
                  onClick={() => setZoomIdx((zoomIdx - 1 + SCREENS.length) % SCREENS.length)}
                  aria-label="Previous screen"
                  className="w-8 h-8 rounded-full bg-black/5 hover:bg-black/10 flex items-center justify-center transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <div className="text-center">
                  <h4 className="font-condensed text-xl font-bold leading-none">{zoomScreen.name}</h4>
                  <p className="text-[11px] text-[#181a1f]/70 mt-1">{zoomScreen.desc}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setZoomIdx((zoomIdx + 1) % SCREENS.length)}
                  aria-label="Next screen"
                  className="w-8 h-8 rounded-full bg-black/5 hover:bg-black/10 flex items-center justify-center transition-colors"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
