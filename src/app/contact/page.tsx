import type { Metadata } from "next";
import { Movable } from "@/components/contact/Movable";
import { CopyButton } from "@/components/CopyButton";
import { Handles } from "@/components/Frame";
import { Sticker } from "@/components/home/parts";
import { Icon } from "@/components/Icon";
import { Letters } from "@/components/motion/Letters";
import { contact } from "@/content/contact";
import { site } from "@/content/site";
import s from "./contact.module.css";

export const metadata: Metadata = { title: "Contact", description: `Get in touch with ${site.fullName}.` };

/** The profile name, which is the last part of the link. */
const profile = (href: string) => new URL(href).pathname.split("/").filter(Boolean).pop();

export default function ContactPage() {
  return (
    <main id="main" className={`page wrap ${s.main}`}>
      <h1 className="display"><Letters text="Contact" now /></h1>
      <div className={s.board}>
        <section className={s.part} aria-labelledby="reach">
          <h2 id="reach" className="h5">{contact.reach}</h2>
          <div className={s.me} data-accent="blue">
            <div className={s.who}>
              <p className={s.name}>{site.fullName}</p>
              <p className="muted">{site.role}, {site.company}</p>
            </div>
            <CopyButton value={site.email} className={`btn ${s.copy}`} iconSize={20} side="right" showName />
            {site.phone && <CopyButton value={site.phone} name="Phone" className={`btn ${s.copy}`} iconSize={20} side="right" showName />}
            <Handles />
          </div>
        </section>
        <section className={s.part} aria-labelledby="online">
          <h2 id="online" className="h5">{contact.online}</h2>
          <ul className={s.socials}>
            {site.socials.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noreferrer" className={`btn ${s.social}`} data-accent={l.accent}>
                  <img src={l.logo} alt="" width={44} height={44} />
                  <span className={s.where}>{l.label}<small className="mono">{profile(l.href)}</small></span>
                  <Icon name="out" size={18} />
                </a>
              </li>
            ))}
          </ul>
        </section>
        <div className={s.notes}>
          {contact.notes.map((n) => (
            <Movable key={n.text} label={`Sticky note: ${n.text}`} className={s.note} data-accent={n.accent}>
              <Sticker as="div" now className={`hand ${s.paper}`}>
                <p>{n.text}</p>
                {n.list && <ul>{n.list.map((x) => <li key={x}>{x}</li>)}</ul>}
              </Sticker>
            </Movable>
          ))}
        </div>
      </div>
    </main>
  );
}
