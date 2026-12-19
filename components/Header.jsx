"use client";
import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#projects", label: "Work" },
  { href: "/#contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <Link href="/" className="font-heading text-3xl leading-none">
            Ruiz <span className="italic text-brand">Gakio</span>
          </Link>
          <button
            onClick={() => setOpen((o) => !o)}
            className="mono-label flex items-center gap-3"
            aria-label="Toggle menu"
          >
            {open ? "Close" : "Menu"}
            <span className="flex flex-col gap-[6px]">
              <span className={`h-[2px] w-8 bg-ink transition ${open ? "translate-y-[4px] rotate-45" : ""}`} />
              <span className={`h-[2px] w-8 bg-ink transition ${open ? "-translate-y-[4px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 top-[65px] z-30 bg-cream px-5 pt-10">
          <nav className="flex flex-col gap-4">
            {links.map((l, i) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="hero-in font-heading text-6xl uppercase hover:italic hover:text-brand"
                style={{ animationDelay: `${i * 90}ms` }}
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
