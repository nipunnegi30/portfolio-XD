import Link from "next/link";
import { nav, site } from "@/content/site";
import { CopyButton } from "./CopyButton";
import { Handles } from "./Frame";
import { Icon } from "./Icon";
import { Letters } from "./motion/Letters";
import s from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={s.footer}>
      <div className="wrap">
        <h2 className="title"><Letters text="Say hello" /></h2>
        <div className={s.box} data-in="marquee">
          <div>
            <p className="h5">Open to new work</p>
            <div className={s.row}>
              <CopyButton value={site.email} className={`mono ${s.pill}`} />
              {site.phone && <CopyButton value={site.phone} name="Phone" className={`mono ${s.pill}`} />}
            </div>
          </div>
          <div>
            <p className="h5">Find me online</p>
            <div className={s.row}>
              {site.socials.map((l) => (
                <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className={`mono ${s.pill}`}>
                  {l.label}<Icon name="out" size={14} />
                </a>
              ))}
            </div>
          </div>
          <Handles />
        </div>
        <div className={s.base}>
          <p>© {new Date().getFullYear()} {site.fullName}</p>
          <ul className={s.row}>
            {nav.map((n) => (
              <li key={n.href}>
                {n.newTab
                  ? <a className="link" href={n.href} target="_blank" rel="noreferrer">{n.label}<span className="sr"> (opens in a new tab)</span></a>
                  : <Link className="link" href={n.href}>{n.label}</Link>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
