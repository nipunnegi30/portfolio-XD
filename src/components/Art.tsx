/**
 * Placeholder drawings, all original. They use the current accent colours, so a
 * case study recolours them by itself. Real photos replace them through ImageSlot.
 */
const A = "var(--accent)";
const T = "var(--tint)";
const K = "#111212";
const W = "#ffffff";

const washer = (x: number, y: number, s: number, on = false, key?: number) => (
  <g key={key} transform={`translate(${x} ${y}) scale(${s})`}>
    <rect width="200" height="260" fill={W} stroke={K} strokeWidth="8" />
    <path d="M0 56h200" stroke={K} strokeWidth="8" />
    <circle cx="164" cy="28" r="10" fill={on ? A : K} />
    <rect x="24" y="20" width="64" height="16" fill={K} />
    <circle cx="100" cy="158" r="74" fill={K} />
    <circle cx="100" cy="158" r="54" fill={on ? A : T} />
    {on && <path d="M50 158c18-22 34 18 50 0s34-20 50 0a50 50 0 0 1-100 0z" fill={W} />}
  </g>
);
const person = (x: number, y: number, s: number, body: string, head = W) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-120 330c0-120 40-190 120-190s120 70 120 190z" fill={body} stroke={K} strokeWidth="8" />
    <circle cy="60" r="72" fill={head} stroke={K} strokeWidth="8" />
    <path d="M-72 52a72 72 0 0 1 144 0c-40-6-60-30-72-46-12 24-40 44-72 46z" fill={K} />
  </g>
);
const bars = (x: number, y: number, widths: number[], h = 16, gap = 34, fill = K) =>
  widths.map((w, i) => <rect key={i} x={x} y={y + i * gap} width={w} height={h} fill={fill} />);

