import Image from "next/image";
import Link from "next/link";
import SiteHeader from "../site-header";
import AudioPreview from "../audio-preview";
import { bookTitle, chapter9Preview, readingNote, referenceNote } from "../book-copy";
import { pageMetadata } from "../site-metadata";
import volumeI from "../../public/images/books/volume-i.webp";
import volumeII from "../../public/images/books/volume-ii.webp";
import { audiobookOffers, audiobookPlaybackNote, kindleEditions, printEditions, volumeIIPaperback, type AudiobookOffer } from "./catalog";
import styles from "./books.module.css";

export const metadata = {
  ...pageMetadata("Books | Gardens of Earth", "Explore Eric Storm’s Gardens of Earth in paperback, Kindle and audio. Volume II’s 334-page color paperback is being published on Amazon; see edition details and updates.", "/books"),
  robots: { index: true, follow: true },
};

const volumes = [
  { name: "Volume I", image: volumeI, title: "The ground beneath the vision", description: "Water, infrastructure, contamination, inhabited terrain, and the work of learning to build and care. The first volume develops the physical and technical questions behind Vascular Los Angeles, connecting imagined city life with the systems that would have to support it." },
  { name: "Volume II", image: volumeII, title: "Movement, public life, and the path to proof", description: "Mobility, heat, canopy, culture, financing, public power, and the right to remain. The second volume connects the city’s daily experience with stewardship, proposed pilots, and a gradual roadmap governed by evidence and the ability to maintain what is built." },
];

function AudiobookPurchase({ offer }: { offer: AudiobookOffer }) {
  const statusId = `${offer.id}-availability`;
  const formatId = `${offer.id}-playback`;
  return (
    <div className={styles.offer}>
      <h3>Full M4B audiobook</h3>
      <p className={styles.price}>${offer.priceUsd} <span>USD</span></p>
      <p id={formatId}>{audiobookPlaybackNote}</p>
      {offer.available ? (
        <a className={styles.purchaseButton} href={offer.checkoutUrl} aria-describedby={`${formatId} ${statusId}`}>Buy {offer.volume} audiobook</a>
      ) : (
        <button className={styles.purchaseButton} type="button" disabled
          aria-label={`${offer.volume} audiobook purchase unavailable`} aria-describedby={`${formatId} ${statusId}`}>
          Purchase unavailable
        </button>
      )}
      <p id={statusId} className={styles.offerStatus}>
        {offer.available ? "Continue to Payhip to purchase this audiobook." : "Not available for purchase yet."}
      </p>
    </div>
  );
}

export default function BooksPage() {
  return (
    <div className={styles.page} id="top" tabIndex={-1}>
      <a className={styles.skipLink} href="#books-content">Skip to Books</a>
      <SiteHeader currentPage="Books" subtitle="Books & audio" />
      <main id="books-content" className={styles.inner} tabIndex={-1}>
        <header className={styles.intro}>
          <p className={styles.eyebrow}>The books · Eric Storm</p>
          <h1>Gardens of Earth</h1>
          <p className={styles.subtitle}>{bookTitle}</p>
          <p className={styles.lead}>A two-volume exploration of how a city could become a connected life-support system: shaded, water-literate, human-centered, and cared for over time.</p>
          <p className={styles.releaseNotice}><strong>Volume II is coming to paperback.</strong> A {volumeIIPaperback.pages}-page, full-color edition is being published on Amazon. <a href="#volume-ii">Explore the edition →</a></p>
          <nav className={styles.sectionNav} aria-label="Books sections">
            <a href="#volumes">Explore the volumes</a><a href="#reading">For readers and builders</a><a href="#audio">Listen to a preview</a>
          </nav>
        </header>
        <section id="volumes" className={styles.volumes} aria-label="The two volumes">
          {volumes.map((volume, index) => {
            const offer = audiobookOffers[index];
            const print = printEditions[offer.id];
            return (
              <article id={offer.id} className={styles.volume} key={offer.id} aria-labelledby={`${offer.id}-title`}>
                <Image src={volume.image} alt={`Gardens of Earth, ${volume.name}, by Eric Storm.`}
                  sizes="(max-width: 640px) 180px, (max-width: 1100px) 200px, 180px" placeholder="blur" />
                <div>
                  <p className={styles.eyebrow}>{volume.name}</p>
                  <h2 id={`${offer.id}-title`}>{volume.title}</h2>
                  <p>{volume.description}</p>
                  <AudiobookPurchase offer={offer} />
                  <div className={styles.printEdition}>
                    <h3>Kindle ebook</h3>
                    <a className={styles.purchaseButton} href={kindleEditions[offer.id].amazonUrl}
                      aria-label={`View ${volume.name} Kindle edition on Amazon`} aria-describedby={`${offer.id}-kindle-availability`}>
                      View Kindle edition on Amazon
                    </a>
                    <p id={`${offer.id}-kindle-availability`} className={styles.offerStatus}>See Amazon for current availability and delivery.</p>
                  </div>
                  <div className={styles.printEdition}>
                    <h3>Paperback</h3>
                    {offer.id === "volume-ii" ? (
                      <dl className={styles.editionDetails}>
                        <div><dt>Edition</dt><dd>{volumeIIPaperback.pages} pages · {volumeIIPaperback.dimensions}</dd></div>
                        <div><dt>Print</dt><dd>{volumeIIPaperback.production}</dd></div>
                        <div><dt>U.S. list price</dt><dd>{volumeIIPaperback.usListPrice}</dd></div>
                        <div><dt>ISBN</dt><dd>{volumeIIPaperback.isbn}</dd></div>
                      </dl>
                    ) : null}
                    {print.amazonUrl ? (
                      <>
                        <a className={styles.purchaseButton} href={print.amazonUrl}
                          aria-label={`View ${volume.name} paperback on Amazon`} aria-describedby={`${offer.id}-paperback-availability`}>
                          View paperback on Amazon
                        </a>
                        <p id={`${offer.id}-paperback-availability`} className={styles.offerStatus}>See Amazon for current availability, pricing and delivery.</p>
                      </>
                    ) : <><p className={styles.printStatus}>{print.label}</p><p className={styles.offerStatus}>{volumeIIPaperback.availability}</p></>}
                  </div>
                </div>
              </article>
            );
          })}
        </section>
        <section id="reading" className={styles.reading} aria-labelledby="reading-title">
          <p className={styles.eyebrow}>For readers and builders</p>
          <h2 id="reading-title">A vision to explore. A reference to return to.</h2>
          <div className={styles.prose}><p>{readingNote}</p><p>{referenceNote}</p><p>Eric Storm conceived the framework and directed the manuscript’s research and development. AI assisted with research, drafting, and illustrations. The audiobook uses AI narration. The illustrations are concept studies; they depict proposed environments rather than completed projects.</p></div>
          <div className={styles.links}><Link href="/research">Explore the research synthesis</Link><Link href="/about#author">About Eric Storm and the project</Link></div>
        </section>
        <section id="audio" className={styles.audioSection} aria-labelledby="audio-title">
          <p className={styles.eyebrow}>Hear the ideas</p><h2 id="audio-title">A Boat on the River</h2>
          <p className={styles.prose}>Listen to a short excerpt from Volume I, Chapter 9. Load the controls when you are ready; nothing plays automatically.</p>
          <div className={styles.samples}><article><AudioPreview sample={chapter9Preview} /></article></div>
        </section>
      </main>
      <footer className={`${styles.inner} ${styles.footer}`}><Link href="/">Gardens of Earth</Link><Link href="/research">Research</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link><a href="#top">Back to top</a></footer>
    </div>
  );
}
