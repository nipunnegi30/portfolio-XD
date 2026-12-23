import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Frame } from "@/components/Frame";
import { ImageSlot } from "@/components/ImageSlot";
import { about } from "@/content/about";
import { site } from "@/content/site";
import s from "./about.module.css";

export const metadata: Metadata = { title: "About me", description: `Who ${site.fullName} is, and what they can do for you.` };

export default function AboutPage() {
  return (
    <>
      <main id="main" className="page">
        <div className="wrap">
          <h1 className="display">About me</h1>
          <div className={s.intro}>
            <div className={s.bio}>
              <p className="h4">{site.intro}</p>
              {about.bio.map((p) => <p key={p}>{p}</p>)}
              {site.resume && <a className="btn btn-solid" href={site.resume}>Download resume</a>}
            </div>
            <figure className={s.photo} data-accent="yellow">
              <Frame pad><div className={s.portrait}><ImageSlot picture={about.portrait} sizes="(max-width: 809px) 100vw, 420px" priority /></div></Frame>
              <figcaption className="hand">{about.portraitNote}</figcaption>
            </figure>
          </div>
        </div>

        <section aria-labelledby="services" className={s.gap}>
          <div className="wrap"><h2 id="services" className="h3">What I can do for you</h2></div>
          <ul className={s.services}>
            {about.services.map((v) => (
              <li key={v.name} data-accent={v.accent}>
                <h3 className="title">{v.name}</h3>
                <p className="h5">{v.text}</p>
                <ul>{v.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="process" className={`wrap ${s.gap}`}>
          <h2 id="process" className="h3">How I work</h2>
          <ol className={s.process}>
            {about.process.map((v, i) => (
              <li key={v.name} data-accent={v.accent}>
                <span className={s.node}>{i + 1}</span>
                <h3 className="h4">{v.name}</h3>
                <p className="muted">{v.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="history" className={`wrap ${s.gap}`}>
          <h2 id="history" className="h3">Where I have been</h2>
          <ol className={s.history}>
            {about.history.map((h) => (
              <li key={h.place}>
                <p>{h.from} to {h.to}</p>
                <div><h3 className="h5">{h.place}</h3><p className="muted">{h.role}</p></div>
                <p className="muted">{h.text}</p>
              </li>
            ))}
          </ol>
        </section>
      </main>
      <Footer />
    </>
  );
}
