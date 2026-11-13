// Verified owner handoff, 25 October 2026. These are hosted checkout routes,
// never paid-file URLs. Owner approved release and confirmed both products in a
// private-browser cart on 26 October 2026. Paid delivery remains untested here.
export type AudiobookOffer = {
  id: "volume-i" | "volume-ii";
  volume: string;
  priceUsd: number;
  available: boolean;
  checkoutUrl: string;
};

export const audiobookOffers: AudiobookOffer[] = [
  { id: "volume-i", volume: "Volume I", priceUsd: 7, available: true,
    checkoutUrl: "https://payhip.com/buy?link=QMZfk" },
  { id: "volume-ii", volume: "Volume II", priceUsd: 7, available: true,
    checkoutUrl: "https://payhip.com/buy?link=wAYy7" },
];

export const audiobookPlaybackNote = "Works with Apple Books on Mac and VLC on Mac and Windows.";

// Verified public Kindle listings, 29 October 2026. Retail pages showed preorder
// delivery, so link neutrally without promising immediate reading or download.
export const kindleEditions: Record<AudiobookOffer["id"], { amazonUrl: string }> = {
  "volume-i": { amazonUrl: "https://www.amazon.com/dp/B0HPMMQKSJ" },
  "volume-ii": { amazonUrl: "https://www.amazon.com/dp/B0HPMW8H9P" },
};

// Volume I paperback verified live on Amazon, 29 October 2026.
// KDP checked 13 November 2026: Volume II is Publishing, not yet Live.
// No paperback retail URL is available. Never substitute its Kindle ASIN.
export const printEditions = {
  "volume-i": { amazonUrl: "https://www.amazon.com/dp/B0HPPHPJVC", label: "Available on Amazon" },
  "volume-ii": { amazonUrl: null, label: "Publication underway on Amazon" },
} as const;

// Approved print package and KDP pricing, verified against the publishing task.
export const volumeIIPaperback = {
  pages: 334,
  dimensions: "8 × 10 inches",
  production: "Premium color · matte cover",
  isbn: "9798998414916",
  usListPrice: "$54.54",
  availability: "Amazon is preparing the paperback for sale. A purchase link will be added here when the listing is available.",
};
