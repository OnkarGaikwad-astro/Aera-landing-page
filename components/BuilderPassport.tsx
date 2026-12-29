"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const SCREENS = [
  { name: "1-to-1 Chat & @Aurex", src: "/screenshots/chat_latest.png" },
  { name: "Home & Paper Plane", src: "/screenshots/home_latest.png" },
  { name: "Orbit Room — Live Draw", src: "/screenshots/live_draw_latest.png" },
  { name: "Aurex AI Assistant", src: "/screenshots/aurex_latest.png" },
  { name: "Orbit Room — Live Type", src: "/screenshots/live_type_latest.png" },
  { name: "Settings & Wallpapers", src: "/screenshots/settings_latest.png" },
];

const PILLARS = [
  { id: "VAULT", sub: "E2EE" },
  { id: "VANISH", sub: "1S TTL" },
  { id: "ORBIT", sub: "DRAW" },
  { id: "AUREX", sub: "GEMINI" },
  { id: "WEBRTC", sub: "48 KHZ" },
  { id: "HIVE", sub: "OFFLINE" },
];

const VISAS = [
  { id: "vault", title: "VAULT MODE", sub: "SHA-256 CTR + HMAC", bg: "#dbece3" },
  { id: "vanish", title: "VANISH TTL", sub: "SELF-DESTRUCTING", bg: "#f6d8dc" },
  { id: "pgvector", title: "PGVECTOR", sub: "768-DIM SEARCH", bg: "#e2ddf0" },
  { id: "plane", title: "PAPER PLANE", sub: "BEZIER REFRESH", bg: "#f6ecc9" },
];

const GESTURES = [
  { label: "DOUBLE-TAP", desc: "Floating reaction pill bar" },
  { label: "SWIPE RIGHT", desc: "Haptic quick reply" },
  { label: "LONG-PRESS SEND", desc: "Schedule message in Hive" },
];

const TOTAL_PAGES = 7; // 0 = Front Cover, 1..6 = Spreads, 7 = Back Cover

