export default function MiniChart() {
  const points = [
    { x: 0, y: 80 },
    { x: 30, y: 75 },
    { x: 60, y: 60 },
    { x: 90, y: 20 },
    { x: 110, y: 10 },
    { x: 130, y: 30 },
    { x: 160, y: 25 },
    { x: 200, y: 28 },
    { x: 240, y: 26 },
    { x: 280, y: 27 },
  ];

  const toPath = (pts: { x: number; y: number }[]) =>
    pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");

  return (
    <svg
      width="100%"
      height="70"
      viewBox="0 0 280 90"
      preserveAspectRatio="none"
      style={{ display: "block" }}
    >
      <path
        d={toPath(points)}
        fill="none"
        stroke="#1a1a1a"
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}
