import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "../../site-header";
import { pageMetadata, siteUrl } from "../../site-metadata";
import { cityMassStory } from "../../research/city-mass-shared-infrastructure/summary";
import { babylonStory as story } from "./summary";
import styles from "./article.module.css";

const url = siteUrl + story.path;
const organization = { "@type": "Organization", name: "Gardens of Earth", url: siteUrl };
const preview = {
  url: siteUrl + "/images/babylon/hanging-gardens-of-babylon-social.jpg",
  width: 1200,
  height: 630,
  alt: story.imageAlt,
};
const film = {
  "@type": "VideoObject",
  "@id": url + "#film",
  name: "Hanging Gardens of Babylon in 4K | How Could They Have Worked?",
  alternateName: "A Mountain for a Queen",
  description: "A Gardens of Earth short documentary follows the water up six terraces and looks beneath the trees at the rooms and structure of a proposed modern garden.",
  url: "https://www.youtube.com/watch?v=SyL9gcY_ipE",
  embedUrl: "https://www.youtube-nocookie.com/embed/SyL9gcY_ipE",
  thumbnailUrl: siteUrl + story.image,
  uploadDate: "2026-12-29T19:31:46-08:00",
  duration: "PT2M31S",
  inLanguage: "en",
  publisher: organization,
};

export const metadata: Metadata = {
  ...pageMetadata(story.title, story.description, story.path),
  authors: [{ name: organization.name, url: siteUrl }],
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large" } },
  openGraph: {
    title: story.headline, description: story.description, url,
    siteName: organization.name, type: "article", locale: "en_US", section: "News",
    authors: [siteUrl], publishedTime: story.publishedOn, images: [preview],
  },
  twitter: {
    card: "summary_large_image", title: story.headline,
    description: story.description, images: [preview],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "NewsArticle",
      "@id": url + "#article",
      mainEntityOfPage: url,
      headline: story.headline,
      description: story.description,
      datePublished: story.publishedOn,
      author: organization,
      publisher: organization,
      articleSection: "News",
      inLanguage: "en-US",
      image: [siteUrl + story.image, preview.url],
      video: { "@id": film["@id"] },
    },
    film,
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "News", item: siteUrl + "/news" },
        { "@type": "ListItem", position: 3, name: story.headline, item: url },
      ],
    },
  ],
};

