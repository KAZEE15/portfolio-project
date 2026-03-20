"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import SignatureAnimation from "@/components/signature-animation";

export default function HomePage() {
  const [showIntro, setShowIntro] = useState(true);

  const handleAnimationComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  return (
    <>
      {/* Signature writing intro animation */}
      {showIntro && <SignatureAnimation onComplete={handleAnimationComplete} />}

      {/* ── Hero Section ── */}
      <section className="relative flex min-h-[calc(100vh-80px)] items-center overflow-hidden px-6">
        {/* Background: SMAC signature on the right */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[70%] max-w-[800px] opacity-20">
            <Image
              src="/Group.png"
              alt=""
              width={1400}
              height={1000}
              className="h-auto w-full object-contain"
              aria-hidden="true"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        </div>

        <div className="relative mx-auto flex w-full max-w-6xl items-center gap-8">
          {/* Left — cutout image, positioned higher */}
          <div className="hidden shrink-0 sm:flex sm:w-[380px] sm:items-start sm:-mt-16 lg:w-[480px]">
            <Image
              src="/self.png"
              alt="Shanne Marvin Calimlim"
              width={480}
              height={720}
              className="h-auto w-full object-contain"
              priority
            />
          </div>

          {/* Right — text content */}
          <div className="flex flex-1 flex-col justify-center">
            <p className="text-lg font-bold uppercase tracking-widest text-accent">
              Web Developer &bull; AI Engineer
            </p>
            <h1 className="mt-2 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              SHANNE MARVIN CALIMLIM
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted">
              I am a fourth-year BS Computer Science student seeking
              opportunities to apply my skills in web development and AI while
              gaining real-world industry experience.
            </p>

            {/* CTA buttons */}
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/projects"
                className="rounded-lg bg-white px-7 py-3 text-sm font-semibold text-background transition-opacity hover:opacity-90"
              >
                Explore My Work
              </Link>
              <Link
                href="/contact"
                className="rounded-lg bg-box px-7 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                Let&apos;s Build Something
              </Link>
            </div>

            {/* Social links */}
            <div className="mt-8">
              <p className="text-sm font-medium text-muted">Let&apos;s Connect!</p>
              <div className="mt-2 flex gap-4">
                <a href="#" aria-label="LinkedIn" className="text-muted hover:text-accent transition-colors">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                </a>
                <a href="#" aria-label="Discord" className="text-muted hover:text-accent transition-colors">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>
                </a>
                <a href="#" aria-label="GitHub" className="text-muted hover:text-accent transition-colors">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile image (shown below text on small screens) */}
        <div className="absolute bottom-0 left-0 w-48 sm:hidden">
          <Image
            src="/self.png"
            alt="Shanne Marvin Calimlim"
            width={200}
            height={400}
            className="h-auto w-full object-contain object-bottom opacity-60"
          />
        </div>
      </section>
    </>
  );
}
