import { bases, glyphs, type BaseName, type GlyphName } from "./stickers/Doodle";
import s from "./art.module.css";

/**
 * Placeholder drawings, all original and built from the sticker set. They use the current accent
 * colours, so a case study recolours them by itself. Real photos replace them through ImageSlot.
 */
const A = "var(--accent)";
const T = "var(--pastel)";
/** Backgrounds: the accent, the pastel or white in the light theme, and the deep version of the colour in the dark one. See art.module.css. */
const GROUND = "var(--ground)";
const SOFT = "var(--soft)";
const PAPER = "var(--paper)";
const K = "#111212";
const W = "#ffffff";

/** A sticker at any size: base and symbol, both optional. */
const Stamp = ({ x, y, size, base, fill = W, glyph, ink = K, move = s.spin }: { x: number; y: number; size: number; base?: BaseName; fill?: string; glyph?: GlyphName; ink?: string; move?: string }) => (
  <svg x={x} y={y} width={size} height={size} viewBox="0 0 100 100" overflow="visible">
    {base && <g fill={fill}>{bases[base]}</g>}
    {glyph && <g className={move} style={{ color: ink }}>{glyphs[glyph]}</g>}
  </svg>
);
const bars = (x: number, y: number, widths: number[], h = 18, gap = 40, fill = K) =>
  widths.map((w, i) => <rect key={i} x={x} y={y + i * gap} width={w} height={h} rx={h / 2} fill={fill} />);
/** A person: sticker head on round shoulders. */
const Person = ({ x, y, size = 260, base, head, body, move = s.rock }: { x: number; y: number; size?: number; base: BaseName; head: string; body: string; move?: string }) => (
  <>
    <path d={`M${x - size * 0.62} ${y + size * 2.2}V${y + size * 1.5}a${size * 0.62} ${size * 0.62} 0 0 1 ${size * 1.24} 0V${y + size * 2.2}z`} fill={body} />
    <Stamp x={x - size / 2} y={y} size={size} base={base} fill={head} glyph="face" move={move} />
  </>
);
const Washer = ({ x, y, w = 220, on = false }: { x: number; y: number; w?: number; on?: boolean }) => (
  <svg x={x} y={y} width={w} height={w * 1.3} viewBox="0 0 200 260">
    <rect width="200" height="260" rx="26" fill={on ? A : W} /><rect x="22" y="22" width="76" height="20" rx="10" fill={K} /><circle cx="164" cy="32" r="12" fill={on ? W : K} />
    <circle cx="100" cy="156" r="76" fill={K} /><Stamp x={44} y={100} size={112} base="round" fill={on ? W : T} glyph={on ? "pinwheel" : undefined} />
  </svg>
);
/** Lines of one weight, for plain symbols. */
const Line = ({ d, move, w = 14, ink = K }: { d: string; move?: string; w?: number; ink?: string }) => <path className={move} d={d} fill="none" stroke={ink} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
const bubble = (x: number, y: number, w: number, h: number, fill: string, tail: number) => (
  <path d={`M${x + 36} ${y}h${w - 72}a36 36 0 0 1 36 36v${h - 72}a36 36 0 0 1-36 36H${x + tail + 34}l-34 44-14-44H${x + 36}a36 36 0 0 1-36-36V${y + 36}a36 36 0 0 1 36-36z`} fill={fill} />
);
const ground = (y: number, fill: string, h = 1200) => <rect y={y} width="1200" height={h} fill={fill} />;

