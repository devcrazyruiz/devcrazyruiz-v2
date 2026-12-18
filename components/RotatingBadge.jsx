export default function RotatingBadge({ text = "Selected work · Case studies · " }) {
  return (
    <div className="relative h-36 w-36 shrink-0">
      <svg viewBox="0 0 200 200" className="spin-slow h-full w-full">
        <defs>
          <path id="badge-circle" d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0" />
        </defs>
        <text className="mono-label" style={{ fontSize: 15, letterSpacing: "0.22em" }} fill="currentColor">
          <textPath href="#badge-circle">{text.toUpperCase()}</textPath>
        </text>
      </svg>
      <svg viewBox="0 0 24 24" className="absolute inset-0 m-auto h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 4v16M5 13l7 7 7-7" />
      </svg>
    </div>
  );
}
