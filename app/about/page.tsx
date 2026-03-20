import Image from "next/image";

export default function AboutPage() {
  return (
    <>
      {/* ── Header & Bio ── */}
      <section className="section-reveal mx-auto max-w-7xl px-4 pt-4 pb-10">
        <h1 className="text-4xl font-extrabold sm:text-5xl">
          ABOUT <span className="text-accent">ME</span>
        </h1>
        {/* Accent underline */}
        <div className="mt-3 h-1 w-16 rounded-full bg-accent" />

        <div className="mt-8 space-y-4 text-base leading-relaxed text-muted text-justify">
          <p>
            I am a fourth-year Bachelor of Science in Computer Science student
            at the Technological University of the Philippines Manila, with a
            strong interest in web development, AI-driven systems, and practical
            software solutions. I enjoy building real-world applications that
            solve actual problems, such as campus management systems and
            intelligent chatbots.
          </p>
          <p>
            Through my academic and personal projects, I have gained hands-on
            experience in frontend and backend development, system design, and
            working with modern tools and frameworks. I am continuously improving
            my skills and looking for opportunities where I can contribute, learn
            from industry professionals, and grow as a software developer.
          </p>
        </div>
      </section>

      {/* ── Internship Experience ── */}
      <section className="section-reveal-delay-1 mx-auto max-w-7xl px-4 py-10">
        <h2 className="mb-10 text-center text-lg font-bold uppercase text-accent sm:text-xl">
          Internship Experience
        </h2>

        <div className="glow-border rounded-2xl bg-card/40 px-6 py-8 sm:px-10 sm:py-10">
          <div className="flex items-start gap-5 sm:gap-6">
            <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-accent/40 bg-background sm:h-16 sm:w-16">
              <Image src="/logos/spmadrid_logo.jpg" alt="S.P Madrid & Associates" width={64} height={64} className="h-full w-full object-cover" />
            </div>
            <div className="flex flex-1 flex-col gap-1 pt-1 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h3 className="text-sm font-semibold text-foreground sm:text-base">
                  S.P Madrid &amp; Associates
                </h3>
                <p className="text-xs text-muted sm:text-sm">
                  Full Stack Developer Intern
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-muted">
                <CalendarIcon />
                February 2026 - Present
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Academic Journey ── */}
      <section className="section-reveal-delay-2 mx-auto max-w-7xl px-4 py-10">
        <h2 className="mb-10 text-center text-lg font-bold uppercase text-accent sm:text-xl">
          My Academic Journey
        </h2>

        {/* Single glowing card wrapping the entire timeline */}
        <div className="glow-border rounded-2xl bg-card/40 px-6 py-8 sm:px-10 sm:py-10">
          <div className="relative space-y-10">
            {/* Vertical glowing line — positioned at center of logo column */}
            <div
              className="absolute left-[27px] top-6 bottom-6 w-[2px] sm:left-[31px]"
              style={{
                background:
                  "linear-gradient(to bottom, rgba(84,169,243,0.7), rgba(84,169,243,0.4), rgba(84,169,243,0.15))",
                boxShadow: "0 0 8px rgba(84,169,243,0.3)",
              }}
            />

            {/* ─ TUP ─ */}
            <div className="flex items-start gap-5 sm:gap-6">
              <div className="relative z-10 h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-accent/40 bg-background sm:h-16 sm:w-16">
                <Image src="/logos/TUP_LOGO.png" alt="TUP" width={64} height={64} className="h-full w-full object-cover" />
              </div>
              <div className="flex flex-1 flex-col gap-1 pt-1 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-foreground sm:text-base">
                    Technological University of the Philippines
                  </h3>
                  <p className="text-xs text-muted sm:text-sm">
                    Bachelor of Science in Computer Science
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-muted">
                  <CalendarIcon />
                  August 2022 - Present
                </span>
              </div>
            </div>

            {/* ─ GDSC Sub-entry ─ */}
            <div className="flex items-start gap-5 sm:gap-6">
              {/* Branch area: horizontal line from vertical to text */}
              <div className="relative w-14 shrink-0 sm:w-16">
                <div
                  className="absolute left-[27px] top-2.5 h-[2px] w-[calc(100%-27px)] sm:left-[31px] sm:w-[calc(100%-31px)]"
                  style={{
                    background: "rgba(84,169,243,0.5)",
                    boxShadow: "0 0 4px rgba(84,169,243,0.2)",
                  }}
                />
                <div className="absolute right-0 top-1.5 h-2.5 w-2.5 rounded-full border border-accent/50 bg-background" />
              </div>
              <div className="flex flex-1 flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-xs font-semibold text-foreground sm:text-sm">
                    Google Developer Groups on Campus - TUP Manila
                  </h3>
                  <p className="text-xs text-muted">Member</p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-muted">
                  <CalendarIcon />
                  2024 - 2025
                </span>
              </div>
            </div>

            {/* ─ Zuitt ─ */}
            <div className="flex items-start gap-5 sm:gap-6">
              <div className="relative z-10 h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-accent/40 bg-background sm:h-16 sm:w-16">
                <Image src="/logos/ZUITT_LOGO.png" alt="Zuitt" width={64} height={64} className="h-full w-full object-cover" />
              </div>
              <div className="flex flex-1 flex-col gap-1 pt-1 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-foreground sm:text-base">
                    Zuitt Coding Boot Camp
                  </h3>
                  <p className="text-xs text-muted sm:text-sm">
                    Bootcamp Participant - Basic Web Development Workshop
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-muted">
                  <CalendarIcon />
                  November 2024
                </span>
              </div>
            </div>

            {/* ─ Roxas ─ */}
            <div className="flex items-start gap-5 sm:gap-6">
              <div className="relative z-10 h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-accent/40 bg-background sm:h-16 sm:w-16">
                <Image src="/logos/MARHS_LOGO.png" alt="MARHS" width={64} height={64} className="h-full w-full object-cover" />
              </div>
              <div className="flex flex-1 flex-col gap-1 pt-1 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-foreground sm:text-base">
                    Manuel A. Roxas High School
                  </h3>
                  <p className="text-xs text-muted sm:text-sm">
                    Science, Technology, Engineering, and Mathematics (STEM)
                  </p>
                  <p className="text-xs italic text-accent/70 sm:text-sm">with High Honors</p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-muted">
                  <CalendarIcon />
                  2020-2022
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Technical Skills ── */}
      <section className="section-reveal-delay-3 mx-auto max-w-7xl px-4 py-10 pb-16">
        <h2 className="mb-8 text-center text-lg font-bold uppercase text-accent sm:text-xl">
          Technical Skills
        </h2>

        {/* Connecting-line container */}
        <div className="relative">
          {/* ── Vertical center line (desktop only) ── */}
          <div
            className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-[2px] -translate-x-1/2 sm:block"
            style={{
              background:
                "linear-gradient(to bottom, rgba(84,169,243,0.7), rgba(84,169,243,0.4), rgba(84,169,243,0.15))",
              boxShadow: "0 0 8px rgba(84,169,243,0.3)",
            }}
          />

          {/* ── Top row: Design (left) + Web Dev (right) ── */}
          <div className="relative grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-24">
            {/* ── Horizontal branches (desktop only) ── */}
            {/* Left branch: right edge of left column → center */}
            <div
              className="pointer-events-none absolute top-[32px] left-[calc(50%-3rem)] z-10 hidden h-[2px] w-[3rem] sm:block"
              style={{
                background: "rgba(84,169,243,0.6)",
                boxShadow: "0 0 6px rgba(84,169,243,0.3)",
              }}
            />
            {/* Right branch: center → left edge of right column */}
            <div
              className="pointer-events-none absolute top-[32px] left-[50%] z-10 hidden h-[2px] w-[3rem] sm:block"
              style={{
                background: "rgba(84,169,243,0.6)",
                boxShadow: "0 0 6px rgba(84,169,243,0.3)",
              }}
            />

            {/* ─ Design and Creative Tools ─ */}
            <div>
              <p className="mb-3 text-center text-sm font-bold uppercase text-accent">
                Design and Creative Tools
              </p>
              <div className="glow-border rounded-2xl bg-card/40 px-6 py-8 sm:px-8 sm:py-10">
                <div className="flex flex-wrap justify-center gap-10">
                  <SkillItem name="FIGMA" logo="/skills/Figma.png" />
                  <SkillItem name="CANVA" logo="/skills/Canva.png" />
                </div>
                <p className="mt-8 text-center text-sm leading-relaxed text-muted/80 sm:text-left">
                  Tools I use to design intuitive interfaces and engaging
                  visuals that transform ideas into user-friendly experiences.
                </p>
              </div>
            </div>

            {/* ─ Web Development & Programming ─ */}
            <div>
              <p className="mb-3 text-center text-sm font-bold uppercase text-accent">
                Web Development &amp; Programming
              </p>
              <div className="glow-border rounded-2xl bg-card/40 px-6 py-8 sm:px-8 sm:py-10">
                <div className="flex flex-wrap justify-center gap-10">
                  <SkillItem name="HTML-5" logo="/skills/HTML.png" />
                  <SkillItem name="CSS" logo="/skills/CSS.png" />
                  <SkillItem name="JAVASCRIPT" logo="/skills/Javascript.png" />
                </div>
                <div className="mt-6 flex flex-wrap justify-center gap-10">
                  <SkillItem name="REACT.JS" logo="/skills/React.png" />
                  <SkillItem name="NODE.JS" logo="/skills/Nodejs.png" />
                  <SkillItem name="PYTHON FLASK" logo="/skills/Python.png" />
                </div>
                <div className="mt-6 flex flex-wrap justify-center gap-10">
                  <SkillItem
                    name="GOOGLE AI STUDIO"
                    logo="/skills/GoogleStudio.png"
                  />
                  <SkillItem name="GOOGLE COLAB" logo="/skills/GoogleCollab.png" />
                </div>
                <p className="mt-8 text-center text-sm leading-relaxed text-muted/80">
                  The technologies I apply to develop dynamic, scalable, and
                  high-performance applications across frontend, backend, and
                  AI/ML.
                </p>
              </div>
            </div>
          </div>

          {/* ── Bottom center: Dev Tools & Databases ── */}
          <div className="mt-12 flex justify-center">
            <div className="relative z-10 w-full sm:max-w-lg">
              <div className="glow-border rounded-2xl bg-[var(--color-background)] px-6 py-8 sm:px-8 sm:py-10">
                <div className="flex flex-wrap justify-center gap-10">
                  {/* Git & GitHub: two logos, one label */}
                  <div className="flex flex-col items-center gap-2">
                    <div className="flex gap-3">
                      <Image
                        src="/skills/GIt.png"
                        alt="Git"
                        width={80}
                        height={80}
                        className="h-20 w-20 object-contain"
                      />
                      <Image
                        src="/skills/Github.png"
                        alt="GitHub"
                        width={80}
                        height={80}
                        className="h-20 w-20 object-contain"
                      />
                    </div>
                    <span className="text-xs font-semibold uppercase text-muted">
                      GIT &amp; GITHUB
                    </span>
                  </div>

                  <SkillItem name="POSTGRESQL" logo="/skills/Postgre.png" />
                </div>
                <div className="mt-6 flex justify-center">
                  <SkillItem name="POSTMAN" logo="/skills/Postman.png" />
                </div>
                <p className="mt-8 text-center text-sm leading-relaxed text-muted/80">
                  Core platforms I rely on for version control, API testing, and
                  secure management of structured and unstructured data.
                </p>
              </div>
              <p className="mt-3 text-center text-sm font-bold uppercase text-accent">
                Development Tools &amp; Databases
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/* ── Calendar Icon ── */

function CalendarIcon() {
  return (
    <svg
      className="h-3.5 w-3.5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

/* ── Skill Item Component ── */

function SkillItem({
  name,
  logo,
  color,
  initials,
}: {
  name: string;
  logo?: string;
  color?: string;
  initials?: string;
}) {
  return (
    <div className="group flex flex-col items-center gap-2 transition-transform duration-200 hover:scale-110">
      {logo ? (
        <Image
          src={logo}
          alt={name}
          width={80}
          height={80}
          className="h-20 w-20 object-contain drop-shadow-md transition-[filter] duration-200 group-hover:drop-shadow-[0_0_8px_rgba(84,169,243,0.4)]"
        />
      ) : (
        <div
          className="flex h-20 w-20 items-center justify-center rounded-xl text-sm font-bold text-white"
          style={{
            background: `linear-gradient(135deg, ${color}, ${color}99)`,
            boxShadow: `0 0 12px ${color}40`,
          }}
        >
          {initials}
        </div>
      )}
      <span className="text-xs font-semibold uppercase text-muted">
        {name}
      </span>
    </div>
  );
}