export default function BuilderPassport() {
  const [targetPage, setTargetPage] = useState(0);
  const [renderPos, setRenderPos] = useState(0);

  const [activePillar, setActivePillar] = useState("ORBIT");
  const [screenIdx, setScreenIdx] = useState(0);
  const [stampedVisas, setStampedVisas] = useState<string[]>(["vault", "pgvector"]);
  const [gestureIdx, setGestureIdx] = useState(0);
  const [bookScale, setBookScale] = useState(1);

  const targetRef = useRef(0);
  const posRef = useRef(0);
  const velRef = useRef(0);
  const wheelCooldownRef = useRef(0);

  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef(false);
  const lastPtRef = useRef<{ x: number; y: number } | null>(null);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const updateScale = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const mobile = vw < 760;
      if (mobile) {
        const s = Math.min((vw - 28) / 430, (vh - 165) / 560, 1);
        setBookScale(Math.max(0.6, s));
      } else {
        const s = Math.min((vw - 110) / 890, (vh - 160) / 580, 1.15);
        setBookScale(Math.max(0.55, s));
      }
    };
    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, []);

  // Interruptible spring physics: never locks or feels stuck!
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      const dt = Math.min(0.04, (now - lastTime) / 1000);
      lastTime = now;

      const dist = targetRef.current - posRef.current;
      if (Math.abs(dist) < 0.001 && Math.abs(velRef.current) < 0.001) {
        if (posRef.current !== targetRef.current) {
          posRef.current = targetRef.current;
          velRef.current = 0;
          setRenderPos(posRef.current);
        }
        return;
      }

      const stiffness = 110;
      const damping = 18;
      const acc = stiffness * dist - damping * velRef.current;
      velRef.current += acc * dt;
      posRef.current = Math.max(0, Math.min(TOTAL_PAGES, posRef.current + velRef.current * dt));
      setRenderPos(posRef.current);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const goTo = useCallback((target: number) => {
    const clamped = Math.max(0, Math.min(TOTAL_PAGES, Math.round(target)));
    targetRef.current = clamped;
    setTargetPage(clamped);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goTo(targetRef.current + 1);
      if (e.key === "ArrowLeft") goTo(targetRef.current - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goTo]);

  // Horizontal trackpad / Shift+Wheel scrolling changes pages without ever blocking vertical scroll
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      const horiz = Math.abs(e.deltaX) > Math.abs(e.deltaY) * 1.15 ? e.deltaX : e.shiftKey ? e.deltaY : 0;
      if (Math.abs(horiz) < 12) return;

      e.preventDefault();
      const now = performance.now();
      if (now - wheelCooldownRef.current < 210) return;
      wheelCooldownRef.current = now;
      goTo(targetRef.current + (horiz > 0 ? 1 : -1));
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [goTo]);

  // Draw starter curve whenever Spread 3 right is visible
  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    ctx.strokeStyle = "#3f51e5";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(24, 95);
    ctx.quadraticCurveTo(110, 20, 205, 80);
    ctx.stroke();
  }, [targetPage, renderPos]);

  const drawMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current || !lastPtRef.current) return;
    const c = canvasRef.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const rect = c.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * c.width;
    const y = ((e.clientY - rect.top) / rect.height) * c.height;
    ctx.strokeStyle = "#3f51e5";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(lastPtRef.current.x, lastPtRef.current.y);
    ctx.lineTo(x, y);
    ctx.stroke();
    lastPtRef.current = { x, y };
  };

  const toggleVisa = (id: string) => {
    setStampedVisas((prev) =>
      prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]
    );
  };

  // Render Left Face for spread index 1..6 (or Back Cover for 7)
  const renderLeftFace = (p: number) => {
    if (p === 1) {
      return (
        <div className="w-full h-full rounded-l-2xl rounded-r-sm bg-[#f5f2eb] paper-grain p-7 flex flex-col justify-between border-r border-black/10">
          <div className="flex items-center gap-2 text-[10px] font-mono tracking-[0.14em] text-[#181a1f]/75">
            <span className="px-2 py-0.5 rounded-full bg-[#181a1f] text-white font-semibold">
              N&deg; 01
            </span>
            <span>THE MESSENGER</span>
          </div>

          <div className="grid grid-cols-12 gap-4 items-start my-auto">
            <div className="col-span-7">
              <div className="bg-[#3649d9] p-2 rounded-sm shadow-md">
                <img
                  src="/screenshots/chat_latest.png"
                  alt="Aera Chat"
                  className="w-full h-44 object-cover object-top mix-blend-luminosity opacity-90"
                />
              </div>
              <div className="mt-3 font-condensed text-4xl font-extrabold tracking-tight text-[#3649d9] leading-none">
                AERA MESSENGER
              </div>
            </div>
            <div className="col-span-5 space-y-4 pt-1">
              <div>
                <div className="font-mono text-[9px] tracking-[0.14em] text-[#181a1f]/60">
                  APK SIZE
                </div>
                <div className="font-condensed text-2xl font-bold text-[#3649d9]">
                  ~21 MB
                </div>
              </div>
              <div>
                <div className="font-mono text-[9px] tracking-[0.14em] text-[#181a1f]/60">
                  BUILT WITH
                </div>
                <div className="font-condensed text-2xl font-bold text-[#181a1f]">
                  Flutter 3.x
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#e8e3d8] p-3 rounded font-mono text-[10px] tracking-[0.11em] text-[#181a1f]/75 leading-relaxed">
            <div>P&lt;AERA&lt;&lt;FLUTTER&lt;&lt;SUPABASE&lt;&lt;WEBRTC&lt;&lt;&lt;&lt;&lt;</div>
            <div>AERA2026&lt;&lt;21MB&lt;&lt;E2EE&lt;&lt;ORBIT&lt;&lt;AUREX&lt;&lt;&lt;&lt;01</div>
          </div>
        </div>
      );
    }

    if (p === 2) {
      return (
        <div className="w-full h-full rounded-l-2xl rounded-r-sm bg-[#e95d62] paper-grain p-7 flex flex-col justify-between text-[#181a1f] border-r border-black/10">
          <div className="flex items-center gap-2 text-[10px] font-mono tracking-[0.14em]">
            <span className="px-2 py-0.5 rounded-full bg-[#181a1f] text-white font-semibold">
              N&deg; 02
            </span>
            <span>REAL CAPTURES</span>
          </div>
          <div className="font-condensed text-[210px] font-extrabold leading-[0.82] tracking-tighter">
            6
          </div>
          <div className="font-serif-editorial text-3xl">
            screens, zero bloat.
          </div>
        </div>
      );
    }

    if (p === 3) {
      return (
        <div className="w-full h-full rounded-l-2xl rounded-r-sm bg-[#f5f2eb] paper-grain p-7 flex flex-col justify-between border-r border-black/10">
          <div className="flex items-center gap-2 text-[10px] font-mono tracking-[0.14em]">
            <span className="px-2 py-0.5 rounded-full bg-[#181a1f] text-white font-semibold">
              N&deg; 03
            </span>
            <span>ORBIT &amp; VOICE</span>
          </div>
          <div className="space-y-6 my-auto">
            <div>
              <div className="font-condensed text-7xl font-extrabold text-[#3649d9] leading-none">
                100%
              </div>
              <div className="font-serif-editorial text-xl text-[#181a1f]">
                Supabase Realtime Broadcast.
              </div>
            </div>
            <div className="flex items-baseline gap-3">
              <span className="font-condensed text-5xl font-extrabold text-[#3649d9]">
                48 kHz
              </span>
              <span className="font-serif-editorial text-base text-[#181a1f]/80">
                WebRTC HD voice via Metered TURN.
              </span>
            </div>
          </div>
          <div className="bg-[#7ad7b2] rounded-xl px-4 py-3 font-serif-editorial text-xs text-[#181a1f]">
            Zero Postgres writes per keystroke in Orbit Room.
          </div>
        </div>
      );
    }

    if (p === 4) {
      return (
        <div className="w-full h-full rounded-l-2xl rounded-r-sm bg-[#f4c430] paper-grain p-7 flex flex-col justify-between text-[#181a1f] border-r border-black/10">
          <div className="flex items-center gap-2 text-[10px] font-mono tracking-[0.14em]">
            <span className="px-2 py-0.5 rounded-full bg-[#181a1f] text-white font-semibold">
              N&deg; 04
            </span>
            <span>AUREX AI &amp; SEARCH</span>
          </div>
          <div>
            <div className="font-condensed text-[112px] font-extrabold leading-[0.86] tracking-tighter">
              768D
            </div>
            <p className="font-serif-editorial text-lg mt-2 leading-snug">
              Cloudflare bge-base-en-v1.5 vectors in Supabase pgvector.
            </p>
          </div>
          <div className="flex items-baseline gap-3">
            <span className="font-condensed text-4xl font-extrabold">2.5</span>
            <span className="font-serif-editorial text-sm leading-tight">
              Gemini Flash vision &amp; summarized memory (4 / 8 / 14 msgs).
            </span>
          </div>
        </div>
      );
    }

    if (p === 5) {
      return (
        <div className="w-full h-full rounded-l-2xl rounded-r-sm bg-[#3f51e5] paper-grain p-7 flex flex-col justify-between text-white border-r border-black/10">
          <div className="flex items-center gap-2 text-[10px] font-mono tracking-[0.14em]">
            <span className="px-2 py-0.5 rounded-full bg-white text-[#181a1f] font-semibold">
              N&deg; 05
            </span>
            <span>INTERACTIONS</span>
          </div>
          <div>
            <div className="font-serif-editorial text-2xl">Built for</div>
            <div className="font-serif-editorial italic text-4xl text-[#f4c430] leading-tight">
              muscle memory.
            </div>
          </div>
          <div
            onClick={(e) => {
              e.stopPropagation();
              setGestureIdx((g) => (g + 1) % GESTURES.length);
            }}
            className="mx-auto w-44 h-44 rounded-full border border-dashed border-white/40 flex flex-col items-center justify-center text-center p-4 cursor-pointer hover:bg-white/5 transition-colors"
          >
            <span className="font-mono text-[9px] tracking-widest text-white/65">
              TAP TO CYCLE
            </span>
            <span className="font-condensed text-xl font-bold text-[#f4c430] mt-1">
              {GESTURES[gestureIdx].label}
            </span>
            <span className="text-xs text-white/90 mt-1">
              {GESTURES[gestureIdx].desc}
            </span>
          </div>
        </div>
      );
    }

    if (p === 6) {
      return (
        <div className="w-full h-full rounded-l-2xl rounded-r-sm bg-[#f5f2eb] paper-grain p-7 flex flex-col justify-between border-r border-black/10">
          <div className="flex items-center gap-2 text-[10px] font-mono tracking-[0.14em]">
            <span className="px-2 py-0.5 rounded-full bg-[#181a1f] text-white font-semibold">
              N&deg; 06
            </span>
            <span>EXIT 2026</span>
          </div>
          <div>
            <div className="font-serif-editorial text-2xl text-[#181a1f] mb-4">
              Aera, by the numbers.
            </div>
            <div className="divide-y divide-black/10">
              <div className="py-3 flex items-center justify-between">
                <span className="font-condensed text-4xl font-bold">21 MB</span>
                <span className="px-3 py-1 rounded-full bg-[#e95d62] text-white font-mono text-[10px]">
                  split-ABI APK
                </span>
              </div>
              <div className="py-3 flex items-center justify-between">
                <span className="font-condensed text-4xl font-bold">768D</span>
                <span className="px-3 py-1 rounded-full bg-[#f4c430] text-[#181a1f] font-mono text-[10px]">
                  vector search
                </span>
              </div>
              <div className="py-3 flex items-center justify-between">
                <span className="font-condensed text-4xl font-bold">48 kHz</span>
                <span className="px-3 py-1 rounded-full bg-[#7ad7b2] text-[#181a1f] font-mono text-[10px]">
                  WebRTC voice
                </span>
              </div>
            </div>
          </div>
          <div className="bg-[#e8e3d8] p-3 rounded-lg flex items-center justify-between font-mono text-[10px]">
            <span>FLUTTER &middot; SUPABASE &middot; GEMINI</span>
            <span className="text-[#3649d9] font-bold">VERIFIED</span>
          </div>
        </div>
      );
    }

    return null;
  };

  // Render Right Face for page 0..6 (0 = Front Cover, 1..6 = Spread Right)
  const renderRightFace = (p: number) => {
    if (p === 0) {
      return (
        <div className="w-full h-full rounded-r-2xl rounded-l-md leather-cover shadow-2xl p-8 flex flex-col justify-between text-[#eef2ff] relative overflow-hidden">
          <div className="flex justify-between items-start text-[10px] font-mono tracking-[0.16em] opacity-85">
            <span>AERA</span>
            <div className="text-center">
              <div className="font-condensed text-2xl font-bold tracking-wide leading-none text-white">
                MESSENGER
              </div>
              <div className="font-condensed text-2xl font-bold tracking-wide leading-none text-white/95">
                PASSPORT
              </div>
            </div>
            <span>2026</span>
          </div>

          <div className="my-auto mx-auto flex items-center justify-center">
            <img
              src="/logo.png"
              alt="Aera Messenger Icon"
              className="w-36 h-36 object-contain drop-shadow-[0_14px_26px_rgba(0,0,0,0.45)]"
            />
          </div>

          <div className="absolute inset-y-0 left-5 w-2.5 bg-black/25 border-x border-white/10" />
          <div className="text-center font-mono text-[10px] tracking-[0.22em] opacity-85">
            ONKAR GAIKWAD &bull; CLICK TO OPEN
          </div>
        </div>
      );
    }

    if (p === 1) {
      return (
        <div className="w-full h-full rounded-r-2xl rounded-l-sm bg-[#f5f2eb] paper-grain p-7 flex flex-col justify-between">
          <div>
            <h2 className="font-condensed text-4xl font-extrabold tracking-tight text-[#181a1f] leading-none">
              ACROSS SPACE &amp; TIME
            </h2>
            <p className="font-serif-editorial text-sm text-[#181a1f]/75 mt-1.5">
              Offline-first Android &amp; Web messaging, stamped by capability.
            </p>
          </div>
          <div
            onClick={(e) => e.stopPropagation()}
            className="grid grid-cols-3 gap-4 my-auto py-2"
          >
            {PILLARS.map((pl) => {
              const active = activePillar === pl.id;
              return (
                <button
                  key={pl.id}
                  type="button"
                  onClick={() => setActivePillar(pl.id)}
                  className={`aspect-square rounded-full border border-dashed flex flex-col items-center justify-center transition-all ${
                    active
                      ? "bg-[#3649d9] text-white border-[#3649d9] scale-105 shadow-lg"
                      : "bg-black/[0.03] text-[#181a1f]/55 border-black/15 hover:border-[#3649d9]/50"
                  }`}
                >
                  <span className="font-condensed text-base font-bold tracking-wide">
                    {pl.id}
                  </span>
                  <span className="font-mono text-[8px] tracking-widest opacity-80">
                    {pl.sub}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="flex justify-end">
            <div className="-rotate-6 bg-[#e95d62] text-white rounded-xl px-4 py-2 shadow-lg w-44 text-center">
              <div className="text-[9px] font-mono tracking-widest uppercase">
                HELLO &bull; v1.0.0
              </div>
              <div className="bg-white text-[#181a1f] rounded-md py-1 mt-1 font-serif-editorial italic font-semibold text-base">
                Aera Messenger
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (p === 2) {
      return (
        <div className="w-full h-full rounded-r-2xl rounded-l-sm bg-[#e95d62] paper-grain p-7 flex flex-col justify-between">
          <div />
          <div
            onClick={(e) => {
              e.stopPropagation();
              setScreenIdx((i) => (i + 1) % SCREENS.length);
            }}
            className="mx-auto w-[210px] bg-[#f5f2eb] rounded-xl shadow-2xl p-2.5 -rotate-2 hover:rotate-0 transition-transform cursor-pointer"
          >
            <div className="flex items-center gap-1.5 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#e95d62]" />
              <span className="w-2 h-2 rounded-full bg-[#f4c430]" />
              <span className="w-2 h-2 rounded-full bg-[#52c498]" />
              <span className="ml-auto font-mono text-[9px] text-[#181a1f]/50">
                {screenIdx + 1} / {SCREENS.length}
              </span>
            </div>
            <div className="bg-[#101828] rounded-lg overflow-hidden">
              <img
                src={SCREENS[screenIdx].src}
                alt={SCREENS[screenIdx].name}
                className="w-full h-[350px] object-cover object-top block"
              />
            </div>
            <div className="mt-2 flex items-center justify-between gap-2 font-mono text-[9px] text-[#181a1f]">
              <span className="truncate">{SCREENS[screenIdx].name}</span>
              <span className="text-[#3649d9] font-semibold shrink-0">NEXT &rarr;</span>
            </div>
          </div>
          <div className="text-right font-mono text-[10px] tracking-[0.14em] text-[#181a1f]/80">
            CLICK SCREEN TO CYCLE &nearr;
          </div>
        </div>
      );
    }

    if (p === 3) {
      return (
        <div className="w-full h-full rounded-r-2xl rounded-l-sm bg-[#f5f2eb] paper-grain p-7 flex flex-col justify-between">
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl shadow-lg overflow-hidden border border-black/5 my-auto"
          >
            <div className="bg-[#7ad7b2] px-4 py-2 font-condensed text-sm font-bold tracking-wider text-[#181a1f] flex justify-between">
              <span>ORBIT ROOM &bull; LIVE DRAW</span>
              <span>0.0–1.0 BEZIER</span>
            </div>
            <div className="p-4">
              <canvas
                ref={canvasRef}
                width={320}
                height={145}
                onPointerDown={(e) => {
                  drawingRef.current = true;
                  const rect = e.currentTarget.getBoundingClientRect();
                  lastPtRef.current = {
                    x: ((e.clientX - rect.left) / rect.width) * e.currentTarget.width,
                    y: ((e.clientY - rect.top) / rect.height) * e.currentTarget.height,
                  };
                }}
                onPointerMove={drawMove}
                onPointerUp={() => {
                  drawingRef.current = false;
                  lastPtRef.current = null;
                }}
                onPointerLeave={() => {
                  drawingRef.current = false;
                  lastPtRef.current = null;
                }}
                className="w-full h-36 rounded-lg bg-[#f8f6f1] border border-dashed border-black/15 cursor-crosshair touch-none"
              />
              <div className="mt-2.5 flex justify-between items-center font-mono text-[10px] text-[#3649d9]">
                <span>DRAG TO SKETCH LIVE</span>
                <button
                  type="button"
                  onClick={() => {
                    const c = canvasRef.current;
                    c?.getContext("2d")?.clearRect(0, 0, c.width, c.height);
                  }}
                  className="underline text-[#181a1f]/60 hover:text-[#181a1f]"
                >
                  CLEAR
                </button>
              </div>
            </div>
          </div>
          <div className="font-mono text-[10px] tracking-[0.14em] text-[#181a1f]/60 text-right">
            6 SWATCHES &bull; 3 WIDTHS &bull; 2X PNG EXPORT
          </div>
        </div>
      );
    }

    if (p === 4) {
      return (
        <div className="w-full h-full rounded-r-2xl rounded-l-sm bg-[#f5f2eb] paper-grain p-7 flex flex-col justify-between">
          <div>
            <h3 className="font-serif-editorial text-2xl text-[#181a1f]">
              Capabilities ready to explore
            </h3>
            <p className="font-mono text-[10px] tracking-[0.14em] text-[#181a1f]/55 mt-1">
              CLICK ANY VISA TO STAMP IT
            </p>
          </div>
          <div
            onClick={(e) => e.stopPropagation()}
            className="grid grid-cols-2 gap-3 my-auto"
          >
            {VISAS.map((v) => {
              const stamped = stampedVisas.includes(v.id);
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => toggleVisa(v.id)}
                  style={{ backgroundColor: v.bg }}
                  className={`p-3.5 rounded-lg text-left border transition-all relative ${
                    stamped
                      ? "border-[#181a1f]/40 shadow-md scale-[1.02]"
                      : "border-black/5 opacity-75 hover:opacity-100"
                  }`}
                >
                  <div className="font-mono text-[8px] tracking-widest opacity-60">
                    AERA VISA
                  </div>
                  <div className="font-condensed text-lg font-bold text-[#181a1f] mt-0.5">
                    {v.title}
                  </div>
                  <div className="font-mono text-[9px] text-[#181a1f]/70">
                    {v.sub}
                  </div>
                  {stamped && (
                    <span className="animate-stamp-pop absolute top-2 right-2 font-mono text-[8px] px-1.5 py-0.5 rounded border border-[#181a1f] font-bold">
                      OK
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          <div className="font-serif-editorial text-xs text-[#181a1f]/65">
            Key-accurate GlobalKey jump lands squarely on matched bubbles.
          </div>
        </div>
      );
    }

    if (p === 5) {
      return (
        <div className="w-full h-full rounded-r-2xl rounded-l-sm bg-[#f5f2eb] paper-grain p-7 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div>
              <div className="font-serif-editorial text-lg text-[#181a1f]">
                Offline-first outbox
              </div>
              <div className="font-condensed text-6xl font-extrabold text-[#3649d9] leading-none">
                HIVE
              </div>
            </div>
            <div className="rotate-6 bg-[#1e293b] text-white rounded-md p-2.5 w-28 shadow-lg text-center">
              <div className="font-mono text-[8px] text-[#7dd3fc]">ORBIT ROOM</div>
              <img
                src="/screenshots/live_draw_latest.png"
                alt="Orbit"
                className="w-full h-16 object-cover rounded my-1"
              />
              <div className="font-condensed text-xs tracking-wider">LIVE SYNC</div>
            </div>
          </div>

          <div className="space-y-2.5 my-auto">
            {[
              { name: "Flutter 3 / Dart 3.8", w: "94%" },
              { name: "Supabase + pgvector", w: "86%" },
              { name: "Firebase Auth + FCM", w: "78%" },
              { name: "FastAPI + Gemini 2.5", w: "82%" },
            ].map((bar) => (
              <div key={bar.name}>
                <div className="flex justify-between font-mono text-[10px] text-[#181a1f]/75 mb-1">
                  <span>{bar.name}</span>
                </div>
                <div className="h-3 bg-black/5 rounded-sm overflow-hidden">
                  <div className="h-full bg-[#3649d9]" style={{ width: bar.w }} />
                </div>
              </div>
            ))}
          </div>

          <div className="font-mono text-[10px] text-[#181a1f]/55">
            SYNCQUEUESERVICE &bull; AUTO-HIDE NETWORK STRIP
          </div>
        </div>
      );
    }

    if (p === 6) {
      return (
        <div className="w-full h-full rounded-r-2xl rounded-l-sm bg-[#f5f2eb] paper-grain p-7 flex flex-col justify-between">
          <div>
            <h2 className="font-condensed text-6xl font-extrabold text-[#e95d62] leading-[0.88] tracking-tight">
              READY TO
              <br />
              LAUNCH?
            </h2>
            <div className="h-px bg-black/15 mt-4" />
          </div>
          <div onClick={(e) => e.stopPropagation()} className="space-y-3 my-auto">
            <a
              href="https://aera.web.astronkar.in"
              target="_blank"
              rel="noreferrer"
              className="block w-full text-center py-3 rounded-xl bg-[#3649d9] hover:bg-[#2c3cc0] text-white font-mono text-xs tracking-[0.14em] font-semibold transition-colors shadow-md"
            >
              OPEN WEB APP &rarr; AERA.WEB.ASTRONKAR.IN
            </a>
            <a
              href="https://github.com/OnkarGaikwad-astro/Aera/releases/latest/download/app-release.apk"
              className="block w-full text-center py-3 rounded-xl bg-[#181a1f] hover:bg-black text-white font-mono text-xs tracking-[0.14em] font-semibold transition-colors"
            >
              DOWNLOAD ANDROID APK (~21 MB)
            </a>
            <a
              href="https://github.com/OnkarGaikwad-astro/Aera"
              target="_blank"
              rel="noreferrer"
              className="block w-full text-center py-2.5 rounded-xl border border-[#181a1f]/25 hover:bg-black/5 text-[#181a1f] font-mono text-xs tracking-[0.14em] font-semibold transition-colors"
            >
              SOURCE ON GITHUB
            </a>
          </div>
          <div className="flex items-center justify-between pt-2">
            <div className="-rotate-6 border-2 border-[#181a1f] px-3 py-1.5 font-condensed text-lg font-bold tracking-wider">
              AERA v1.0.0
            </div>
            <div className="w-16 h-16 rounded-full gold-seal shadow-lg flex flex-col items-center justify-center text-[#3a2805] font-mono text-[8px] font-bold text-center leading-tight border-2 border-[#fff3c4]">
              <span>VERIFIED</span>
              <span className="text-xs font-condensed">2026</span>
            </div>
          </div>
        </div>
      );
    }

    return null;
  };

  const renderBackCover = () => (
    <div className="w-full h-full rounded-l-2xl rounded-r-md leather-cover shadow-2xl p-8 flex flex-col items-center justify-between text-[#eef2ff] relative">
      {/* Peeking tabs matching front cover */}
      <div className="pointer-events-none absolute -top-5 right-8 w-24 h-6 rounded-t-md bg-[#e8e3d8] border border-black/10" />
      <div className="pointer-events-none absolute top-44 -left-3 w-4 h-20 rounded-l-md bg-[#f5f2eb] shadow" />
      <div className="pointer-events-none absolute bottom-12 -left-4 w-5 h-20 rounded-l-md bg-[#9ca3af]/80 shadow" />

      {/* Right spine band */}
      <div className="absolute inset-y-0 right-5 w-2.5 bg-black/25 border-x border-white/10" />

      <div />
      {/* Debossed Aera icon */}
      <div className="pr-2 flex items-center justify-center">
        <img
          src="/logo.png"
          alt="Aera Icon"
          className="w-20 h-20 object-contain opacity-75 drop-shadow-[0_6px_12px_rgba(0,0,0,0.35)]"
        />
      </div>

      <div className="font-mono text-[10px] tracking-[0.22em] opacity-80 text-center pr-2">
        AERA MESSENGER PASSPORT
      </div>
    </div>
  );

  // Derive continuous book state from `renderPos` (0..7)
  const baseIdx = Math.min(TOTAL_PAGES - 1, Math.floor(renderPos));
  const frac = renderPos - baseIdx;
  const isTurning = frac > 0.002 && frac < 0.998;
  const settledPage = Math.round(renderPos);

  let leftStatic: React.ReactNode = null;
  let rightStatic: React.ReactNode = null;
  let turningNode: React.ReactNode = null;
  let turningAngle = 0;
  let turningOnLeft = false;

  if (!isTurning) {
    if (settledPage === 0) {
      rightStatic = renderRightFace(0);
    } else if (settledPage === TOTAL_PAGES) {
      leftStatic = renderBackCover();
    } else {
      leftStatic = renderLeftFace(settledPage);
      rightStatic = renderRightFace(settledPage);
    }
  } else {
    leftStatic = baseIdx > 0 ? renderLeftFace(baseIdx) : null;
    rightStatic = baseIdx + 1 < TOTAL_PAGES ? renderRightFace(baseIdx + 1) : null;

    if (frac < 0.5) {
      turningOnLeft = false;
      turningAngle = -frac * 180;
      turningNode = renderRightFace(baseIdx);
    } else {
      turningOnLeft = true;
      turningAngle = (1 - frac) * 180;
      turningNode =
        baseIdx + 1 === TOTAL_PAGES ? renderBackCover() : renderLeftFace(baseIdx + 1);
    }
  }

  // Smoothly interpolate closed-cover centering during 0->1 and 6->7 transitions
  const closedShift =
    renderPos < 1
      ? -215 * (1 - renderPos)
      : renderPos > TOTAL_PAGES - 1
      ? 215 * (renderPos - (TOTAL_PAGES - 1))
      : 0;

  return (
    <div
      ref={stageRef}
      className="relative w-full py-12 sm:py-16 flex flex-col items-center justify-center overflow-hidden select-none"
    >
      {/* Book Stage */}
      <div
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest("canvas, button, a")) return;
          swipeStartRef.current = { x: e.clientX, y: e.clientY };
        }}
        onPointerUp={(e) => {
          if (!swipeStartRef.current) return;
          const dx = e.clientX - swipeStartRef.current.x;
          const dy = e.clientY - swipeStartRef.current.y;
          swipeStartRef.current = null;
          if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 1.1) {
            goTo(targetRef.current + (dx < 0 ? 1 : -1));
          }
        }}
        className="relative z-10 flex items-center justify-center touch-pan-y"
        style={{
          transform: `scale(${bookScale})`,
        }}
      >
        <div
          className="relative w-[860px] h-[560px]"
          style={{
            perspective: "2000px",
            transform: `translateX(${closedShift}px)`,
          }}
        >
          {/* Peeking Bookmarks behind open book */}
          {renderPos > 0.3 && renderPos < TOTAL_PAGES - 0.3 && (
            <>
              <div className="absolute -top-6 left-[460px] w-28 h-8 rounded-t-md bg-[#e8e3d8] border border-black/10 px-2.5 py-1 font-serif-editorial text-[10px] text-[#181a1f]/75 shadow-sm">
                Greetings from
              </div>
              <div className="absolute top-36 -right-4 w-8 h-24 rounded-r-md bg-[#e95d62] shadow-md flex items-center justify-center font-mono text-[9px] text-white [writing-mode:vertical-rl]">
                ~21 MB
              </div>
            </>
          )}

          {/* Drop Shadow */}
          <div
            className="absolute top-6 bottom-2 rounded-3xl bg-black/45 blur-2xl pointer-events-none"
            style={{
              left: renderPos < 0.5 ? "435px" : "8px",
              right: renderPos > TOTAL_PAGES - 0.5 ? "435px" : "8px",
            }}
          />

          {/* Left Static Page */}
          {leftStatic && (
            <div
              onClick={() => goTo(targetRef.current - 1)}
              className="absolute top-0 left-0 w-[430px] h-[560px] cursor-pointer shadow-xl"
            >
              {leftStatic}
              <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-black/15 to-transparent" />
            </div>
          )}

          {/* Right Static Page */}
          {rightStatic && (
            <div
              onClick={() => goTo(targetRef.current + 1)}
              className="absolute top-0 right-0 w-[430px] h-[560px] cursor-pointer shadow-xl"
            >
              {rightStatic}
              {renderPos > 0.5 && (
                <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-black/15 to-transparent" />
              )}
            </div>
          )}

          {/* Spine Thread Stitches when open */}
          {renderPos > 0.5 && renderPos < TOTAL_PAGES - 0.5 && (
            <div className="pointer-events-none absolute top-6 bottom-6 left-1/2 -translate-x-1/2 w-[2px] z-20 flex flex-col justify-between py-6">
              {[0, 1, 2, 3, 4, 5].map((st) => (
                <span key={st} className="w-2.5 h-[2px] -ml-[4px] bg-white/80 rounded-full shadow-sm" />
              ))}
            </div>
          )}

          {/* Active 3D Turning Page (swaps cleanly at 90° — never mirrored!) */}
          {isTurning && turningNode && (
            <div
              className="absolute top-0 w-[430px] h-[560px] z-30 shadow-2xl pointer-events-none"
              style={{
                left: turningOnLeft ? "0px" : "430px",
                transformOrigin: turningOnLeft ? "right center" : "left center",
                transform: `rotateY(${turningAngle}deg)`,
              }}
            >
              {turningNode}
              <div
                className="pointer-events-none absolute inset-0 rounded-2xl"
                style={{
                  background: turningOnLeft
                    ? `linear-gradient(to left, rgba(0,0,0,${(1 - Math.abs(frac - 0.5) * 2) * 0.24}), transparent 45%)`
                    : `linear-gradient(to right, rgba(0,0,0,${(1 - Math.abs(frac - 0.5) * 2) * 0.24}), transparent 45%)`,
                }}
              />
            </div>
          )}
        </div>
      </div>

      {/* Bottom Interactive Controls + Horizontal Scrubber */}
      <div className="relative z-20 mt-6 flex flex-col items-center gap-2.5">
        <div className="flex items-center gap-2 sm:gap-3 px-4 py-2 rounded-full bg-black/35 backdrop-blur-md border border-white/15 text-white">
          <button
            type="button"
            onClick={() => goTo(targetPage - 1)}
            disabled={targetPage === 0}
            className="px-2.5 py-1 text-xs font-mono disabled:opacity-30 hover:text-[#7dd3fc] transition-colors"
          >
            &larr; PREV
          </button>

          <div className="flex items-center gap-1">
            {["Cover", "01", "02", "03", "04", "05", "06", "Back"].map((lbl, idx) => (
              <button
                key={lbl}
                type="button"
                onClick={() => goTo(idx)}
                className={`px-2 py-0.5 rounded-full font-mono text-[10px] transition-all ${
                  targetPage === idx
                    ? "bg-white text-[#181a1f] font-bold scale-105"
                    : "text-white/75 hover:text-white"
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => goTo(targetPage + 1)}
            disabled={targetPage === TOTAL_PAGES}
            className="px-2.5 py-1 text-xs font-mono disabled:opacity-30 hover:text-[#7dd3fc] transition-colors"
          >
            NEXT &rarr;
          </button>
        </div>

        {/* Continuous Horizontal Scrubber */}
        <div className="flex items-center gap-3 px-4 py-1.5 rounded-full bg-black/20 border border-white/10 text-white/75">
          <span className="font-mono text-[9px] tracking-widest uppercase">
            Scroll / Drag Horizontally
          </span>
          <input
            type="range"
            min={0}
            max={TOTAL_PAGES}
            step={0.01}
            value={renderPos}
            aria-label="Scrub passport pages horizontally"
            onChange={(e) => {
              const v = parseFloat(e.target.value);
              targetRef.current = v;
              posRef.current = v;
              velRef.current = 0;
              setRenderPos(v);
              setTargetPage(Math.round(v));
            }}
            onPointerUp={() => goTo(Math.round(posRef.current))}
            className="w-32 sm:w-44 accent-[#f4c430] cursor-ew-resize"
          />
        </div>
      </div>
    </div>
  );
}
