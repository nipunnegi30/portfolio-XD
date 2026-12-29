/** Chunky, round-ended icons from the same family as the stickers in components/stickers. 24 by 24. */
const line = (d: string, w = 3) => <path d={d} fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
const spokes = (n: number, d: string) => Array.from({ length: n }, (_, i) => <path key={i} d={d} transform={`rotate(${(360 / n) * i} 12 12)`} />);

const icons = {
  /* Pages */
  home: <path d="M10.4 2.6 2.4 9.8c-1 .9-.4 2.5.9 2.5H4v6.9c0 1.3 1 2.3 2.3 2.3h3.2v-4.6a2.5 2.5 0 0 1 5 0v4.6h3.2c1.3 0 2.3-1 2.3-2.3v-6.9h.7c1.3 0 1.9-1.6.9-2.5l-8-7.2a2.4 2.4 0 0 0-3.2 0z" />,
  smile: <path fillRule="evenodd" d="M12 1.5a10.5 10.5 0 1 1 0 21 10.5 10.5 0 0 1 0-21zM8.7 6.5c-1 0-1.7 1.1-1.7 2.5s.7 2.5 1.7 2.5 1.7-1.1 1.7-2.5-.7-2.5-1.7-2.5zm6.6 0c-1 0-1.7 1.1-1.7 2.5s.7 2.5 1.7 2.5S17 10.4 17 9s-.7-2.5-1.7-2.5zM6 13.5c.5 3.3 2.8 5.5 6 5.5s5.5-2.2 6-5.5z" />,
  trio: <><circle cx="12" cy="6.8" r="5" /><circle cx="6.3" cy="16.8" r="5" /><circle cx="17.7" cy="16.8" r="5" /></>,
  pinwheel: <>{spokes(4, "M12 12V1.5c5 0 8 3.7 7.2 7.2-.6 2.6-3.2 3.3-7.2 3.3z")}</>,
  love: <path fillRule="evenodd" d="M5 2.5h14A3.5 3.5 0 0 1 22.5 6v9a3.5 3.5 0 0 1-3.5 3.5h-4.5L12 22.5l-2.5-4H5A3.5 3.5 0 0 1 1.5 15V6A3.5 3.5 0 0 1 5 2.5zM12 15.5l4-4.1a2.7 2.7 0 0 0-4-3.6 2.7 2.7 0 0 0-4 3.6z" />,

  resume: <path fillRule="evenodd" d="M6 1.5h7.8a3 3 0 0 1 2.1.9l4.2 4.2a3 3 0 0 1 .9 2.1v10.8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-15a3 3 0 0 1 3-3zM9 8.2c-.8 0-1.4.9-1.4 2s.6 2 1.4 2 1.4-.9 1.4-2-.6-2-1.4-2zm6 0c-.8 0-1.4.9-1.4 2s.6 2 1.4 2 1.4-.9 1.4-2-.6-2-1.4-2zM7 14.2c.5 2.9 2.3 4.6 5 4.6s4.5-1.7 5-4.6z" />,

  /* Reactions and labels */
  heart: <path d="M12 21.2 3.2 12.4a5.7 5.7 0 0 1 0-8c2.3-2.3 6-2.3 8.2 0l.6.6.6-.6c2.3-2.3 6-2.3 8.2 0a5.7 5.7 0 0 1 0 8z" />,
  thumb: <path d="M9.3 10.2c2.6-2 3.5-4.2 3.3-7.2 0-2.2 3.5-2.5 4.2.2.5 2.2 0 4.3-.8 6h3.8a2.1 2.1 0 0 1 1 3.8 2.1 2.1 0 0 1-.5 3.5 2.1 2.1 0 0 1-1.2 3.3c0 1.7-1 2.7-2.9 2.7h-5.5C6 22.5 2.5 20.3 2.2 16.4c0-3.3 3.4-5 7.1-6.2z" />,
  bolt: <path d="M15.3 1.3 4.5 13.6h6.2L8.3 22.8 20 10h-6.8z" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" />,
  star: <>{spokes(8, "M10.2 12 12 1.2 13.8 12z")}</>,
  forward: <path d="M3.5 5.5 12 12l-8.5 6.5zM12 5.5l8.5 6.5-8.5 6.5z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />,
  person: <><circle cx="12" cy="7.3" r="5.3" /><path d="M2.5 22c0-5 4.2-7.8 9.5-7.8s9.5 2.8 9.5 7.8z" stroke="currentColor" strokeLinejoin="round" /></>,
  folder: <path d="M4 3.5h5.2c.8 0 1.5.3 2 .9L13 6.5h7A2.5 2.5 0 0 1 22.5 9v9a2.5 2.5 0 0 1-2.5 2.5H4A2.5 2.5 0 0 1 1.5 18V6A2.5 2.5 0 0 1 4 3.5z" />,

  /* Controls */
  sun: <><circle cx="12" cy="12" r="5" /><g stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">{spokes(8, "M12 2.3v1.4")}</g></>,
  moon: <path d="M20.7 15.2A9.3 9.3 0 0 1 8.8 3.3a9.3 9.3 0 1 0 11.9 11.9z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />,
  right: line("M4 12h15M13 5.5l6.5 6.5-6.5 6.5"),
  left: line("M20 12H5M11 5.5 4.5 12l6.5 6.5"),
  down: line("M12 4v15M5.5 13l6.5 6.5 6.5-6.5"),
  out: line("M6 18 17.5 6.5M8 5.5h10.5V16"),
  close: line("M5.5 5.5l13 13M18.5 5.5l-13 13"),
  copy: <><path d="M9 3h9a3 3 0 0 1 3 3v9" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /><rect x="3" y="7.5" width="13.5" height="13.5" rx="3" /></>,
  play: <path d="M7 4.5l12.5 7.5L7 19.5z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />,
  plus: line("M12 5v14M5 12h14"),
  minus: line("M5 12h14"),
  check: line("M4 12.5l5.5 5.5L20 6.5", 3.6),
  flip: line("M4 11V9a3 3 0 0 1 3-3h12M15.5 2.5 19 6l-3.5 3.5M20 13v2a3 3 0 0 1-3 3H5M8.5 14.5 5 18l3.5 3.5", 2.6),
};

export type IconName = keyof typeof icons;

/** Arrows fly through when the link or button around them is hovered (globals.css, data-icon). */
export function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" data-icon={name} style={{ flex: "none" }}>
      <g>{icons[name]}</g>
    </svg>
  );
}
