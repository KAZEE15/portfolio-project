"use client";

import { useEffect, useState } from "react";

/**
 * Signature intro animation.
 * 1. Draws SMFC signature with smooth neon strokes
 * 2. Glow intensifies
 * 3. Signature settles into background position as hero content appears
 */
export default function SignatureAnimation({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const [phase, setPhase] = useState<
    "drawing" | "glow-pulse" | "settling" | "done"
  >("drawing");

  useEffect(() => {
    // Drawing finishes → glow pulse
    const t1 = setTimeout(() => setPhase("glow-pulse"), 3800);
    // Glow pulse → settling/transition
    const t2 = setTimeout(() => setPhase("settling"), 4600);
    // Settling → done
    const t3 = setTimeout(() => {
      setPhase("done");
      onComplete();
    }, 5800);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete]);

  if (phase === "done") return null;

  const isSettling = phase === "settling";
  const isGlowing = phase === "glow-pulse";

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center"
      style={{
        backgroundColor: "#09081A",
        opacity: isSettling ? 0 : 1,
        transform: isSettling ? "scale(0.6) translateX(20%)" : "scale(1)",
        transition: isSettling
          ? "opacity 1.2s cubic-bezier(0.4,0,0.2,1), transform 1.2s cubic-bezier(0.4,0,0.2,1)"
          : undefined,
      }}
    >
      <style>{`
        @keyframes strokeDraw {
          to { stroke-dashoffset: 0; }
        }
        @keyframes glowPulse {
          0%, 100% { filter: drop-shadow(0 0 10px rgba(84,169,243,0.6)); }
          50% { filter: drop-shadow(0 0 30px rgba(84,169,243,1)) drop-shadow(0 0 60px rgba(84,169,243,0.5)); }
        }
        .sig-path {
          fill: none;
          stroke: #54A9F3;
          stroke-width: 2.5;
          stroke-linecap: round;
          stroke-linejoin: round;
          filter: drop-shadow(0 0 10px rgba(84,169,243,0.6));
        }
        .sig-path.glow-active {
          animation: glowPulse 0.8s ease-in-out;
        }
        .stroke-1 { stroke-dasharray: 1200; stroke-dashoffset: 1200; animation: strokeDraw 1.2s cubic-bezier(0.25,0.1,0.25,1) 0.2s forwards; }
        .stroke-2 { stroke-dasharray: 1500; stroke-dashoffset: 1500; animation: strokeDraw 1.0s cubic-bezier(0.25,0.1,0.25,1) 1.2s forwards; }
        .stroke-3 { stroke-dasharray: 800;  stroke-dashoffset: 800;  animation: strokeDraw 0.8s cubic-bezier(0.25,0.1,0.25,1) 2.0s forwards; }
        .stroke-4 { stroke-dasharray: 900;  stroke-dashoffset: 900;  animation: strokeDraw 0.9s cubic-bezier(0.25,0.1,0.25,1) 2.6s forwards; }
      `}</style>

      <svg
        viewBox="0 0 1000 550"
        className="w-[85vw] max-w-[850px] h-auto"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ transform: "rotate(-6deg)" }}
      >
        {/*
          S — Elegant flowing S with a large bottom loop.
          Starts top-right, curves down-left forming the S body,
          then wraps around into a large oval loop below.
        */}
        <path
          className={`sig-path stroke-1 ${isGlowing ? "glow-active" : ""}`}
          d="M200 160
             C220 130, 260 115, 280 130
             C310 155, 270 185, 230 210
             C190 235, 155 260, 155 300
             C155 340, 185 370, 230 370
             C270 370, 300 340, 300 310
             C300 290, 280 280, 260 295
             C240 315, 210 380, 160 410
             C110 440, 60 430, 50 390
             C40 350, 70 310, 100 290"
        />
        {/*
          M — Three tall elegant vertical strokes with smooth peaks,
          slightly leaning right. Connected with graceful curves.
        */}
        <path
          className={`sig-path stroke-2 ${isGlowing ? "glow-active" : ""}`}
          d="M300 400
             C295 340, 285 200, 300 130
             C305 110, 315 108, 320 125
             C340 200, 365 340, 390 230
             C415 120, 420 105, 430 125
             C450 200, 470 340, 495 230
             C520 120, 525 105, 535 125
             C545 160, 550 320, 545 400"
        />
        {/*
          F — Tall flowing stem with elegant top curve and crossbar.
        */}
        <path
          className={`sig-path stroke-3 ${isGlowing ? "glow-active" : ""}`}
          d="M590 400
             C588 340, 585 220, 590 150
             C595 120, 610 105, 640 110
             C670 115, 700 125, 730 118
             M580 260
             C595 258, 640 250, 670 255"
        />
        {/*
          C — Large elegant open curve with a swooping entry.
        */}
        <path
          className={`sig-path stroke-4 ${isGlowing ? "glow-active" : ""}`}
          d="M870 140
             C850 105, 810 90, 770 100
             C720 115, 695 160, 690 220
             C685 280, 700 340, 740 370
             C780 400, 830 380, 860 340
             C880 310, 875 285, 855 295
             C835 310, 830 340, 850 360"
        />
      </svg>
    </div>
  );
}
