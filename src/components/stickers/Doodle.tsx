import { arcs, star, turns } from "./geometry";
import s from "./stickers.module.css";

/**
 * The sticker set. Every drawing on the site is built from these parts, so a new one always matches.
 * Colours are the site's own accents. Set --shape on a wrapper to recolour the plain objects, or --badge and --glyph to recolour a badge.
 */
const INK = "var(--ink)";
const WHITE = "var(--white)";
const BLUE = "var(--blue)";
const YELLOW = "var(--yellow)";
const GREEN = "var(--green)";
const PINK = "var(--pink)";

const around = (n: number, d: string) => turns(n).map((r) => <path key={r} transform={`rotate(${r} 50 50)`} d={d} />);
const heart = "M50 86L17 53a21 21 0 0 1 0-30c8-8 22-8 30 0l3 3 3-3c8-8 22-8 30 0a21 21 0 0 1 0 30z";

/** Backgrounds. */
export const bases = {
  round: <circle cx="50" cy="50" r="48" />,
  sun: <path d={star(20, [49, 40])} strokeLinejoin="round" />,
  cap: <path d={arcs(16, 49, 10.5, false)} />,
  bloom: <path d={arcs(12, 39.5, 10.8, true)} />,
  diamond: <rect x="17" y="17" width="66" height="66" rx="10" transform="rotate(45 50 50)" />,
};
export type BaseName = keyof typeof bases;

