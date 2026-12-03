# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Primary: curious adults reading classic books on their own, who want to understand every word, place, and reference without leaving the page. Important secondary use: high school and college students working through an assigned classic, who need the vocabulary glossed most of all.

## Product Purpose
Open Margins publishes free annotated editions of public-domain classics. A short note sits beside each word, allusion, historical detail, or place a modern reader is likely to stumble on, so the reader keeps reading instead of searching. Success is a reader finishing a hard chapter without opening another tab.

## Positioning
Detailed annotations, including student-friendly vocabulary glosses that most annotated editions skip, released under an open license (CC BY 4.0) so teachers and other projects can reuse every note.

## Operating Context
Long-form reading of one chapter at a time, on laptops and phones. Notes are grouped into four layers (vocab, allusion, history, place) that readers can turn on or off. Notes are drafted with AI and checked against a cited source by AI; no person has reviewed them yet. Draft status is kept in the data, not shown to readers.

## Capabilities and Constraints
- Static site: plain HTML, CSS, and JavaScript, no framework, no build step, deployed to GitHub Pages from `site/`, `texts/`, and `notes/`.
- The author's text is never altered: wording, spelling, and punctuation stay as in the Project Gutenberg source.
- Notes state facts only: no interpretation of themes or symbols, no spoilers beyond the current chapter.
- Library: Lord Jim by Joseph Conrad (1900), all 45 chapters annotated (2,957 draft notes); Heart of Darkness by Joseph Conrad (1899), all three parts annotated (605 draft notes); The Death of Ivan Ilyich by Leo Tolstoy (1886, Constance Garnett translation), all twelve chapters annotated (362 draft notes); Bartleby, the Scrivener by Herman Melville (1853), all six parts annotated (306 draft notes); Siddhartha by Hermann Hesse (1922), all twelve chapters annotated (312 draft notes); The Romantic Poets, the 123 poems of Palgrave’s Golden Treasury Fourth Book (1861) regrouped under twelve poets (732 draft notes); Billy Budd, Sailor by Herman Melville (first published 1924), all thirty chapters annotated (884 draft notes); The Great Gatsby by F. Scott Fitzgerald (1925), all nine chapters annotated (826 draft notes); The Awakening by Kate Chopin (1899), all thirty-nine chapters annotated (672 draft notes); Dr. Jekyll and Mr. Hyde by Robert Louis Stevenson (1886), all ten chapters annotated (529 draft notes); Narrative of the Life of Frederick Douglass (1845), all eleven chapters annotated (328 draft notes); Frankenstein by Mary Shelley (1818; 1831 text), all twenty-eight sections annotated (347 draft notes); The Time Machine by H. G. Wells (1895), all seventeen sections annotated (217 draft notes); The Picture of Dorian Gray by Oscar Wilde (1891), all twenty-one sections annotated (329 draft notes).
- Reader preferences (theme, font, text size, line length, layer toggles) persist in localStorage.

## Brand Commitments
- Name: Open Margins, after the notes readers have always written in the margins of books; here the margins are open to everyone. Logo: an overlapping O and M monogram cut from EB Garamond.
- The feel should stay classic and antique, in a distinctive way. The user ruled out theme-park antique (fake parchment textures, wax seals, quills), anything that makes long reading tiring, and generic web-app styling (cards, pill buttons, dashboards).

## Evidence on Hand
- Text: `texts/lord-jim/ch01.txt` to `ch45.txt` (public domain).
- Notes: `notes/lord-jim/ch1.json` to `ch45.json` (2,957 drafts, none verified yet); `notes/heart-of-darkness/ch1.json` to `ch3.json` (605 drafts, none verified yet); `notes/ivan-ilyich/ch1.json` to `ch12.json` (362 drafts, none verified yet); `notes/bartleby/ch1.json` to `ch6.json` (306 drafts, none verified yet); `notes/siddhartha/ch1.json` to `ch12.json` (312 drafts, none verified yet); `notes/romantic-poets/ch1.json` to `ch12.json` (732 drafts, none verified yet); `notes/billy-budd/ch1.json` to `ch30.json` (884 drafts, none verified yet); `notes/great-gatsby/ch1.json` to `ch9.json` (826 drafts, none verified yet); `notes/awakening/ch1.json` to `ch39.json` (672 drafts, none verified yet); `notes/jekyll-hyde/ch1.json` to `ch10.json` (529 drafts, none verified yet); `notes/frederick-douglass/ch1.json` to `ch11.json` (328 drafts, none verified yet); `notes/frankenstein/ch1.json` to `ch28.json` (347 drafts, none verified yet); `notes/time-machine/ch1.json` to `ch17.json` (217 drafts, none verified yet); `notes/dorian-gray/ch1.json` to `ch21.json` (329 drafts, none verified yet). No verified notes, testimonials, usage numbers, or audit results exist yet; none may be invented.

## Product Principles
1. Reading comes first: nothing competes with the text column for attention.
2. A note answers one question and gets out of the way.
3. Every claim in a note can be checked against a named source.
4. Open by default: notes are meant to be copied and reused.

## Accessibility & Inclusion
Long-form reading must stay comfortable: body text contrast of at least 4.5:1, adjustable text size and line length, and full keyboard and touch access to notes.
