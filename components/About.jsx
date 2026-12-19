import fs from "fs";
import path from "path";
import Reveal from "@/components/Reveal";

const stack = ["MongoDB", "Express", "React", "Node.js", "Next.js", "Tailwind CSS", "Vite", "JWT"];

const facts = [
  ["Based in", "Nairobi, Kenya"],
  ["Role", "Full-stack developer · Freelance"],
  ["Focus", "MERN stack"],
  ["Certified", "MYC Tech · 2026"],
];

export default function About() {
  const hasPhoto = fs.existsSync(path.join(process.cwd(), "public/images/ruiz.jpg"));

  return (
    <section id="about" className="pt-20">
      <Reveal>
        <div className="relative ml-4">
          <div className="absolute -left-4 top-10 bottom-0 w-8 bg-brand" />
          {hasPhoto ? (
            <img
              src="/images/ruiz.jpg"
              alt="Ruiz"
              className="relative block aspect-[4/5] w-full object-cover"
            />
          ) : (
            <div className="dot-grid relative flex aspect-[4/5] w-full items-center justify-center bg-cream-dark">
              <span className="font-heading text-8xl italic text-brand">dr</span>
            </div>
          )}
        </div>
        <p className="mono-label mt-4 opacity-60">Ruiz · Nairobi</p>
      </Reveal>

      <Reveal>
        <p className="mono-label mt-14 text-brand">The person behind the code.</p>
        <h2 className="mt-3 font-heading text-6xl leading-none">
          Hello, I'm <span className="italic text-brand">Ruiz.</span>
        </h2>
        <p className="mt-6 text-xl leading-relaxed opacity-80">
          I'm a junior full-stack developer in Nairobi who builds fast, practical web apps for real
          people: schools, bands, marketplaces and small businesses.
        </p>
        <p className="mt-4 text-xl leading-relaxed opacity-80">
          I work independently as a freelancer, and I care about clean code, thoughtful design and
          things that work well on a phone.
        </p>
      </Reveal>

      <Reveal>
        <p className="mono-label mt-10 opacity-60">What I build with</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {stack.map((s) => (
            <span key={s} className="mono-label rounded-full border border-ink/20 px-4 py-2">
              {s}
            </span>
          ))}
        </div>

        <dl className="mt-10 border-t border-ink/15">
          {facts.map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-6 border-b border-ink/15 py-4">
              <dt className="mono-label opacity-60">{k}</dt>
              <dd className="text-right text-lg">{v}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
