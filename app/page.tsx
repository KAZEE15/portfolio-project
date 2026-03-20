"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { introHasPlayed, setIntroPlayed } from "@/lib/intro-state";

type Phase = "intro" | "settling" | "ready";

export default function HomePage() {
  const isReturnVisit = introHasPlayed;
  const [phase, setPhase] = useState<Phase>(isReturnVisit ? "settling" : "intro");
  const heroRef = useRef<HTMLElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (isReturnVisit) {
      // Skip overlay, trigger content entrance with a short delay
      const t = setTimeout(() => setPhase("ready"), 100);
      return () => clearTimeout(t);
    }
    // Phase timeline (first visit / full reload)
    const t1 = setTimeout(() => setPhase("settling"), 4500);
    const t2 = setTimeout(() => {
      setPhase("ready");
      setIntroPlayed();
    }, 6200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Throttled mouse tracking (only active in ready phase)
  const handleMouseMove = (e: React.MouseEvent) => {
    if (phase !== "ready" || !heroRef.current) return;
    const clientX = e.clientX;
    const clientY = e.clientY;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      setMousePos({
        x: (clientX - rect.left) / rect.width,
        y: (clientY - rect.top) / rect.height,
      });
    });
  };

  const parallaxX = (mousePos.x - 0.5) * 30;
  const parallaxY = (mousePos.y - 0.5) * 20;

  const isSettledOrReady = phase === "settling" || phase === "ready";
  const isReady = phase === "ready";
  // Hide morph signature after it reaches hero position
  const [morphDone, setMorphDone] = useState(false);
  useEffect(() => {
    if (isSettledOrReady && !isReturnVisit) {
      const t = setTimeout(() => setMorphDone(true), 1200);
      return () => clearTimeout(t);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSettledOrReady]);

  // Lock scroll during intro + morph (prevent scrollbar flash)
  useEffect(() => {
    if (!isReturnVisit && !morphDone) {
      document.documentElement.classList.add("intro-playing");
      return () => {
        document.documentElement.classList.remove("intro-playing");
      };
    }
  }, [isReturnVisit, morphDone]);

  // Floating blue dots configuration — stable across renders
  const heroDots = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        size: 3 + (i % 4) * 2, // 3–9px
        x: 8 + ((i * 7 + 13) % 84), // spread 8–92%
        y: 5 + ((i * 11 + 7) % 90), // spread 5–95%
        opacity: 0.2 + (i % 5) * 0.08,
        duration: 6 + (i % 5) * 2.5, // 6–16s
        pulse: 3 + (i % 4) * 1.2,
        delay: (i * 0.7) % 5,
        // Unique drift offsets per dot
        dx1: 8 + (i % 3) * 6,
        dy1: -(10 + (i % 4) * 5),
        dx2: -(6 + (i % 5) * 4),
        dy2: 8 + (i % 3) * 6,
        dx3: 10 + (i % 4) * 4,
        dy3: -(6 + (i % 3) * 5),
      })),
    []
  );

  return (
    <>
      {/* ════════ Welcome Overlay ════════ */}
      {!isReturnVisit && (
      <div
        className={`fixed inset-0 z-[999] flex flex-col items-center justify-center bg-background transition-all duration-[1.5s] ease-in-out ${
          isSettledOrReady
            ? "opacity-0 pointer-events-none scale-[1.02]"
            : "opacity-100 scale-100"
        }`}
      >
        {/* Horizontal light sweep */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="animate-introSweep absolute h-[1px] w-full top-1/2 -translate-y-1/2"
            style={{
              background: "linear-gradient(90deg, transparent 0%, rgba(84,169,243,0) 20%, rgba(84,169,243,0.4) 50%, rgba(84,169,243,0) 80%, transparent 100%)",
              boxShadow: "0 0 30px 8px rgba(84,169,243,0.15)",
            }}
          />
        </div>

        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full animate-introParticle"
              style={{
                width: `${2 + (i % 3)}px`,
                height: `${2 + (i % 3)}px`,
                background: `rgba(84, 169, 243, ${0.3 + (i % 3) * 0.15})`,
                left: `${15 + i * 13}%`,
                bottom: "30%",
                animationDelay: `${0.8 + i * 0.5}s`,
                boxShadow: `0 0 ${4 + i * 2}px rgba(84, 169, 243, 0.4)`,
              }}
            />
          ))}
        </div>

        {/* Ambient glow behind signature */}
        <div
          className="absolute w-[50%] max-w-[550px] aspect-square rounded-full animate-introGlow"
          style={{
            background:
              "radial-gradient(circle, rgba(84, 169, 243, 0.12) 0%, rgba(84, 169, 243, 0.04) 40%, transparent 70%)",
            filter: "blur(50px)",
          }}
        />

        {/* Name text fades in after signature is drawn */}
        <p
          className="absolute left-1/2 -translate-x-1/2 text-xs font-medium uppercase tracking-[0.4em] text-accent/60 animate-introText"
          style={{ top: "calc(50% + 12vw)" }}
        >
          Shanne Marvin Calimlim
        </p>

        {/* Thin progress line at bottom */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-24 h-[1px] bg-white/10 rounded-full overflow-hidden">
          <div className="h-full bg-accent/50 animate-introProgress rounded-full" />
        </div>
      </div>
      )}

      {/* ════════ Morphing Signature (slides from intro center → hero bg position) ════════ */}
      {!isReturnVisit && !morphDone && (
        <div
          className="pointer-events-none fixed right-0 z-[1000]"
          style={{
            top: "50%",
            width: "75%",
            maxWidth: "850px",
            transform: isSettledOrReady
              ? "translate(0, -50%)"
              : "translate(calc(-50vw + 50%), -50%) scale(0.765)",
            opacity: isSettledOrReady ? 0.15 : 1,
            transition:
              "transform 1s cubic-bezier(0.16, 1, 0.3, 1), opacity 1s cubic-bezier(0.16, 1, 0.3, 1)",
            willChange: "transform, opacity",
          }}
        >
          <div className={phase === "intro" ? "animate-introWriteReveal" : ""}>
            <Image
              src="/Group.png"
              alt=""
              width={1400}
              height={1000}
              className="h-auto w-full object-contain"
              style={{
                filter: isSettledOrReady
                  ? "brightness(1) drop-shadow(0 0 0px transparent)"
                  : "brightness(2.2) drop-shadow(0 0 20px rgba(84, 169, 243, 0.7)) drop-shadow(0 0 50px rgba(84, 169, 243, 0.3))",
                transition: "filter 1s cubic-bezier(0.16, 1, 0.3, 1)",
                willChange: "filter",
              }}
              aria-hidden="true"
              priority
            />
          </div>
        </div>
      )}

      {/* ════════ Main Hero Section ════════ */}
      <section
        ref={heroRef}
        onMouseMove={handleMouseMove}
        className="relative flex min-h-[calc(100vh-80px)] items-center overflow-hidden px-6"
      >
        {/* ── Background: SMFC signature layers ── */}
        <div
          className={`pointer-events-none absolute inset-0 transition-opacity duration-[1.5s] ease-out ${
            (isReturnVisit ? isSettledOrReady : morphDone) ? "opacity-100" : "opacity-0"
          }`}
          style={{
            transform: `translate(${parallaxX}px, ${parallaxY}px)`,
            transition:
              "transform 0.3s ease-out, opacity 1.5s ease-out",
            willChange: "transform",
            contain: "layout style paint",
          }}
        >
          {/* Layer 1: Base signature — faint */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[75%] max-w-[850px] opacity-[0.15]">
            <Image
              src="/Group.png"
              alt=""
              width={1400}
              height={1000}
              className="h-auto w-full object-contain"
              aria-hidden="true"
            />
          </div>

          {/* Layer 2: Glow — pulsing neon */}
          <div
            className="absolute right-0 top-1/2 -translate-y-1/2 w-[75%] max-w-[850px] animate-signatureGlow"
            style={{ willChange: "opacity" }}
          >
            <Image
              src="/Group.png"
              alt=""
              width={1400}
              height={1000}
              className="h-auto w-full object-contain blur-md"
              aria-hidden="true"
            />
          </div>

          {/* Layer 3: Write-reveal — continuous background animation */}
          <div
            className="absolute right-0 top-1/2 -translate-y-1/2 w-[75%] max-w-[850px] animate-writeReveal"
            style={{ willChange: "mask-position, opacity" }}
          >
            <Image
              src="/Group.png"
              alt=""
              width={1400}
              height={1000}
              className="h-auto w-full object-contain"
              style={{
                filter:
                  "brightness(1.8) drop-shadow(0 0 12px rgba(84, 169, 243, 0.5))",
              }}
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Gradient fade for readability */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background via-background/85 to-transparent" />

        {/* ── Floating blue dots ── */}
        <div
          className={`pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-[2s] ease-out ${
            isReady ? "opacity-100" : "opacity-0"
          }`}
          style={{
            transform: `translate(${parallaxX * 0.4}px, ${parallaxY * 0.4}px)`,
            transition: "transform 0.5s ease-out, opacity 2s ease-out",
          }}
        >
          {heroDots.map((dot) => (
            <div
              key={dot.id}
              className="absolute rounded-full animate-heroDotFloat"
              style={{
                width: `${dot.size}px`,
                height: `${dot.size}px`,
                left: `${dot.x}%`,
                top: `${dot.y}%`,
                background: `rgba(84, 169, 243, ${dot.opacity + 0.3})`,
                boxShadow: `0 0 ${dot.size * 2}px rgba(84, 169, 243, ${dot.opacity})`,
                animationDelay: `${dot.delay}s`,
                "--dot-opacity": dot.opacity,
                "--dot-duration": `${dot.duration}s`,
                "--dot-pulse": `${dot.pulse}s`,
                "--dot-dx1": `${dot.dx1}px`,
                "--dot-dy1": `${dot.dy1}px`,
                "--dot-dx2": `${dot.dx2}px`,
                "--dot-dy2": `${dot.dy2}px`,
                "--dot-dx3": `${dot.dx3}px`,
                "--dot-dy3": `${dot.dy3}px`,
              } as React.CSSProperties}
            />
          ))}
        </div>

        {/* ── Subtle dot-grid pattern overlay ── */}
        <div
          className={`pointer-events-none absolute inset-0 transition-opacity duration-[2s] ease-out ${
            isReady ? "opacity-[0.03]" : "opacity-0"
          }`}
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(84,169,243,0.8) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        {/* ── Hero Content ── */}
        <div className="relative mx-auto flex w-full max-w-6xl items-center gap-8">
          {/* Left — cutout image */}
          <div
            className={`hidden shrink-0 sm:flex sm:w-[380px] sm:items-start sm:-mt-16 lg:w-[480px] transition-all duration-[1s] ease-out relative ${
              isReady
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-8"
            }`}
            style={{ transitionDelay: "0.1s" }}
          >
            {/* Subtle radial glow behind the person */}
            <div
              className="absolute inset-0 -z-10"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 55%, rgba(84,169,243,0.06) 0%, rgba(84,169,243,0.02) 40%, transparent 70%)",
                filter: "blur(30px)",
                transform: "scale(1.2)",
              }}
            />
            <Image
              src="/self.png"
              alt="Shanne Marvin Calimlim"
              width={480}
              height={720}
              className="h-auto w-full object-contain"
              style={{
                filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.3))",
              }}
              priority
            />
          </div>

          {/* Right — text content with staggered entrance */}
          <div className="flex flex-1 flex-col justify-center">
            {/* Animated accent line */}
            <div
              className={`mb-4 h-[2px] w-16 overflow-hidden rounded-full transition-all duration-700 ease-out ${
                isReady ? "opacity-100 w-16" : "opacity-0 w-0"
              }`}
              style={{ transitionDelay: "0.15s" }}
            >
              <div
                className="h-full w-full animate-accentLineScan rounded-full"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(84,169,243,0.8), transparent)",
                }}
              />
            </div>

            <p
              className={`text-lg font-bold uppercase tracking-widest text-accent transition-all duration-700 ease-out ${
                isReady
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: "0.2s" }}
            >
              Web Developer &bull; AI Engineer
            </p>
            <h1
              className={`mt-2 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl animate-headingGlow transition-all duration-700 ease-out ${
                isReady
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: "0.4s" }}
            >
              SHANNE MARVIN CALIMLIM
            </h1>
            <p
              className={`mt-4 max-w-lg text-sm leading-relaxed text-muted transition-all duration-700 ease-out ${
                isReady
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: "0.6s" }}
            >
              I am a fourth-year BS Computer Science student seeking
              opportunities to apply my skills in web development and AI while
              gaining real-world industry experience.
            </p>

            {/* CTA buttons */}
            <div
              className={`mt-8 flex flex-wrap gap-4 transition-all duration-700 ease-out ${
                isReady
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: "0.8s" }}
            >
              <Button
                asChild
                size="lg"
                className="group rounded-lg bg-white px-7 py-3 text-sm font-semibold text-background transition-all duration-300 hover:bg-white/90 hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]"
              >
                <Link href="/projects">Explore My Work</Link>
              </Button>
              <Button
                asChild
                variant="secondary"
                size="lg"
                className="group rounded-lg bg-box px-7 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-box/80 hover:scale-105 hover:shadow-[0_0_20px_rgba(23,77,126,0.4)]"
              >
                <Link href="/contact">Let&apos;s Build Something</Link>
              </Button>
            </div>

            {/* Social links */}
            <div
              className={`mt-8 transition-all duration-700 ease-out ${
                isReady
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: "1s" }}
            >
              <p className="text-sm font-medium text-muted">
                Let&apos;s Connect!
              </p>
              <div className="mt-2 flex gap-4">
                <a
                  href="https://www.linkedin.com/in/shanne-marvin-calimlim-6808a6306"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="text-muted transition-all duration-300 hover:text-accent hover:scale-110 hover:drop-shadow-[0_0_8px_rgba(84,169,243,0.5)]"
                >
                  <svg
                    className="h-6 w-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>
                <a
                  href="https://discord.com/users/755772594195529767"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Discord"
                  className="text-muted transition-all duration-300 hover:text-accent hover:scale-110 hover:drop-shadow-[0_0_8px_rgba(84,169,243,0.5)]"
                >
                  <svg
                    className="h-6 w-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                  </svg>
                </a>
                <a
                  href="https://github.com/KAZEE15"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="text-muted transition-all duration-300 hover:text-accent hover:scale-110 hover:drop-shadow-[0_0_8px_rgba(84,169,243,0.5)]"
                >
                  <svg
                    className="h-6 w-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile image */}
        <div
          className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-64 sm:hidden transition-all duration-[1s] ease-out ${
            isReady
              ? "opacity-80 translate-y-0"
              : "opacity-0 translate-y-6"
          }`}
          style={{ transitionDelay: "0.15s" }}
        >
          {/* Subtle mobile glow */}
          <div
            className="absolute inset-0 -z-10"
            style={{
              background:
                "radial-gradient(ellipse at 50% 60%, rgba(84,169,243,0.06) 0%, rgba(84,169,243,0.02) 45%, transparent 70%)",
              filter: "blur(25px)",
              transform: "scale(1.3)",
            }}
          />
          <Image
            src="/self.png"
            alt="Shanne Marvin Calimlim"
            width={260}
            height={520}
            className="h-auto w-full object-contain object-bottom"
            style={{
              filter: "drop-shadow(0 4px 10px rgba(0,0,0,0.25))",
            }}
          />
        </div>
      </section>
    </>
  );
}
