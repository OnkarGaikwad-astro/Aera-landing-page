"use client";

import { useEffect, useRef, useState } from "react";

const MILESTONES = [
  {
    id: 0,
    tag: "01 · Vault Mode",
    title: "End-to-End Encrypted",
    note: "Pure-Dart SHA-256 CTR + HMAC-SHA256 with per-chat Hive passphrases and a monochrome AppBar shield.",
    image: "/screenshots/chat_latest.png",
    caption: "Vault Mode, inline @Aurex & live reactions",
  },
  {
    id: 1,
    tag: "02 · Orbit Room",
    title: "Live Draw Together",
    note: "Normalized 0.0–1.0 quadratic-Bezier canvas over Supabase Realtime Broadcast with 6 swatches & 2× PNG export.",
    image: "/screenshots/live_draw_latest.png",
    caption: "Orbit Room — Normalized Bezier canvas",
  },
  {
    id: 2,
    tag: "03 · Aurex AI",
    title: "Semantic Memory & Vision",
    note: "Mention @Aurex inline or open the dedicated AI chat backed by Gemini 2.5 Flash and 768-dim pgvector search.",
    image: "/screenshots/aurex_latest.png",
    caption: "Aurex AI with summarized conversation memory",
  },
  {
    id: 3,
    tag: "04 · Vanish & Pull",
    title: "Self-Destructing & Paper Plane",
    note: "Offline-safe ephemeral messages with a 1-second live countdown and a 24-segment Bezier Paper Plane refresh.",
    image: "/screenshots/home_latest.png",
    caption: "Home screen, meaning search chips & Paper Plane pull",
  },
  {
    id: 4,
    tag: "05 · Live Type",
    title: "Character-by-Character Sync",
    note: "Watch every keystroke appear simultaneously with zero Postgres writes per keystroke and floating emoji reactions.",
    image: "/screenshots/live_type_latest.png",
    caption: "Orbit Room — Live Type over Realtime Broadcast",
  },
  {
    id: 5,
    tag: "06 · Calling & Craft",
    title: "WebRTC Voice & Custom Themes",
    note: "48 kHz HD voice calling via Metered TURN/STUN, 7 cosmic wallpapers, scheduled sends & 820px+ desktop split-pane.",
    image: "/screenshots/settings_latest.png",
    caption: "Settings, call quality & custom wallpaper controls",
  },
];

