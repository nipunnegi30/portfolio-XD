import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Icon } from "@/components/Icon";
import { ImageSlot } from "@/components/ImageSlot";
import { StretchName } from "@/components/StretchName";
import { about } from "@/content/about";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import s from "./home.module.css";

export default function Home() {
  return (
    <>
      <main id="main">
        <section className={`wrap ${s.hero}`}>
          <StretchName name={site.displayName} />
          <div className={s.below}>
            <p className="h4">{site.intro}</p>
            <div className={s.side}>
              <p className="muted">{site.role}, {site.city}</p>
              <div className={s.actions}>
                <Link className="btn btn-solid" href="/projects">See projects</Link>
                <Link className="btn" href="/contact">Contact me</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="wrap section" aria-labelledby="work">
          <h2 id="work" className="title">Recent work</h2>
          <ul className={s.work}>
            {projects.map((p, i) => (
              <li key={p.slug} data-accent={p.accent}>
                <Link href={`/projects/${p.slug}`} className={s.card}>
                  <span className={s.pic}><ImageSlot picture={p.hero} sizes={i === 0 ? "(max-width: 809px) 100vw, 1240px" : "(max-width: 809px) 100vw, 410px"} /></span>
                  <span className={s.text}><h3 className={i === 0 ? "h3" : "h4"}>{p.name}</h3><span>{p.summary}</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className={`wrap ${s.about}`} aria-labelledby="do">
          <h2 id="do" className="h3">I can help with</h2>
          <ul>{about.services.map((v) => <li key={v.name} data-accent={v.accent}><h3 className="h5">{v.name}</h3><p>{v.text}</p></li>)}</ul>
          <Link className="btn" href="/about">More about me<Icon name="right" size={16} /></Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
