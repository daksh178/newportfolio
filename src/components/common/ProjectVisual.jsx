import { memo } from "react";
import { cn } from "../../utils/cn.js";

/**
 * Abstract, code-rendered interface studies.
 *
 * These are NOT screenshots of real products — they are deterministic SVG
 * compositions used as clearly-labelled placeholders. Replace with real
 * captures by passing an `image` prop path once assets are available.
 */

const ACCENTS = {
  terracotta: "#C47752",
  sand: "#B39A72",
  olive: "#7D8A63",
  charcoal: "#9A9C90",
};

const INK = "var(--dn-ink)";
const MUTED = "var(--dn-muted)";
const LINE = "var(--dn-line)";
const ALT = "var(--dn-bg-alt)";
const SURFACE = "var(--dn-surface)";
const DARK = "#1E1F1B";

function seeded(key) {
  let h = 2166136261;
  for (let i = 0; i < key.length; i += 1) {
    h ^= key.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h += 0x6d2b79f5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ---------- primitives ---------- */

const Bar = ({ x, y, w, h = 8, fill = MUTED, opacity = 0.7, rx = 2 }) => (
  <rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} opacity={opacity} />
);

const Pill = ({ x, y, w, h = 18, fill = LINE, opacity = 0.8 }) => (
  <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={fill} opacity={opacity} />
);

const Card = ({ x, y, w, h, fill = ALT, opacity = 1, rx = 4 }) => (
  <rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} opacity={opacity} />
);

const Row = ({ y, x = 16, w = 300, accent = false, fill = MUTED }) => (
  <g>
    <circle cx={x + 5} cy={y + 4} r={3.5} fill={accent ? ACCENTS.terracotta : fill} opacity={accent ? 1 : 0.45} />
    <Bar x={x + 18} y={y} w={w} h={8} fill={accent ? ACCENTS.terracotta : fill} opacity={accent ? 0.9 : 0.4} />
  </g>
);

const Chart = ({ x, y, w, h, accent, points }) => {
  const step = w / (points - 1);
  const line = points
    .map((p, i) => `${(x + i * step).toFixed(1)},${(y + h - p * h).toFixed(1)}`)
    .join(" ");
  const area = `${x},${y + h} ${line} ${x + w},${y + h}`;
  return (
    <g>
      {[0, 1, 2, 3].map((i) => (
        <line
          key={i}
          x1={x}
          x2={x + w}
          y1={y + (h / 3) * i}
          y2={y + (h / 3) * i}
          stroke={LINE}
          strokeWidth="1"
          opacity="0.7"
        />
      ))}
      <polygon points={area} fill={accent} opacity="0.12" />
      <polyline points={line} fill="none" stroke={accent} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" />
      {points.map((p, i) => (
        <circle key={i} cx={x + i * step} cy={y + h - p * h} r={i % 4 === 0 ? 4 : 2.5} fill={accent} opacity={i % 4 === 0 ? 1 : 0.5} />
      ))}
    </g>
  );
};

const Candle = ({ x, y, w, h, accent }) => {
  const bars = [0.4, 0.62, 0.35, 0.8, 0.5, 0.7, 0.3, 0.55, 0.75, 0.42, 0.66, 0.38];
  const bw = w / (bars.length * 1.9);
  return (
    <g>
      {bars.map((v, i) => {
        const cx = x + i * bw * 1.9 + bw / 2;
        const up = i % 3 === 0;
        const bh = Math.max(8, v * h);
        return (
          <g key={i}>
            <line x1={cx} x2={cx} y1={y} y2={y + h} stroke={LINE} strokeWidth="1" opacity="0.35" />
            <rect
              x={cx - bw / 2}
              y={y + h - bh - (up ? 10 : 0)}
              width={bw}
              height={bh}
              rx="1"
              fill={up ? accent : MUTED}
              opacity={up ? 0.85 : 0.3}
            />
          </g>
        );
      })}
    </g>
  );
};

/* ---------- layouts ---------- */

