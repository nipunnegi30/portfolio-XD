import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { CopyButton } from "@/components/CopyButton";
import { Icon } from "@/components/Icon";
import { site } from "@/content/site";
import s from "./contact.module.css";

export const metadata: Metadata = { title: "Contact", description: `Get in touch with ${site.fullName}.` };

export default function ContactPage() {
  return (
    <main id="main" className="page wrap">
      <h1 className="display">Contact</h1>
      <div className={s.grid}>
        <ContactForm />
        <div className={s.side}>
          <div><h2 className="h5">Prefer to write it yourself?</h2><CopyButton value={site.email} className="btn" /></div>
          <div><h2 className="h5">Find me online</h2><ul>{site.socials.map((l) => <li key={l.label}><a className="btn" href={l.href} target="_blank" rel="noreferrer">{l.label}<Icon name="out" size={16} /></a></li>)}</ul></div>
          <div><h2 className="h5">Where I am</h2><p>{site.city}</p></div>
        </div>
      </div>
    </main>
  );
}
