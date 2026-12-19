const swatches = ["#f26b21", "#9a3a0c", "#1b1b1f", "#7cc4e8", "#f3ead8"];

function Icon({ children, active }) {
  return (
    <span
      className={`flex h-10 w-10 items-center justify-center rounded-xl ${
        active ? "bg-brand text-white" : "text-ink/70"
      }`}
    >
      {children}
    </span>
  );
}

export default function HeroEditor() {
  return (
    <div className="overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-ink/10 px-4 py-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink font-heading text-lg italic text-brand">
          dr
        </span>
        <div className="flex items-center gap-1">
          <Icon active>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M4 2l16 9-7 2-3 7z" /></svg>
          </Icon>
          <Icon><span className="font-mono text-lg">{"</>"}</span></Icon>
          <Icon><span className="font-mono text-lg">T</span></Icon>
          <Icon>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9" /></svg>
          </Icon>
        </div>
      </div>

      <div className="dot-grid relative px-5 pb-8 pt-5">
        <p className="mono-label opacity-60">Hero — mobile</p>

        <h1 className="relative mt-5 font-heading text-[4.2rem] uppercase leading-[0.9] tracking-tight sm:text-8xl">
          <span className="hero-in block">Building</span>
          <span className="hero-in relative my-8 block w-fit" style={{ animationDelay: "150ms" }}>
            <span className="pulse-box relative inline-block border border-brand px-2 normal-case italic text-brand">
              digital
              <i className="absolute -left-[5px] -top-[5px] h-[9px] w-[9px] border border-brand bg-white" />
              <i className="absolute -right-[5px] -top-[5px] h-[9px] w-[9px] border border-brand bg-white" />
              <i className="absolute -bottom-[5px] -left-[5px] h-[9px] w-[9px] border border-brand bg-white" />
              <i className="absolute -bottom-[5px] -right-[5px] h-[9px] w-[9px] border border-brand bg-white" />
              <span className="mono-label absolute -bottom-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-brand px-2 py-1 not-italic text-white">
                137 × 53
              </span>
            </span>
          </span>
          <span className="hero-in block" style={{ animationDelay: "300ms" }}>Products</span>
        </h1>

        <div className="float-cursor absolute right-4 top-[18.5rem] z-10 w-48 rounded-2xl border border-ink/10 bg-white p-4 shadow-lg sm:right-12">
          <p className="mono-label opacity-60">Fill</p>
          <div className="mt-3 flex gap-2">
            {swatches.map((c, i) => (
              <span
                key={c}
                className={`h-7 w-7 rounded-lg border border-ink/10 ${i === 0 ? "ring-2 ring-ink ring-offset-2" : ""}`}
                style={{ background: c }}
              />
            ))}
          </div>
          <p className="mono-label mt-3 opacity-60">#F26B21</p>
          <span className="mono-label absolute -bottom-3 right-4 rounded-full bg-brand-deep px-3 py-1 text-white">
            Ruiz
          </span>
        </div>

        <p className="mono-label mt-48 text-brand">Ruiz · Full-stack developer</p>
        <p className="mt-3 text-2xl leading-snug">
          I turn ideas into fast, practical web apps through clean code, thoughtful design and the MERN stack.
        </p>
        <p className="mono-label mt-5 opacity-60">Available for freelance work &amp; collaborations</p>
      </div>
    </div>
  );
}
