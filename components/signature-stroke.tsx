"use client";

import { useEffect, useRef, useState } from "react";

/**
 * SVG stroke-by-stroke animation of the SMFC signature.
 * Uses stroke-dasharray/offset to progressively "draw" each stroke.
 * Layered on top of Group.png for visual reinforcement.
 */
export default function SignatureStroke() {
  const pathRef = useRef<SVGPathElement>(null);
  const [pathLength, setPathLength] = useState(0);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    if (pathRef.current) {
      const length = pathRef.current.getTotalLength();
      setPathLength(length);
      // Small delay so the CSS picks up the initial state
      requestAnimationFrame(() => setAnimating(true));
    }
  }, []);

  return (
    <svg
      viewBox="0 0 1200 700"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full"
      aria-hidden="true"
    >
      {/* Glow filter for neon effect */}
      <defs>
        <filter id="sig-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur1" />
          <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="blur2" />
          <feMerge>
            <feMergeNode in="blur2" />
            <feMergeNode in="blur1" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/*
        Single continuous path approximating the SMFC cursive signature.
        Strokes flow: S → M → F → C in natural handwriting order.
      */}
      <path
        ref={pathRef}
        d={[
          // S — starting from bottom, curving up and around
          "M 80 520",
          "C 130 540, 190 530, 200 490",
          "C 210 450, 150 400, 100 380",
          "C 50 360, 30 300, 70 260",
          "C 110 220, 180 230, 200 270",
          // Connector S → M
          "C 220 310, 240 360, 280 300",
          // M — three peaks
          "L 330 140",
          "C 340 180, 360 340, 400 340",
          "C 440 340, 430 180, 450 140",
          "C 470 180, 480 340, 520 340",
          "C 560 340, 540 180, 560 140",
          // Connector M → F (downstroke)
          "C 570 200, 580 380, 590 460",
          // F — horizontal bar
          "M 520 320",
          "L 660 300",
          // F vertical continuation → C connector
          "M 590 460",
          "C 600 480, 640 400, 680 340",
          // C — flowing curve
          "C 720 280, 780 220, 840 200",
          "C 900 180, 960 230, 960 300",
          "C 960 370, 910 430, 840 450",
          "C 770 470, 720 440, 700 400",
          // Finishing flourish
          "C 680 360, 750 320, 900 330",
          "L 1050 310",
        ].join(" ")}
        stroke="rgba(84, 169, 243, 0.7)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#sig-glow)"
        style={{
          strokeDasharray: pathLength || 4000,
          strokeDashoffset: animating ? 0 : pathLength || 4000,
          transition: `stroke-dashoffset 6s ease-in-out`,
        }}
      />
    </svg>
  );
}