export default function ForeverAera() {
  const [activeIdx, setActiveIdx] = useState(0);
  const footerWordRef = useRef<HTMLDivElement>(null);
  const heroImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      document.body.classList.add("loaded");
    }, 120);

    // IntersectionObserver for .reveal, .stagger, .breather-inner, .dress-fig, .day-fig
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.14 }
    );

    document
      .querySelectorAll(".reveal, .stagger, .breather-inner, .dress-fig, .day-fig")
      .forEach((el) => io.observe(el));

    // Observer for milestone timeline items to crossfade sticky arch
    const milestoneEls = Array.from(document.querySelectorAll<HTMLElement>(".ev[data-idx]"));
    const mio = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const idx = Number((e.target as HTMLElement).dataset.idx || 0);
            setActiveIdx(idx);
          }
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.01 }
    );
    milestoneEls.forEach((el) => mio.observe(el));

    // Smooth parallax + navbar scroll state
    const plx = Array.from(document.querySelectorAll<HTMLElement>(".plx"));
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const vh = window.innerHeight || 900;
        for (const img of plx) {
          const parent = img.parentElement;
          if (!parent) continue;
          const r = parent.getBoundingClientRect();
          const p = (r.top + r.height / 2 - vh / 2) / vh;
          const f = parseFloat(img.dataset.speed || "-18");
          img.style.transform = `translateY(${p * f}px) scale(1.08)`;
        }

        const nb = document.querySelector(".navbar");
        if (nb) nb.classList.toggle("scrolled", window.scrollY > vh * 0.55);

        const sp = Math.min(1, Math.max(0, window.scrollY / vh));
        if (heroImgRef.current) {
          heroImgRef.current.style.transform = `translateY(${sp * 42}px) scale(${1.08 - sp * 0.04})`;
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    // Fit giant footer word
    const fitWord = () => {
      const fw = footerWordRef.current;
      if (!fw || !fw.parentElement) return;
      fw.style.fontSize = "100px";
      const w = fw.scrollWidth || 1;
      fw.style.fontSize = `${Math.min(140, 100 * ((fw.parentElement.clientWidth * 0.86) / w))}px`;
    };
    fitWord();
    window.addEventListener("resize", fitWord);

    return () => {
      clearTimeout(timer);
      io.disconnect();
      mio.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", fitWord);
    };
  }, []);

  return (
    <>
      {/* ============ NAVBAR ============ */}
      <nav className="navbar" aria-label="Primary">
        <a className="mono" href="#top">
          AERA <span className="amp">&amp;</span> TIME
        </a>
        <div className="nav-links">
          <a href="#experience">the craft</a>
          <a href="#architecture">architecture</a>
          <a href="#faq">questions</a>
          <a href="https://aera.web.astronkar.in" target="_blank" rel="noreferrer">
            web app
          </a>
        </div>
      </nav>

      {/* ============ HERO ============ */}
      <header className="hero" id="top">
        <div>
          <h1 className="serif hero-names">
            <span className="hl">
              <span>Aera</span>
            </span>
            <span className="hero-amp">across</span>
            <span className="hl">
              <span>Space &amp; Time</span>
            </span>
          </h1>
          <div className="hero-meta">
            <span className="caps">
              v1.0.0 &nbsp;&#183;&nbsp; Flutter &middot; Supabase &middot; WebRTC &middot; ~21 MB
            </span>
            <span className="lbl">
              An offline-first messenger for Android &amp; Web, built without bloat.
            </span>

            <div className="hero-actions">
              <a
                className="rbtn"
                href="https://github.com/OnkarGaikwad-astro/Aera/releases/latest/download/app-release.apk"
              >
                <span>Download APK</span>
                <span className="ar">&#8594;</span>
              </a>
              <a
                className="ubtn"
                href="https://aera.web.astronkar.in"
                target="_blank"
                rel="noreferrer"
              >
                Open Web App
              </a>
            </div>
          </div>
        </div>

        <figure className="hero-fig">
          <div className="hero-arch">
            <img
              ref={heroImgRef}
              src="/screenshots/chat_latest.png"
              alt="Aera Messenger Chat Interface"
            />
          </div>
          <figcaption className="cap">1-to-1 Chat, Vault Mode &amp; @Aurex</figcaption>
        </figure>
      </header>

      {/* ============ STATEMENT ============ */}
      <section className="statement">
        <span className="lbl lead reveal">Engineered with care</span>
        <h2 className="reveal">
          Messaging that stays private, travels offline, and thinks alongside you
        </h2>
        <span className="caps reveal">
          Vault Mode E2EE &nbsp;&#183;&nbsp; Vanish Mode TTL &nbsp;&#183;&nbsp; Orbit Room Live Draw
          <br />
          768-dim pgvector Search &nbsp;&#183;&nbsp; Gemini 2.5 Flash &nbsp;&#183;&nbsp; 48 kHz WebRTC Voice
        </span>
        <div className="flourish reveal">Aera</div>
      </section>

      {/* ============ STICKY SHOWCASE (THE EXPERIENCE) ============ */}
      <section className="day" id="experience">
        <div className="sec-head reveal">
          <span className="lbl">Six surfaces, one quiet space</span>
          <h2>The Experience</h2>
        </div>

        <div className="day-grid">
          <figure className="day-fig wipe-holder">
            <div className="day-arch wipe">
              {MILESTONES.map((m, idx) => (
                <img
                  key={m.id}
                  src={m.image}
                  alt={m.title}
                  className={`plx ${activeIdx === idx ? "on" : ""}`}
                  data-speed="-14"
                />
              ))}
            </div>
            <figcaption className="cap">{MILESTONES[activeIdx].caption}</figcaption>
          </figure>

          <div className="program stagger">
            {MILESTONES.map((m, idx) => (
              <div
                key={m.id}
                data-idx={idx}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                className={`ev ${activeIdx === idx ? "active" : ""}`}
              >
                <span className="dot" />
                <span className="tl-time">{m.tag}</span>
                <div className="tl-name">{m.title}</div>
                <div className="tl-note">{m.note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ COLLAGE BREATHER ============ */}
      <section className="breather">
        <div className="breather-inner">
          <div className="bf1 wipe">
            <img
              src="/screenshots/live_draw_latest.png"
              alt="Orbit Room Live Draw"
              className="plx"
              data-speed="-16"
            />
          </div>
          <div className="bf2 wipe">
            <img
              src="/screenshots/aurex_latest.png"
              alt="Aurex AI Assistant"
              className="plx"
              data-speed="24"
            />
          </div>
          <span className="note reveal">made to be kept</span>
        </div>
      </section>

      {/* ============ ARCHITECTURE (DEEP SAGE COLOUR BLOCK) ============ */}
      <section className="travel" id="architecture">
        <div className="travel-inner">
          <span className="lbl reveal">Under the hood</span>
          <h2 className="reveal">The Architecture</h2>

          <div className="travel-head reveal">
            <div>
              <p className="addr">Flutter 3.x &middot; Dart 3.8+ &middot; Android (~21 MB) &amp; Web</p>
              <p className="travel-intro">
                Designed for instant cold starts and low-latency sync. Hive caches every contact,
                message, wallpaper, and Vault key locally while SyncQueueService delivers offline
                edits in order the moment you reconnect.
              </p>
            </div>
            <a
              className="rbtn lite"
              href="https://aera.web.astronkar.in"
              target="_blank"
              rel="noreferrer"
            >
              <span>Launch Web App</span>
              <span className="ar">&#8594;</span>
            </a>
          </div>

          <div className="travel-cols">
            <div className="reveal">
              <span className="lbl">Client &amp; Cache</span>
              <h3>Hive &amp; Pure-Dart E2EE</h3>
              <p>
                Local persistence for messages, reactions, and wallpapers. Vault Mode encrypts
                payloads with SHA-256 CTR + HMAC-SHA256 before they ever leave your device.
              </p>
            </div>
            <div className="reveal">
              <span className="lbl">Realtime &amp; Voice</span>
              <h3>Supabase &amp; WebRTC</h3>
              <p>
                Orbit Room, live reactions, and typing indicators run over Supabase Realtime
                Broadcast. Voice calls pair flutter_webrtc with Metered TURN/STUN and FCM v1 wakes.
              </p>
            </div>
            <div className="reveal">
              <span className="lbl">AI &amp; Vectors</span>
              <h3>Gemini 2.5 &amp; pgvector</h3>
              <p>
                FastAPI on Vercel orchestrates @Aurex replies and vision analysis while
                Cloudflare Workers AI generates 768-dim bge-base-en-v1.5 semantic embeddings.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ GESTURES & CRAFT ============ */}
      <section className="dress">
        <div className="dress-grid">
          <div className="dress-copy reveal">
            <div className="sec-head">
              <span className="lbl">Tactile details</span>
              <h2>Fluid by Touch</h2>
            </div>
            <p>
              <b>Double-tap any message</b> for a spring-animated reaction pill bar. Tap a bubble
              once to reveal its timestamp cleanly underneath without overlapping reactions.
            </p>
            <p>
              <b>Pull down on Home</b> to arm the Paper Plane refresh with escalating haptics
              (190 ms to 65 ms) before a 24-segment Bezier contrail flies across your contacts.
            </p>
            <p>
              <b>Long-press Send</b> to schedule messages for later, or tap the monochrome shield in
              the AppBar to lock Vault Mode in a single motion.
            </p>
          </div>

          <figure className="dress-fig">
            <div className="drf1 wipe">
              <img
                src="/screenshots/home_latest.png"
                alt="Aera Home & Paper Plane Refresh"
                className="plx"
                data-speed="-16"
              />
            </div>
          </figure>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="faq" id="faq">
        <div className="faq-inner">
          <div className="sec-head reveal" style={{ textAlign: "center" }}>
            <span className="lbl">A few small things</span>
            <h2
              className="serif"
              style={{
                fontSize: "clamp(24px, 2.4vw, 36px)",
                textTransform: "uppercase",
                letterSpacing: "0.22em",
              }}
            >
              Questions, answered
            </h2>
          </div>

          <div className="stagger">
            <details>
              <summary>
                How does Vault Mode encrypt messages? <span className="tick">+</span>
              </summary>
              <p>
                Vault Mode uses pure-Dart authenticated symmetric encryption (SHA-256 CTR +
                HMAC-SHA256) with per-chat passphrases stored locally in Hive. Encrypted payloads
                are unreadable without the shared key.
              </p>
            </details>

            <details>
              <summary>
                What happens to Vanish messages while offline? <span className="tick">+</span>
              </summary>
              <p>
                Each Vanish message carries an ephemeral TTL envelope with a live 1-second
                countdown. VanishService.sweepNow() purges expired messages on launch and resume,
                queuing failed server deletes in pendingDeletes until online.
              </p>
            </details>

            <details>
              <summary>
                How does Orbit Room sync without lag? <span className="tick">+</span>
              </summary>
              <p>
                Orbit Room runs 100% over Supabase Realtime Broadcast (live_type:$chatId) with zero
                Postgres writes per keystroke or brush stroke, supporting normalized Bezier drawing
                and late-joiner state sync.
              </p>
            </details>

            <details>
              <summary>
                Where can I run Aera Messenger? <span className="tick">+</span>
              </summary>
              <p>
                You can install the lightweight ~21 MB split-per-ABI Android APK from GitHub
                Releases or launch the web app directly at aera.web.astronkar.in.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="footer">
        <span className="caps reveal">
          Built with Flutter &amp; Supabase &nbsp;&#183;&nbsp; By Onkar Gaikwad (Astro)
        </span>
        <div ref={footerWordRef} className="script footer-word reveal">
          Aera <span className="amp">across</span> Time
        </div>
        <div className="byline">
          <span>
            Aera Messenger v1.0.0 &bull;{" "}
            <a href="https://aera.web.astronkar.in" target="_blank" rel="noreferrer">
              Web App
            </a>{" "}
            &bull;{" "}
            <a href="https://github.com/OnkarGaikwad-astro/Aera" target="_blank" rel="noreferrer">
              GitHub
            </a>
          </span>
          <a href="https://github.com/OnkarGaikwad-astro/Aera/releases/latest/download/app-release.apk">
            Download Latest APK (~21 MB) &#8594;
          </a>
        </div>
      </footer>
    </>
  );
}
