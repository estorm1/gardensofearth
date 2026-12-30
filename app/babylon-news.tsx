import Image from "next/image";
import Link from "next/link";
import { babylonStory as story } from "./news/hanging-gardens-of-babylon/summary";
import styles from "./babylon-news.module.css";

export default function BabylonNews() {
  return (
    <section className={styles.feature} id="babylon-news" aria-labelledby="babylon-title">
      <Link href={story.path} className={styles.inner}>
        <Image
          src={story.image}
          alt={story.imageAlt}
          width={1920}
          height={1080}
          sizes="(max-width: 800px) 95vw, (max-width: 1260px) 48vw, 580px"
        />
        <div>
          <p className={styles.eyebrow}>
            Latest news · <time dateTime={story.publishedOn}>{story.publishedLabel}</time>
          </p>
          <h2 id="babylon-title">{story.headline}</h2>
          <p className={styles.description}>
            Could a palace roof support a forest? Our engineering study and short film,
            <em> A Mountain for a Queen</em>, follow water from the moat to the treetops.
          </p>
          <span className={styles.action}>Read the study and watch the film <span aria-hidden="true">→</span></span>
        </div>
      </Link>
    </section>
  );
}
