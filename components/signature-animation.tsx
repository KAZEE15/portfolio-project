"use client";

import { useEffect, useRef, useState, useCallback } from "react";

const TOTAL_FRAMES = 160;
const ANIMATION_DURATION = 3000; // 3 seconds

type Phase = "loading" | "playing" | "settling" | "done";

function padFrame(n: number): string {
  return String(n).padStart(3, "0");
}

export default function SignatureAnimation({
  onComplete,
  onSettling,
}: {
  onComplete: () => void;
  onSettling?: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const rafRef = useRef<number>(0);
  const [phase, setPhase] = useState<Phase>("loading");
  const [loadProgress, setLoadProgress] = useState(0);

  const startSettling = useCallback(() => {
    // Signature "settles" into background position
    setPhase("settling");
    onSettling?.();
    setTimeout(() => {
      setPhase("done");
      onComplete();
    }, 1200);
  }, [onComplete, onSettling]);

  // Preload all frames
  useEffect(() => {
    let loaded = 0;
    const frames: HTMLImageElement[] = [];

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = `/frame-by-frame-animation/ezgif-frame-${padFrame(i)}.jpg`;
      img.onload = () => {
        loaded++;
        setLoadProgress(loaded / TOTAL_FRAMES);
        if (loaded === TOTAL_FRAMES) {
          framesRef.current = frames;
          setPhase("playing");
        }
      };
      img.onerror = () => {
        loaded++;
        setLoadProgress(loaded / TOTAL_FRAMES);
        if (loaded === TOTAL_FRAMES) {
          framesRef.current = frames;
          setPhase("playing");
        }
      };
      frames.push(img);
    }
  }, []);

  // Animate frames on canvas
  useEffect(() => {
    if (phase !== "playing") return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const frames = framesRef.current;
    if (!canvas || !ctx || frames.length === 0) return;

    const firstFrame = frames[0];
    canvas.width = firstFrame.naturalWidth;
    canvas.height = firstFrame.naturalHeight;

    const startTime = performance.now();
    const msPerFrame = ANIMATION_DURATION / TOTAL_FRAMES;

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const frameIndex = Math.min(
        Math.floor(elapsed / msPerFrame),
        TOTAL_FRAMES - 1
      );

      const frame = frames[frameIndex];
      if (frame?.complete && frame.naturalWidth > 0) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(frame, 0, 0);
      }

      if (frameIndex < TOTAL_FRAMES - 1) {
        rafRef.current = requestAnimationFrame(animate);
      } else {
        startSettling();
      }
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [phase, startSettling]);

  if (phase === "done") return null;

  const isSettling = phase === "settling";

  return (
    <div
      className="fixed inset-0 z-[100]"
      style={{
        background: isSettling ? "transparent" : "#09081A",
        transition: isSettling
          ? "background 1.2s cubic-bezier(0.4, 0, 0.2, 1)"
          : undefined,
        pointerEvents: isSettling ? "none" : "auto",
      }}
    >
      {/* Canvas wrapper — centers during playing, moves to bg position during settling */}
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={
          isSettling
            ? {
                /* Move to where Group.png sits: right side, vertically centered, 70% width, 20% opacity */
                transform: "translate(25%, 0) scale(0.65)",
                opacity: 0.2,
                transition:
                  "transform 1.2s cubic-bezier(0.4, 0, 0.2, 1), opacity 1.2s cubic-bezier(0.4, 0, 0.2, 1)",
              }
            : {
                transform: "translate(0, 0) scale(1)",
                opacity: 1,
              }
        }
      >
        <canvas
          ref={canvasRef}
          className="max-h-[70vh] max-w-[85vw] object-contain"
          style={{
            mixBlendMode: "screen",
          }}
        />
      </div>

      {/* Subtle glow behind signature during playback */}
      {!isSettling && (phase === "playing" || phase === "loading") && (
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
          style={{
            width: "min(40vw, 400px)",
            height: "min(40vw, 400px)",
            background:
              "radial-gradient(circle, rgba(84, 169, 243, 0.1) 0%, transparent 70%)",
          }}
        />
      )}

      {/* Progress bar during loading */}
      {phase === "loading" && (
        <div className="absolute bottom-10 left-1/2 z-10 h-[2px] w-32 -translate-x-1/2 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-accent/60"
            style={{
              width: `${loadProgress * 100}%`,
              transition: "width 0.1s linear",
            }}
          />
        </div>
      )}

      {/* Skip button */}
      {!isSettling && (
        <button
          onClick={startSettling}
          className="absolute bottom-16 left-1/2 z-10 -translate-x-1/2 text-xs tracking-widest text-white/20 uppercase transition-colors hover:text-white/50"
        >
          Skip
        </button>
      )}
    </div>
  );
}
