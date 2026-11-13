# Volume II paperback publication update

Eric requested an update to gardensofearth.com for the Volume II paperback.
This change uses the current production baseline, commit
`beadd024049176d310545b1b7b0e72d5dfb9ed4d`, preserving the existing site and hosting.

## Verified state

On 13 November 2026, KDP Bookshelf showed the Volume II paperback as **Publishing**,
with the approved U.S. list price of **$54.54**. Its status explanation says a
confirmation email will be sent when the title goes live. No paperback retailer
link was supplied. Amazon's ISBN search returned no matching paperback, and the
existing Volume II Kindle listing offered no paperback format link.

The retained publishing-task records confirm ISBN **9798998414916**, **334 pages**,
**8 × 10 inches**, **premium color on white paper**, and a **matte cover**. The
existing Volume II website cover is reused. This site update makes no claim of
immediate paperback availability and publishes no guessed retailer URL.

## Website changes

- Books: a publication notice, direct Volume II anchor, print specifications and
  approved U.S. list price replace the old undetailed “Available soon” treatment.
- News: a Volume II cover feature precedes the retained audiobook announcement
  and research story.
- Existing Home/About/Research promotion: a short link to the Volume II details.
- Books and News metadata describe the new information.
- Existing Kindle, Volume I paperback, Payhip and audio-preview links are preserved.
  No prices or settings were changed in KDP or Payhip.

## When the paperback goes live

Verify the exact paperback product page (title, author, format and ISBN) and its
purchase availability. Then replace the null Volume II URL in
`app/books/catalog.ts` with that verified URL and update the forthcoming wording
in `app/books/page.tsx`, `app/book-promotion.tsx`, and `app/paperback-release.tsx`.
The Kindle ASIN `B0HPMW8H9P` is not the paperback link.

## Validation

- Existing 39 tests passed.
- Next 16.4.1 production build and TypeScript checks passed.
- Separate read-only review found a News CTA specificity issue, which was fixed;
  the rendered CTA has white text on the established dark green background.
- Browser checked News at desktop and mobile sizes and the Books anchor at a
  measured 390 CSS-pixel viewport. No horizontal overflow; cover loaded; existing
  external edition links retained. Temporary viewport override was reset.

The first local build used a dependency symlink rejected by Turbopack. An isolated
copy of the existing locked dependencies resolved that setup issue. A sandboxed
build then stalled on external build resources; the normal approved build with
network access passed. No dependencies or application build settings changed.