const art = {
  drum: (
    <>
      <rect width="1200" height="800" fill={A} />
      <circle cx="600" cy="400" r="330" fill={W} stroke={K} strokeWidth="10" />
      <circle cx="600" cy="400" r="262" fill={K} />
      <circle cx="600" cy="400" r="214" fill={T} />
      <path d="M392 440c52-60 104 52 208 0s156-60 214-24a214 214 0 0 1-422 24z" fill={A} />
      <path d="M520 250l58-34 32 26 32-26 58 34-24 62-26-12v104H570V300l-26 12z" fill={W} stroke={K} strokeWidth="8" strokeLinejoin="round" />
      <circle cx="140" cy="660" r="54" fill={T} /><circle cx="1070" cy="140" r="54" fill={T} />
    </>
  ),
  receipt: (
    <>
      <rect width="1200" height="800" fill={A} />
      <g transform="rotate(-9 420 400)">
        <path d="M250 90h330v600l-33-28-33 28-33-28-33 28-33-28-33 28-33-28-33 28-33-28-33 28z" fill={W} stroke={K} strokeWidth="8" strokeLinejoin="round" />
        <rect x="294" y="140" width="120" height="44" fill={K} />{bars(294, 230, [242, 190, 242, 150, 220, 242])}
        <rect x="294" y="470" width="242" height="76" fill={A} />
      </g>
      <g transform="rotate(7 800 420)">
        <path d="M650 120h330v560l-33-28-33 28-33-28-33 28-33-28-33 28-33-28-33 28-33-28-33 28z" fill={T} stroke={K} strokeWidth="8" strokeLinejoin="round" />
        <circle cx="815" cy="240" r="64" fill={K} />{bars(700, 350, [230, 180, 230, 120])}
        <path d="M720 548l40 40 90-92" fill="none" stroke={K} strokeWidth="24" />
      </g>
    </>
  ),
  arrow: (
    <>
      <rect width="1200" height="800" fill={A} />
      <path d="M0 520h1200v280H0z" fill={K} />
      <path d="M150 210h470V90l270 210-270 210V390H150z" fill={W} />
      <path d="M560 800V640h-90l130-130 130 130h-90v160z" fill={T} />
      <rect x="940" y="90" width="150" height="150" fill={K} /><path d="M980 130h70v70h-22v-32l-40 40-16-16 40-40h-32z" fill={W} />
      <rect x="110" y="590" width="240" height="24" fill={A} /><rect x="110" y="640" width="160" height="24" fill={A} />
      <rect x="850" y="590" width="240" height="24" fill={A} /><rect x="930" y="640" width="160" height="24" fill={A} />
    </>
  ),
  pages: (
    <>
      <rect width="1200" height="800" fill={A} />
      <circle cx="600" cy="300" r="190" fill={T} />
      <path d="M600 330C480 240 300 230 170 270v370c130-40 310-30 430 60z" fill={W} stroke={K} strokeWidth="10" strokeLinejoin="round" />
      <path d="M600 330c120-90 300-100 430-60v370c-130-40-310-30-430 60z" fill={T} stroke={K} strokeWidth="10" strokeLinejoin="round" />
      <g transform="skewY(9)">{bars(240, 270, [270, 230, 270, 180, 250])}</g>
      <path d="M820 330c60 70 70 120 20 170-60 30-100-10-90-60 10-40 60-50 70-110z" fill={K} />
      <circle cx="140" cy="140" r="50" fill={K} /><circle cx="1060" cy="140" r="50" fill={K} />
    </>
  ),
  interview: (
    <>
      <rect width="1200" height="800" fill={T} /><rect y="640" width="1200" height="160" fill={A} />
      {person(400, 300, 1.05, A)}{person(820, 270, 1.15, W, T)}
      <path d="M500 90h230v110H590l-50 46v-46h-40z" fill={W} stroke={K} strokeWidth="8" strokeLinejoin="round" />{bars(530, 122, [160, 110], 14, 32)}
      <path d="M0 660h1200" stroke={K} strokeWidth="8" />
    </>
  ),
  room: (
    <>
      <rect width="1200" height="800" fill={T} /><rect y="600" width="1200" height="200" fill={W} />
      {[0, 1, 2, 3].map((i) => washer(130 + i * 245, 300, 1.05, i === 1, i))}
      <rect x="130" y="110" width="340" height="110" fill={K} />{bars(160, 144, [220, 140], 16, 34, W)}
    </>
  ),
  queue: (
    <>
      <rect width="1200" height="800" fill={A} /><rect y="620" width="1200" height="180" fill={T} />
      {washer(80, 300, 1.25, true)}{person(500, 300, 1, W)}{person(740, 330, 0.95, T)}{person(980, 300, 1, W)}
    </>
  ),
  phone: (
    <>
      <rect width="1000" height="1000" fill={A} />
      <path d="M560 1000V760c0-60 40-90 90-90h180v330z" fill={W} stroke={K} strokeWidth="12" />
      <g transform="rotate(-8 480 480)">
        <rect x="290" y="110" width="400" height="790" rx="56" fill={K} /><rect x="326" y="190" width="328" height="620" fill={T} />
        <circle cx="490" cy="380" r="120" fill={K} /><circle cx="490" cy="380" r="84" fill={W} />
        {bars(366, 560, [248, 180], 24, 52)}<rect x="366" y="690" width="248" height="76" fill={A} />
      </g>
    </>
  ),
  display: (
    <>
      <rect width="1000" height="1000" fill={W} />
      <path d="M0 330h1000" stroke={K} strokeWidth="14" />
      <rect x="90" y="80" width="560" height="180" fill={K} /><rect x="124" y="112" width="250" height="40" fill={W} /><rect x="124" y="180" width="380" height="40" fill={A} />
      <circle cx="820" cy="170" r="70" fill={A} stroke={K} strokeWidth="14" />
      <circle cx="500" cy="760" r="350" fill={K} /><circle cx="500" cy="760" r="270" fill={T} />
      <path d="M232 780c80-90 160 60 280 0s190-70 256-20a270 270 0 0 1-536 20z" fill={A} />
    </>
  ),
  notes: (
    <>
      <rect width="1200" height="800" fill={W} />
      {[[120, 110, -6, A], [430, 80, 4, T], [760, 120, -3, A], [180, 420, 5, T], [500, 430, -4, A], [820, 440, 6, T]].map(([x, y, r, f], i) => (
        <g key={i} transform={`rotate(${r} ${x} ${y})`}><rect x={x} y={y} width="260" height="240" fill={f as string} />{bars(Number(x) + 30, Number(y) + 44, [190, 150, 180], 16, 40)}</g>
      ))}
    </>
  ),
  wall: (
    <>
      <rect width="1200" height="800" fill={K} />
      <rect x="360" y="100" width="480" height="560" fill={T} /><rect x="400" y="140" width="400" height="110" fill={A} />{bars(400, 300, [400, 330, 400, 260, 360], 22, 52)}
      <path d="M560 60h80v60h-80z" fill={W} /><rect y="720" width="1200" height="80" fill={A} />
    </>
  ),
  poster: (
    <>
      <rect width="1200" height="1200" fill="#c6c6c7" />
      <g transform="rotate(-8 600 600)">
        <rect x="280" y="150" width="640" height="900" fill={A} stroke={K} strokeWidth="8" />
        <circle cx="600" cy="500" r="220" fill={K} /><circle cx="600" cy="500" r="160" fill={T} />
        <path d="M444 520c40-46 80 40 156 0s110-44 158-18a160 160 0 0 1-314 18z" fill={W} />
        <rect x="340" y="820" width="420" height="50" fill={K} /><rect x="340" y="895" width="260" height="50" fill={K} />
      </g>
    </>
  ),
  billboard: (
    <>
      <rect width="1200" height="1200" fill={T} /><path d="M0 900h1200v300H0z" fill={K} />
      {[60, 330, 860].map((x, i) => <rect key={x} x={x} y={560 + i * 60} width="200" height="400" fill="#454747" />)}
      <path d="M340 720h50v300h-50zM810 720h50v300h-50z" fill={W} />
      <rect x="140" y="260" width="920" height="470" fill={A} stroke={K} strokeWidth="14" />
      <rect x="210" y="350" width="380" height="60" fill={K} /><rect x="210" y="440" width="280" height="60" fill={K} />
      <circle cx="840" cy="495" r="150" fill={K} /><circle cx="840" cy="495" r="105" fill={W} />
    </>
  ),
  portrait: (
    <>
      <rect width="1000" height="1000" fill={T} />
      <circle cx="760" cy="240" r="120" fill={A} />
      <path d="M150 1000c0-240 130-370 350-370s350 130 350 370z" fill={K} />
      <path d="M420 560h160v120c0 50-160 50-160 0z" fill={W} stroke={K} strokeWidth="12" />
      <rect x="330" y="260" width="340" height="370" rx="170" fill={W} stroke={K} strokeWidth="12" />
      <path d="M320 420c0-190 90-250 190-250 120 0 180 90 170 250-90-10-150-60-180-120-30 70-100 116-180 120z" fill={K} />
      <circle cx="430" cy="455" r="15" fill={K} /><circle cx="570" cy="455" r="15" fill={K} />
      <path d="M455 545c30 26 60 26 90 0" fill="none" stroke={K} strokeWidth="12" strokeLinecap="round" />
    </>
  ),
  desk: (
    <>
      <rect width="1000" height="1000" fill={A} /><rect y="720" width="1000" height="280" fill={K} />
      <rect x="180" y="250" width="640" height="400" fill={W} stroke={K} strokeWidth="14" /><path d="M430 650h140v80H430z" fill={K} />
      <rect x="230" y="300" width="250" height="180" fill={T} /><circle cx="650" cy="390" r="84" fill={A} />{bars(230, 520, [380, 280], 22, 48)}
      <rect x="760" y="790" width="120" height="110" fill={T} /><path d="M880 815h40v60h-40" fill="none" stroke={T} strokeWidth="16" />
    </>
  ),
  stack: (
    <>
      <rect width="1000" height="1000" fill={W} />
      <circle cx="500" cy="240" r="150" fill={A} /><rect x="250" y="390" width="500" height="150" fill={K} />
      <path d="M200 540h600L650 740H350z" fill={T} /><rect x="350" y="740" width="300" height="170" fill={A} />
      <path d="M0 910h1000v90H0z" fill={K} />
    </>
  ),
  hills: (
    <>
      <rect width="1000" height="1000" fill={T} /><circle cx="700" cy="300" r="140" fill={W} />
      <path d="M0 700C200 470 380 480 560 660s300 130 440-30v370H0z" fill={A} />
      <path d="M0 860c240-150 480-100 640 0s260 60 360 0v140H0z" fill={K} />
    </>
  ),
};

export type ArtName = keyof typeof art;
const tall: ArtName[] = ["poster", "billboard"];
const square: ArtName[] = ["portrait", "desk", "stack", "hills", "phone", "display"];

export function Art({ name }: { name: ArtName }) {
  const box = tall.includes(name) ? "0 0 1200 1200" : square.includes(name) ? "0 0 1000 1000" : "0 0 1200 800";
  return (
    <svg viewBox={box} preserveAspectRatio="xMidYMid slice" width="100%" height="100%" aria-hidden="true">{art[name]}</svg>
  );
}