/** One-colour symbols, painted with currentColor. */
export const glyphs = {
  face: (
    <>
      <circle cx="50" cy="50" r="28" fill="none" stroke="currentColor" strokeWidth="3" />
      <g className={s.eyes} fill="currentColor"><ellipse cx="42" cy="43" rx="3.8" ry="7" /><ellipse cx="58" cy="43" rx="3.8" ry="7" /></g>
      <path d="M33 56c4 9 10 13 17 13s13-4 17-13" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  molecule: (
    <g fill="currentColor">
      <path d="M31 31l38 38M69 31L31 69" stroke="currentColor" strokeWidth="13" />
      {[[30, 30], [70, 30], [30, 70], [70, 70]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="10.5" />)}
      {[[50, 27], [50, 73], [27, 50], [73, 50]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="6.5" />)}
    </g>
  ),
  star: <path d={star(8, [39, 9])} fill="currentColor" />,
  sparkle: <path d={star(4, [38, 8, 21, 8])} fill="currentColor" />,
  globe: (
    <g fill="none" stroke="currentColor" strokeWidth="2.6">
      <circle cx="50" cy="50" r="33" /><ellipse cx="50" cy="50" rx="14" ry="33" /><path d="M50 17v66M17 50h66M24 30c14 9 38 9 52 0M24 70c14-9 38-9 52 0" />
    </g>
  ),
  trio: <g fill="currentColor"><circle cx="50" cy="33" r="13" /><circle cx="34" cy="60" r="13" /><circle cx="66" cy="60" r="13" /></g>,
  rays: <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">{around(16, "M50 14v29")}</g>,
  asterisk: <g stroke="currentColor" strokeWidth="7" strokeLinecap="round">{around(8, "M50 50V18")}</g>,
  clover: <g stroke="currentColor" strokeWidth="13" strokeLinecap="round">{around(8, "M50 50V25")}</g>,
  wedges: <g fill="currentColor">{around(8, "M48.5 42L44.5 14h11L51.5 42z")}</g>,
  gem: <g fill="currentColor">{around(8, "M50 47l-7.5-22L50 12l7.5 13z")}</g>,
  rings: <g fill="none" stroke="currentColor" strokeWidth="2.6">{[32, 44, 56, 68].map((y) => <ellipse key={y} cx="50" cy={y} rx="34" ry="11" />)}</g>,
  pinwheel: <g fill="currentColor">{around(4, "M50 50V16c15 0 24 11 22 22-2 9-11 12-22 12z")}</g>,
  petals: <g fill="currentColor"><ellipse cx="50" cy="50" rx="11.5" ry="37" transform="rotate(45 50 50)" /><ellipse cx="50" cy="50" rx="11.5" ry="37" transform="rotate(-45 50 50)" /></g>,
  arch: <path d="M19 40h20a11 11 0 0 0 22 0h20a31 31 0 0 1-62 0z" fill="currentColor" />,
  heart: <path d={heart} fill="currentColor" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" transform="translate(16 17) scale(0.68)" />,
};
export type GlyphName = keyof typeof glyphs;

type Move = "spin" | "beat" | "rock";
const badge = (base: BaseName, fill: string, glyph: GlyphName, color: string, move: Move = "spin") => (
  <>
    <g className={base === "sun" ? s.turning : undefined} style={{ fill: `var(--badge, ${fill})` }}>{bases[base]}</g>
    <g className={s[move]} style={{ color: `var(--glyph, ${color})` }}>{glyphs[glyph]}</g>
  </>
);
const own = (fallback: string) => `var(--shape, ${fallback})`;

const doodles = {
  /* Badges */
  smiley: badge("sun", YELLOW, "face", INK, "rock"),
  molecule: badge("round", PINK, "molecule", WHITE),
  star: badge("round", BLUE, "star", WHITE),
  globe: badge("cap", GREEN, "globe", INK, "rock"),
  trio: badge("diamond", BLUE, "trio", WHITE, "beat"),
  rays: badge("round", YELLOW, "rays", INK),
  wedges: badge("round", PINK, "wedges", INK),
  sparkle: badge("round", YELLOW, "sparkle", PINK),
  rings: badge("round", GREEN, "rings", WHITE, "beat"),
  pinwheel: badge("sun", BLUE, "pinwheel", WHITE),
  petals: badge("round", GREEN, "petals", YELLOW),
  gem: badge("round", BLUE, "gem", WHITE),
  arch: badge("diamond", PINK, "arch", YELLOW, "rock"),
  clover: badge("bloom", GREEN, "clover", INK),
  asterisk: badge("cap", PINK, "asterisk", WHITE),

  /* Objects */
  megaphone: (
    <g className={s.rock}><g transform="rotate(-20 50 50)">
      <path d="M28 58h15l6 24q1 4-3 4h-7q-3 0-4-3z" fill={own(PINK)} />
      <path d="M16 36h14L74 14v68L30 60H16q-10 0-10-9v-6q0-9 10-9z" fill={own(PINK)} />
      <ellipse cx="74" cy="48" rx="13" ry="34" fill={own(PINK)} /><ellipse cx="75" cy="48" rx="8" ry="27" fill={INK} />
    </g></g>
  ),
  love: (
    <>
      <path d="M16 12h68q12 0 12 12v38q0 12-12 12H60L50 90 40 74H16Q4 74 4 62V24q0-12 12-12z" fill={own("var(--pink-pastel)")} />
      <g className={s.beat}><path d={heart} fill={PINK} transform="translate(26 19) scale(0.48)" /></g>
    </>
  ),
  bolt: <path className={s.rock} d="M66 5L20 56h25L31 95l50-54H54z" fill={own(YELLOW)} stroke={own(YELLOW)} strokeWidth="4" strokeLinejoin="round" />,
  quote: <g className={s.beat} fill={own(WHITE)}><path d="M8 82V52C8 32 18 20 38 15l5 13c-9 3-13 9-13 16h14v38z" /><path d="M54 82V52c0-20 10-32 30-37l5 13c-9 3-13 9-13 16h14v38z" /></g>,
  thumb: <path className={s.rock} d="M40 42c10-8 14-18 13-30 0-9 14-10 17 1 2 9 0 18-3 25h18a8 8 0 0 1 4 15 8 8 0 0 1-2 14 8 8 0 0 1-5 13c0 7-4 11-12 11H46C28 91 13 82 12 66c0-14 14-21 28-24z" fill={own(GREEN)} />,
  hash: <path className={s.rock} d="M38 14L26 86M72 14L60 86M16 36h72M12 64h72" stroke={own(WHITE)} strokeWidth="14" fill="none" />,
  /* The mouse pointer in globals.css (--pointer) has the same outline. */
  cursor: <path className={s.tap} d="M15 10L89 37q8 4 0 8L57 56 45 89q-4 8-8 0L10 16q-2-8 5-6z" fill={own(PINK)} stroke={INK} strokeWidth="7" strokeLinejoin="round" />,
  forward: <g className={s.go} fill={own(WHITE)} stroke={own(WHITE)} strokeWidth="6" strokeLinejoin="round"><path d="M12 22l38 28-38 28z" /><path d="M50 22l38 28-38 28z" /></g>,
  camera: (
    <>
      <g fill={own(GREEN)}><rect x="4" y="32" width="92" height="54" rx="10" /><rect x="33" y="21" width="34" height="24" rx="8" /><rect x="14" y="24" width="17" height="14" rx="4" /></g>
      <circle cx="50" cy="58" r="20" fill="none" stroke={INK} strokeWidth="4" />
      <g className={s.beat} fill="var(--pink-pastel)"><path d={star(10, [48, 28])} transform="translate(60 6) scale(0.4)" /></g>
    </>
  ),
  film: (
    <g className={s.beat}><rect x="8" y="18" width="84" height="64" rx="12" fill={own(PINK)} /><path d="M41 35l26 15-26 15z" fill={WHITE} stroke={WHITE} strokeWidth="6" strokeLinejoin="round" /></g>
  ),
  grin: (
    <g className={s.rock}>
      <circle cx="50" cy="50" r="46" fill={own(YELLOW)} />
      <g className={s.eyes} fill={INK}><ellipse cx="35" cy="36" rx="6" ry="11" transform="rotate(-14 35 36)" /><ellipse cx="60" cy="33" rx="6" ry="11" transform="rotate(-14 60 33)" /></g>
      <path d="M24 58c18 5 38 2 54-9 2 17-7 30-22 33-16 3-29-7-32-24z" fill={INK} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
    </g>
  ),
  flame: (
    <g className={s.beat}>
      <path d="M56 3c-5 15 17 23 20 42 4-1 6-6 5-12 9 10 13 21 11 33-3 20-20 31-42 31S11 85 8 66C5 46 24 40 25 21c7 4 11 10 12 17C46 30 50 18 56 3z" fill={own("var(--pink-pastel)")} />
      <path d={heart} fill={PINK} transform="translate(27 43) scale(0.46)" />
    </g>
  ),
  trophy: (
    <g className={s.rock}>
      <path d="M28 25H13c0 17 8 25 21 25M72 25h15c0 17-8 25-21 25" fill="none" stroke={own(YELLOW)} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M26 15h48c0 30-6 49-24 49S26 45 26 15zM45 60h10l3 18H42z" fill={own(YELLOW)} /><rect x="28" y="76" width="44" height="17" rx="8" fill={own(YELLOW)} />
      <ellipse cx="50" cy="15" rx="24" ry="8" fill={own(YELLOW)} /><ellipse cx="50" cy="15" rx="17" ry="4" fill={INK} />
    </g>
  ),
  card: (
    <>
      <g transform="rotate(24 50 58)"><path d="M18 34h64q8 0 8 8v34q0 8-8 8H42L28 95V84H18q-8 0-8-8V42q0-8 8-8z" fill={own(WHITE)} /></g>
      <path d={heart} fill={PINK} transform="translate(32 39) rotate(10) scale(0.36)" />
      <g className={s.beat} fill={PINK}><path d={heart} transform="translate(8 6) rotate(-10) scale(0.3)" /><path d={heart} transform="translate(60 3) rotate(14) scale(0.19)" /></g>
    </>
  ),

  resume: (
    <g className={s.rock}>
      <path d="M22 3h40l22 22v63q0 9-9 9H22q-9 0-9-9V12q0-9 9-9z" fill={own(BLUE)} /><path d="M62 3l22 22H69q-7 0-7-7z" fill="var(--blue-pastel)" />
      <g className={s.eyes} fill={INK}><ellipse cx="37" cy="37" rx="4" ry="7.5" /><ellipse cx="55" cy="37" rx="4" ry="7.5" /></g>
      <path d="M30 51c3 8 9 11 16 11s13-3 16-11" fill="none" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
      <path d="M25 76h22M25 86h15" stroke={WHITE} strokeWidth="5" strokeLinecap="round" />
      <g className={s.beat}><path d={star(12, [49, 39])} fill={YELLOW} transform="translate(52 56) scale(0.44)" /><path d={heart} fill={PINK} transform="translate(63.5 68) scale(0.21)" /></g>
    </g>
  ),

  /* Pen marks. The page sets their colour. */
  loop: <path className={s.pen} pathLength="1" d="M3 22C22 8 40 6 42 17s-16 12-14 2S54 8 97 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />,
  swoop: <path className={s.pen} pathLength="1" d="M4 12c12 26 34 36 48 24 11-10-6-22-12-9-5 14 22 24 52 8M78 26l15 8-9 15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />,
};
export type DoodleName = keyof typeof doodles;

const boxes: Partial<Record<DoodleName, string>> = { loop: "0 0 100 34", swoop: "0 0 100 60" };

/** Reacts when it, or a parent marked data-play, is hovered. Always decorative. */
export function Doodle({ name, className = "" }: { name: DoodleName; className?: string }) {
  return <svg viewBox={boxes[name] ?? "0 0 100 100"} className={`${s.doodle} ${className}`} aria-hidden="true" focusable="false">{doodles[name]}</svg>;
}

/** The black sheet of stickers behind the big contact button. */
const sheet: DoodleName[] = [
  "molecule", "smiley", "star", "megaphone", "globe", "love", "rays", "bolt",
  "thumb", "trio", "flame", "asterisk", "hash", "sparkle", "camera", "petals",
  "wedges", "cursor", "gem", "trophy", "pinwheel", "grin", "arch", "forward",
  "card", "rings", "clover", "quote", "molecule", "bolt", "smiley", "thumb",
];
export function StickerSheet({ className = "" }: { className?: string }) {
  return <ul className={`${s.sheet} ${className}`} aria-hidden="true">{sheet.map((name, i) => <li key={i} data-in="pop" style={{ "--i": (i * 5) % 12 } as React.CSSProperties}><Doodle name={name} /></li>)}</ul>;
}
