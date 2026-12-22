/** Original illustration: Surabaya at night, with Tugu Pahlawan and the Suramadu bridge. */

// Seeded so the static build and the browser draw the same picture.
function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

const rand = seeded(1945);
const r1 = (n: number) => Math.round(n * 10) / 10;

const stars = Array.from({ length: 170 }, () => ({
  x: r1(rand() * 1440),
  y: r1(rand() * 420),
  r: r1(0.5 + rand() * 1.1),
}));

const HORIZON = 590;

// x, width, height
const towers: [number, number, number][] = [
  [0, 70, 170], [78, 46, 250], [132, 84, 130], [226, 56, 215], [292, 40, 150], [342, 74, 105],
  [426, 50, 180], [486, 92, 92], [828, 70, 120], [906, 48, 205], [962, 82, 95],
  [1294, 54, 190], [1356, 84, 140],
];

const windows = towers.flatMap(([x, w, h]) => {
  const out: { x: number; y: number; o: number }[] = [];
  for (let wx = x + 9; wx < x + w - 9; wx += 11) {
    for (let wy = HORIZON - h + 14; wy < HORIZON - 12; wy += 15) {
      if (rand() < 0.3) out.push({ x: wx, y: wy, o: r1(0.45 + rand() * 0.55) });
    }
  }
  return out;
});

function wave(y: number, amp: number, len: number, shift: number) {
  let d = `M${-len + shift} ${y}`;
  for (let x = -len + shift; x < 1440 + len; x += len) {
    d += ` q${len / 4} ${-amp} ${len / 2} 0 t${len / 2} 0`;
  }
  return `${d} V900 H-400 Z`;
}

function Pylon({ x }: { x: number }) {
  const top = 318;
  const deck = 540;
  return (
    <g>
      <g stroke="#ededed" strokeOpacity="0.38" strokeWidth="1">
        {Array.from({ length: 8 }, (_, i) => {
          const from = top + 14 + i * 16;
          const reach = 150 - i * 17;
          return <path key={i} d={`M${x - reach} ${deck} L${x} ${from} L${x + reach} ${deck}`} fill="none" />;
        })}
      </g>
      <path d={`M${x - 16} ${HORIZON + 24} L${x - 4} ${top} h8 L${x + 16} ${HORIZON + 24} h-7 L${x} 392 L${x - 9} ${HORIZON + 24} Z`} fill="#101010" stroke="#d4d4d4" strokeOpacity="0.75" />
      <circle cx={x} cy={top - 8} r="3" fill="#d4d4d4" />
    </g>
  );
}

export default function SurabayaNight({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 100 1440 540"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Illustration of Surabaya at night with the Tugu Pahlawan monument and the Suramadu bridge"
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0f0f0f" />
          <stop offset="0.45" stopColor="#0e1230" />
          <stop offset="0.68" stopColor="#26357a" />
        </linearGradient>
        <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0f0f0f" stopOpacity="0" />
          <stop offset="0.85" stopColor="#0f0f0f" />
          <stop offset="1" stopColor="#0f0f0f" />
        </linearGradient>
        <linearGradient id="fade-top" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0f0f0f" />
          <stop offset="1" stopColor="#0f0f0f" stopOpacity="0" />
        </linearGradient>
        <pattern id="grain" width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="2" r="0.8" fill="#a8a8a8" />
          <circle cx="5" cy="5.5" r="0.6" fill="#ededed" />
        </pattern>
      </defs>

      <rect width="1440" height="900" fill="#0f0f0f" />
      <g transform="translate(0 -130)">
      <rect width="1440" height="900" fill="url(#sky)" />

      {stars.map((s, i) => (
        <circle
          key={i}
          cx={s.x}
          cy={s.y}
          r={s.r}
          fill="#ededed"
          opacity="0.75"
          className={i % 9 === 0 ? "twinkle" : undefined}
          style={i % 9 === 0 ? { animationDelay: `${(i % 27) / 9}s` } : undefined}
        />
      ))}

      <circle cx="1010" cy="430" r="96" fill="#e8e8e8" />

      {/* stippled clouds */}
      <g fill="url(#grain)" opacity="0.5">
        <path d="M-40 380 q90 -70 190 -28 q60 -54 150 -10 q90 -16 140 38 Z" />
        <path d="M1060 330 q70 -60 160 -30 q80 -62 170 -4 q60 0 90 34 Z" />
        <path d="M520 250 q80 -40 150 -14 q70 -36 150 14 Z" />
      </g>

      {/* city */}
      {towers.map(([x, w, h], i) => (
        <g key={x}>
          <rect x={x} y={HORIZON - h} width={w} height={h + 30} fill={i % 2 ? "#141414" : "#1c1c1c"} />
          <path d={`M${x} ${HORIZON - h} h${w}`} stroke="#a8a8a8" strokeOpacity="0.55" />
          {i % 3 === 1 && (
            <path d={`M${x + w / 2} ${HORIZON - h} v-28`} stroke="#d4d4d4" strokeOpacity="0.7" />
          )}
        </g>
      ))}
      {windows.map((w, i) => (
        <rect key={i} x={w.x} y={w.y} width="4" height="6" fill={i % 3 === 0 ? "#7d9bff" : "#d4d4d4"} opacity={w.o} />
      ))}

      {/* Tugu Pahlawan */}
      <g>
        <path d="M697 590 L712 296 L720 270 L728 296 L743 590 Z" fill="#ededed" />
        <path d="M720 270 L728 296 L743 590 H720 Z" fill="#bdbdbd" />
        <g stroke="#161616" strokeOpacity="0.35">
          <path d="M710 590 L717 300" />
          <path d="M730 590 L723 300" />
          <path d="M720 590 V290" />
        </g>
        <path d="M672 590 v-22 h96 v22 Z M650 612 v-22 h140 v22 Z" fill="#1c1c1c" stroke="#d4d4d4" strokeOpacity="0.8" />
      </g>

      {/* Suramadu */}
      <Pylon x={1085} />
      <Pylon x={1235} />
      <path d="M-10 560 Q720 532 1450 540" stroke="#101010" strokeWidth="9" fill="none" />
      <path d="M-10 555 Q720 527 1450 535" stroke="#ededed" strokeOpacity="0.55" fill="none" />
      <path className="traffic" d="M-10 552 Q720 524 1450 532" stroke="#7d9bff" strokeWidth="3" strokeDasharray="3 9 3 135" fill="none" />
      {Array.from({ length: 16 }, (_, i) => (
        <path key={i} d={`M${30 + i * 92} 556 v44`} stroke="#101010" strokeWidth="5" />
      ))}

      {/* water */}
      <path d={wave(604, 12, 240, 0)} fill="#2a2a2a" />
      <path d={wave(604, 12, 240, 0)} fill="url(#grain)" opacity="0.45" />
      <g stroke="#e8e8e8" strokeWidth="3" strokeLinecap="round" opacity="0.7">
        <path d="M958 624 h104 M976 640 h68 M992 656 h36" />
      </g>
      <path d={wave(668, 16, 320, 90)} fill="#202020" />
      <path d={wave(668, 16, 320, 90)} fill="url(#grain)" opacity="0.28" />
      <path d={wave(750, 18, 400, 210)} fill="#161616" />
      <path d={wave(750, 18, 400, 210)} fill="url(#grain)" opacity="0.14" />

      <rect y="700" width="1440" height="210" fill="url(#fade)" />
      </g>
      <rect y="100" width="1440" height="170" fill="url(#fade-top)" />
    </svg>
  );
}
