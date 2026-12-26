"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Rotate3d } from "lucide-react";

const SCREENS = [
  { id: "chat", label: "Chat & @Aurex", src: "/screenshots/chat_latest.png" },
  { id: "home", label: "Home", src: "/screenshots/home_latest.png" },
  { id: "draw", label: "Orbit Draw", src: "/screenshots/live_draw_latest.png" },
  { id: "type", label: "Orbit Type", src: "/screenshots/live_type_latest.png" },
  { id: "aurex", label: "Aurex AI", src: "/screenshots/aurex_latest.png" },
];

function createRoundedRectShape(width: number, height: number, radius: number) {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  shape.moveTo(x, y + radius);
  shape.lineTo(x, y + height - radius);
  shape.quadraticCurveTo(x, y + height, x + radius, y + height);
  shape.lineTo(x + width - radius, y + height);
  shape.quadraticCurveTo(x + width, y + height, x + width, y + height - radius);
  shape.lineTo(x + width, y + radius);
  shape.quadraticCurveTo(x + width, y, x + width - radius, y);
  shape.lineTo(x + radius, y);
  shape.quadraticCurveTo(x, y, x, y + radius);
  return shape;
}

export default function ThreePhoneModel() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const screenMatRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const texturesRef = useRef<Record<string, THREE.Texture>>({});

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      36,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      50
    );
    camera.position.set(0, 0, 7.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // Studio Lighting for Metallic Titanium Frame
    const ambient = new THREE.AmbientLight(0xffffff, 1.3);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0x93c5fd, 2.4);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xf59e0b, 1.1);
    rimLight.position.set(-5, -3, -3);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0xffffff, 1.2);
    fillLight.position.set(0, -4, 4);
    scene.add(fillLight);

    // Phone Group
    const phone = new THREE.Group();
    scene.add(phone);

    // Titanium Chassis Body
    const bodyShape = createRoundedRectShape(2.18, 4.44, 0.28);
    const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, {
      depth: 0.16,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.03,
      bevelSegments: 4,
    });
    bodyGeo.center();

    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x1a1e29,
      metalness: 0.85,
      roughness: 0.24,
    });
    const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
    phone.add(bodyMesh);

    // Back Camera Island
    const camShape = createRoundedRectShape(0.72, 0.72, 0.14);
    const camGeo = new THREE.ExtrudeGeometry(camShape, {
      depth: 0.04,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 2,
    });
    const camMat = new THREE.MeshStandardMaterial({
      color: 0x0d1017,
      metalness: 0.7,
      roughness: 0.3,
    });
    const camBump = new THREE.Mesh(camGeo, camMat);
    camBump.position.set(-0.52, 1.62, -0.11);
    camBump.rotation.y = Math.PI;
    phone.add(camBump);

    // Camera Lenses
    const lensGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.03, 24);
    const lensMat = new THREE.MeshStandardMaterial({
      color: 0x05070b,
      metalness: 0.95,
      roughness: 0.1,
    });
    [
      [-0.68, 1.78],
      [-0.36, 1.46],
    ].forEach(([lx, ly]) => {
      const lens = new THREE.Mesh(lensGeo, lensMat);
      lens.rotation.x = Math.PI / 2;
      lens.position.set(lx, ly, -0.155);
      phone.add(lens);
    });

    // Subtle Back Aera Emblem Ring
    const emblemGeo = new THREE.TorusGeometry(0.24, 0.015, 12, 48);
    const emblemMat = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      metalness: 0.8,
      roughness: 0.2,
    });
    const emblem = new THREE.Mesh(emblemGeo, emblemMat);
    emblem.position.set(0, 0.1, -0.115);
    phone.add(emblem);

    // Screen Plane (Rounded Mask via Texture)
    const loader = new THREE.TextureLoader();
    const initialTex = loader.load(SCREENS[0].src);
    initialTex.colorSpace = THREE.SRGBColorSpace;
    texturesRef.current[SCREENS[0].src] = initialTex;

    const screenShape = createRoundedRectShape(2.02, 4.28, 0.22);
    const screenGeo = new THREE.ShapeGeometry(screenShape, 24);
    // Normalize UVs to 0..1 across screenShape bounds
    const posAttr = screenGeo.attributes.position;
    const uvs = new Float32Array(posAttr.count * 2);
    for (let i = 0; i < posAttr.count; i++) {
      const px = posAttr.getX(i);
      const py = posAttr.getY(i);
      uvs[i * 2] = (px + 1.01) / 2.02;
      uvs[i * 2 + 1] = (py + 2.14) / 4.28;
    }
    screenGeo.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));

    const screenMat = new THREE.MeshBasicMaterial({
      map: initialTex,
    });
    screenMatRef.current = screenMat;
    const screenMesh = new THREE.Mesh(screenGeo, screenMat);
    screenMesh.position.z = 0.112;
    phone.add(screenMesh);

    // Dynamic Island Pill
    const islandShape = createRoundedRectShape(0.55, 0.13, 0.065);
    const islandGeo = new THREE.ShapeGeometry(islandShape, 12);
    const islandMat = new THREE.MeshBasicMaterial({ color: 0x050608 });
    const island = new THREE.Mesh(islandGeo, islandMat);
    island.position.set(0, 1.98, 0.115);
    phone.add(island);

    // Drag-to-rotate state
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let rotY = -0.28;
    let rotX = 0.08;
    let velY = 0;

    const dom = renderer.domElement;
    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      dom.setPointerCapture(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      velY = dx * 0.008;
      rotY += dx * 0.01;
      rotX = Math.max(-0.6, Math.min(0.6, rotX + dy * 0.007));
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    dom.addEventListener("pointerdown", onPointerDown);
    dom.addEventListener("pointermove", onPointerMove);
    dom.addEventListener("pointerup", onPointerUp);
    dom.addEventListener("pointercancel", onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (!isDragging) {
        rotY += velY;
        velY *= 0.94;
        // Gentle idle oscillation
        phone.rotation.y = rotY + Math.sin(t * 0.7) * 0.14;
        phone.rotation.x = rotX + Math.cos(t * 0.5) * 0.04;
      } else {
        phone.rotation.y = rotY;
        phone.rotation.x = rotX;
      }

      phone.position.y = Math.sin(t * 1.4) * 0.09;
      renderer.render(scene, camera);
    };
    animate();

    const texturesMap = texturesRef.current;

    return () => {
      cancelAnimationFrame(rafId);
      dom.removeEventListener("pointerdown", onPointerDown);
      dom.removeEventListener("pointermove", onPointerMove);
      dom.removeEventListener("pointerup", onPointerUp);
      dom.removeEventListener("pointercancel", onPointerUp);
      window.removeEventListener("resize", onResize);
      Object.values(texturesMap).forEach((tex) => tex.dispose());
      bodyGeo.dispose();
      bodyMat.dispose();
      camGeo.dispose();
      camMat.dispose();
      lensGeo.dispose();
      lensMat.dispose();
      emblemGeo.dispose();
      emblemMat.dispose();
      screenGeo.dispose();
      screenMat.dispose();
      islandGeo.dispose();
      islandMat.dispose();
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, []);

  // Swap screen texture when user selects a different screen
  useEffect(() => {
    const mat = screenMatRef.current;
    if (!mat) return;
    const src = SCREENS[activeIdx].src;
    if (texturesRef.current[src]) {
      mat.map = texturesRef.current[src];
      mat.needsUpdate = true;
    } else {
      const loader = new THREE.TextureLoader();
      const tex = loader.load(src, () => {
        mat.map = tex;
        mat.needsUpdate = true;
      });
      tex.colorSpace = THREE.SRGBColorSpace;
      texturesRef.current[src] = tex;
    }
  }, [activeIdx]);

  return (
    <div className="flex flex-col items-center w-full">
      <div className="relative w-full h-[430px] sm:h-[520px] cursor-grab active:cursor-grabbing">
        <div ref={mountRef} className="w-full h-full" />
        <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0B0D13]/80 backdrop-blur border border-white/[0.08] font-mono text-[10px] text-[#8E95A2] uppercase tracking-wider">
          <Rotate3d className="w-3.5 h-3.5 text-[#7DD3FC]" />
          <span>Drag to spin 360&deg;</span>
        </div>
      </div>

      {/* Screen Texture Switcher */}
      <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-2xl bg-[#0B0D13]/90 border border-white/[0.08]">
        {SCREENS.map((scr, idx) => (
          <button
            key={scr.id}
            type="button"
            onClick={() => setActiveIdx(idx)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
              activeIdx === idx
                ? "bg-[#F5F3EE] text-[#050608] font-semibold shadow-sm"
                : "text-[#8E95A2] hover:text-[#F5F3EE]"
            }`}
          >
            {scr.label}
          </button>
        ))}
      </div>
    </div>
  );
}
