/** Drawn interface screens for the Spin sample. Replace with exported images of real screens. */
const K = "#111212", D = "#1c1c1c", L = "#454747", W = "#ffffff", M = "#aaabab";
const B = "#36c5f0", G = "#2fbc81", Y = "#ecb22e", P = "#e01e5a";

const t = (x: number, y: number, s: string, size = 12, fill = W, w = 500, anchor: "start" | "middle" | "end" = "start") => (
  <text x={x} y={y} fontSize={size} fill={fill} fontWeight={w} textAnchor={anchor} letterSpacing="-0.02em">{s}</text>
);
const Phone = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <svg viewBox="0 0 240 490" width="100%" aria-hidden="true">
    <rect x="3" y="3" width="234" height="484" rx="34" fill={K} stroke={L} strokeWidth="6" />
    <rect x="86" y="16" width="68" height="16" rx="8" fill="#000" />
    {t(22, 64, title, 20, W, 600)}
    {children}
  </svg>
);
const rows: [string, string, string][] = [["Machine 1", "Free", G], ["Machine 2", "18 min left", B], ["Machine 3", "Free", G], ["Machine 4", "Held", Y], ["Machine 5", "Overdue", P], ["Machine 6", "42 min left", B]];

const screens = {
  machines: (
    <Phone title="2 machines free">
      {rows.map(([n, s, c], i) => (
        <g key={n} transform={`translate(18 ${86 + i * 62})`}><rect width="204" height="54" fill={D} /><rect width="6" height="54" fill={c} />{t(20, 24, n, 14, W, 600)}{t(20, 42, s, 12, M)}</g>
      ))}
    </Phone>
  ),
  book: (
    <Phone title="Machine 3">
      <circle cx="120" cy="180" r="82" fill={D} stroke={B} strokeWidth="8" /><circle cx="120" cy="180" r="54" fill={B} /><path d="M66 184c18-22 36 18 54 0s36-20 54 0a54 54 0 0 1-108 0z" fill={W} />
      {t(120, 304, "Free now", 18, W, 600, "middle")}{t(120, 326, "Third floor, by the window", 12, M, 500, "middle")}
      <rect x="18" y="380" width="204" height="48" fill={B} />{t(120, 409, "Hold for 10 minutes", 14, K, 600, "middle")}
    </Phone>
  ),
  running: (
    <Phone title="Your load">
      <rect x="18" y="86" width="204" height="190" fill={B} />{t(32, 118, "Ready at 7:40 pm", 13, K, 600)}
      <text x="28" y="222" fontSize="104" fontWeight="600" fill={K} letterSpacing="-0.05em">24</text>{t(32, 254, "minutes left", 14, K, 600)}
      <rect x="18" y="290" width="204" height="10" fill={D} /><rect x="18" y="290" width="126" height="10" fill={B} />
      {t(18, 336, "Next in line", 12, M)}{t(18, 358, "Arun, from 7:50 pm", 15, W, 600)}
      <rect x="18" y="380" width="204" height="48" fill="none" stroke={L} strokeWidth="2" />{t(120, 409, "Add 10 minutes", 14, W, 600, "middle")}
    </Phone>
  ),
  done: (
    <Phone title="All done">
      <rect x="18" y="86" width="204" height="190" fill={G} /><path d="M70 180l34 34 68-70" fill="none" stroke={K} strokeWidth="18" />
      {t(18, 316, "Collect by 7:50 pm", 17, W, 600)}{t(18, 340, "Arun is waiting for machine 3.", 12, M)}
      <rect x="18" y="380" width="204" height="48" fill={G} />{t(120, 409, "I have collected it", 14, K, 600, "middle")}
    </Phone>
  ),
  panel: (
    <svg viewBox="0 0 720 400" width="100%" aria-hidden="true">
      <rect width="720" height="400" fill={K} stroke={L} strokeWidth="10" />{t(48, 76, "Machine 3", 26, M, 600)}
      <text x="44" y="190" fontSize="92" fontWeight="600" fill={W} letterSpacing="-0.05em">Meera</text>{t(48, 238, "Held for 8 more minutes", 28, Y, 600)}
      <rect x="48" y="286" width="350" height="66" fill={B} />{t(223, 328, "Tap your fob to start", 26, K, 600, "middle")}
      <circle cx="560" cy="200" r="112" fill={D} stroke={Y} strokeWidth="12" /><circle cx="560" cy="200" r="74" fill={Y} />
    </svg>
  ),
  board: (
    <svg viewBox="0 0 720 460" width="100%" aria-hidden="true">
      <rect width="720" height="460" fill={K} stroke={L} strokeWidth="10" />{t(40, 66, "Laundry, 7:16 pm", 30, W, 600)}
      {rows.map(([n, s, c], i) => (
        <g key={n} transform={`translate(${40 + (i % 3) * 218} ${100 + Math.floor(i / 3) * 170})`}><rect width="204" height="154" fill={c} /><text x="16" y="74" fontSize="72" fontWeight="600" fill={c === P ? W : K} letterSpacing="-0.05em">{i + 1}</text>{t(18, 128, s, 24, c === P ? W : K, 600)}</g>
      ))}
    </svg>
  ),
};
export type ScreenName = keyof typeof screens;
export const wideScreens: ScreenName[] = ["panel", "board"];
export function Screen({ name }: { name: ScreenName }) { return screens[name]; }