const Layouts = {
  market: (a, r) => (
    <g>
      <rect x="0" y="0" width="150" height="476" fill={ALT} opacity="0.6" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <Row key={i} y={28 + i * 34} x={16} w={i === 0 ? 96 : 76} accent={i === 0} />
      ))}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <Card x={174 + i * 174} y={24} w={158} h={78} fill={ALT} opacity="0.55" />
          <Bar x={190 + i * 174} y={40} w={60} h={7} fill={MUTED} opacity="0.55" />
          <Bar x={190 + i * 174} y={60} w={i === 1 ? 88 : 64} h={16} fill={i === 1 ? a : INK} opacity={i === 1 ? 0.9 : 0.7} />
          <Bar x={190 + i * 174} y={84} w={38} h={6} fill={i === 1 ? a : MUTED} opacity="0.7" />
        </g>
      ))}
      <Candle x={174} y={126} w={494} h={168} accent={a} />
      <Chart x={174} y={316} w={494} h={132} accent={a} points={[0.2, 0.45, 0.3, 0.62, 0.4, 0.75, 0.55, 0.9, 0.66, 0.8]} />
      <rect x="690" y="0" width="130" height="476" fill={ALT} opacity="0.5" />
      <Bar x="706" y={26} w={90} h={8} fill={INK} opacity="0.5" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <g key={i}>
          <Bar x={706} y={54 + i * 26} w={74} h={7} fill={i % 3 === 0 ? a : MUTED} opacity={i % 3 === 0 ? 0.8 : 0.35} />
          <Bar x={706} y={66 + i * 26} w={46} h={5} fill={MUTED} opacity="0.3" />
        </g>
      ))}
    </g>
  ),

  steps: (a) => (
    <g>
      <Bar x={40} y={30} w={220} h={12} fill={INK} opacity="0.75" />
      <Bar x={40} y={56} w={140} h={8} fill={MUTED} opacity="0.5" />
      <line x1="54" x2="54" y1="100" y2="430" stroke={LINE} strokeWidth="2" />
      {[0, 1, 2, 3].map((i) => {
        const active = i === 2;
        const y = 96 + i * 108;
        return (
          <g key={i}>
            <circle cx="54" cy={y + 12} r={active ? 12 : 9} fill={active ? a : SURFACE} stroke={active ? a : LINE} strokeWidth="2" />
            <Bar x={86} y={y} w={active ? 250 : 190} h={9} fill={active ? a : INK} opacity={active ? 0.85 : 0.5} />
            <Bar x={86} y={y + 22} w={active ? 210 : 140} h={7} fill={MUTED} opacity="0.4" />
            <Bar x={86} y={y + 38} w={active ? 170 : 110} h={7} fill={MUTED} opacity="0.3" />
          </g>
        );
      })}
      <Card x={420} y={70} w={360} h={360} fill={ALT} opacity="0.5" />
      <Bar x={446} y={98} w={180} h={10} fill={INK} opacity="0.6" />
      <Chart x={446} y={130} w={308} h={130} accent={a} points={[0.3, 0.5, 0.35, 0.7, 0.45, 0.85, 0.6, 0.78]} />
      {[0, 1, 2, 3].map((i) => (
        <Bar key={i} x={446} y={286 + i * 24} w={260 - i * 34} h={7} fill={MUTED} opacity="0.4" />
      ))}
      <rect x={446} y={384} w={140} height="40" rx="3" fill={a} opacity="0.9" />
      <Bar x={474} y={399} w={84} h={10} fill="#FFFFFF" opacity="0.9" />
    </g>
  ),

  list: (a) => (
    <g>
      <rect x="0" y="0" width="820" height="42" fill={ALT} opacity="0.7" />
      {[16, 200, 380, 560, 700].map((x, i) => (
        <Bar key={i} x={x} y={16} w={i === 0 ? 90 : 70} h={9} fill={INK} opacity="0.45" />
      ))}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => {
        const y = 62 + i * 41;
        const active = i === 3;
        return (
          <g key={i}>
            {active && <rect x="0" y={y - 10} width="820" height="38" fill={a} opacity="0.08" />}
            {active && <rect x="0" y={y - 10} width="3" height="38" fill={a} />}
            <line x1="0" x2="820" y1={y + 26} y2={y + 26} stroke={LINE} strokeWidth="1" opacity="0.7" />
            <circle cx="26" cy={y + 6} r="4" fill={active ? a : MUTED} opacity={active ? 1 : 0.4} />
            <Bar x={46} y={y} w={active ? 130 : 104} h={9} fill={active ? a : INK} opacity={active ? 0.8 : 0.45} />
            <Bar x={200} y={y + 1} w={88} h={8} fill={MUTED} opacity="0.35" />
            <Bar x={380} y={y + 1} w={64} h={8} fill={MUTED} opacity="0.3" />
            <Pill x={560} y={y - 3} w={62} h={16} fill={i % 4 === 0 ? a : LINE} opacity={i % 4 === 0 ? 0.35 : 0.6} />
            <Bar x={706} y={y + 1} w={54} h={8} fill={MUTED} opacity="0.35" />
          </g>
        );
      })}
    </g>
  ),

  split: (a) => (
    <g>
      <Bar x={44} y={44} w={330} h={22} fill={INK} opacity="0.8" />
      <Bar x={44} y={78} w={280} h={22} fill={INK} opacity="0.8" />
      <Bar x={44} y={112} w={240} h={22} fill={a} opacity="0.85" />
      {[0, 1, 2, 3, 4].map((i) => (
        <Bar key={i} x={44} y={162 + i * 22} w={300 - i * 26} h={7} fill={MUTED} opacity="0.4" />
      ))}
      <rect x={44} y={292} w={130} h={38} rx="3" fill={a} opacity="0.9" />
      <Bar x={72} y={306} w={74} h={9} fill="#fff" opacity="0.9" />
      <rect x={190} y={292} w={112} h={38} rx="3" fill={ALT} opacity="0.9" />
      <Bar x={214} y={306} w={64} h={9} fill={INK} opacity="0.6" />
      <rect x="430" y="0" width="390" height="476" fill={ALT} opacity="0.45" />
      {[0, 1].map((row) =>
        [0, 1].map((col) => (
          <g key={`${row}-${col}`}>
            <rect
              x={456 + col * 178}
              y={32 + row * 208}
              width="158"
              height="168"
              rx="4"
              fill={SURFACE}
              stroke={LINE}
              strokeWidth="1"
            />
            <rect x={456 + col * 178} y={32 + row * 208} width="158" height="72" rx="4" fill={row === col ? a : MUTED} opacity={row === col ? 0.75 : 0.18} />
            <Bar x={472 + col * 178} y={128 + row * 208} w={112} h={8} fill={INK} opacity="0.5" />
            <Bar x={472 + col * 178} y={148 + row * 208} w={84} h={6} fill={MUTED} opacity="0.35" />
            <Pill x={472 + col * 178} y={172 + row * 208} w={52} h={14} fill={LINE} opacity="0.7" />
          </g>
        ))
      )}
    </g>
  ),

  hero: (a) => (
    <g>
      <rect x="0" y="0" width="820" height="38" fill={ALT} opacity="0.6" />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={22 + i * 18} cy={19} r={4} fill={LINE} />
      ))}
      <Pill x={430} y={11} w={140} h={16} fill={a} opacity="0.35" />
      <Bar x={100} y={70} w={330} h={30} fill={INK} opacity="0.85" />
      <Bar x={100} y={112} w={420} h={30} fill={INK} opacity="0.85" />
      <Bar x={100} y={154} w={250} h={30} fill={a} opacity="0.9" />
      <Bar x={100} y={214} w={380} h={8} fill={MUTED} opacity="0.4" />
      <Bar x={100} y={232} w={300} h={8} fill={MUTED} opacity="0.3" />
      <rect x={100} y={272} w={150} h={40} rx="3" fill={a} opacity="0.92" />
      <Bar x={132} y={287} w={88} h={10} fill="#fff" opacity="0.9" />
      <rect x={262} y={272} w={126} h={40} rx="3" fill={ALT} opacity="0.9" />
      <Bar x={288} y={287} w={74} h={10} fill={INK} opacity="0.55" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <line x1={110 + i * 160} x2={110 + i * 160} y1={356} y2={456} stroke={LINE} strokeWidth="1" />
          <Bar x={124 + i * 160} y={356} w={44} h={7} fill={MUTED} opacity="0.45" />
          <Bar x={124 + i * 160} y={374} w={i === 0 ? 72 : 58} h={16} fill={i === 0 ? a : INK} opacity={i === 0 ? 0.85 : 0.6} />
          <Bar x={124 + i * 160} y={402} w={96} h={6} fill={MUTED} opacity="0.3" />
          <Bar x={124 + i * 160} y={416} w={80} h={6} fill={MUTED} opacity="0.25" />
        </g>
      ))}
      <g opacity="0.9">
        <Chart x={640} y={90} w={150} h={120} accent={a} points={[0.3, 0.5, 0.42, 0.72, 0.5, 0.85, 0.62, 0.78, 0.55]} />
      </g>
    </g>
  ),

  admin: (a) => (
    <g>
      <rect x="0" y="0" width="176" height="476" fill={ALT} opacity="0.6" />
      <circle cx="26" cy="30" r="9" fill={a} opacity="0.8" />
      <Bar x={44} y={24} w={86} h={11} fill={INK} opacity="0.6" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <g key={i}>
          <Bar x={20} y={76 + i * 40} w={i === 0 ? 132 : 104} h={9} fill={i === 0 ? a : INK} opacity={i === 0 ? 0.85 : 0.42} />
          <Bar x={20} y={92 + i * 40} w={72} h={6} fill={MUTED} opacity="0.3" />
        </g>
      ))}
      <rect x="196" y="0" width="624" height="52" fill={SURFACE} stroke={LINE} strokeWidth="1" />
      <Pill x={216} y={16} w={300} h={20} fill={ALT} opacity="0.9" />
      <Bar x={232} y={22} w={90} h={8} fill={MUTED} opacity="0.4" />
      <circle cx={786} cy={26} r="12" fill={a} opacity="0.7" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <Card x={216 + i * 150} y={80} w={132} h={86} fill={ALT} opacity="0.5" />
          <Bar x={232 + i * 150} y={96} w={56} h={7} fill={MUTED} opacity="0.5" />
          <Bar x={232 + i * 150} y={114} w={72} h={18} fill={i === 2 ? a : INK} opacity={i === 2 ? 0.9 : 0.65} />
          <Chart x={232 + i * 150} y={142} w={100} h={16} accent={a} points={[0.2, 0.6, 0.4, 0.8, 0.5]} />
        </g>
      ))}
      <Card x={216} y={186} w={600} h={276} fill={SURFACE} stroke={LINE} strokeWidth="1" />
      <Bar x={236} y={206} w={120} h={10} fill={INK} opacity="0.55" />
      <Bar x={700} y={208} w={96} h={8} fill={a} opacity="0.7" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const y = 234 + i * 28;
        return (
          <g key={i}>
            <circle cx={246} cy={y + 4} r="4" fill={i % 5 === 0 ? a : MUTED} opacity={i % 5 === 0 ? 1 : 0.4} />
            <Bar x={262} y={y} w={150 - (i % 3) * 20} h={8} fill={INK} opacity="0.42" />
            <Bar x={440} y={y + 1} w={70} h={7} fill={MUTED} opacity="0.32" />
            <Pill x={560} y={y - 2} w={56} h={14} fill={i % 4 === 1 ? a : LINE} opacity={i % 4 === 1 ? 0.32 : 0.6} />
            <line x1={216} x2={816} y1={y + 20} y2={y + 20} stroke={LINE} strokeWidth="1" opacity="0.7" />
          </g>
        );
      })}
    </g>
  ),

  cards: (a) => (
    <g>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        const x = 24 + col * 262;
        const y = 26 + row * 220;
        const featured = i === 1;
        return (
          <g key={i}>
            <rect x={x} y={y} width="238" height="196" rx="4" fill={SURFACE} stroke={LINE} strokeWidth="1" />
            <rect x={x} y={y} width="238" height="96" rx="4" fill={featured ? a : ALT} opacity={featured ? 0.8 : 0.5} />
            <Bar x={x + 16} y={y + 112} w={featured ? 170 : 140} h={10} fill={featured ? a : INK} opacity={featured ? 0.85 : 0.6} />
            <Bar x={x + 16} y={y + 130} w={180} h={7} fill={MUTED} opacity="0.35" />
            <Bar x={x + 16} y={y + 144} w={150} h={7} fill={MUTED} opacity="0.28" />
            <Pill x={x + 16} y={y + 166} w={44} h={14} fill={LINE} opacity="0.7" />
            <Pill x={x + 66} y={y + 166} w={38} h={14} fill={LINE} opacity="0.55" />
          </g>
        );
      })}
    </g>
  ),

  community: (a) => (
    <g>
      <rect x="0" y="0" width="470" height="476" fill={ALT} opacity="0.4" />
      {[
        [120, 150, 74],
        [240, 210, 96],
        [150, 320, 62],
        [300, 350, 54],
        [90, 400, 40],
      ].map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill={i === 1 ? a : MUTED} opacity={i === 1 ? 0.2 : 0.12} stroke={i === 1 ? a : LINE} strokeWidth="1.5" />
      ))}
      {[
        [120, 150],
        [240, 210],
        [150, 320],
        [300, 350],
      ].map(([cx, cy], i) => (
        <g key={`n-${i}`}>
          <circle cx={cx} cy={cy} r={9} fill={i === 1 ? a : INK} opacity="0.7" />
          <circle cx={cx + 20} cy={cy - 14} r={6} fill={MUTED} opacity="0.4" />
        </g>
      ))}
      {[0, 1, 2].map((i) => {
        const y = 40 + i * 148;
        return (
          <g key={`c-${i}`}>
            <rect x="496" y={y} width="300" height="124" rx="4" fill={SURFACE} stroke={LINE} strokeWidth="1" />
            <circle cx={526} cy={y + 30} r="14" fill={i === 0 ? a : ALT} opacity={i === 0 ? 0.8 : 1} stroke={LINE} strokeWidth="1" />
            <Bar x={552} y={y + 22} w={i === 0 ? 170 : 130} h={10} fill={INK} opacity="0.55" />
            <Bar x={552} y={y + 40} w={96} h={7} fill={MUTED} opacity="0.35" />
            <Bar x={518} y={y + 68} w={252} h={7} fill={MUTED} opacity="0.3" />
            <Bar x={518} y={y + 84} w={210} h={7} fill={MUTED} opacity="0.25" />
            <Pill x={518} y={y + 100} w={64} h={14} fill={i === 0 ? a : LINE} opacity={i === 0 ? 0.35 : 0.6} />
          </g>
        );
      })}
    </g>
  ),

  terminal: (a) => (
    <g>
      <rect x="0" y="0" width="820" height="476" fill={DARK} />
      <rect x="0" y="0" width="820" height="40" fill="#15161300" />
      <line x1="0" x2="820" y1="40" y2="40" stroke="#34352F" strokeWidth="1" />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={20 + i * 16} cy={20} r={4} fill="#4A4B44" />
      ))}
      <Bar x={640} y={13} w={150} h={14} fill="#5B5C55" opacity="0.6" rx={3} />
      <g>
        {[0, 1, 2, 3].map((i) => (
          <g key={`kpi-${i}`}>
            <rect x={20 + i * 120} y={60} width="104" height="54" rx="3" fill="#262722" />
            <Bar x={34 + i * 120} y={74} w={54} h={6} fill="#6E6F68" />
            <Bar x={34 + i * 120} y={88} w={68} h={14} fill={i === 1 ? a : "#D9D2C6"} opacity={i === 1 ? 0.9 : 0.7} />
            <Bar x={34 + i * 120} y={100} w={40} h={5} fill={i < 2 ? a : "#6E6F68"} opacity="0.8" />
          </g>
        ))}
      </g>
      <Chart x={20} y={134} w={496} h={150} accent={a} points={[0.25, 0.5, 0.32, 0.68, 0.44, 0.8, 0.52, 0.9, 0.6, 0.72]} />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <g key={`l-${i}`}>
          <Bar x={20} y={304 + i * 22} w={200 - (i % 4) * 30} h={7} fill="#8B8C85" opacity="0.55" rx={2} />
          <Bar x={250} y={304 + i * 22} w={120} h={7} fill={i % 3 === 0 ? a : "#6E6F68"} opacity={i % 3 === 0 ? 0.7 : 0.35} rx={2} />
        </g>
      ))}
      <rect x="540" y="134" width="262" height="326" rx="3" fill="#262722" />
      <Bar x={560} y={154} w={120} h={9} fill="#D9D2C6" opacity="0.7" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={`r-${i}`}>
          <Bar x={560} y={182 + i * 40} w={180 - i * 12} h={8} fill="#8B8C85" opacity="0.5" />
          <Pill x={560} y={198 + i * 40} w={i % 2 === 0 ? 68 : 54} h={14} fill={i % 2 === 0 ? a : "#4A4B44"} opacity={i % 2 === 0 ? 0.5 : 1} />
        </g>
      ))}
      <rect x="560" y="428" width="222" height="26" rx="3" fill={a} opacity="0.85" />
      <Bar x={578} y={436} w={110} h={10} fill="#FFFFFF" opacity="0.9" />
    </g>
  ),

  agency: (a) => (
    <g>
      <Bar x={44} y={40} w={260} h={26} fill={INK} opacity="0.85" />
      <Bar x={44} y={76} w={330} h={26} fill={INK} opacity="0.85" />
      <Bar x={44} y={112} w={190} h={26} fill={a} opacity="0.9" />
      <Bar x={44} y={168} w={300} h={7} fill={MUTED} opacity="0.4" />
      <Bar x={44} y={184} w={260} h={7} fill={MUTED} opacity="0.32" />
      <Bar x={44} y={200} w={280} h={7} fill={MUTED} opacity="0.26" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={44 + i * 116} y={246} width="96" height="96" rx="3" fill={i === 1 ? a : ALT} opacity={i === 1 ? 0.75 : 0.55} />
          <Bar x={44 + i * 116} y={354} w={70} h={6} fill={MUTED} opacity="0.4" />
        </g>
      ))}
      <Bar x={44} y={392} w={200} h={10} fill={INK} opacity="0.6" />
      <Bar x={44} y={414} w={280} h={7} fill={MUTED} opacity="0.3" />
      <rect x="430" y="0" width="390" height="476" fill={ALT} opacity="0.35" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <g key={`col-${i}`}>
          <Bar x={456} y={40 + i * 60} w={150 - (i % 3) * 24} h={9} fill={INK} opacity="0.45" />
          <Bar x={456} y={58 + i * 60} w={120} h={6} fill={MUTED} opacity="0.3" />
          <Bar x={624} y={40 + i * 60} w={110 - (i % 2) * 26} h={9} fill={MUTED} opacity="0.35" />
          <line x1="430" x2="820" y1={76 + i * 60} y2={76 + i * 60} stroke={LINE} strokeWidth="1" opacity="0.8" />
        </g>
      ))}
    </g>
  ),

  route: (a) => (
    <g>
      <rect x="0" y="0" width="560" height="476" fill={ALT} opacity="0.35" />
      {Array.from({ length: 9 }).map((_, i) => (
        <line key={`v-${i}`} x1={i * 62} x2={i * 62} y1="0" y2="476" stroke={LINE} strokeWidth="1" opacity="0.7" />
      ))}
      {Array.from({ length: 8 }).map((_, i) => (
        <line key={`h-${i}`} x1="0" x2="560" y1={i * 62} y2={i * 62} stroke={LINE} strokeWidth="1" opacity="0.7" />
      ))}
      <path
        d="M70 400 L150 400 L150 250 L280 250 L280 150 L410 150 L410 90"
        fill="none"
        stroke={a}
        strokeWidth="3"
        strokeLinejoin="round"
        strokeDasharray="1 0"
      />
      {[
        [70, 400],
        [150, 250],
        [280, 150],
        [410, 90],
      ].map(([cx, cy], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r={i === 0 || i === 3 ? 11 : 8} fill={i === 3 ? a : SURFACE} stroke={a} strokeWidth="2.5" />
          {i === 0 && <circle cx={cx} cy={cy} r={4} fill={a} />}
        </g>
      ))}
      <circle cx="120" cy="120" r="40" fill={MUTED} opacity="0.1" />
      <rect x="586" y="0" width="234" height="476" fill={SURFACE} stroke={LINE} strokeWidth="1" />
      <Bar x={606} y={28} w={140} h={11} fill={INK} opacity="0.6" />
      <Bar x={606} y={50} w={100} h={7} fill={MUTED} opacity="0.4" />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const y = 90 + i * 62;
        return (
          <g key={i}>
            <circle cx={614} cy={y + 10} r={7} fill={i === 0 || i === 5 ? a : ALT} stroke={LINE} strokeWidth="1.5" />
            <Bar x={634} y={y} w={120 - (i % 3) * 22} h={8} fill={INK} opacity="0.5" />
            <Bar x={634} y={y + 18} w={80} h={6} fill={MUTED} opacity="0.32" />
            <line x1="586" x2="820" y1={y + 42} y2={y + 42} stroke={LINE} strokeWidth="1" opacity="0.8" />
          </g>
        );
      })}
    </g>
  ),
};

