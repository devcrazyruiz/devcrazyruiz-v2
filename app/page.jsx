import Link from "next/link";
import Reveal from "@/components/Reveal";
import HeroEditor from "@/components/HeroEditor";
import RotatingBadge from "@/components/RotatingBadge";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/projects";

export default function Home() {
  return (
    <>
      <section className="py-8">
        <HeroEditor />
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/#projects"
            className="mono-label flex items-center justify-between gap-6 rounded-full bg-ink px-8 py-5 text-cream transition hover:-translate-y-1"
          >
            Explore my work <span>↓</span>
          </Link>
          <Link
            href="/#contact"
            className="mono-label flex items-center justify-between gap-6 rounded-full border border-ink px-8 py-5 transition hover:-translate-y-1 hover:bg-ink hover:text-cream"
          >
            Let's connect <span>↗</span>
          </Link>
        </div>
      </section>

      <section id="projects" className="pt-16">
        <Reveal>
          <h2 className="font-heading text-7xl uppercase leading-none">
            Selected <span className="italic normal-case text-brand">work.</span>
          </h2>
          <div className="mt-8 flex items-center justify-between gap-4">
            <p className="max-w-[14rem] text-xl opacity-70">
              Some ideas, challenges and digital experiences I've had the pleasure of bringing to life.
            </p>
            <RotatingBadge />
          </div>
        </Reveal>

        {projects.map((p, i) => (
          <Reveal key={p.slug}>
            <ProjectCard project={p} index={i} />
          </Reveal>
        ))}
      </section>

      <section id="contact" className="py-20">
        <Reveal>
          <p className="mono-label text-brand">Get in touch</p>
          <h2 className="mt-3 font-heading text-6xl uppercase leading-none">
            Let's build <span className="italic normal-case text-brand">something.</span>
          </h2>
          <p className="mt-5 text-xl opacity-70">TODO: add your email / WhatsApp / GitHub links here.</p>
        </Reveal>
      </section>
    </>
  );
}
