import Link from "next/link";
import Reveal from "@/components/Reveal";
import Hero from "@/components/Hero";
import RotatingBadge from "@/components/RotatingBadge";
import ProjectCard from "@/components/ProjectCard";
import About from "@/components/About";
import { projects } from "@/lib/projects";

const contacts = [
  {
    label: "WhatsApp",
    value: "+254 700 412 873",
    href: "https://wa.me/254700412873?text=Hi%20Ruiz%2C%20I%20saw%20your%20portfolio",
  },
  {
    label: "Email",
    value: "gakioruiz@gmail.com",
    href: "mailto:gakioruiz@gmail.com",
  },
  {
    label: "GitHub",
    value: "github.com/devcrazyruiz",
    href: "https://github.com/devcrazyruiz",
  },
];

export default function Home() {
  return (
    <>
      <Hero />

      <About />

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
          <p className="mt-5 text-xl opacity-70">
            Have a project in mind? Message me and let's talk.
          </p>

          <div className="mt-10 border-t border-ink/15">
            {contacts.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="group flex items-center justify-between gap-4 border-b border-ink/15 py-6 transition hover:pl-2"
              >
                <span>
                  <span className="mono-label block opacity-60">{c.label}</span>
                  <span className="mt-1 block break-all text-xl sm:text-2xl">{c.value}</span>
                </span>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand text-xl text-white transition group-hover:rotate-45">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </Reveal>
      </section>
    </>
  );
}