/* ---------- window chrome + wrapper ---------- */

function ProjectVisualBase({
  layout = "hero",
  accent = "terracotta",
  chrome = true,
  image,
  imageSurface = "dark",
  label,
  className,
  ratio = "aspect-[16/10]",
}) {
  const accentColor = ACCENTS[accent] || ACCENTS.terracotta;
  const render = Layouts[layout] || Layouts.hero;
  const rand = seeded(`${layout}-${accent}`);

  if (image) {
    return (
      <div
        className={cn(
          "relative w-full overflow-hidden rounded-[6px] border border-line",
          imageSurface === "light" ? "bg-[#F7F8FA]" : "bg-[#0B0C14]",
          ratio,
          className
        )}
      >
        <img
          src={image}
          alt={label || "Project interface screenshot"}
          loading="lazy"
          className="h-full w-full object-contain object-center"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent"
          aria-hidden="true"
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-[6px] border border-line bg-surface",
        ratio,
        className
      )}
    >
      <svg
        viewBox="0 0 820 520"
        preserveAspectRatio="none"
        className="h-full w-full"
        role="img"
        aria-label={label || `Abstract ${layout} interface study`}
      >
        <rect x="0" y="0" width="820" height="520" fill={SURFACE} />
        {chrome && (
          <g>
            <rect x="0" y="0" width="820" height="44" fill={ALT} opacity="0.85" />
            <line x1="0" x2="820" y1="44" y2="44" stroke={LINE} strokeWidth="1" />
            {[0, 1, 2].map((i) => (
              <circle key={i} cx={22 + i * 17} cy={22} r={4.2} fill={MUTED} opacity="0.45" />
            ))}
            <rect x={80} y={12} width={230} height={20} rx={10} fill={SURFACE} />
            <Bar x={98} y={18} w={150} h={8} fill={MUTED} opacity="0.4" />
          </g>
        )}
        <g transform="translate(0, 44)" clipPath="none">
          {render(accentColor, rand)}
        </g>
      </svg>
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/[0.06] via-transparent to-transparent"
        aria-hidden="true"
      />
    </div>
  );
}

const ProjectVisual = memo(ProjectVisualBase);
export default ProjectVisual;