export default function BabylonArticle() {
  return (
    <div className={styles.page} id="top">
      <a className={styles.skip} href="#article">Skip to article</a>
      <SiteHeader currentPage="News" subtitle="Architecture & engineering" />
      <main className={styles.main} id="article" tabIndex={-1}>
        <nav className={styles.crumbs} aria-label="Breadcrumb">
          <Link href="/">Home</Link><span aria-hidden="true">/</span>
          <Link href="/news">News</Link><span aria-hidden="true">/</span>
          <span aria-current="page">Hanging Gardens of Babylon</span>
        </nav>
        <article aria-labelledby="headline">
          <header className={styles.intro}>
            <div>
              <p className={styles.eyebrow}>Architectural and engineering study</p>
              <h1 id="headline">{story.headline}</h1>
              <p className={styles.deck}>
                How could a room’s ceiling become the ground beneath a mature tree?
                Our new study follows water from the moat to the treetops.
              </p>
              <p className={styles.byline}>
                By <Link href="/about">Gardens of Earth</Link> · <time dateTime={story.publishedOn}>{story.publishedLabel}</time>
              </p>
            </div>
            <figure id="film" className={styles.film}>
              <iframe
                title="A Mountain for a Queen — a Gardens of Earth documentary about the Hanging Gardens of Babylon"
                src={film.embedUrl}
                width="960"
                height="540"
                allow="encrypted-media; picture-in-picture; web-share"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
              <figcaption>
                <span><strong>{film.alternateName}</strong> · 2:31 · English captions</span>
                <a href={film.url}>Watch on YouTube <span aria-hidden="true">↗</span></a>
              </figcaption>
            </figure>
          </header>
          <div className={styles.body}>
            <p>
              In our Hanging Gardens of Babylon reconstruction, water spills over the
              edge of a terrace. One flight down, you can look up at a dry ceiling
              beneath that garden. Today we’re releasing <em>A Mountain for a Queen</em>,
              a short documentary about what lies between those two places.
            </p>
            <p>
              At Gardens of Earth, one of the Seven Wonders of the Ancient World prompted
              a question about future cities. How can we engineer the ground itself so
              that a living landscape can thrive above inhabited rooms?
            </p>
            <section>
              <h2>A queen, a mountain and two cities</h2>
              <p>
                In the best-known telling, Queen Amytis missed the wooded hills of Media.
                On the flat plain of the Euphrates, King Nebuchadnezzar II gave her a
                mountain. He raised a series of terraces above his palace and planted them
                with trees.
              </p>
              <p>
                The Babylonian
                priest Berossus wrote nearly three centuries after Nebuchadnezzar’s death.
                In the <a href="https://lexundria.com/j_ap/1.141/wst">passage preserved by Josephus</a>,
                the queen grew up in Media and the king made a garden that resembled
                mountain country. The passage leaves her unnamed. Her name and her
                homesickness belong to the legend as we tell it today.
              </p>
              <p>
                Archaeologists have uncovered palaces at Babylon and recovered
                the <a href="https://isaw.nyu.edu/exhibitions/ishtar-gate/objects/brick-lion-2">glazed brick lions</a> that
                lined its Processional Way. Neither the excavations nor the surviving
                inscriptions of Nebuchadnezzar securely identify the garden described by
                classical writers.
              </p>
              <p>
                At Nineveh, farther north, the Assyrian king Sennacherib described a royal
                garden modeled on a mountain landscape. <a href="https://archaeology.org/issues/november-december-2025/collection/hanging-garden/secrets-of-the-seven-wonders/">Palace reliefs</a> show
                trees on rising ground. Archaeologists traced a canal across
                the <a href="https://isac.uchicago.edu/publications/sennacheribs-aqueduct-jerwan">stone aqueduct at Jerwan</a> toward
                Nineveh. Assyriologist <a href="https://www.cambridge.org/core/journals/iraq/article/abs/nineveh-babylon-and-the-hanging-gardens-cuneiform-and-classical-sources-reconciled1/C024A9417036B87AB6D772A98274E0D0">Stephanie Dalley proposes</a> that
                later writers attached the memory of this garden to Babylon. The aqueduct confirms the scale of Assyrian waterworks. The Wonder’s
                location remains uncertain.
              </p>
            </section>
            <section>
              <h2>Arriving by water</h2>
              <figure className={styles.wide}>
                <Image src={story.image} width={1920} height={1080} sizes="(max-width: 1000px) 94vw, 940px" alt={story.imageAlt} />
                <figcaption>Our interpretation of the Hanging Gardens. A descending channel breaks the line of the terraces below the summit pavilion.</figcaption>
              </figure>
              <p>
                We chose Babylon as the setting for an interpretive reconstruction. From
                a low timber ferry, the first things you see are the brick walls at the
                waterline. The boat has a shallow draft, upturned ends and a woven reed
                canopy. It is our interpretation of traditional river transport. Behind it,
                three bridges cross the moat to the garden island. Beyond the quays, two
                blocks of courtyard houses and shaded shops give the terraces their scale.
              </p>
              <p>
                Step into the palace and the lions from the Processional Way appear
                indoors. We borrowed the ancient motif and chose its position in the hall.
                In a house across the water, a patterned hanging runs above a cushioned
                bench. We chose the colors, arranged the furniture and lit the doorway
                to suggest an afternoon at home.
              </p>
              <figure>
                <Image src="/images/babylon/west-quay-reception-room.webp" width={1600} height={900} sizes="(max-width: 800px) 94vw, 720px" alt="Low tables, turquoise vessels and a cushioned bench beneath a patterned wall hanging in the west-quay reception room." />
                <figcaption>A reception room in our reconstruction of a house on the western quay. Two aligned doorways frame a glimpse of the courtyard.</figcaption>
              </figure>
              <p>
                In Blender we could remove a roof, trace a stair and cut a section
                straight through the hill. In Unreal Engine 5.9 we brought the camera
                down to eye level. From the boat, a
                cascade tells you which way the water is going. From the top, you have
                to ask how it got there.
              </p>
            </section>
            <section>
              <h2>How could water climb?</h2>
              <p>
                In <a href="https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Strabo/16A%2A.html#1.5"><cite>Geography</cite> 16.1.5</a>,
                Strabo describes screws beside a stairway drawing water from the
                Euphrates. He wrote centuries after Nebuchadnezzar. Even Archimedes,
                the third-century BCE mathematician whose name the pump bears, lived
                long after the king. Scholars <a href="https://wiki.fysik.dtu.dk/~askhl/files/teknhist/44.1dalley.pdf#page=12">disagree about the origins of the water screw</a>.
                Strabo gives us a clue to ancient engineering, but the original irrigation
                machinery remains unknown.
              </p>
              <p>
                Watch the lower end of an <a href="https://authors.library.caltech.edu/records/y9skc-3z683">Archimedes screw</a> as
                it turns. A curved blade dips into the pool and traps a pocket of water
                against the inclined trough. The water settles into the lowest part of
                the pocket. With each turn, that low point moves farther uphill until the
                water spills into the next basin.
              </p>
              <figure>
                <Image src="/images/babylon/paired-archimedes-screws.webp" width={1500} height={960} sizes="(max-width: 800px) 94vw, 720px" alt="Two parallel screw pumps rise from the moat between maintenance stairs at the first lift in the modern proposal." />
                <figcaption>Modern proposal. Each pair of screws shares one lift. The stairs give crews access alongside the machinery.</figcaption>
              </figure>
              <p>
                Here we leave the historical accounts. Our modern proposal puts twelve
                solar-powered Archimedes screws on the east side of the garden. Two
                screws work side by side at each of six stages. Each pair lifts water
                5.4 meters, for a total rise of 32.4 meters. The same water passes
                through each stage, so the heights add up while the design flow stays
                at 240 liters per second.
              </p>
              <p>
                At the summit the flow divides. Gravity carries water down two open
                channels to the moat. Separate filtered, metered lines deliver water
                below the soil surface to the roots. Gardeners could adjust irrigation
                without changing the cascade. Evaporation and plant use would still
                draw down the water supply.
              </p>
              <p>
                Solar canopies on the quay would power the pumps. If cloud cover
                reduces output and one pair slows while the next
                keeps turning at full speed, the basin between them can run low.
                Controls would have to balance the stages as sunlight changes. Predicting operating hours would require pump data, hourly solar
                estimates and hydraulic testing.
              </p>
            </section>
            <section>
              <h2>Lithospheric infrastructure begins at the ceiling</h2>
              <p>
                Consider a single room on the third terrace. The spacing of the columns
                helps determine where its walls can go. Upstairs, the same spacing
                determines how far the deck beneath a grove of palms must span. A
                gardener deciding where to put a tree and an architect drawing a
                bedroom are working on opposite faces of the same piece of ground.
              </p>
              <p>
                We call the deliberate engineering of that ground <strong>lithospheric
                infrastructure</strong>. In <Link href="/books"><cite>Vascular Los Angeles and the Biourban Future</cite></Link>,
                we describe it as artificial urban geology. We start by drawing the
                terrain in section. Where can roots spread? Which routes should stay
                dry? How far must someone walk to reach a drain? The answers shape the
                hill, the watercourses and the rooms together.
              </p>
              <figure className={styles.sectionView}>
                <a href="/images/babylon/terrace-section.webp">
                  <Image src="/images/babylon/terrace-section.webp" width={2268} height={857} sizes="(max-width: 1240px) 95vw, 1160px" alt="Cross section through six stepped garden decks showing stacked columns, rooms beneath the planted edges and a rising screw gallery at right." />
                </a>
                <figcaption>The proposed structural spine in section. Follow a column down through the occupied levels to the foundation. Select the drawing to enlarge it.</figcaption>
              </figure>
              <p>
                Take one square bay, six meters on a side. Our sample bed contains
                1.2 meters of growing medium. If that depth covered the full bay at
                our assumed saturated weight of 20 kilonewtons per cubic meter, the
                wet soil alone would weigh about <strong>88 metric tons</strong>.
                That estimate tells us how much the garden asks of the structure.
                The deck, trees and people add loads of their own.
              </p>
              <p>
                We propose a <a href="https://www.post-tensioning.org/education/ptapplications/pt101.aspx">post-tensioned concrete</a> deck.
                After the concrete hardens, workers tension steel tendons to put it
                into compression. Beams would transfer the load to columns spaced
                six meters apart in both directions. The columns would carry it down
                to a common foundation raft. Four concrete wall cores would tie the
                tiers together.
              </p>
              <p>
                A tree needs space for roots and air as well as water. In the
                deep planting beds, a <a href="https://water.phila.gov/development/stormwater-plan-review/manual/chapter-4/4-3-green-roofs/">filter and drainage layer</a> would
                let excess water escape while keeping soil out of the outlets.
                Root barriers and protected waterproofing would separate the wet bed
                from the room below. Species selection, soil volume and anchorage
                would need review for each mature tree.
              </p>
              <p>
                Our <Link href="/research#living-terrain">structural spine</Link> is meant
                to last through generations of planting. Gardeners can renew the living
                skin as the trees age. But what if a drain under a palm clogs?
                A crew should be able to reach the outlet from an inspection path,
                clear it and check the joint below without digging up the grove or
                opening the bedroom ceiling. From the river, vines and brickwork can
                conceal the frame behind a natural façade. From a service gallery,
                the structure must remain visible and accessible.
              </p>
              <p>
                The proposal remains conceptual, unbuilt, physically untested and
                uncertified. Structural capacity, foundation conditions and water
                quality require site-specific analysis. The film illustrates the
                intended flow without a validated hydraulic simulation.
              </p>
            </section>
            <section>
              <h2>From a palace hill to Vascular Los Angeles</h2>
              <p>
                In <Link href="/research#vascular-city">Vascular Los Angeles</Link>, we
                extend the idea along a network of corridors. Picture a low planted
                terrace designed to hold stormwater while a higher promenade stays
                open. A service gallery between them could carry protected water lines.
                A shaded arcade could connect a neighborhood to the river, with openings
                for air to move across the walking route.
              </p>
              <p>
                This three-dimensional landscape offers a way to plan urban ecological
                restoration around the daily life of a street. A stretch of canopy
                could connect habitat and shade the walk to a transit stop. To judge
                whether it worked, we would measure <Link href="/research#canopy">radiant heat and airflow</Link> at
                walking height, track tree survival through dry summers and meter the
                water and renewable energy needed to sustain the planting.
              </p>
              <p>
                Drawings of green architecture often show mature trees. One test of
                sustainable architecture is whether the saplings we plant can reach
                that age. Our <Link href={cityMassStory.path}>research on shared infrastructure</Link> raises
                a related question. Does combining uses justify the materials and care
                the structure requires? A <Link href="/research#pilots">pilot corridor</Link> could
                help us compare that proposal with planting directly in existing ground.
              </p>
              <p>
                What Amytis missed, in the story, was a place she knew. For us, the
                promise of ecological infrastructure lies in the possibility that a
                child could grow up walking beneath those trees and return years later
                to find them still growing.
              </p>
              <blockquote>“What would it take to bring a mountain home?”</blockquote>
            </section>
          </div>
        </article>
        <aside className={styles.credits} aria-label="Production notes">
          <p><strong>Film credits.</strong> Gardens of Earth modeled <em>A Mountain for a Queen</em> in Blender,
            rendered it at 1080p in Unreal Engine 5.9 and upscaled it to 4K with Topaz Video AI.
            The film includes AI-assisted imagery and narration generated with ElevenLabs.
            We prepared this article with AI assistance.</p>
        </aside>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      </main>
      <footer className={styles.footer}>
        <Link href="/news">Back to news</Link>
        <Link href="/research">Explore the research</Link>
        <Link href="/books">Books and audiobooks</Link>
        <a href="#top">Back to top</a>
      </footer>
    </div>
  );
}
