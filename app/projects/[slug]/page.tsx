import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) notFound();

  const featured = projects.filter((p) => p.slug !== slug).slice(0, 4);

  return (
    <section className="mx-auto max-w-4xl px-6 py-16">
      {/* Back nav */}
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent transition-colors"
      >
        <span>&larr;</span> Back
      </Link>

      <h1 className="mt-6 text-3xl font-bold">
        MY <span className="text-accent">PROJECTS</span>
      </h1>

      {/* Project header */}
      <div className="mt-8 grid gap-8 sm:grid-cols-2">
        <div>
          <p className="text-xs text-muted">Project</p>
          <h2 className="mt-1 text-xl font-bold">{project.title}</h2>

          <div className="mt-4 space-y-2 text-sm">
            <p>
              <span className="text-muted">Role:</span> {project.role}
            </p>
            <p>
              <span className="text-muted">Project Date:</span> {project.date}
            </p>
          </div>

          {/* Made with badges */}
          <div className="mt-4">
            <p className="text-sm text-muted">Made with:</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {project.madeWith.map((tech) => (
                <Badge key={tech} variant="secondary" className="bg-box text-accent">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Project image */}
        <div className="glow-border relative aspect-video overflow-hidden rounded-xl bg-box/40">
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
        </div>
      </div>

      {/* Description */}
      <div className="mt-12">
        <h3 className="text-lg font-semibold text-accent">
          Project Description
        </h3>
        <p className="mt-4 leading-relaxed text-muted">{project.description}</p>
      </div>

      {/* Key Contributions */}
      <div className="mt-10">
        <h3 className="text-lg font-semibold text-accent">
          Key Contributions
        </h3>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted">
          {project.contributions.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </div>

      {/* Featured Projects */}
      {featured.length > 0 && (
        <div className="mt-16">
          <h3 className="text-lg font-semibold text-accent">
            Featured Projects
          </h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((fp) => (
              <Link key={fp.slug} href={`/projects/${fp.slug}`}>
                <Card className="glow-border group overflow-hidden bg-box/20 border-none transition-transform hover:scale-[1.02]">
                  <div className="relative aspect-video w-full bg-box/40">
                    <Image
                      src={fp.thumbnail}
                      alt={fp.title}
                      fill
                      className="object-cover"
                      sizes="25vw"
                    />
                  </div>
                  <CardContent className="pt-3">
                    <p className="text-xs font-medium group-hover:text-accent transition-colors">
                      {fp.title}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
