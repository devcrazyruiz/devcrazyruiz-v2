import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import MetaTable from "@/components/MetaTable";
import { projects, getProjectBySlug } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getProjectBySlug(slug);
  if (!p) return { title: "Project" };
  return {
    title: p.title,
    description: p.summary || p.description,
    alternates: { canonical: `/projects/${p.slug}` },
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const p = getProjectBySlug(slug);
  if (!p) notFound();

  const live = p.live || p.liveUrl || p.link || p.demo;
  const repo = p.github || p.repo || p.githubUrl;

  return (
    <article className="py-10">
      <Link href="/#projects" className="mono-label text-brand">← All work</Link>
      <h1 className="hero-in mt-5 font-heading text-6xl uppercase leading-[0.95]">{p.title}</h1>
      <p className="hero-in mt-5 text-xl opacity-70" style={{ animationDelay: "120ms" }}>
        {p.summary}
      </p>

      <div className="hero-in mt-8" style={{ animationDelay: "240ms" }}>
        <MetaTable project={p} />
      </div>

      <Reveal>
        <h2 className="mono-label mt-12 text-brand">Overview</h2>
        <p className="mt-3 max-w-2xl text-xl">{p.description}</p>
      </Reveal>

      <Reveal>
        <h2 className="mono-label mt-12 text-brand">Highlights</h2>
        <ul className="mt-3 space-y-3 text-xl">
          {(p.highlights || []).map((h) => (
            <li key={h} className="flex gap-3">
              <span className="text-brand">↗</span>
              {h}
            </li>
          ))}
        </ul>
      </Reveal>

      <div className="mt-12 flex flex-col gap-3 sm:flex-row">
        {live && (
          <a href={live} target="_blank" rel="noreferrer" className="mono-label rounded-full bg-ink px-8 py-5 text-cream transition hover:-translate-y-1">
            Live site ↗
          </a>
        )}
        {repo && (
          <a href={repo} target="_blank" rel="noreferrer" className="mono-label rounded-full border border-ink px-8 py-5 transition hover:-translate-y-1">
            Source code ↗
          </a>
        )}
      </div>
    </article>
  );
}
