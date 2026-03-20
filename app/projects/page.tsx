"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { projects, categories } from "@/lib/data";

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
          <button
            key={value}
            onClick={() => setActive(value)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              active === value
                ? "bg-accent text-white"
                : "bg-box/30 text-muted hover:text-foreground"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Project grid */}
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="glow-border group overflow-hidden rounded-2xl bg-box/20 transition-transform hover:scale-[1.02]"
          >
            <div className="relative aspect-video w-full bg-box/40">
              <Image
                src={project.thumbnail}
                alt={project.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="p-4">
              <p className="text-xs text-accent">{project.role}</p>
              <h3 className="mt-1 font-semibold leading-snug group-hover:text-accent transition-colors">
                {project.title}
              </h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
