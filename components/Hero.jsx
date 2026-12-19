import fs from "fs";
import path from "path";
import Link from "next/link";
import { projects } from "@/lib/projects";

const built = ["MongoDB", "Express", "React", "Node.js"];

export default function Hero() {
  const hasPhoto = fs.existsSync(path.join(process.cwd(), "public/images/ruiz.jpg"));
  const stats = [
    [String(projects.length), "Projects built"],
    ["MERN", "Core stack"],
    ["2026", "MYC Tech certified"],
  ];

  return (
    <section className="pt-8">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div>
          <p className="mono-label hero-in text-brand">Full-stack / Mobile-first / Freelance</p>
          <h1
            className="hero-in mt-5 text-[2.9rem] font-bold leading-[1.02] tracking-tight sm:text-6xl"
            style={{ animationDelay: "120ms" }}
          >
            Practical web apps for
            <span className="block text-brand">real businesses.</span>
          </h1>
          <p
            className="hero-in mt-6 max-w-md text-xl leading-relaxed opacity-70"
            style={{ animationDelay: "240ms" }}
          >
            I'm Ruiz, a full-stack developer in Nairobi. I build fast, mobile-friendly websites for
            schools, bands and small businesses.
          </p>
          <div className="hero-in mt-8 flex flex-wrap gap-3" style={{ animationDelay: "360ms" }}>
            <Link
              href="/#contact"
              className="rounded-full bg-ink px-7 py-4 font-bold text-cream shadow-lg transition hover:-translate-y-1"
            >
              Start a project
            </Link>
            <Link
              href="/#projects"
              className="rounded-full border-2 border-ink/15 px-7 py-4 font-bold transition hover:-translate-y-1 hover:border-ink"
            >
              See my work
            </Link>
          </div>
          <div
            className="hero-in mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 opacity-60"
            style={{ animationDelay: "480ms" }}
          >
            <span className="text-sm">Built with</span>
            {built.map((b) => (
              <span key={b} className="mono-label">{b}</span>
            ))}
          </div>
        </div>

        <div className="hero-in relative mx-auto w-full max-w-md md:max-w-none" style={{ animationDelay: "200ms" }}>
          <div className="blob-photo absolute inset-0 translate-x-3 translate-y-3 bg-brand/25" />
          {hasPhoto ? (
            <img
              src="/images/ruiz.jpg"
              alt="Ruiz Gakio"
              className="blob-photo relative block aspect-[4/5] w-full object-cover object-top"
            />
          ) : (
            <div className="blob-photo dot-grid relative flex aspect-[4/5] w-full items-center justify-center bg-cream-dark">
              <span className="font-heading text-8xl italic text-brand">dr</span>
            </div>
          )}
        </div>
      </div>

      <div className="mt-16 grid grid-cols-3 rounded-3xl bg-ink px-2 py-8 text-center">
        {stats.map(([n, l], i) => (
          <div key={l} className={`px-2 ${i > 0 ? "border-l border-cream/15" : ""}`}>
            <p className="text-4xl font-bold text-brand sm:text-5xl">{n}</p>
            <p className="mono-label mt-2 text-cream/60">{l}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
