"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { prefersReducedMotion } from "@/lib/motion";

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const tiltStageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const el = root.current;
    const tiltStage = tiltStageRef.current;
    if (!el) return;

    // Trigger on every page refresh
    html.classList.remove("no-preload");
    delete html.dataset.ready;

    const ready = () => {
      html.dataset.ready = "true";
      window.dispatchEvent(new Event("ss:ready"));
    };

    if (prefersReducedMotion()) {
      el.style.display = "none";
      ready();
      return;
    }

    html.style.overflow = "hidden";

    // Subtle interactive 3D tilt following cursor while preloader is active
    const xRotTo = tiltStage
      ? gsap.quickTo(tiltStage, "rotationY", { duration: 0.5, ease: "power2.out" })
      : null;
    const yRotTo = tiltStage
      ? gsap.quickTo(tiltStage, "rotationX", { duration: 0.5, ease: "power2.out" })
      : null;

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      xRotTo?.(nx * 10);
      yRotTo?.(-ny * 8);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const ctx = gsap.context(() => {
      const counterObj = { pct: 0 };
      const pctEl = el.querySelector<HTMLElement>(".pl-percent");

      const tl = gsap.timeline({
        onComplete: () => {
          html.style.overflow = "";
          el.style.display = "none";
        },
      });

      // Initial 3D states
      gsap.set(".pl-belt-3d", {
        rotationX: 32,
        rotationY: -22,
        rotationZ: -5,
        scale: 0.86,
        autoAlpha: 0,
        transformOrigin: "50% 50%",
      });
      gsap.set(".pl-tip-strap", { x: 255 });
      gsap.set(".pl-prong", { rotation: -42, transformOrigin: "8px 50%" });
      gsap.set(".pl-stitch-draw", { strokeDashoffset: 520 });
      gsap.set(".pl-deboss", { clipPath: "inset(0% 100% 0% 0%)", autoAlpha: 0 });
      gsap.set(".pl-glint", { x: -260, opacity: 0 });
      gsap.set(".pl-meta", { y: 12, autoAlpha: 0 });
      gsap.set(".pl-curtain-top", { yPercent: 0 });
      gsap.set(".pl-curtain-bottom", { yPercent: 0 });

      // Precision progress counter (000% -> 100%)
      tl.to(
        counterObj,
        {
          pct: 100,
          duration: 2.15,
          ease: "power2.inOut",
          onUpdate: () => {
            if (pctEl) {
              pctEl.textContent = `${String(Math.round(counterObj.pct)).padStart(3, "0")}%`;
            }
          },
        },
        0
      )

        // 1. 3D Belt & Brushed Brass Buckle emerge onto warm editorial #F8F7F4 stage
        .to(
          ".pl-belt-3d",
          {
            autoAlpha: 1,
            rotationX: 12,
            rotationY: -7,
            rotationZ: 0,
            scale: 1,
            duration: 0.65,
            ease: "power3.out",
          },
          0.05
        )
        .to(
          ".pl-meta",
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.45,
            stagger: 0.08,
            ease: "power2.out",
          },
          0.15
        )

        // 2. Live saddle-stitching thread draws along the leather edges
        .to(
          ".pl-stitch-draw",
          {
            strokeDashoffset: 0,
            duration: 0.85,
            ease: "power2.inOut",
          },
          0.25
        )

        // 3. Leather strap tip threads smoothly through the brass buckle & keeper loop
        .to(
          ".pl-tip-strap",
          {
            x: 0,
            duration: 0.8,
            ease: "expo.inOut",
          },
          0.55
        )

        // 4. Prong snaps into center eyelet + tactile 3D impact recoil
        .to(
          ".pl-prong",
          {
            rotation: 0,
            duration: 0.22,
            ease: "back.out(2.8)",
          },
          "-=0.2"
        )
        .to(
          ".pl-belt-3d",
          {
            rotationX: 0,
            rotationY: 0,
            scale: 1.035,
            duration: 0.3,
            ease: "power2.out",
          },
          "<"
        )

        // 5. Gold-foil brand stamp deboss + metallic light glint sweep across buckle & foil
        .to(
          ".pl-deboss",
          {
            clipPath: "inset(0% 0% 0% 0%)",
            autoAlpha: 1,
            duration: 0.48,
            ease: "power2.out",
          },
          "-=0.12"
        )
        .fromTo(
          ".pl-glint",
          { x: -240, opacity: 0.9 },
          {
            x: 780,
            opacity: 0,
            duration: 0.75,
            ease: "power2.inOut",
          },
          "-=0.35"
        )

        // 6. Editorial split-curtain reveal & crisp exit
        .to(
          ".pl-belt-wrap",
          {
            scale: 1.08,
            autoAlpha: 0,
            duration: 0.36,
            ease: "power3.in",
          },
          "+=0.14"
        )
        .call(ready, undefined, "-=0.18")
        .to(
          ".pl-curtain-top",
          {
            yPercent: -100,
            duration: 0.55,
            ease: "expo.inOut",
          },
          "-=0.12"
        )
        .to(
          ".pl-curtain-bottom",
          {
            yPercent: 100,
            duration: 0.55,
            ease: "expo.inOut",
          },
          "<"
        );
    }, el);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      html.style.overflow = "";
      ctx.revert();
    };
  }, []);

  return (
    <div
      ref={root}
      className="preloader fixed inset-0 z-[110] flex items-center justify-center overflow-hidden select-none text-neutral-900"
      role="status"
      aria-live="polite"
      aria-label="Loading SS International — Leather Belt Manufacturer in Kanpur"
    >
      <span className="sr-only">
        SS International — Precision Leather Belt &amp; Accessories Manufacturer, Kanpur, India
      </span>

      {/* Split Editorial Runway Curtains Matching Site Theme (#F8F7F4) */}
      <div
        className="pl-curtain-top fixed inset-x-0 top-0 h-1/2 bg-[#F8F7F4] border-b border-neutral-200 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="pl-curtain-bottom fixed inset-x-0 bottom-0 h-1/2 bg-[#F8F7F4] border-t border-neutral-200 pointer-events-none"
        aria-hidden="true"
      />

      {/* Warm Stone Radial Studio Vignette (#EFEDE8) */}
      <div
        className="pl-belt-wrap pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(214,208,196,0.45),transparent_68%)]"
        aria-hidden="true"
      />

      {/* Main Centered 3D Belt Stage */}
      <div
        className="pl-belt-wrap relative z-10 w-full max-w-[760px] px-5 sm:px-8 flex flex-col items-center justify-center"
        style={{ perspective: "1200px" }}
        aria-hidden="true"
      >
        {/* Top Editorial Micro-Header */}
        <div className="pl-meta w-full flex items-center justify-between font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.26em] text-neutral-500 mb-5 sm:mb-7 font-medium">
          <span>SS INTERNATIONAL &bull; KANPUR</span>
          <span className="pl-percent text-neutral-950 font-bold tabular-nums">000%</span>
        </div>

        {/* Interactive 3D Tilt Wrapper */}
        <div
          ref={tiltStageRef}
          className="w-full"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div
            className="pl-belt-3d w-full"
            style={{ transformStyle: "preserve-3d" }}
          >
            <svg
              viewBox="0 0 760 220"
              className="w-full h-auto overflow-visible drop-shadow-[0_24px_32px_rgba(23,23,23,0.18)]"
              shapeRendering="geometricPrecision"
            >
              <defs>
                {/* Full-Grain Espresso Leather Gradient */}
                <linearGradient id="ssiLeatherBase" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#4A2F1E" />
                  <stop offset="18%" stopColor="#2E1C11" />
                  <stop offset="82%" stopColor="#1D110A" />
                  <stop offset="100%" stopColor="#120A06" />
                </linearGradient>

                {/* Procedural Full-Grain Pebble Leather Micro-Texture */}
                <filter id="ssiLeatherGrain" x="0%" y="0%" width="100%" height="100%">
                  <feTurbulence
                    type="fractalNoise"
                    baseFrequency="0.85"
                    numOctaves="3"
                    seed="14"
                    result="noise"
                  />
                  <feColorMatrix
                    type="matrix"
                    values="0 0 0 0 0.22  0 0 0 0 0.13  0 0 0 0 0.08  0 0 0 0.22 0"
                    in="noise"
                    result="grainTint"
                  />
                  <feComposite in="grainTint" in2="SourceGraphic" operator="atop" />
                </filter>

                {/* Brushed Antique Brass Buckle Gradient */}
                <linearGradient id="ssiBrass3D" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F5E4B7" />
                  <stop offset="28%" stopColor="#C79F4C" />
                  <stop offset="55%" stopColor="#856120" />
                  <stop offset="82%" stopColor="#DBBC6F" />
                  <stop offset="100%" stopColor="#F6E9C4" />
                </linearGradient>

                {/* Metallic Gold Foil Deboss Gradient */}
                <linearGradient id="ssiGoldFoil" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#CFA956" />
                  <stop offset="50%" stopColor="#F8E9BE" />
                  <stop offset="100%" stopColor="#BE9642" />
                </linearGradient>

                {/* Specular Light Glint Gradient */}
                <linearGradient id="ssiGlintSweep" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                  <stop offset="50%" stopColor="rgba(255,248,220,0.55)" />
                  <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                </linearGradient>

                {/* Clip path for sliding leather strap */}
                <clipPath id="ssiStrapChannel">
                  <rect x="166" y="52" width="580" height="116" rx="10" />
                </clipPath>
              </defs>

              {/* 1. LEFT FIXED BUCKLE-END LEATHER STRAP */}
              <g>
                <rect
                  x="22"
                  y="66"
                  width="172"
                  height="88"
                  rx="10"
                  fill="url(#ssiLeatherBase)"
                  stroke="#5C3D29"
                  strokeWidth="1.5"
                />
                <rect
                  x="22"
                  y="66"
                  width="172"
                  height="88"
                  rx="10"
                  fill="transparent"
                  filter="url(#ssiLeatherGrain)"
                />
                {/* Bevel Crease Line */}
                <rect
                  x="27"
                  y="71"
                  width="162"
                  height="78"
                  rx="7"
                  fill="none"
                  stroke="rgba(255,220,185,0.14)"
                  strokeWidth="1"
                />
                {/* Saddle Stitching */}
                <line
                  x1="34"
                  y1="76"
                  x2="182"
                  y2="76"
                  stroke="#C49A66"
                  strokeWidth="1.4"
                  strokeDasharray="6 5"
                  opacity="0.88"
                />
                <line
                  x1="34"
                  y1="144"
                  x2="182"
                  y2="144"
                  stroke="#C49A66"
                  strokeWidth="1.4"
                  strokeDasharray="6 5"
                  opacity="0.88"
                />
                {/* Domed Brass Rivets */}
                <circle cx="150" cy="90" r="4.2" fill="url(#ssiBrass3D)" />
                <circle cx="150" cy="130" r="4.2" fill="url(#ssiBrass3D)" />
              </g>

              {/* 2. SLIDING RIGHT LEATHER STRAP & ENGLISH POINT TIP */}
              <g clipPath="url(#ssiStrapChannel)">
                <g className="pl-tip-strap">
                  {/* Main Strap Body with Tapered English Tip */}
                  <path
                    d="M 184 66 H 664 Q 705 66 732 110 Q 705 154 664 154 H 184 Z"
                    fill="url(#ssiLeatherBase)"
                    stroke="#5C3D29"
                    strokeWidth="1.5"
                  />
                  {/* Pebble Grain Overlay */}
                  <path
                    d="M 184 66 H 664 Q 705 66 732 110 Q 705 154 664 154 H 184 Z"
                    fill="transparent"
                    filter="url(#ssiLeatherGrain)"
                  />

                  {/* Live Animated Saddle Stitching Thread */}
                  <path
                    className="pl-stitch-draw"
                    d="M 192 76 H 661 Q 694 76 717 110 Q 694 144 661 144 H 192"
                    fill="none"
                    stroke="#C49A66"
                    strokeWidth="1.45"
                    strokeDasharray="6 5"
                    opacity="0.9"
                  />

                  {/* 5 Punched Adjustment Eyelets with Burnished Rim */}
                  {[240, 290, 340, 390, 440].map((cx) => (
                    <g key={cx}>
                      <circle cx={cx} cy="110" r="5.8" fill="#14110E" />
                      <circle
                        cx={cx}
                        cy="110"
                        r="5.8"
                        fill="none"
                        stroke="#734E35"
                        strokeWidth="1.1"
                      />
                    </g>
                  ))}

                  {/* Gold-Foil Debossed Brand Stamp on Strap */}
                  <g className="pl-deboss">
                    <text
                      x="558"
                      y="106"
                      textAnchor="middle"
                      fill="url(#ssiGoldFoil)"
                      className="font-sans font-bold"
                      style={{
                        fontSize: "13px",
                        letterSpacing: "0.26em",
                      }}
                    >
                      SS INTERNATIONAL
                    </text>
                    <text
                      x="558"
                      y="123"
                      textAnchor="middle"
                      fill="rgba(242, 220, 166, 0.82)"
                      className="font-mono"
                      style={{
                        fontSize: "8.5px",
                        letterSpacing: "0.24em",
                      }}
                    >
                      KANPUR &bull; EST. 2009
                    </text>
                  </g>

                  {/* Diagonal Specular Light Sweep */}
                  <rect
                    className="pl-glint"
                    x="0"
                    y="55"
                    width="110"
                    height="110"
                    fill="url(#ssiGlintSweep)"
                    transform="skewX(-24)"
                  />
                </g>
              </g>

              {/* 3. BRUSHED BRASS BUCKLE FRAME (Foreground 3D Layer) */}
              <g>
                {/* Drop Shadow Behind Buckle */}
                <rect
                  x="178"
                  y="56"
                  width="84"
                  height="114"
                  rx="17"
                  fill="none"
                  stroke="rgba(23,23,23,0.28)"
                  strokeWidth="13"
                />
                {/* Outer 3D Bevel Brass Frame */}
                <rect
                  x="175"
                  y="52"
                  width="84"
                  height="116"
                  rx="17"
                  fill="none"
                  stroke="url(#ssiBrass3D)"
                  strokeWidth="12.5"
                />
                {/* Inner Specular Rim Highlight */}
                <rect
                  x="175"
                  y="52"
                  width="84"
                  height="116"
                  rx="17"
                  fill="none"
                  stroke="rgba(255, 250, 232, 0.65)"
                  strokeWidth="1.4"
                />

                {/* Animated Buckle Prong Snapping Into Center Eyelet */}
                <g className="pl-prong">
                  <rect
                    x="173"
                    y="106"
                    width="70"
                    height="8"
                    rx="4"
                    fill="url(#ssiBrass3D)"
                  />
                  <circle cx="179" cy="110" r="5" fill="#78571D" />
                </g>
              </g>

              {/* 4. STITCHED LEATHER KEEPER LOOP */}
              <g>
                <rect
                  x="282"
                  y="60"
                  width="28"
                  height="100"
                  rx="5"
                  fill="url(#ssiLeatherBase)"
                  stroke="#63422C"
                  strokeWidth="1.5"
                />
                <line
                  x1="288"
                  y1="66"
                  x2="288"
                  y2="154"
                  stroke="#C49A66"
                  strokeWidth="1.15"
                  strokeDasharray="4 4"
                  opacity="0.82"
                />
                <line
                  x1="304"
                  y1="66"
                  x2="304"
                  y2="154"
                  stroke="#C49A66"
                  strokeWidth="1.15"
                  strokeDasharray="4 4"
                  opacity="0.82"
                />
              </g>
            </svg>
          </div>
        </div>

        {/* Bottom Editorial Craft Caption */}
        <div className="pl-meta mt-5 sm:mt-7 text-center space-y-1.5">
          <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-neutral-800 font-medium">
            FULL-GRAIN LEATHER &bull; SOLID BRASS HARDWARE
          </p>
          <p className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-neutral-500">
            BESPOKE BELT MANUFACTURING &bull; INDIA
          </p>
        </div>
      </div>
    </div>
  );
}