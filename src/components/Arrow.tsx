// Thin line arrow — replaces ↗ ↑ ← → which iOS renders as emoji.
const paths = {
  ne: "M7 17 17 7M9 7h8v8",
  up: "M12 19V5M6 11l6-6 6 6",
  left: "M19 12H5M11 6l-6 6 6 6",
  right: "M5 12h14M13 6l6 6-6 6",
};

export default function Arrow({ dir = "ne" }: { dir?: keyof typeof paths }) {
  return (
    <svg className="arrow" viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[dir]} />
    </svg>
  );
}