const art = {
  drum: (
    <>
      <rect width="1200" height="800" fill={GROUND} />
      <Stamp x={210} y={10} size={780} base="sun" fill="var(--burst)" />
      <circle cx="600" cy="400" r="286" fill={K} /><circle cx="600" cy="400" r="232" fill={T} />
      <g className={s.spin}><path d="M520 262l46-26q34 40 68 0l46 26q14 8 9 24l-18 52q-6 14-20 10l-13-4v112q0 20-20 20h-36q-20 0-20-20V344l-13 4q-14 4-20-10l-18-52q-5-16 9-24z" fill={W} /></g>
      <path className={s.wave} d="M372 442c52-62 108 46 212 4s170-54 246-20a232 232 0 0 1-458 16z" fill={A} />
      <circle cx="690" cy="512" r="24" fill={W} /><circle cx="520" cy="540" r="15" fill={W} /><circle cx="742" cy="470" r="11" fill={W} />
      <Stamp x={60} y={560} size={170} base="round" fill={K} glyph="sparkle" ink={T} /><Stamp x={985} y={60} size={150} base="bloom" fill={T} glyph="petals" />
    </>
  ),
  receipt: (
    <>
      <rect width="1200" height="800" fill={GROUND} />
      <g transform="rotate(-6 420 420)">
        <path d="M200 96q0-28 28-28h384q28 0 28 28v624l-44-34-44 34-44-34-44 34-44-34-44 34-44-34-44 34-44-34-44 34z" fill={W} />
        <circle cx="298" cy="178" r="54" fill={A} />{bars(400, 142, [190, 130], 24, 48)}
        {bars(244, 300, [200, 250, 170, 230], 22, 58)}{bars(528, 300, [70, 70, 70, 70], 22, 58, A)}<rect x="244" y="548" width="354" height="72" rx="20" fill={K} />{bars(272, 574, [120], 20, 40, W)}
      </g>
      <g className={s.beat}>{bubble(690, 190, 400, 230, K, 70)}{[56, 116, 150, 92, 132, 60].map((h, i) => <rect key={i} x={752 + i * 50} y={305 - h / 2} width="24" height={h} rx="12" fill={i % 2 ? T : A} />)}</g>
      <circle cx="890" cy="590" r="84" fill={W} /><Line move={s.beat} d="M853 592l26 26 50-54" w={18} />
    </>
  ),
  arrow: (
    <>
      <rect width="1200" height="800" fill={GROUND} /><rect x="150" y="430" width="34" height="380" fill={K} /><rect x="1016" y="430" width="34" height="380" fill={K} />
      <rect x="80" y="110" width="1040" height="400" rx="56" fill={K} />
      <g className={s.go}><path d="M190 310h440M500 190l130 120-130 120" fill="none" stroke={W} strokeWidth="74" strokeLinecap="round" strokeLinejoin="round" /></g>
      {/* A train, then stairs, a lift and a way out. */}
      <rect x="790" y="190" width="240" height="240" rx="28" fill={W} /><Line d="M862 238h96q22 0 22 22v82q0 22-22 22h-96q-22 0-22-22v-82q0-22 22-22zM840 308h140M910 238v70M872 364l-20 28M948 364l20 28" />
      {[260, 520, 780].map((x) => <rect key={x} x={x} y="580" width="160" height="160" rx="20" fill={W} />)}
      <Line d="M296 704h26v-28h28v-28h28v-28h26" w={12} /><Line d="M574 684v-48M556 654l18-18 18 18M626 636v48M608 666l18 18 18-18" w={12} /><Line d="M850 616h-30v88h30M846 660h58M882 638l22 22-22 22" w={12} />
    </>
  ),
  pages: (
    <>
      <rect width="1200" height="800" fill={GROUND} />
      <Stamp x={400} y={20} size={400} base="sun" fill={T} glyph="sparkle" ink={W} />
      <path d="M600 420c-110-90-290-110-440-80q-30 6-30 36v300q0 30 30 26c150-20 320-6 440 66z" fill={W} /><path d="M600 420c110-90 290-110 440-80q30 6 30 36v300q0 30-30 26c-150-20-320-6-440 66z" fill={K} />
      <g transform="skewY(8)">{bars(210, 380, [270, 220, 290, 180], 22, 58)}</g><g transform="translate(0 338) skewY(-8)">{bars(700, 210, [280, 230, 290], 22, 58, T)}</g>
      <Stamp x={70} y={70} size={150} base="round" fill={K} glyph="star" ink={A} /><Stamp x={980} y={70} size={150} base="bloom" fill={W} glyph="heart" />
    </>
  ),
  interview: (
    <>
      <rect width="1200" height="800" fill={SOFT} />
      <Person x={330} y={310} base="sun" head={W} body={A} /><Person x={860} y={290} base="bloom" head={A} body={K} />
      {bubble(420, 70, 330, 170, K, 60)}{bars(470, 118, [230, 150], 22, 48, W)}<g className={s.beat}><Stamp x={960} y={70} size={170} base="round" fill={W} glyph="heart" ink={A} /></g>
      {ground(730, W)}
    </>
  ),
  room: (
    <>
      <rect width="1200" height="800" fill={SOFT} />{ground(640, W)}
      {[0, 1, 2, 3].map((i) => <Washer key={i} x={90 + i * 265} y={360} w={225} on={i === 1} />)}
      <rect x="90" y="90" width="490" height="190" rx="36" fill={K} />{bars(140, 142, [260, 170], 26, 56, W)}<Stamp x={440} y={125} size={110} glyph="asterisk" ink={A} /><Stamp x={940} y={80} size={190} base="sun" fill={W} glyph="face" move={s.rock} />
    </>
  ),
  queue: (
    <>
      <rect width="1200" height="800" fill={GROUND} />{ground(700, K)}
      <Washer x={60} y={300} w={320} on /><rect x="60" y="300" width="320" height="416" rx="42" fill="none" stroke={W} strokeWidth="12" />
      <Person x={540} y={250} size={220} base="round" head={W} body={T} /><Person x={795} y={300} size={200} base="cap" head={T} body={W} /><Person x={1040} y={250} size={220} base="bloom" head={W} body={K} />
    </>
  ),
  phone: (
    <>
      <rect width="1000" height="1000" fill={GROUND} /><Stamp x={560} y={40} size={380} base="sun" fill={T} />
      <g transform="rotate(-8 480 480)">
        <rect x="270" y="110" width="420" height="800" rx="76" fill={K} /><rect x="304" y="146" width="352" height="728" rx="46" fill={W} /><rect x="410" y="170" width="140" height="30" rx="15" fill={K} />
        <Stamp x={360} y={240} size={240} base="round" fill={A} glyph="pinwheel" ink={W} />{bars(350, 530, [260, 180], 30, 60)}<rect x="350" y="680" width="260" height="90" rx="30" fill={K} /><path d="M448 724l22 22 44-46" fill="none" stroke={W} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g className={s.tap} fill={T}><g transform="translate(560 640) rotate(-28 160 160) scale(3.7)"><rect x="29" y="5" width="16" height="60" rx="8" /><rect x="44" y="35" width="15" height="34" rx="7.5" /><rect x="58" y="39" width="14" height="32" rx="7" /><rect x="70" y="44" width="13" height="30" rx="6.5" /><rect x="29" y="50" width="54" height="70" rx="19" /><rect x="9" y="43" width="16" height="38" rx="8" transform="rotate(-34 17 62)" /></g></g>
    </>
  ),
  display: (
    <>
      <rect width="1000" height="1000" fill={SOFT} /><rect x="60" y="60" width="880" height="1000" rx="90" fill={W} />
      <rect x="130" y="130" width="480" height="180" rx="44" fill={K} />{bars(176, 176, [200], 30, 60, W)}{bars(176, 236, [320], 30, 60, A)}
      <Stamp x={710} y={130} size={180} base="cap" fill={A} glyph="rays" /><circle cx="500" cy="720" r="330" fill={K} /><Stamp x={236} y={456} size={528} base="round" fill={A} glyph="pinwheel" ink={W} />
    </>
  ),
  notes: (
    <>
      <rect width="1200" height="800" fill={PAPER} />
      {([[90, 80, -6, A, "heart", W], [455, 60, 4, T, "star", K], [815, 90, -3, K, "arch", A], [130, 430, 5, K, "trio", T], [490, 440, -4, A, "face", K], [850, 430, 6, T, "clover", K]] as [number, number, number, string, GlyphName, string][]).map(([x, y, r, fill, glyph, ink]) => (
        <g key={`${x}${y}`} transform={`rotate(${r} ${x + 140} ${y + 140})`}><path d={`M${x + 24} ${y}h232q24 0 24 24v176l-80 80H${x + 24}q-24 0-24-24V${y + 24}q0-24 24-24z`} fill={fill} /><Stamp x={x + 60} y={y + 55} size={160} glyph={glyph} ink={ink} /></g>
      ))}
    </>
  ),
  wall: (
    <>
      <rect width="1200" height="800" fill={K} />{ground(720, A)}
      <rect x="340" y="80" width="520" height="580" rx="44" fill={T} /><rect x="390" y="150" width="420" height="110" rx="30" fill={A} />{bars(425, 192, [220], 28, 40)}
      {[310, 400, 490, 580].map((y, i) => <g key={y}><circle cx="420" cy={y + 12} r="24" fill={i === 1 ? A : K} /><rect x="468" y={y} width={[300, 230, 280, 200][i]} height="24" rx="12" fill={K} /></g>)}
      <Stamp x={545} y={25} size={110} base="round" fill={W} glyph="asterisk" /><Stamp x={90} y={250} size={170} base="sun" fill={A} glyph="face" move={s.rock} /><Stamp x={940} y={250} size={170} base="diamond" fill={W} glyph="heart" />
    </>
  ),
  poster: (
    <>
      <rect width="1200" height="1200" fill={SOFT} />
      <g transform="rotate(-7 600 600)">
        <rect x="250" y="120" width="700" height="960" rx="44" fill={K} /><Stamp x={320} y={190} size={560} base="sun" fill={A} glyph="pinwheel" ink={W} />
        {bars(320, 830, [460, 300], 60, 96, W)}<Stamp x={740} y={890} size={150} base="bloom" fill={T} glyph="face" move={s.rock} />
      </g>
    </>
  ),
  billboard: (
    <>
      <rect width="1200" height="1200" fill={SOFT} /><Stamp x={70} y={40} size={230} base="sun" fill={W} />{ground(980, K)}
      <rect x="320" y="700" width="50" height="320" fill={K} /><rect x="830" y="700" width="50" height="320" fill={K} /><rect x="110" y="270" width="980" height="480" rx="56" fill={K} /><rect x="146" y="306" width="908" height="408" rx="32" fill={A} />
      {bars(210, 400, [360, 260, 310], 56, 88)}<Stamp x={690} y={345} size={330} base="round" fill={W} glyph="pinwheel" />
      {[90, 420, 800].map((x, i) => <Stamp key={x} x={x} y={1020} size={150} glyph={(["clover", "petals", "asterisk"] as const)[i]} ink={A} />)}
    </>
  ),
  portrait: (
    <>
      <rect width="1000" height="1000" fill={SOFT} /><Stamp x={690} y={60} size={230} base="round" fill={A} glyph="star" />
      <path d="M130 1000V900a370 270 0 0 1 740 0v100z" fill={K} /><Stamp x={190} y={130} size={620} base="bloom" fill={A} glyph="face" move={s.rock} /><Stamp x={420} y={800} size={160} glyph="heart" ink={W} />
    </>
  ),
  desk: (
    <>
      <rect width="1000" height="1000" fill={GROUND} />{ground(760, K)}
      <rect x="140" y="190" width="640" height="460" rx="48" fill={K} /><rect x="176" y="226" width="568" height="388" rx="24" fill={W} /><path d="M410 650h100l24 112H386z" fill={K} />
      <Stamp x={210} y={260} size={210} base="sun" fill={A} glyph="face" move={s.rock} />{bars(460, 290, [230, 160, 200], 28, 58)}<rect x="216" y="510" width="488" height="64" rx="20" fill={T} />
      <path d="M770 610h160v130q0 40-40 40h-80q-40 0-40-40z" fill={W} /><path d="M930 640h20q34 0 34 38t-34 38h-20" fill="none" stroke={W} strokeWidth="22" /><Stamp x={795} y={635} size={110} glyph="heart" ink={A} />
    </>
  ),
  stack: (
    <>
      <rect width="1000" height="1000" fill={PAPER} />{ground(890, K)}
      <Stamp x={360} y={50} size={280} base="sun" fill={A} glyph="face" move={s.rock} /><rect x="250" y="325" width="500" height="130" rx="65" fill={K} />
      <Stamp x={280} y={450} size={210} base="round" fill={T} glyph="star" /><Stamp x={510} y={450} size={210} base="round" fill={A} glyph="wedges" ink={W} /><path d="M190 660h620q-20 100-120 100H310q-100 0-120-100z" fill={T} /><rect x="360" y="760" width="280" height="130" fill={A} />
    </>
  ),
  hills: (
    <>
      <rect width="1000" height="1000" fill={SOFT} /><Stamp x={560} y={70} size={360} base="sun" fill={W} glyph="face" move={s.rock} />
      <path d="M0 640C180 440 380 460 560 620s300 130 440 0v380H0z" fill={A} /><path d="M0 840c240-130 460-90 620 0s260 50 380 0v160H0z" fill={K} />
      <Stamp x={110} y={560} size={170} glyph="clover" ink={W} /><Stamp x={390} y={800} size={130} glyph="petals" ink={T} /><Stamp x={770} y={690} size={130} glyph="asterisk" ink={W} />
    </>
  ),
  /** Neutral stand-ins. They say "a picture goes here" without pretending to be one. */
  /* A plain stand-in for a photo of a person. */
  avatar: (
    <>
      <rect width="1000" height="1000" fill="var(--surface-2)" /><g fill="var(--text-3)"><circle cx="500" cy="390" r="175" /><path d="M150 1000a350 330 0 0 1 700 0z" /></g>
    </>
  ),
  mark: (
    <>
      <rect x="20" y="20" width="960" height="960" rx="240" fill="#f1f1f1" stroke="#c6c6c7" strokeWidth="40" /><Stamp x={170} y={150} size={660} glyph="trio" />
    </>
  ),
  placeholder: (
    <>
      <rect width="1200" height="800" fill="var(--surface-2)" /><rect x="60" y="60" width="1080" height="680" rx="40" fill="none" stroke="var(--line)" strokeWidth="6" strokeDasharray="28 22" strokeLinecap="round" />
      <g className={s.rock}><rect x="440" y="320" width="320" height="200" rx="36" fill="var(--sketch)" /><rect x="540" y="278" width="120" height="80" rx="28" fill="var(--sketch)" /><rect x="474" y="292" width="58" height="50" rx="14" fill="var(--sketch)" /><circle cx="600" cy="420" r="66" fill="none" stroke="var(--surface-2)" strokeWidth="16" /></g>
      <Stamp x={694} y={232} size={130} base="sun" fill="var(--line)" />
    </>
  ),
};

export type ArtName = keyof typeof art;
const tall: ArtName[] = ["poster", "billboard"];
const square: ArtName[] = ["portrait", "avatar", "mark", "desk", "stack", "hills", "phone", "display"];

export function Art({ name }: { name: ArtName }) {
  const box = tall.includes(name) ? "0 0 1200 1200" : square.includes(name) ? "0 0 1000 1000" : "0 0 1200 800";
  return (
    <svg viewBox={box} preserveAspectRatio="xMidYMid slice" width="100%" height="100%" aria-hidden="true" className={s.art}>{art[name]}</svg>
  );
}
