/*
 * Afternoon sun through a tree onto the hero.
 *
 * A warm patch of light falls from the top left (the same side the hero photo is
 * lit from). Between the sun and the field hang a few branches of leaves cut from
 * the Pasva leaf mark; their shadows break the light up and sway in a slow breeze.
 * Branches nearer the ground cast sharper shadows, higher ones softer, so three
 * layers carry three blurs and three breezes. Everything is drawn once on the
 * server; only whole layers move, so the motion runs on the compositor.
 */

const LEAF = "M6 58C6 30 22 10 58 6c-2 30-20 50-52 52Z";
const W = 1600;
const H = 1000;
// Where the branches come from, just outside the frame: one tree above the top
// left, a second above the top right, a low bough from the left edge.
const LEFT = { x: -140, y: -90 };
const RIGHT = { x: 1760, y: -110 };
const LOW = { x: -160, y: 1060 };

type Point = { x: number; y: number };
type Branch = { from: Point; end: [number, number]; bend: number; size: number; seed: number };

const layers: { className: string; blur: number; branches: Branch[] }[] = [
  {
    className: "leaf-light-far",
    blur: 14,
    branches: [
      { from: LEFT, end: [1380, 380], bend: -0.18, size: 120, seed: 11 },
      { from: LEFT, end: [860, 700], bend: 0.22, size: 110, seed: 12 },
      { from: LEFT, end: [1520, 110], bend: 0.1, size: 125, seed: 13 },
      { from: RIGHT, end: [620, 560], bend: -0.16, size: 120, seed: 14 },
      { from: RIGHT, end: [1240, 980], bend: 0.12, size: 115, seed: 15 },
    ],
  },
  {
    className: "leaf-light-mid",
    blur: 7,
    branches: [
      { from: LEFT, end: [1120, 170], bend: -0.12, size: 95, seed: 21 },
      { from: LEFT, end: [420, 780], bend: 0.16, size: 90, seed: 22 },
      { from: LEFT, end: [980, 520], bend: -0.08, size: 92, seed: 23 },
      { from: RIGHT, end: [1080, 820], bend: 0.18, size: 95, seed: 24 },
      { from: LOW, end: [900, 880], bend: -0.12, size: 90, seed: 25 },
    ],
  },
  {
    className: "leaf-light-near",
    blur: 3,
    branches: [
      { from: LEFT, end: [760, 300], bend: -0.2, size: 78, seed: 31 },
      { from: LEFT, end: [560, 560], bend: 0.14, size: 72, seed: 32 },
      { from: LEFT, end: [330, 400], bend: 0.24, size: 66, seed: 33 },
      { from: RIGHT, end: [1320, 420], bend: -0.2, size: 76, seed: 34 },
      { from: LOW, end: [520, 820], bend: 0.16, size: 70, seed: 35 },
    ],
  },
];

function rng(seed: number) {
  let a = seed * 2654435761;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function branchShapes(b: Branch) {
  const rand = rng(b.seed);
  const ORIGIN = b.from;
  const [ex, ey] = b.end;
  const dx = ex - ORIGIN.x;
  const dy = ey - ORIGIN.y;
  // Control point pushed off the straight line, so the twig arcs.
  const cx = ORIGIN.x + dx / 2 - dy * b.bend;
  const cy = ORIGIN.y + dy / 2 + dx * b.bend;
  const at = (t: number) => ({
    x: (1 - t) ** 2 * ORIGIN.x + 2 * (1 - t) * t * cx + t * t * ex,
    y: (1 - t) ** 2 * ORIGIN.y + 2 * (1 - t) * t * cy + t * t * ey,
    a: Math.atan2(2 * (1 - t) * (cy - ORIGIN.y) + 2 * t * (ey - cy), 2 * (1 - t) * (cx - ORIGIN.x) + 2 * t * (ex - cx)),
  });

  const twig = `M${ORIGIN.x} ${ORIGIN.y}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${ex} ${ey}`;
  const leaves: string[] = [];
  let side = rand() > 0.5 ? 1 : -1;
  for (let t = 0.3; t < 1.02; t += 0.05 + rand() * 0.035) {
    const p = at(Math.min(t, 1));
    const spread = (38 + rand() * 30) * (Math.PI / 180);
    const angle = p.a + side * spread;
    // Leaves grow a little toward the tip, then the last few shrink.
    const grow = t > 0.85 ? 0.75 + rand() * 0.15 : 0.85 + rand() * 0.3;
    const s = (b.size * grow) / 64;
    // The mark's own axis runs base (6,58) to tip (58,6): -45°.
    const deg = (angle * 180) / Math.PI + 45;
    leaves.push(
      `<path d="${LEAF}" transform="translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${deg.toFixed(1)}) scale(${s.toFixed(3)}) translate(-6 -58)"/>`,
    );
    side = -side;
  }
  return { twig, leaves: leaves.join("") };
}

/*
 * The blur is part of the drawing (an SVG filter), not a CSS filter on the moving
 * layer: the phone blurs each layer once and then only has to slide the picture.
 */
function Canopy({ id, className = "" }: { id: string; className?: string }) {
  return (
    <div className={`leaf-light-shade absolute inset-0 ${className}`}>
      {layers.map((layer) => (
        <svg
          key={layer.className}
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="xMinYMin meet"
          // Fixed proportions with a minimum width, so phones see leaves at the
          // same size as desktops instead of one giant leaf behind the photo.
          className={`${layer.className} absolute left-0 top-0 aspect-[8/5] h-auto w-full min-w-[60rem]`}
        >
          <filter id={`${id}-${layer.className}`} x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
            <feGaussianBlur stdDeviation={layer.blur} />
          </filter>
          <g filter={`url(#${id}-${layer.className})`}>
          {layer.branches.map((b) => {
            const { twig, leaves } = branchShapes(b);
            return (
              <g key={b.seed}>
                <path d={twig} fill="none" stroke="currentColor" strokeWidth={b.size / 14} strokeLinecap="round" />
                <g fill="currentColor" dangerouslySetInnerHTML={{ __html: leaves }} />
              </g>
            );
          })}
          </g>
        </svg>
      ))}
    </div>
  );
}

export function LeafLight() {
  return (
    <div aria-hidden="true" className="leaf-light pointer-events-none absolute inset-0 overflow-hidden">
      <div className="leaf-light-sun absolute inset-0" />
      <Canopy id="shade" />
      {/* Phones: a second, mirrored canopy lower down, so shade covers the whole tall hero. */}
      <Canopy id="echo" className="leaf-light-echo" />
    </div>
  );
}
