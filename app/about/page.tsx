import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function AboutPage() {
  return (
    <>
      {/* ── About Section ── */}
      <section className="mx-auto max-w-4xl px-6 pt-16 pb-10">
        <h1 className="text-3xl font-bold">
          ABOUT <span className="text-accent">ME</span>
        </h1>
        <Card className="mt-6 glow-border bg-box/20 border-none">
          <CardContent>
            <p className="leading-relaxed text-muted">
              I&apos;m a passionate web developer and AI engineer from the
              Philippines, dedicated to creating beautiful, functional, and
              accessible digital experiences. With a strong foundation in modern
              web technologies and a keen eye for design, I bring ideas to life
              through clean code and thoughtful interfaces.
            </p>
          </CardContent>
        </Card>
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
            <Card
              key={item.school}
              className="glow-border bg-box/20 border-none"
            >
              <CardContent className="flex items-start gap-4">
                <div className="mt-1 h-3 w-3 shrink-0 rounded-full bg-accent" />
                <div>
                  <h3 className="font-semibold">{item.school}</h3>
                  <p className="text-sm text-muted">{item.details}</p>
                  <p className="mt-1 text-xs text-accent">{item.period}</p>
                </div>
              </CardContent>
            </Card>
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
          <Card className="glow-border bg-box/20 border-none">
            <CardHeader>
              <CardTitle>Design &amp; Creative Tools</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {["Figma", "Adobe XD", "Photoshop", "Illustrator", "Canva"].map(
                  (skill) => (
                    <Badge key={skill} variant="secondary" className="bg-box text-accent">
                      {skill}
                    </Badge>
                  )
                )}
              </div>
            </CardContent>
          </Card>

          {/* Web Development & Engineering */}
          <Card className="glow-border bg-box/20 border-none">
            <CardHeader>
              <CardTitle>Web Development &amp; Engineering</CardTitle>
            </CardHeader>
            <CardContent>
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
                  <Badge key={skill} variant="secondary" className="bg-box text-accent">
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
