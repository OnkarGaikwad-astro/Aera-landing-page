"use client";

import { useEffect, useRef } from "react";

interface SlideDef {
  key: string;
  src: string;
  num: string;
  word: string;
  label: string;
  lines: [string, string, string];
  desc: string;
  spec: string;
  bg: [number, number, number];
  dark: boolean;
  ribbon: [number, number, number];
}

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

function mix3(
  a: [number, number, number],
  b: [number, number, number],
  t: number
): [number, number, number] {
  return [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t,
  ];
}

const CREAM_RGB = hexToRgb("#f3efe6");
const LIGHT_TEXT_RGB = hexToRgb("#fff6ea");
const DARK_TEXT_RGB = hexToRgb("#1a2233");

const SLIDES: SlideDef[] = [
  {
    key: "chat",
    src: "/screenshots/chat_latest.png",
    num: "01",
    word: "Vault",
    label: "01 - VAULT MODE E2EE",
    lines: ["MADE", "TO BE", "private."],
    desc: "Per-chat SHA-256 CTR & HMAC encryption.",
    spec: "Keys stored locally in Hive",
    bg: hexToRgb("#101b2d"),
    dark: true,
    ribbon: hexToRgb("#4f8ef7"),
  },
  {
    key: "draw",
    src: "/screenshots/live_draw_latest.png",
    num: "02",
    word: "Orbit",
    label: "02 - ORBIT ROOM",
    lines: ["TYPE", "AND DRAW", "together."],
    desc: "Normalized Bezier canvas over Realtime Broadcast.",
    spec: "Zero Postgres writes per stroke",
    bg: hexToRgb("#e4ecf5"),
    dark: false,
    ribbon: hexToRgb("#3b82f6"),
  },
  {
    key: "aurex",
    src: "/screenshots/aurex_latest.png",
    num: "03",
    word: "Aurex",
    label: "03 - AUREX AI",
    lines: ["ASK", "ANYTHING", "inline."],
    desc: "768-dim pgvector search & Gemini 2.5 vision.",
    spec: "Context memory & key-accurate jump",
    bg: hexToRgb("#231c3b"),
    dark: true,
    ribbon: hexToRgb("#9d8df1"),
  },
  {
    key: "home",
    src: "/screenshots/home_latest.png",
    num: "04",
    word: "Vanish",
    label: "04 - VANISH MODE",
    lines: ["GONE", "WITHOUT", "a trace."],
    desc: "Offline-safe self-destructing messages & paper plane pull.",
    spec: "1s live countdown & Hive queue",
    bg: hexToRgb("#f3efe6"),
    dark: false,
    ribbon: hexToRgb("#c47d5a"),
  },
  {
    key: "type",
    src: "/screenshots/live_type_latest.png",
    num: "05",
    word: "Voice",
    label: "05 - WEBRTC VOICE",
    lines: ["CLEAR", "ACROSS", "distance."],
    desc: "1-to-1 & group calls up to 48 kHz HD audio.",
    spec: "Metered TURN/STUN & FCM wakes",
    bg: hexToRgb("#142824"),
    dark: true,
    ribbon: hexToRgb("#4fd1a5"),
  },
  {
    key: "settings",
    src: "/screenshots/settings_latest.png",
    num: "06",
    word: "Craft",
    label: "06 - ZERO BLOAT",
    lines: ["BUILT", "IN JUST", "21 mb."],
    desc: "Custom wallpapers, scheduled sends & split-pane web.",
    spec: "Flutter 3.x · Android & Web",
    bg: hexToRgb("#d6e0f0"),
    dark: false,
    ribbon: hexToRgb("#5b82d6"),
  },
];

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const smooth = (t: number) => {
  t = clamp(t, 0, 1);
  return t * t * (3 - 2 * t);
};
const out3 = (t: number) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
const out5 = (t: number) => 1 - Math.pow(1 - clamp(t, 0, 1), 5);
const in2 = (t: number) => {
  t = clamp(t, 0, 1);
  return t * t;
};
const glide = (t: number) => 1 - Math.pow(1 - Math.pow(clamp(t, 0, 1), 1.6), 3);
const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a), 0, 1);

