export default function MetaTable({ project: p }) {
  const rows = [
    ["Category", p.category || (p.tags || []).join(" · ")],
    ["Role", p.role || "Full-stack Developer"],
    ["Stack", (p.stack || []).join(" · ")],
    ["Year", p.year],
    ["Status", p.status],
  ].filter(([, v]) => v);

  return (
    <dl className="border-t border-ink/15">
      {rows.map(([k, v]) => (
        <div key={k} className="flex items-baseline justify-between gap-6 border-b border-ink/15 py-4">
          <dt className="mono-label opacity-60">{k}</dt>
          <dd className="text-right text-lg">{v}</dd>
        </div>
      ))}
    </dl>
  );
}
