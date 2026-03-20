"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { projects, categories } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ProjectsPage() {
  const [active, setActive] = useState<string>("all");

  const filtered =
    active === "all"
      ? projects
      : projects.filter((p) => p.category === active);

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-3xl font-bold">
        MY <span className="text-accent">PROJECTS</span>
      </h1>

      {/* Filter tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        {categories.map(({ label, value }) => (
          <Button
            key={value}
            onClick={() => setActive(value)}
            variant={active === value ? "default" : "ghost"}
            size="sm"
            className={
              active === value
                ? "bg-accent text-white hover:bg-accent/80"
                : "text-muted hover:text-foreground"
            }
          >
            {label}
          </Button>
        ))}
      </div>

      {/* Project grid */}
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <Link key={project.slug} href={`/projects/${project.slug}`}>
            <Card className="glow-border group overflow-hidden bg-box/20 border-none transition-transform hover:scale-[1.02]">
              <div className="relative aspect-video w-full bg-box/40">
                <Image
                  src={project.thumbnail}
                  alt={project.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <CardContent className="pt-4">
                <p className="text-xs text-accent">{project.role}</p>
                <h3 className="mt-1 font-semibold leading-snug group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}