export default function AeraExperience() {
  const mainRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const heroLayerRef = useRef<HTMLElement>(null);
  const finaleLayerRef = useRef<HTMLElement>(null);
  const heroLabelRef = useRef<HTMLSpanElement>(null);
  const hl1Ref = useRef<HTMLSpanElement>(null);
  const hl2Ref = useRef<HTMLSpanElement>(null);
  const hl3Ref = useRef<HTMLSpanElement>(null);
  const heroDescRef = useRef<HTMLParagraphElement>(null);
  const heroCtaRef = useRef<HTMLAnchorElement>(null);
  const heroCompRef = useRef<HTMLDivElement>(null);
  const compLineRef = useRef<HTMLSpanElement>(null);
  const counterNumRef = useRef<HTMLSpanElement>(null);
  const finaleH1Ref = useRef<HTMLHeadingElement>(null);
  const finaleH2Ref = useRef<HTMLHeadingElement>(null);
  const finaleActionsRef = useRef<HTMLDivElement>(null);
  const btnPrevRef = useRef<HTMLButtonElement>(null);
  const btnNextRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const stageEl = stageRef.current;
    const canvas = canvasRef.current;
    const heroLayer = heroLayerRef.current;
    const finaleLayer = finaleLayerRef.current;
    const heroLabel = heroLabelRef.current;
    const hl1 = hl1Ref.current;
    const hl2 = hl2Ref.current;
    const hl3 = hl3Ref.current;
    const heroDesc = heroDescRef.current;
    const heroCta = heroCtaRef.current;
    const heroComp = heroCompRef.current;
    const compLine = compLineRef.current;
    const counterNum = counterNumRef.current;
    const finaleH1 = finaleH1Ref.current;
    const finaleH2 = finaleH2Ref.current;
    const finaleActions = finaleActionsRef.current;
    const btnPrev = btnPrevRef.current;
    const btnNext = btnNextRef.current;

    if (
      !stageEl ||
      !canvas ||
      !heroLayer ||
      !finaleLayer ||
      !heroLabel ||
      !hl1 ||
      !hl2 ||
      !hl3 ||
      !heroDesc ||
      !heroCta ||
      !heroComp ||
      !compLine ||
      !counterNum ||
      !finaleH1 ||
      !finaleH2 ||
      !finaleActions ||
      !btnPrev ||
      !btnNext
    ) {
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const gl = canvas.getContext("webgl2", {
      alpha: false,
      antialias: false,
      powerPreference: "high-performance",
    });
    if (!gl) return;

    function compileShader(type: number, src: string) {
      const sh = gl!.createShader(type)!;
      gl!.shaderSource(sh, src);
      gl!.compileShader(sh);
      return sh;
    }

    function createProgram(vsSrc: string, fsSrc: string) {
      const prog = gl!.createProgram()!;
      gl!.attachShader(prog, compileShader(gl!.VERTEX_SHADER, vsSrc));
      gl!.attachShader(prog, compileShader(gl!.FRAGMENT_SHADER, fsSrc));
      gl!.linkProgram(prog);
      return prog;
    }

    // 1. Background + Vignette + Circle Reveal + Half-level Noise
    const bgProg = createProgram(
      `#version 300 es
      in vec2 aPos;
      out vec2 vUv;
      void main() {
        vUv = aPos * 0.5 + 0.5;
        gl_Position = vec4(aPos, 0.0, 1.0);
      }`,
      `#version 300 es
      precision highp float;
      in vec2 vUv;
      uniform vec2 uRes;
      uniform vec3 uColorA;
      uniform float uDarkA;
      uniform vec3 uColorB;
      uniform float uDarkB;
      uniform float uCircleR;
      uniform vec2 uCircleCenter;
      uniform float uRimWidth;
      uniform float uHasCircle;
      uniform float uFloorShade;
      out vec4 outColor;

      vec3 applyVignette(vec3 col, vec2 uv, float dark) {
        vec2 d = (uv - vec2(0.5, 0.58)) * vec2(uRes.x / max(uRes.y, 1.0), 1.0);
        float dist = length(d);
        float centerBoost = mix(0.012, 0.035, dark) * exp(-dist * dist * 4.2);
        float edgeDark = mix(0.035, 0.12, dark) * smoothstep(0.25, 1.05, dist);
        return clamp(col * (1.0 + centerBoost - edgeDark), 0.0, 1.0);
      }

      void main() {
        vec2 uv = vec2(vUv.x, 1.0 - vUv.y);
        vec3 col = applyVignette(uColorA, uv, uDarkA);

        if (uHasCircle > 0.5) {
          vec2 p = vUv * uRes;
          vec2 c = vec2(uCircleCenter.x, 1.0 - uCircleCenter.y) * uRes;
          float dist = length(p - c);
          float edge = smoothstep(uCircleR + 2.0, uCircleR - 2.0, dist);
          vec3 colB = applyVignette(uColorB, uv, uDarkB);
          float rim = smoothstep(uRimWidth, 0.0, abs(dist - uCircleR)) * 0.35;
          vec3 paleRim = mix(uColorB, vec3(1.0, 0.98, 0.95), 0.45);
          col = mix(col, colB, edge);
          col = mix(col, paleRim, rim * step(0.5, uCircleR));
        }

        if (uFloorShade > 0.001) {
          float fy = clamp(1.0 - abs(uv.y - 0.95) / 0.15, 0.0, 1.0);
          float fx = clamp(1.0 - abs(uv.x - 0.5) / 0.55, 0.0, 1.0);
          float shade = pow(fy, 1.7) * pow(fx, 1.4) * uFloorShade;
          col = mix(col, vec3(0.08, 0.12, 0.22), shade);
        }

        float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
        col += n / 255.0;
        outColor = vec4(col, 1.0);
      }`
    );

    // 2. Shadow Ellipse Shader
    const shadowProg = createProgram(
      `#version 300 es
      in vec2 aPos;
      uniform vec2 uRes;
      uniform vec2 uCenter;
      uniform vec2 uRadii;
      out vec2 vLocal;
      void main() {
        vLocal = aPos;
        vec2 px = uCenter + aPos * uRadii;
        vec2 ndc = (px / uRes) * 2.0 - 1.0;
        gl_Position = vec4(ndc.x, -ndc.y, 0.0, 1.0);
      }`,
      `#version 300 es
      precision mediump float;
      in vec2 vLocal;
      uniform vec3 uColor;
      uniform float uAlpha;
      out vec4 outColor;
      void main() {
        float d = length(vLocal);
        if (d > 1.0) discard;
        float a = pow(1.0 - d, 1.7) * uAlpha;
        outColor = vec4(uColor * a, a);
      }`
    );

    // 3. Textured Quad Shader (Words, Intro Rings, Soft Particles)
    const quadProg = createProgram(
      `#version 300 es
      in vec2 aPos;
      uniform vec2 uRes;
      uniform vec2 uPos;
      uniform vec2 uSize;
      uniform vec2 uAnchor;
      uniform float uRot;
      out vec2 vUv;
      void main() {
        vec2 local = (aPos * 0.5 + 0.5 - uAnchor) * uSize;
        float c = cos(uRot);
        float s = sin(uRot);
        vec2 rot = vec2(local.x * c - local.y * s, local.x * s + local.y * c);
        vec2 px = uPos + rot;
        vec2 ndc = (px / uRes) * 2.0 - 1.0;
        vUv = aPos * 0.5 + 0.5;
        gl_Position = vec4(ndc.x, -ndc.y, 0.0, 1.0);
      }`,
      `#version 300 es
      precision highp float;
      in vec2 vUv;
      uniform sampler2D uTex;
      uniform float uAlpha;
      uniform float uBlur;
      uniform vec2 uTexel;
      out vec4 outColor;
      void main() {
        vec4 c;
        if (uBlur > 0.001) {
          vec2 off = uTexel * uBlur;
          c = texture(uTex, vUv) * 0.36;
          c += texture(uTex, vUv + vec2(off.x, 0.0)) * 0.16;
          c += texture(uTex, vUv - vec2(off.x, 0.0)) * 0.16;
          c += texture(uTex, vUv + vec2(0.0, off.y)) * 0.16;
          c += texture(uTex, vUv - vec2(0.0, off.y)) * 0.16;
        } else {
          c = texture(uTex, vUv);
        }
        outColor = c * uAlpha;
      }`
    );

    // 4. Rounded Device Screen Shader (Hardware Bezel + Rounded Screen Mask)
    const deviceProg = createProgram(
      `#version 300 es
      in vec2 aPos;
      uniform vec2 uRes;
      uniform vec2 uPos;
      uniform vec2 uSize;
      uniform vec2 uAnchor;
      uniform float uRot;
      out vec2 vUv;
      void main() {
        vec2 local = (aPos * 0.5 + 0.5 - uAnchor) * uSize;
        float c = cos(uRot);
        float s = sin(uRot);
        vec2 rot = vec2(local.x * c - local.y * s, local.x * s + local.y * c);
        vec2 px = uPos + rot;
        vec2 ndc = (px / uRes) * 2.0 - 1.0;
        vUv = aPos * 0.5 + 0.5;
        gl_Position = vec4(ndc.x, -ndc.y, 0.0, 1.0);
      }`,
      `#version 300 es
      precision highp float;
      in vec2 vUv;
      uniform sampler2D uTex;
      uniform vec2 uSize;
      uniform float uAlpha;
      uniform float uBlur;
      uniform vec2 uTexel;
      out vec4 outColor;

      float sdRoundBox(vec2 p, vec2 b, float r) {
        vec2 q = abs(p) - b + r;
        return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
      }

      void main() {
        vec2 p = (vUv - 0.5) * uSize;
        float rOuter = uSize.x * 0.125;
        float dOuter = sdRoundBox(p, uSize * 0.5 - 1.5, rOuter);
        float outerMask = 1.0 - smoothstep(-1.2, 1.2, dOuter);
        if (outerMask <= 0.001) discard;

        float bezel = uSize.x * 0.032;
        float rInner = max(2.0, rOuter - bezel * 0.8);
        float dInner = sdRoundBox(p, uSize * 0.5 - bezel, rInner);
        float screenMask = 1.0 - smoothstep(-1.0, 1.0, dInner);

        vec2 screenUv = (p / (uSize - vec2(bezel * 2.0))) + 0.5;
        vec4 texCol;
        if (uBlur > 0.001) {
          vec2 off = uTexel * uBlur;
          texCol = texture(uTex, screenUv) * 0.36;
          texCol += texture(uTex, screenUv + vec2(off.x, 0.0)) * 0.16;
          texCol += texture(uTex, screenUv - vec2(off.x, 0.0)) * 0.16;
          texCol += texture(uTex, screenUv + vec2(0.0, off.y)) * 0.16;
          texCol += texture(uTex, screenUv - vec2(0.0, off.y)) * 0.16;
        } else {
          texCol = texture(uTex, screenUv);
        }

        // Subtle metallic titanium frame
        float rim = smoothstep(3.0, 0.0, abs(dOuter + 1.5)) * 0.22;
        vec3 frameCol = vec3(0.08, 0.09, 0.12) + vec3(rim);
        vec3 finalRgb = mix(frameCol, texCol.rgb, screenMask);

        outColor = vec4(finalRgb * outerMask, outerMask) * uAlpha;
      }`
    );

    // 5. Orbital Ribbon Shader
    const ribbonProg = createProgram(
      `#version 300 es
      in vec2 aPos;
      in vec2 aUv;
      in float aShade;
      uniform vec2 uRes;
      out vec2 vUv;
      out float vShade;
      void main() {
        vec2 ndc = (aPos / uRes) * 2.0 - 1.0;
        vUv = aUv;
        vShade = aShade;
        gl_Position = vec4(ndc.x, -ndc.y, 0.0, 1.0);
      }`,
      `#version 300 es
      precision highp float;
      in vec2 vUv;
      in float vShade;
      uniform vec3 uColor;
      uniform float uAlpha;
      out vec4 outColor;
      void main() {
        float edgeDark = 1.0 - 0.28 * pow(abs(vUv.y - 0.5) * 2.0, 2.2);
        float weave = 0.92 + 0.08 * sin(vUv.x * 42.0) * cos(vUv.y * 10.0);
        vec3 col = uColor * vShade * edgeDark * weave;
        outColor = vec4(col * uAlpha, uAlpha);
      }`
    );

    // Geometry Buffers
    const quadVao = gl.createVertexArray();
    gl.bindVertexArray(quadVao);
    const quadBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const MAX_RIBBON_VERTS = 600;
    const ribbonVertData = new Float32Array(MAX_RIBBON_VERTS * 5);
    const ribbonVao = gl.createVertexArray();
    gl.bindVertexArray(ribbonVao);
    const ribbonBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, ribbonBuf);
    gl.bufferData(gl.ARRAY_BUFFER, ribbonVertData.byteLength, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 20, 0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 20, 8);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 1, gl.FLOAT, false, 20, 16);

    const textures: Record<string, WebGLTexture> = {};
    const wordTextures: Record<string, WebGLTexture> = {};
    const screenDims: Record<string, [number, number]> = {};
    let particleTex: WebGLTexture | null = null;
    let ringTex: WebGLTexture | null = null;

    function uploadTexture(src: HTMLImageElement | HTMLCanvasElement) {
      const tex = gl!.createTexture()!;
      gl!.bindTexture(gl!.TEXTURE_2D, tex);
      gl!.pixelStorei(gl!.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl!.texImage2D(gl!.TEXTURE_2D, 0, gl!.RGBA, gl!.RGBA, gl!.UNSIGNED_BYTE, src);
      gl!.generateMipmap(gl!.TEXTURE_2D);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MIN_FILTER, gl!.LINEAR_MIPMAP_LINEAR);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MAG_FILTER, gl!.LINEAR);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_S, gl!.CLAMP_TO_EDGE);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_T, gl!.CLAMP_TO_EDGE);
      return tex;
    }

    function createWordTexture(word: string, darkSlide: boolean) {
      const c = document.createElement("canvas");
      c.width = 1024;
      c.height = 320;
      const ctx = c.getContext("2d")!;
      ctx.font = "italic 300 220px Newsreader, Georgia, serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = darkSlide ? "#fff6ea" : "#1a2233";
      ctx.fillText(word, c.width / 2, c.height / 2);
      return uploadTexture(c);
    }

    function createSoftOrbTexture() {
      const c = document.createElement("canvas");
      c.width = 128;
      c.height = 128;
      const ctx = c.getContext("2d")!;
      const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
      g.addColorStop(0, "rgba(255,255,255,0.95)");
      g.addColorStop(0.45, "rgba(255,255,255,0.35)");
      g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 128, 128);
      return uploadTexture(c);
    }

    function createRingTexture() {
      const c = document.createElement("canvas");
      c.width = 512;
      c.height = 512;
      const ctx = c.getContext("2d")!;
      ctx.strokeStyle = "rgba(37, 99, 235, 0.55)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(256, 256, 220, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = "rgba(26, 34, 51, 0.25)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(256, 256, 170, 0, Math.PI * 2);
      ctx.stroke();
      return uploadTexture(c);
    }

    let viewW = 1440;
    let viewH = 900;
    let u = 1;
    let upright = false;
    const quality = 1;

    function updateSize() {
      const rect = stageEl!.getBoundingClientRect();
      viewW = Math.max(1, rect.width);
      viewH = Math.max(1, rect.height);
      upright = viewW / viewH < 0.9;
      u = upright ? Math.min(viewW / 390, viewH / 844) : Math.min(viewW / 1440, viewH / 900);
      document.documentElement.style.setProperty("--u", `${u}px`);
      stageEl!.classList.toggle("is-upright", upright);

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5) * quality;
      const cw = Math.max(1, Math.round(viewW * dpr));
      const ch = Math.max(1, Math.round(viewH * dpr));
      if (canvas!.width !== cw || canvas!.height !== ch) {
        canvas!.width = cw;
        canvas!.height = ch;
      }
    }

    const ro = new ResizeObserver(() => updateSize());
    ro.observe(stageEl);
    updateSize();

    // Resting orbital motes
    const MOTES = [
      [0.14, 0.24, 34],
      [0.27, 0.52, 22],
      [0.82, 0.50, 30],
      [0.72, 0.80, 26],
      [0.88, 0.70, 18],
    ];

    // Finale 6-screen row definitions
    const FINALE_ITEMS = [
      { key: "home", x: 170, bottom: 800, h: 375, from: "left", q0: 0.25, q1: 0.50, up: [18, 64, 215] },
      { key: "settings", x: 1270, bottom: 800, h: 375, from: "right", q0: 0.61, q1: 0.86, up: [82, 64, 215] },
      { key: "aurex", x: 560, bottom: 800, h: 420, from: "above", q0: 0.37, q1: 0.62, up: [50, 61, 235] },
      { key: "draw", x: 365, bottom: 800, h: 385, from: "left", q0: 0.13, q1: 0.38, up: [20, 88, 215] },
      { key: "type", x: 1055, bottom: 800, h: 385, from: "right", q0: 0.49, q1: 0.74, up: [80, 88, 215] },
      { key: "chat", x: 805, bottom: 816, h: 485, from: "below", q0: -0.03, q1: 0.24, up: [50, 90, 275] },
    ];

    let ready = false;
    let introActive = !reducedMotion;
    let introStart = 0;
    let currentSlide = 0;
    let prevSlide = 0;
    let changing = false;
    let changeDir = 1;
    let changeStart = 0;
    let queuedDir = 0;
    let lastSettleTime = 0;
    let isDragging = false;
    let swappedDom = false;

    let smoothedScroll = window.scrollY;
    let scrollVel = 0;
    let glideAnim: { startY: number; targetY: number; startTime: number; duration: number } | null = null;

    function startGlide(targetY: number, durationSec: number) {
      glideAnim = {
        startY: window.scrollY,
        targetY: clamp(targetY, 0, document.documentElement.scrollHeight - window.innerHeight),
        startTime: performance.now() / 1000,
        duration: durationSec,
      };
    }

    const cancelGlide = () => {
      glideAnim = null;
    };
    window.addEventListener("wheel", cancelGlide, { passive: true });
    window.addEventListener("touchstart", cancelGlide, { passive: true });

    const toTopEls = document.querySelectorAll(".js-to-top");
    const toEndEls = document.querySelectorAll(".js-to-end");

    const onToTop = (e: Event) => {
      e.preventDefault();
      if (reducedMotion) window.scrollTo(0, 0);
      else startGlide(0, 1.4);
    };
    const onToEnd = (e: Event) => {
      e.preventDefault();
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (reducedMotion) window.scrollTo(0, maxScroll);
      else startGlide(maxScroll, 5.2);
    };

    toTopEls.forEach((el) => el.addEventListener("click", onToTop));
    toEndEls.forEach((el) => el.addEventListener("click", onToEnd));

    function updateDomText(idx: number) {
      const s = SLIDES[idx];
      heroLabel!.textContent = s.label;
      hl1!.textContent = s.lines[0];
      hl2!.textContent = s.lines[1];
      hl3!.textContent = s.lines[2];
      heroDesc!.textContent = s.desc;
      compLine!.textContent = s.spec;
      counterNum!.textContent = s.num;
    }

    function requestSlide(dir: number) {
      if (introActive) return;
      if (reducedMotion) {
        currentSlide = (currentSlide + dir + 6) % 6;
        updateDomText(currentSlide);
        heroLayer!.style.color = SLIDES[currentSlide].dark ? "#fff6ea" : "#1a2233";
        return;
      }
      if (changing) {
        queuedDir = dir;
        return;
      }
      prevSlide = currentSlide;
      currentSlide = (currentSlide + dir + 6) % 6;
      changeDir = dir;
      changing = true;
      changeStart = performance.now() / 1000;
      swappedDom = false;
    }

    const onPrev = () => requestSlide(-1);
    const onNext = () => requestSlide(1);
    btnPrev.addEventListener("click", onPrev);
    btnNext.addEventListener("click", onNext);

    const onKeyDown = (e: KeyboardEvent) => {
      if (smoothedScroll > viewH * 0.5) return;
      if (e.key === "ArrowLeft") requestSlide(-1);
      if (e.key === "ArrowRight") requestSlide(1);
    };
    window.addEventListener("keydown", onKeyDown);

    let dragStartX = 0;
    let dragStartY = 0;
    let dragPointerId: number | null = null;

    const onPointerDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest("button, a")) return;
      isDragging = true;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      dragPointerId = e.pointerId;
    };
    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging || e.pointerId !== dragPointerId) return;
      isDragging = false;
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        requestSlide(dx < 0 ? 1 : -1);
      }
    };
    const onPointerCancel = () => {
      isDragging = false;
    };

    stageEl.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerCancel);

    function drawBackground(
      colorA: [number, number, number],
      darkA: number,
      colorB: [number, number, number],
      darkB: number,
      circleR: number,
      circleCenter: [number, number],
      rimW: number,
      hasCircle: boolean,
      floorShade: number
    ) {
      gl!.disable(gl!.BLEND);
      gl!.useProgram(bgProg);
      gl!.bindVertexArray(quadVao);
      gl!.uniform2f(gl!.getUniformLocation(bgProg, "uRes"), viewW, viewH);
      gl!.uniform3fv(gl!.getUniformLocation(bgProg, "uColorA"), colorA);
      gl!.uniform1f(gl!.getUniformLocation(bgProg, "uDarkA"), darkA);
      gl!.uniform3fv(gl!.getUniformLocation(bgProg, "uColorB"), colorB);
      gl!.uniform1f(gl!.getUniformLocation(bgProg, "uDarkB"), darkB);
      gl!.uniform1f(gl!.getUniformLocation(bgProg, "uCircleR"), circleR);
      gl!.uniform2f(gl!.getUniformLocation(bgProg, "uCircleCenter"), circleCenter[0], circleCenter[1]);
      gl!.uniform1f(gl!.getUniformLocation(bgProg, "uRimWidth"), rimW);
      gl!.uniform1f(gl!.getUniformLocation(bgProg, "uHasCircle"), hasCircle ? 1 : 0);
      gl!.uniform1f(gl!.getUniformLocation(bgProg, "uFloorShade"), floorShade);
      gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4);
      gl!.enable(gl!.BLEND);
      gl!.blendFunc(gl!.ONE, gl!.ONE_MINUS_SRC_ALPHA);
    }

    function drawShadow(
      cx: number,
      cy: number,
      rx: number,
      ry: number,
      color: [number, number, number],
      alpha: number
    ) {
      if (alpha <= 0.002) return;
      gl!.useProgram(shadowProg);
      gl!.bindVertexArray(quadVao);
      gl!.uniform2f(gl!.getUniformLocation(shadowProg, "uRes"), viewW, viewH);
      gl!.uniform2f(gl!.getUniformLocation(shadowProg, "uCenter"), cx, cy);
      gl!.uniform2f(gl!.getUniformLocation(shadowProg, "uRadii"), rx, ry);
      gl!.uniform3fv(gl!.getUniformLocation(shadowProg, "uColor"), color);
      gl!.uniform1f(gl!.getUniformLocation(shadowProg, "uAlpha"), alpha);
      gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4);
    }

    function drawQuad(
      tex: WebGLTexture | null,
      x: number,
      y: number,
      w: number,
      h: number,
      ax: number,
      ay: number,
      rot: number,
      alpha: number,
      blur: number,
      texW: number,
      texH: number
    ) {
      if (alpha <= 0.002 || !tex) return;
      gl!.useProgram(quadProg);
      gl!.bindVertexArray(quadVao);
      gl!.activeTexture(gl!.TEXTURE0);
      gl!.bindTexture(gl!.TEXTURE_2D, tex);
      gl!.uniform1i(gl!.getUniformLocation(quadProg, "uTex"), 0);
      gl!.uniform2f(gl!.getUniformLocation(quadProg, "uRes"), viewW, viewH);
      gl!.uniform2f(gl!.getUniformLocation(quadProg, "uPos"), x, y);
      gl!.uniform2f(gl!.getUniformLocation(quadProg, "uSize"), w, h);
      gl!.uniform2f(gl!.getUniformLocation(quadProg, "uAnchor"), ax, ay);
      gl!.uniform1f(gl!.getUniformLocation(quadProg, "uRot"), rot);
      gl!.uniform1f(gl!.getUniformLocation(quadProg, "uAlpha"), alpha);
      gl!.uniform1f(gl!.getUniformLocation(quadProg, "uBlur"), blur);
      gl!.uniform2f(gl!.getUniformLocation(quadProg, "uTexel"), 1 / Math.max(texW, 1), 1 / Math.max(texH, 1));
      gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4);
    }

    function drawDevice(
      tex: WebGLTexture | null,
      x: number,
      y: number,
      w: number,
      h: number,
      ax: number,
      ay: number,
      rot: number,
      alpha: number,
      blur: number,
      texW: number,
      texH: number
    ) {
      if (alpha <= 0.002 || !tex) return;
      gl!.useProgram(deviceProg);
      gl!.bindVertexArray(quadVao);
      gl!.activeTexture(gl!.TEXTURE0);
      gl!.bindTexture(gl!.TEXTURE_2D, tex);
      gl!.uniform1i(gl!.getUniformLocation(deviceProg, "uTex"), 0);
      gl!.uniform2f(gl!.getUniformLocation(deviceProg, "uRes"), viewW, viewH);
      gl!.uniform2f(gl!.getUniformLocation(deviceProg, "uPos"), x, y);
      gl!.uniform2f(gl!.getUniformLocation(deviceProg, "uSize"), w, h);
      gl!.uniform2f(gl!.getUniformLocation(deviceProg, "uAnchor"), ax, ay);
      gl!.uniform1f(gl!.getUniformLocation(deviceProg, "uRot"), rot);
      gl!.uniform1f(gl!.getUniformLocation(deviceProg, "uAlpha"), alpha);
      gl!.uniform1f(gl!.getUniformLocation(deviceProg, "uBlur"), blur);
      gl!.uniform2f(gl!.getUniformLocation(deviceProg, "uTexel"), 1 / Math.max(texW, 1), 1 / Math.max(texH, 1));
      gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4);
    }

    function drawRibbonPass(
      cx: number,
      cy: number,
      bqH: number,
      pChange: number,
      color: [number, number, number],
      frontPass: boolean,
      nowSec: number
    ) {
      const N = 240;
      const width = 18 * u;
      const baseR = 340 * u;
      const aHeadStart = (-82 * Math.PI) / 180;
      const aArcEnd = (82 * Math.PI) / 180;
      let headA = aHeadStart;
      let tailA = aHeadStart;

      if (pChange < 0.62) {
        headA = aHeadStart + (aArcEnd - aHeadStart) * out3(seg(pChange * 1.7, 0.34, 0.62));
      } else {
        const windT = smooth(seg(pChange * 1.7, 0.56, 1.2));
        const wrapEnd = aArcEnd + (500 * Math.PI) / 180;
        headA = aArcEnd + (wrapEnd - aArcEnd) * windT;
        if (pChange * 1.7 > 0.98) {
          tailA = aHeadStart + (headA - aHeadStart) * smooth(seg(pChange * 1.7, 0.98, 1.7));
        }
      }
      if (headA - tailA < 0.01) return;

      const vertR = (-30 + 104 * smooth(seg(pChange * 1.7, 0.56, 0.95))) * u;
      const pts: { px: number; py: number; depth: number; f: number }[] = [];
      for (let i = 0; i <= N; i++) {
        const f = i / N;
        const a = tailA + (headA - tailA) * f;
        const windFrac = clamp((a - aArcEnd) / ((500 * Math.PI) / 180), 0, 1);
        const r = baseR * (1 - 0.1 * windFrac);
        const climb = bqH * 0.42 * windFrac;
        const ripple = Math.sin(a * 5 - nowSec * 6) * 3 * u;
        pts.push({
          px: cx + Math.sin(a) * (r + ripple),
          py: cy + Math.cos(a) * vertR - climb + Math.cos(a * 3 + nowSec * 5) * 2 * u,
          depth: Math.cos(a),
          f,
        });
      }

      let vCount = 0;
      for (let i = 0; i < N; i++) {
        const p0 = pts[i];
        const p1 = pts[i + 1];
        const avgDepth = (p0.depth + p1.depth) * 0.5;
        if (frontPass ? avgDepth < 0 : avgDepth >= 0) continue;
        const dx = p1.px - p0.px;
        const dy = p1.py - p0.py;
        const len = Math.max(Math.hypot(dx, dy), 0.001);
        const nx = -dy / len;
        const ny = dx / len;
        const t0 = smooth(clamp(p0.f * 8, 0, 1)) * smooth(clamp((1 - p0.f) * 8, 0, 1));
        const t1 = smooth(clamp(p1.f * 8, 0, 1)) * smooth(clamp((1 - p1.f) * 8, 0, 1));
        const hw0 = width * 0.5 * t0;
        const hw1 = width * 0.5 * t1;
        const sh0 = 0.85 + 0.2 * clamp(p0.depth * 0.5 + 0.5, 0, 1);
        const sh1 = 0.85 + 0.2 * clamp(p1.depth * 0.5 + 0.5, 0, 1);

        const verts = [
          [p0.px - nx * hw0, p0.py - ny * hw0, p0.f * 6, 0, sh0],
          [p0.px + nx * hw0, p0.py + ny * hw0, p0.f * 6, 1, sh0],
          [p1.px - nx * hw1, p1.py - ny * hw1, p1.f * 6, 0, sh1],
          [p1.px + nx * hw1, p1.py + ny * hw1, p1.f * 6, 1, sh1],
        ];
        for (const k of [0, 1, 2, 1, 3, 2]) {
          if (vCount >= MAX_RIBBON_VERTS) break;
          const o = vCount * 5;
          ribbonVertData[o] = verts[k][0];
          ribbonVertData[o + 1] = verts[k][1];
          ribbonVertData[o + 2] = verts[k][2];
          ribbonVertData[o + 3] = verts[k][3];
          ribbonVertData[o + 4] = verts[k][4];
          vCount++;
        }
      }
      if (vCount === 0) return;

      gl!.useProgram(ribbonProg);
      gl!.bindVertexArray(ribbonVao);
      gl!.bindBuffer(gl!.ARRAY_BUFFER, ribbonBuf);
      gl!.bufferSubData(gl!.ARRAY_BUFFER, 0, ribbonVertData.subarray(0, vCount * 5));
      gl!.uniform2f(gl!.getUniformLocation(ribbonProg, "uRes"), viewW, viewH);
      gl!.uniform3fv(gl!.getUniformLocation(ribbonProg, "uColor"), color);
      gl!.uniform1f(gl!.getUniformLocation(ribbonProg, "uAlpha"), 0.92);
      gl!.drawArrays(gl!.TRIANGLES, 0, vCount);
    }

    function getDeviceMetrics() {
      if (upright) {
        const maxH = Math.min(viewH - 290, viewW * 1.15);
        const h = Math.max(240, maxH);
        const w = h * 0.48;
        return { w, h, cx: viewW * 0.5, cy: 76 + h * 0.5 };
      }
      const h = 640 * u;
      const w = h * 0.48;
      return { w, h, cx: viewW * 0.5, cy: viewH - (76 + 0.5 * 640) * u };
    }

    let rafId = 0;
    let lastFrameTime = performance.now();

    function renderFrame(nowMs: number) {
      rafId = requestAnimationFrame(renderFrame);
      if (!ready) return;

      const dt = Math.min(0.05, (nowMs - lastFrameTime) / 1000);
      lastFrameTime = nowMs;
      const nowSec = nowMs / 1000;

      if (glideAnim) {
        const gt = clamp((nowSec - glideAnim.startTime) / glideAnim.duration, 0, 1);
        const y = glideAnim.startY + (glideAnim.targetY - glideAnim.startY) * smooth(gt);
        window.scrollTo(0, y);
        if (gt >= 1) glideAnim = null;
      }

      const rawScroll = window.scrollY;
      if (reducedMotion) {
        smoothedScroll = rawScroll;
        scrollVel = 0;
      } else {
        let rem = dt;
        while (rem > 0) {
          const step = Math.min(0.004, rem);
          const acc = 7.5 * 7.5 * (rawScroll - smoothedScroll) - 2 * 7.5 * scrollVel;
          scrollVel += acc * step;
          smoothedScroll += scrollVel * step;
          rem -= step;
        }
      }

      const dpr = window.devicePixelRatio || 1;
      const scrollPx = Math.round(smoothedScroll * dpr) / dpr;
      const heroOffset = Math.min(scrollPx, viewH);
      const finaleOffset = Math.max(0, viewH - scrollPx);

      heroLayer!.style.transform = `translate3d(0, ${-heroOffset}px, 0)`;
      finaleLayer!.style.transform = `translate3d(0, ${finaleOffset}px, 0)`;

      const q = clamp((smoothedScroll - 0.58 * viewH) / (2600 + 0.42 * viewH - 60), -0.06, 1);

      if (!introActive && !changing && !reducedMotion && !isDragging && smoothedScroll < viewH * 0.3) {
        if (nowSec - lastSettleTime >= 1.8) {
          requestSlide(1);
        }
      }

      gl!.viewport(0, 0, canvas!.width, canvas!.height);

      let introElapsed = 0;
      let introFadeOut = 0;
      if (introActive) {
        introElapsed = nowSec - introStart;
        if (introElapsed >= 2.2) {
          introActive = false;
          lastSettleTime = nowSec;
        }
        introFadeOut = smooth(seg(introElapsed, 1.15, 1.85));
      }

      // Draw Hero
      if (scrollPx < viewH + 2) {
        const m = getDeviceMetrics();
        const sway = reducedMotion ? 0 : Math.sin(nowSec * 0.65) * 0.008;

        if (changing) {
          const ce = nowSec - changeStart;
          const oldS = SLIDES[prevSlide];
          const newS = SLIDES[currentSlide];

          if (ce >= 0.5 && !swappedDom) {
            swappedDom = true;
            updateDomText(currentSlide);
          }

          const coolTarget: [number, number, number] = newS.dark ? [0.16, 0.2, 0.4] : [0.72, 0.79, 0.96];
          const tintedNew = mix3(newS.bg, coolTarget, newS.dark ? 0.22 : 0.4);
          const bgA = mix3(oldS.bg, tintedNew, smooth(seg(ce, 0.06, 0.4)));
          const bgB = mix3(tintedNew, newS.bg, smooth(seg(ce, 0.85, 1.6)));

          const circleT = smooth(seg(ce, 0.2, 0.7));
          const maxR = Math.hypot(viewW, viewH) * 1.15;
          drawBackground(
            bgA,
            oldS.dark ? 1 : 0,
            bgB,
            newS.dark ? 1 : 0,
            circleT * maxR,
            [changeDir > 0 ? 1 : 0, 0.48],
            26 * u + circleT * maxR * 0.05,
            circleT > 0,
            0
          );

          const colA = oldS.dark ? LIGHT_TEXT_RGB : DARK_TEXT_RGB;
          const colB = newS.dark ? LIGHT_TEXT_RGB : DARK_TEXT_RGB;
          const colM = mix3(colA, colB, smooth(seg(ce, 0.22, 0.5)));
          heroLayer!.style.color = `rgb(${Math.round(colM[0] * 255)}, ${Math.round(colM[1] * 255)}, ${Math.round(colM[2] * 255)})`;

          if (ce < 0.5) {
            const outMask = in2(seg(ce, 0, 0.28));
            hl1!.style.transform = `translate3d(0, ${-134 * outMask}%, 0)`;
            hl2!.style.transform = `translate3d(0, ${-134 * outMask}%, 0)`;
            hl3!.style.transform = `translate3d(0, ${-134 * outMask}%, 0)`;
            const fOut = 1 - smooth(seg(ce, 0, 0.2));
            heroLabel!.style.opacity = String(fOut);
            heroDesc!.style.opacity = String(fOut);
            heroCta!.style.opacity = String(fOut);
            heroComp!.style.opacity = String(fOut);
          } else {
            hl1!.style.transform = `translate3d(0, ${136 * (1 - out5(seg(ce, 0.66, 1.36)))}%, 0)`;
            hl2!.style.transform = `translate3d(0, ${136 * (1 - out5(seg(ce, 0.74, 1.44)))}%, 0)`;
            hl3!.style.transform = `translate3d(0, ${136 * (1 - out5(seg(ce, 0.82, 1.52)))}%, 0)`;
            const fIn = smooth(seg(ce, 0.85, 1.35));
            heroLabel!.style.opacity = String(fIn);
            heroDesc!.style.opacity = String(fIn);
            heroCta!.style.opacity = String(fIn);
            heroComp!.style.opacity = String(smooth(seg(ce, 1.0, 1.5)));
          }

          const wordW = upright ? viewW * 0.94 : Math.min(900 * u, viewW * 0.78);
          const wordH = wordW * (320 / 1024);
          const wordY = upright ? m.cy - m.h * 0.34 : viewH * 0.215;

          drawQuad(
            wordTextures[oldS.key],
            viewW * 0.492,
            wordY,
            wordW,
            wordH,
            0.5,
            0.5,
            0,
            (oldS.dark ? 0.2 : 0.1) * (1 - smooth(seg(ce, 0, 0.32))),
            0,
            1024,
            320
          );
          drawQuad(
            wordTextures[newS.key],
            viewW * 0.492 + changeDir * viewW * 0.06 * (1 - out3(seg(ce, 0.5, 1.3))),
            wordY,
            wordW,
            wordH,
            0.5,
            0.5,
            0,
            (newS.dark ? 0.2 : 0.1) * smooth(seg(ce, 0.5, 1.0)),
            0,
            1024,
            320
          );

          const ribCol = mix3(oldS.ribbon, newS.ribbon, smooth(seg(ce, 0, 0.95)));
          drawRibbonPass(m.cx, m.cy + m.h * 0.14, m.h, ce / 1.7, ribCol, false, nowSec);

          const oldOut = in2(seg(ce, 0, 0.55));
          const oldDims = screenDims[oldS.key] || [1080, 2340];
          drawDevice(
            textures[oldS.key],
            m.cx - changeDir * viewW * 0.2 * oldOut,
            m.cy,
            m.w,
            m.h,
            0.5,
            0.5,
            sway,
            1 - smooth(seg(ce, 0.16, 0.54)),
            oldOut * 5,
            oldDims[0],
            oldDims[1]
          );

          const newIn = out5(seg(ce, 0.42, 1.45));
          const newDims = screenDims[newS.key] || [1080, 2340];
          drawDevice(
            textures[newS.key],
            m.cx + changeDir * viewW * 0.2 * (1 - newIn),
            m.cy,
            m.w,
            m.h,
            0.5,
            0.5,
            sway,
            smooth(seg(ce, 0.44, 0.74)),
            (1 - smooth(seg(ce, 0.44, 0.86))) * 4,
            newDims[0],
            newDims[1]
          );

          drawRibbonPass(m.cx, m.cy + m.h * 0.14, m.h, ce / 1.7, ribCol, true, nowSec);

          if (ce >= 1.7) {
            changing = false;
            lastSettleTime = nowSec;
            if (queuedDir !== 0) {
              const d = queuedDir;
              queuedDir = 0;
              requestSlide(d);
            }
          }
        } else {
          const s = SLIDES[currentSlide];
          drawBackground(s.bg, s.dark ? 1 : 0, s.bg, s.dark ? 1 : 0, 0, [0.5, 0.5], 0, false, 0);
          heroLayer!.style.color = s.dark ? "#fff6ea" : "#1a2233";

          if (introActive) {
            heroLayer!.style.opacity = String(smooth(seg(introElapsed, 1.0, 1.45)));
            hl1!.style.transform = `translate3d(0, ${136 * (1 - out5(seg(introElapsed, 1.05, 1.7)))}%, 0)`;
            hl2!.style.transform = `translate3d(0, ${136 * (1 - out5(seg(introElapsed, 1.17, 1.82)))}%, 0)`;
            hl3!.style.transform = `translate3d(0, ${136 * (1 - out5(seg(introElapsed, 1.29, 1.94)))}%, 0)`;
            const subA = smooth(seg(introElapsed, 1.45, 1.95));
            heroLabel!.style.opacity = String(subA);
            heroDesc!.style.opacity = String(subA);
            heroCta!.style.opacity = String(subA);
            heroComp!.style.opacity = String(smooth(seg(introElapsed, 1.65, 2.15)));
          } else {
            heroLayer!.style.opacity = "1";
            hl1!.style.transform = "none";
            hl2!.style.transform = "none";
            hl3!.style.transform = "none";
            heroLabel!.style.opacity = "1";
            heroDesc!.style.opacity = "1";
            heroCta!.style.opacity = "1";
            heroComp!.style.opacity = "1";
          }

          const shColor: [number, number, number] = s.dark
            ? [0.04, 0.06, 0.12]
            : mix3(s.bg, [0.1, 0.14, 0.22], 0.72);
          drawShadow(m.cx, viewH - 68 * u, m.h * 0.36, m.h * 0.04, shColor, s.dark ? 0.45 : 0.26);

          const wordW = upright ? viewW * 0.94 : Math.min(900 * u, viewW * 0.78);
          const wordH = wordW * (320 / 1024);
          const wordY = upright ? m.cy - m.h * 0.34 : viewH * 0.215;
          drawQuad(
            wordTextures[s.key],
            viewW * 0.492,
            wordY,
            wordW,
            wordH,
            0.5,
            0.5,
            0,
            s.dark ? 0.2 : 0.1,
            0,
            1024,
            320
          );

          // Soft ambient motes
          for (let i = 0; i < 4; i++) {
            const [mx, my, msz] = MOTES[i];
            const dx = reducedMotion ? 0 : Math.sin(nowSec * 0.35 + i) * 14 * u;
            const dy = reducedMotion ? 0 : Math.cos(nowSec * 0.28 + i) * 10 * u;
            drawQuad(
              particleTex,
              mx * viewW + dx,
              my * viewH + dy,
              msz * u,
              msz * u,
              0.5,
              0.5,
              0,
              s.dark ? 0.18 : 0.14,
              0,
              128,
              128
            );
          }

          const dims = screenDims[s.key] || [1080, 2340];
          if (introActive) {
            const bqFade = smooth(seg(introElapsed, 1.25, 1.65));
            const gath = 1 - smooth(seg(introElapsed, 1.3, 1.9));
            if (gath > 0.01) {
              const sp = m.w * 0.06 * gath;
              for (const [ox, oy] of [[0, 0], [-sp, 0], [sp, 0], [0, -sp], [0, sp]]) {
                drawDevice(
                  textures[s.key],
                  m.cx + ox,
                  m.cy + oy,
                  m.w,
                  m.h,
                  0.5,
                  0.5,
                  sway,
                  bqFade * 0.22,
                  gath * 4,
                  dims[0],
                  dims[1]
                );
              }
            } else {
              drawDevice(textures[s.key], m.cx, m.cy, m.w, m.h, 0.5, 0.5, sway, bqFade, 0, dims[0], dims[1]);
            }
          } else {
            drawDevice(textures[s.key], m.cx, m.cy, m.w, m.h, 0.5, 0.5, sway, 1, 0, dims[0], dims[1]);
          }
        }

        // Intro orbital ring overlay
        if (introActive && introFadeOut < 1) {
          const ringScale = 0.25 + 1.35 * smooth(seg(introElapsed, 0.1, 1.35));
          const ringSz = Math.min(viewW, viewH) * ringScale;
          drawQuad(
            ringTex,
            viewW * 0.5,
            viewH * 0.48,
            ringSz,
            ringSz,
            0.5,
            0.5,
            introElapsed * 0.25,
            (1 - introFadeOut) * 0.85,
            0,
            512,
            512
          );
        }
      }

      // Draw Finale
      if (scrollPx > 0) {
        if (scrollPx >= viewH) {
          drawBackground(CREAM_RGB, 0, CREAM_RGB, 0, 0, [0.5, 0.5], 0, false, 0.16);
        }

        const spread = Math.min(1.22, viewW / 1440);
        const swayF = reducedMotion ? 0 : Math.sin(nowSec * 0.6) * 0.006;

        for (const item of FINALE_ITEMS) {
          const p = reducedMotion ? 1 : glide(seg(q, item.q0, item.q1));
          if (p <= 0.001) continue;

          const targetH = upright ? item.up[2] * u : item.h * u;
          const targetW = targetH * 0.48;
          const targetX = upright
            ? viewW * (item.up[0] / 100)
            : viewW * 0.5 + (item.x - 720) * spread * u;
          const targetBottom = upright
            ? viewH * (item.up[1] / 100)
            : viewH * (item.bottom / 900);

          let ox = 0;
          let oy = 0;
          let lean = 0;
          if (item.from === "left") {
            ox = -targetH * 0.4 * (1 - p);
            lean = -0.05 * (1 - p);
          }
          if (item.from === "right") {
            ox = targetH * 0.4 * (1 - p);
            lean = 0.05 * (1 - p);
          }
          if (item.from === "above") {
            oy = -targetH * 0.4 * (1 - p);
          }
          if (item.from === "below") {
            oy = targetH * 0.16 * (1 - p);
          }

          const scale = 0.9 + 0.1 * p;
          const alpha = smooth(seg(p, 0, 0.5));
          const blur = (1 - smooth(seg(p, 0, 0.55))) * 4;
          const fx = targetX + ox;
          const fBottom = targetBottom + oy + finaleOffset;
          const dims = screenDims[item.key] || [1080, 2340];

          drawShadow(fx, fBottom - 6 * u, targetH * 0.25, targetH * 0.035, [0.1, 0.14, 0.22], 0.32 * alpha);
          drawDevice(
            textures[item.key],
            fx,
            fBottom,
            targetW * scale,
            targetH * scale,
            0.5,
            1.0,
            swayF + lean,
            alpha,
            blur,
            dims[0],
            dims[1]
          );
        }

        if (reducedMotion) {
          finaleH1!.style.opacity = "0";
          finaleH2!.style.opacity = "1";
          finaleH2!.style.transform = "none";
          finaleActions!.style.opacity = "1";
        } else {
          const h1In = smooth(seg(q, 0.45, 0.62));
          const h1Out = smooth(seg(q, 0.76, 0.84));
          finaleH1!.style.opacity = String(h1In * (1 - h1Out));
          finaleH1!.style.transform = `translate3d(0, ${(1 - h1In) * 30 - h1Out * 22}px, 0)`;

          const h2In = smooth(seg(q, 0.82, 0.96));
          finaleH2!.style.opacity = String(h2In);
          finaleH2!.style.transform = `translate3d(0, ${(1 - h2In) * 30}px, 0)`;
          finaleActions!.style.opacity = String(smooth(seg(q, 0.86, 0.98)));
        }
      }
    }

    async function init() {
      const loaded = await Promise.all(
        SLIDES.map(
          (s) =>
            new Promise<[string, HTMLImageElement | null]>((resolve) => {
              const img = new Image();
              img.onload = async () => {
                try {
                  if (img.decode) await img.decode();
                } catch {}
                resolve([s.key, img]);
              };
              img.onerror = () => resolve([s.key, null]);
              img.src = s.src;
            })
        )
      );

      try {
        await document.fonts.ready;
      } catch {}

      for (const [key, img] of loaded) {
        if (img) {
          textures[key] = uploadTexture(img);
          screenDims[key] = [img.naturalWidth || 1080, img.naturalHeight || 2340];
        }
      }
      for (const s of SLIDES) {
        wordTextures[s.key] = createWordTexture(s.word, s.dark);
      }
      particleTex = createSoftOrbTexture();
      ringTex = createRingTexture();

      ready = true;
      introStart = performance.now() / 1000;
      lastSettleTime = introStart;
      rafId = requestAnimationFrame(renderFrame);
    }

    init();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("wheel", cancelGlide);
      window.removeEventListener("touchstart", cancelGlide);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerCancel);
      stageEl.removeEventListener("pointerdown", onPointerDown);
      btnPrev.removeEventListener("click", onPrev);
      btnNext.removeEventListener("click", onNext);
      toTopEls.forEach((el) => el.removeEventListener("click", onToTop));
      toEndEls.forEach((el) => el.removeEventListener("click", onToEnd));
    };
  }, []);

  return (
    <>
      <main
        ref={mainRef}
        className="relative w-full"
        style={{ height: "calc(200svh + 2600px)" }}
      >
        <div
          ref={stageRef}
          className="sticky top-0 w-full overflow-clip touch-pan-y bg-[#f3efe6]"
          style={{ height: "100svh" }}
        >
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="absolute inset-0 w-full h-full block bg-[#f3efe6]"
          />

          {/* Hero Text Layer */}
          <section
            ref={heroLayerRef}
            aria-roledescription="carousel"
            aria-label="Aera Messenger showcase"
            className="absolute inset-0 pointer-events-none will-change-transform text-[#fff6ea]"
          >
            <nav
              aria-label="Primary"
              className="absolute flex items-center justify-between h-0 pointer-events-none z-10"
              style={{
                top: "calc(41 * var(--u))",
                left: "calc(48 * var(--u))",
                right: "calc(46 * var(--u))",
              }}
            >
              <a
                href="#top"
                className="js-to-top pointer-events-auto font-serif-editorial font-medium tracking-[-0.02em] leading-none"
                style={{ fontSize: "max(22px, calc(35 * var(--u)))" }}
              >
                aera.
              </a>

              <div
                className="flex items-center"
                style={{ gap: "max(18px, calc(48 * var(--u)))" }}
              >
                <a
                  href="https://aera.web.astronkar.in"
                  target="_blank"
                  rel="noreferrer"
                  className="pointer-events-auto hidden sm:inline-flex items-center tracking-[-0.005em] hover:opacity-70 transition-opacity"
                  style={{ fontSize: "max(13px, calc(17 * var(--u)))" }}
                >
                  Web App
                </a>
                <a
                  href="https://github.com/OnkarGaikwad-astro/Aera"
                  target="_blank"
                  rel="noreferrer"
                  className="pointer-events-auto hidden sm:inline-flex items-center tracking-[-0.005em] hover:opacity-70 transition-opacity"
                  style={{ fontSize: "max(13px, calc(17 * var(--u)))" }}
                >
                  GitHub
                </a>
                <a
                  href="#finale"
                  className="js-to-end pointer-events-auto hidden sm:inline-flex items-center tracking-[-0.005em] hover:opacity-70 transition-opacity"
                  style={{ fontSize: "max(13px, calc(17 * var(--u)))" }}
                >
                  All Screens
                </a>
                <a
                  href="https://github.com/OnkarGaikwad-astro/Aera/releases/latest/download/app-release.apk"
                  aria-label="Download Aera APK"
                  className="pointer-events-auto inline-flex items-center justify-center hover:opacity-70 transition-opacity"
                  style={{
                    width: "max(24px, calc(28 * var(--u)))",
                    height: "max(28px, calc(34 * var(--u)))",
                  }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-full h-full"
                    aria-hidden="true"
                  >
                    <path d="M12 3v12m0 0l-5-5m5 5l5-5" />
                    <path d="M4 19h16" />
                  </svg>
                </a>
              </div>
            </nav>

            {/* Copy Block */}
            <div
              className="absolute flex flex-col items-start text-left"
              style={{
                left: "calc(58 * var(--u))",
                bottom: "calc(126 * var(--u))",
              }}
            >
              <span
                ref={heroLabelRef}
                className="uppercase leading-[1.2] tracking-[0.2em]"
                style={{ fontSize: "max(11px, calc(13 * var(--u)))" }}
              >
                01 - VAULT MODE E2EE
              </span>

              <h1
                aria-live="polite"
                className="font-serif-editorial font-normal tracking-[-0.012em] leading-[1.087]"
                style={{
                  marginTop: "calc(24 * var(--u))",
                  fontSize: "max(34px, calc(60 * var(--u)))",
                }}
              >
                <span className="block overflow-hidden pb-[0.2em] -mb-[0.2em]">
                  <span ref={hl1Ref} className="block will-change-transform">
                    MADE
                  </span>
                </span>
                <span className="block overflow-hidden pb-[0.2em] -mb-[0.2em]">
                  <span ref={hl2Ref} className="block will-change-transform">
                    TO BE
                  </span>
                </span>
                <span className="block overflow-hidden pb-[0.2em] -mb-[0.2em]">
                  <span
                    ref={hl3Ref}
                    className="block italic will-change-transform leading-[0.93]"
                    style={{ fontSize: "1.24em" }}
                  >
                    private.
                  </span>
                </span>
              </h1>

              <p
                ref={heroDescRef}
                className="leading-[1.3] max-w-[26ch] sm:max-w-none"
                style={{
                  marginTop: "calc(24 * var(--u))",
                  fontSize: "max(12px, calc(18 * var(--u)))",
                }}
              >
                Per-chat SHA-256 CTR &amp; HMAC encryption.
              </p>

              <a
                ref={heroCtaRef}
                href="#finale"
                className="js-to-end pointer-events-auto inline-flex items-center gap-3 font-semibold uppercase tracking-[0.2em] group"
                style={{
                  marginTop: "calc(26 * var(--u))",
                  fontSize: "max(11px, calc(15 * var(--u)))",
                }}
              >
                <span>SEE THE COLLECTION</span>
                <svg
                  viewBox="0 0 24 14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  <path d="M1 7h21M16 1l6 6-6 6" />
                </svg>
              </a>
            </div>

            {/* Right Composition */}
            <div
              ref={heroCompRef}
              className="hidden sm:flex absolute flex-col items-end text-right"
              style={{
                right: "calc(53 * var(--u))",
                top: "calc(151 * var(--u))",
              }}
            >
              <span
                className="uppercase leading-[1.2] tracking-[0.2em]"
                style={{ fontSize: "max(11px, calc(13 * var(--u)))" }}
              >
                ARCHITECTURE
              </span>
              <span
                ref={compLineRef}
                className="font-serif-editorial italic font-normal tracking-[-0.01em]"
                style={{
                  marginTop: "calc(12 * var(--u))",
                  fontSize: "max(14px, calc(21 * var(--u)))",
                }}
              >
                Keys stored locally in Hive
              </span>
            </div>

            {/* Bottom Row */}
            <div
              className="absolute flex items-center justify-between h-0"
              style={{
                left: "calc(58 * var(--u))",
                right: "calc(56 * var(--u))",
                bottom: "calc(47 * var(--u))",
              }}
            >
              <div
                className="tracking-[0.08em] whitespace-nowrap"
                style={{ fontSize: "max(12px, calc(17 * var(--u)))" }}
              >
                <span
                  ref={counterNumRef}
                  className="font-serif-editorial italic font-semibold"
                  style={{ fontSize: "1.42em" }}
                >
                  01
                </span>
                <span>&nbsp;/&nbsp;&nbsp;06</span>
              </div>

              <div
                className="absolute left-1/2 -translate-x-1/2 flex items-center pointer-events-auto"
                style={{ gap: "calc(6 * var(--u))" }}
              >
                <button
                  ref={btnPrevRef}
                  type="button"
                  aria-label="Previous screen"
                  className="inline-flex items-center justify-center group"
                  style={{
                    width: "max(38px, calc(51 * var(--u)))",
                    height: "max(36px, calc(44 * var(--u)))",
                  }}
                >
                  <svg
                    viewBox="0 0 30 18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-6 h-4 transition-transform duration-300 group-hover:-translate-x-1"
                    aria-hidden="true"
                  >
                    <path d="M28 9H2M9 2L2 9l7 7" />
                  </svg>
                </button>
                <button
                  ref={btnNextRef}
                  type="button"
                  aria-label="Next screen"
                  className="inline-flex items-center justify-center group"
                  style={{
                    width: "max(38px, calc(51 * var(--u)))",
                    height: "max(36px, calc(44 * var(--u)))",
                  }}
                >
                  <svg
                    viewBox="0 0 30 18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-6 h-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    <path d="M2 9h26M21 2l7 7-7 7" />
                  </svg>
                </button>
              </div>

              <a
                href="#finale"
                className="js-to-end pointer-events-auto uppercase tracking-[0.2em]"
                style={{ fontSize: "max(11px, calc(14 * var(--u)))" }}
              >
                SCROLL TO GATHER
              </a>
            </div>
          </section>

          {/* Finale Text Layer */}
          <section
            ref={finaleLayerRef}
            aria-label="Aera Messenger collection"
            className="absolute inset-0 pointer-events-none will-change-transform text-[#1a2233]"
          >
            <nav
              aria-label="Finale navigation"
              className="absolute flex items-center justify-between h-0 pointer-events-none z-10"
              style={{
                top: "calc(41 * var(--u))",
                left: "calc(48 * var(--u))",
                right: "calc(46 * var(--u))",
              }}
            >
              <a
                href="#top"
                className="js-to-top pointer-events-auto font-serif-editorial font-medium tracking-[-0.02em] leading-none"
                style={{ fontSize: "max(22px, calc(35 * var(--u)))" }}
              >
                aera.
              </a>

              <div
                className="flex items-center"
                style={{ gap: "max(18px, calc(48 * var(--u)))" }}
              >
                <a
                  href="https://aera.web.astronkar.in"
                  target="_blank"
                  rel="noreferrer"
                  className="pointer-events-auto tracking-[-0.005em] hover:opacity-70 transition-opacity"
                  style={{ fontSize: "max(13px, calc(17 * var(--u)))" }}
                >
                  Web App
                </a>
                <a
                  href="https://github.com/OnkarGaikwad-astro/Aera"
                  target="_blank"
                  rel="noreferrer"
                  className="pointer-events-auto hidden sm:inline-flex tracking-[-0.005em] hover:opacity-70 transition-opacity"
                  style={{ fontSize: "max(13px, calc(17 * var(--u)))" }}
                >
                  GitHub
                </a>
                <a
                  href="https://github.com/OnkarGaikwad-astro/Aera/releases/latest/download/app-release.apk"
                  aria-label="Download Aera APK"
                  className="pointer-events-auto inline-flex items-center justify-center hover:opacity-70 transition-opacity"
                  style={{
                    width: "max(24px, calc(28 * var(--u)))",
                    height: "max(28px, calc(34 * var(--u)))",
                  }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-full h-full"
                    aria-hidden="true"
                  >
                    <path d="M12 3v12m0 0l-5-5m5 5l5-5" />
                    <path d="M4 19h16" />
                  </svg>
                </a>
              </div>
            </nav>

            <h2
              ref={finaleH1Ref}
              className="absolute font-serif-editorial font-normal leading-[0.905] tracking-[-0.025em] opacity-0 will-change-transform"
              style={{
                left: "calc(72 * var(--u))",
                top: "calc(113 * var(--u))",
                fontSize: "max(44px, calc(96 * var(--u)))",
              }}
            >
              SIX SURFACES.
              <span className="block italic text-[#2563eb] tracking-[-0.02em]">
                One quiet space.
              </span>
            </h2>

            <h2
              ref={finaleH2Ref}
              className="absolute font-serif-editorial font-normal leading-[0.905] tracking-[-0.025em] opacity-0 will-change-transform"
              style={{
                left: "calc(72 * var(--u))",
                top: "calc(113 * var(--u))",
                fontSize: "max(44px, calc(96 * var(--u)))",
              }}
            >
              ACROSS SPACE.
              <span className="block italic text-[#2563eb] tracking-[-0.02em]">
                Always yours.
              </span>
            </h2>

            <div
              ref={finaleActionsRef}
              className="absolute flex flex-wrap items-center gap-6 opacity-0 pointer-events-auto"
              style={{
                left: "calc(72 * var(--u))",
                bottom: "calc(34 * var(--u))",
              }}
            >
              <a
                href="https://github.com/OnkarGaikwad-astro/Aera/releases/latest/download/app-release.apk"
                className="uppercase tracking-[0.2em] font-semibold border-b border-current pb-1 hover:opacity-70 transition-opacity"
                style={{ fontSize: "max(11px, calc(13 * var(--u)))" }}
              >
                Download APK (~21 MB)
              </a>
              <a
                href="https://aera.web.astronkar.in"
                target="_blank"
                rel="noreferrer"
                className="uppercase tracking-[0.2em] font-semibold text-[#2563eb] border-b border-[#2563eb] pb-1 hover:opacity-70 transition-opacity"
                style={{ fontSize: "max(11px, calc(13 * var(--u)))" }}
              >
                Open Web App
              </a>
            </div>
          </section>
        </div>
      </main>

      {/* Windows Chrome anti-stall cover */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none will-change-transform z-50"
        style={{ background: "rgba(26, 34, 51, 0.004)" }}
      />
    </>
  );
}
