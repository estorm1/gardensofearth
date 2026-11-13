import Image from "next/image";
import Link from "next/link";
import cover from "../public/images/books/volume-ii.webp";
import { volumeIIPaperback } from "./books/catalog";
import styles from "./paperback-release.module.css";

export default function PaperbackRelease() {
  return (
    <article className={styles.release} id="volume-ii-paperback" aria-labelledby="paperback-release-title">
      <div className={styles.inner}>
        <Link className={styles.coverLink} href="/books#volume-ii" aria-label="Explore Gardens of Earth, Volume II">
          <Image src={cover} alt="Gardens of Earth, Volume II, by Eric Storm." sizes="(max-width: 640px) 160px, 240px" placeholder="blur" />
        </Link>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>Book news · Volume II</p>
          <h2 id="paperback-release-title">Volume II is coming to paperback.</h2>
          <p className={styles.subtitle}>Movement, public life, and the path to proof.</p>
          <p>Rail, modular transport and shaded waterways connect the neighborhoods envisioned in the second volume of <em>Gardens of Earth</em>. Eric Storm explores how those places could be financed, governed and maintained, with housing protections and public life at the center of their development.</p>
          <p>The illustrated paperback brings that exploration to a {volumeIIPaperback.pages}-page, full-color edition. Amazon is preparing it for sale.</p>
          <dl className={styles.details}>
            <div><dt>Format</dt><dd>{volumeIIPaperback.dimensions}<br />{volumeIIPaperback.production}</dd></div>
            <div><dt>U.S. list price</dt><dd>{volumeIIPaperback.usListPrice}</dd></div>
          </dl>
          <Link className={styles.action} href="/books#volume-ii">Explore Volume II <span aria-hidden="true">↗</span></Link>
          <p className={styles.note}>Paperback purchase link to follow. The Kindle edition and M4B audiobook are available on the Books page.</p>
        </div>
      </div>
    </article>
  );
}
