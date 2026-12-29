import Link from "next/link";
import { Icon } from "@/components/Icon";
import { home } from "@/content/home";
import { site } from "@/content/site";
import { Letters } from "@/components/motion/Letters";
import { Doodle, StickerSheet } from "@/components/stickers/Doodle";
import { Mascot } from "@/components/stickers/Mascot";
import { Avatar } from "./parts";
import s from "./Talk.module.css";

/** The closing "Let's talk" and contact panel. Home and About me both end with it. */
export function Talk() {
  const { talk } = home;
  return (
    <>
      <section className={s.talk} aria-labelledby="talk">
        <div className={s.buddy} data-in="pop"><Mascot /></div>
        <div>
          <h2 id="talk" className={`title ${s.talkTitle}`}><Letters text={talk.title} /></h2>
          <p>{talk.text}</p>
        </div>
      </section>

      <section className={s.contact} aria-label={talk.button}>
        <div className={s.panel}><StickerSheet /></div>
        <div className={s.comment} data-in="pop" data-play>
          <p>Comment</p>
          <Avatar picture={home.me} size={48} />
          <div>
            <p>{site.firstName}</p>
            <p>{talk.comment}</p>
            <span className={s.like} aria-hidden="true"><Icon name="bolt" size={16} />1</span>
          </div>
        </div>
        <Link href="/contact" className={`title ${s.big}`} data-accent="blue" data-play data-magnet>
          <span><Doodle name="card" /></span><b>{talk.button}</b><span><Doodle name="forward" /></span>
        </Link>
      </section>
    </>
  );
}
