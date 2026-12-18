import fs from "fs";
import path from "path";
import Link from "next/link";
import MetaTable from "@/components/MetaTable";

const blocks = ["bg-brand", "bg-sky", "bg-ink", "bg-cream-dark"];

export default function ProjectCard({ project: p, index }) {
  const imgFile = `${p.slug}.png`;
  const hasImage = fs.existsSync(path.join(process.cwd(), "public/images/projects", imgFile));

  return (
    <article className="py-10">
      <div className={`${blocks[index % blocks.length]} rounded-md p-5 sm:p-8`}>
        <div className="overflow-hidden rounded-xl bg-white shadow-xl">
          <div className="flex items-center gap-2 bg-[#f1f1f3] px-4 py-3">
            <i className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <i className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <i className="h-3 w-3 rounded-full bg-[#28c840]" />
            <span className="ml-3 truncate rounded-full bg-white px-4 py-1 text-sm opacity-70">
              {p.title} — Website
            </span>
          </div>
          {hasImage ? (
            <img src={`/images/projects/${imgFile}`} alt={p.title} className="block w-full" />
          ) : (
            <div className="dot-grid flex aspect-[4/3] items-center justify-center p-6 text-center">
              <span className="font-heading text-4xl italic text-brand">{p.title}</span>
            </div>
          )}
        </div>
      </div>

      <p className="outline-num mt-8 font-heading text-8xl leading-none">
        {String(index + 1).padStart(2, "0")}
      </p>
      <h3 className="mt-2 font-heading text-5xl leading-none">{p.title}</h3>
      <p className="mt-4 text-xl opacity-70">{p.summary || p.description}</p>

      <div className="mt-6">
        <MetaTable project={p} />
      </div>

      <Link href={`/projects/${p.slug}`} className="group mt-8 flex items-center gap-5">
        <span className="flex h-24 w-24 items-center justify-center rounded-full bg-brand text-3xl text-white transition group-hover:rotate-45">
          ↗
        </span>
        <span className="mono-label">View case study</span>
      </Link>
    </article>
  );
}
