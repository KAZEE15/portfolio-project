export default function AboutPage() {
  return (
    <>
      {/* ── About Section ── */}
      <section className="mx-auto max-w-4xl px-6 pt-16 pb-10">
        <h1 className="text-3xl font-bold">
          ABOUT <span className="text-accent">ME</span>
        </h1>
        <div className="mt-6 glow-border rounded-2xl bg-box/20 p-8">
          <p className="leading-relaxed text-muted">
            I&apos;m a passionate web developer and AI engineer from the
            Philippines, dedicated to creating beautiful, functional, and
            accessible digital experiences. With a strong foundation in modern
            web technologies and a keen eye for design, I bring ideas to life
            through clean code and thoughtful interfaces.
          </p>
        </div>
      </section>

      {/* ── Academic Journey ── */}
      <section className="mx-auto max-w-4xl px-6 py-10">
        <h2 className="mb-8 text-sm font-semibold uppercase tracking-widest text-accent">
          My Academic Journey
        </h2>

        <div className="space-y-6">
          {[
            {
              school: "Technological University of the Philippines",
              details: "Bachelor of Science in Information Technology",
              period: "2022 – Present",
            },
            {
              school: "Euroking Institute",
              details: "Web Development Training",
              period: "2021",
            },
            {
              school: "Manuel A. Roxas High School",
              details: "Senior High School",
              period: "2018 – 2020",
            },
          ].map((item) => (
            <div
              key={item.school}
              className="glow-border flex items-start gap-4 rounded-xl bg-box/20 p-6"
            >
              <div className="mt-1 h-3 w-3 shrink-0 rounded-full bg-accent" />
              <div>
                <h3 className="font-semibold">{item.school}</h3>
                <p className="text-sm text-muted">{item.details}</p>
                <p className="mt-1 text-xs text-accent">{item.period}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Technical Skills ── */}
      <section className="mx-auto max-w-4xl px-6 py-10 pb-16">
        <h2 className="mb-8 text-sm font-semibold uppercase tracking-widest text-accent">
          Technical Skills
        </h2>

        <div className="grid gap-8 sm:grid-cols-2">
          {/* Design & Creative Tools */}
          <div className="glow-border rounded-2xl bg-box/20 p-6">
            <h3 className="mb-4 font-semibold">Design &amp; Creative Tools</h3>
            <div className="flex flex-wrap gap-2">
              {["Figma", "Adobe XD", "Photoshop", "Illustrator", "Canva"].map(
                (skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-box px-3 py-1 text-xs font-medium text-accent"
                  >
                    {skill}
                  </span>
                )
              )}
            </div>
          </div>

          {/* Web Development & Engineering */}
          <div className="glow-border rounded-2xl bg-box/20 p-6">
            <h3 className="mb-4 font-semibold">
              Web Development &amp; Engineering
            </h3>
            <div className="flex flex-wrap gap-2">
              {[
                "React",
                "Next.js",
                "TypeScript",
                "Tailwind CSS",
                "Node.js",
                "Python",
                "PostgreSQL",
                "MongoDB",
              ].map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-box px-3 py-1 text-xs font-medium text-accent"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
