// FIG 0.1: an exploded isometric view of the stack, top to bottom. Every
// label names tools used in real projects (see data/projects.js).
const LAYERS = [
  { name: "Interface", tools: "React · Next.js · Tailwind CSS" },
  { name: "Services", tools: "FastAPI · Flask · Spring Boot" },
  { name: "Data", tools: "Postgres · MySQL · Prisma" },
  { name: "Machine", tools: "C · LLVM IR · x86" },
];

const CX = 200;  // centre x of every slab
const HW = 130;  // half-width of the top face
const HH = 62;   // half-height of the top face
const DEPTH = 14;
const GAP = 72;  // vertical distance between slabs
const TOP = 24;

const pts = (list) => list.map(([x, y]) => `${x},${y}`).join(" ");

const Slab = ({ y, index, layer }) => {
  const top = [[CX, y], [CX + HW, y + HH], [CX, y + 2 * HH], [CX - HW, y + HH]];
  const left = [[CX - HW, y + HH], [CX, y + 2 * HH], [CX, y + 2 * HH + DEPTH], [CX - HW, y + HH + DEPTH]];
  const right = [[CX, y + 2 * HH], [CX + HW, y + HH], [CX + HW, y + HH + DEPTH], [CX, y + 2 * HH + DEPTH]];
  const labelY = y + HH;
  const accent = index === 0;

  return (
    <g className="cs-stack__layer" style={{ "--i": index }}>
      <polygon points={pts(left)} className="cs-stack__side" />
      <polygon points={pts(right)} className="cs-stack__side cs-stack__side--dark" />
      <polygon points={pts(top)} className={accent ? "cs-stack__top cs-stack__top--accent" : "cs-stack__top"} />
      {accent && <polygon points={pts(top)} fill="url(#cs-hatch)" />}
      <line x1={CX + HW} y1={labelY} x2={CX + HW + 26} y2={labelY} className="cs-stack__leader" />
      <circle cx={CX + HW} cy={labelY} r="2.5" className="cs-stack__dot" />
      <text x={CX + HW + 32} y={labelY - 3} className="cs-stack__name">
        {String(index + 1).padStart(2, "0")} {layer.name.toUpperCase()}
      </text>
      <text x={CX + HW + 32} y={labelY + 11} className="cs-stack__tools">{layer.tools}</text>
    </g>
  );
};

export const StackFigure = () => {
  const bottom = TOP + (LAYERS.length - 1) * GAP + 2 * HH + DEPTH;
  return (
    <svg className="cs-stack" viewBox={`0 0 560 ${bottom + 16}`} role="img"
      aria-label="Exploded diagram of the stack: interface, services, data, and machine layers.">
      <defs>
        <pattern id="cs-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="6" className="cs-stack__hatch" />
        </pattern>
      </defs>

      {/* dimension line */}
      <g className="cs-stack__dim">
        <line x1="34" y1={TOP + HH} x2="34" y2={bottom - HH} />
        <line x1="28" y1={TOP + HH} x2="40" y2={TOP + HH} />
        <line x1="28" y1={bottom - HH} x2="40" y2={bottom - HH} />
        <text x="24" y={(TOP + bottom) / 2} transform={`rotate(-90 24 ${(TOP + bottom) / 2})`} textAnchor="middle">
          HIGH LEVEL → LOW LEVEL
        </text>
      </g>

      {/* draw bottom slab first so upper ones sit on top */}
      {[...LAYERS].reverse().map((layer, r) => {
        const index = LAYERS.length - 1 - r;
        return <Slab key={layer.name} y={TOP + index * GAP} index={index} layer={layer} />;
      })}
    </svg>
  );
};
