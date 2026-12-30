/** Sizes of the drawn ring: outer and inner radius, height, number of holes and radius of the hole circle. */
const shapes = {
  Casing: { outer: 75, inner: 49, height: 31, holes: 12, circle: 62, top: 40, collar: { radius: 56, height: 5 } },
  Coupling: { outer: 72, inner: 28, height: 16, holes: 10, circle: 59, top: 52, collar: { radius: 44, height: 17 } },
  Flange: { outer: 78, inner: 43, height: 16, holes: 14, circle: 62, top: 52 },
  "Gear blank": { outer: 75, inner: 45, height: 21, holes: 0, circle: 65, top: 52 },
} as const;

export type WorkpieceName = keyof typeof shapes;

/** Height of a circle seen from the front and above. */
const TILT = 0.355;
const round = (n: number) => Math.round(n * 100) / 100;

function Ring({ outer, inner, y, height }: { outer: number; inner: number; y: number; height: number }) {
  const bore = inner * TILT;
  return (
    <>
      <path d={`M${-outer} ${y}v${height}a${outer} ${outer * TILT} 0 0 0 ${2 * outer} 0v${-height}`} fill="#cad6df" />
      <ellipse cy={y} rx={outer} ry={outer * TILT} fill="#fdfefe" />
      <ellipse cy={y} rx={inner} ry={bore} fill="#98adbd" />
      <path
        d={`M${-inner * 0.91} ${y + bore * 0.4}Q0 ${y - bore} ${inner * 0.91} ${y + bore * 0.4}`}
        strokeWidth=".8"
        fill="none"
      />
      <ellipse cy={y} rx={inner + 4} ry={bore + 1.5} fill="none" />
    </>
  );
}

function Teeth({ height }: { height: number }) {
  const points = Array.from({ length: 36 }, (_, tooth) =>
    [
      [0, 74],
      [0.16, 81],
      [0.65, 81],
      [0.79, 74],
    ].map(([step, radius]) => {
      const angle = ((tooth + step) * Math.PI) / 18;
      return [round(radius * Math.cos(angle)), round(TILT * radius * Math.sin(angle))];
    }),
  ).flat();
  const outline = points.join(" ");
  return (
    <>
      <polygon points={outline} transform={`translate(0 ${height})`} fill="#b4c8d5" />
      <polygon points={outline} fill="#fff" />
      <path
        d={points
          .filter(([, y]) => y > 0)
          .map(([x, y]) => `M${x} ${y}v${height}`)
          .join("")}
      />
    </>
  );
}

/** Drawing of a typical turned part, seen from above. */
export function WorkpieceDrawing({ name, className }: { name: WorkpieceName; className?: string }) {
  const shape = shapes[name];
  const { outer, inner, height, holes, circle, top } = shape;
  return (
    <svg aria-hidden="true" viewBox="0 0 240 120" className={className}>
      <g transform={`translate(120 ${top})`} strokeWidth="1.3" stroke="#2d495d">
        <ellipse cy={height + 8} rx={outer + 4} ry={outer * 0.34} fill="#dae3e9" stroke="none" />
        {name === "Gear blank" ? (
          <>
            <Teeth height={height} />
            <Ring outer={68} inner={inner} y={0} height={0} />
          </>
        ) : (
          <Ring outer={outer} inner={inner} y={0} height={height} />
        )}
        {Array.from({ length: holes }, (_, i) => (
          <ellipse
            key={i}
            cx={round(circle * Math.cos((2 * i * Math.PI) / holes))}
            cy={round(TILT * circle * Math.sin((2 * i * Math.PI) / holes))}
            rx="3.5"
            ry="1.8"
            fill="#586f82"
          />
        ))}
        {"collar" in shape && (
          <Ring outer={shape.collar.radius} inner={inner} y={-shape.collar.height} height={shape.collar.height} />
        )}
        <path d="M-98 0H98M0-41V42" stroke="#d85527" strokeWidth="1" strokeDasharray="8 3 2 3" />
      </g>
    </svg>
  );
}
