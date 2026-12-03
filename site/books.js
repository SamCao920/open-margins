// The library: one registry shared by every page and script.
window.OMBOOKS = {
  'lord-jim': {
    form: 'Novel', featured: true, notes: 2957,
    title: 'Lord Jim', sub: 'A Tale', author: 'Joseph Conrad', year: 1900, chapters: 45,
    unit: 'Chapter', cloth: '#22403a', gutenberg: 5658,
    blurb: 'A parson’s son trains for a life of adventure at sea.',
    meta: 'The complete novel, in forty-five chapters'
  },
  'heart-of-darkness': {
    form: 'Novella', notes: 605,
    title: 'Heart of Darkness', sub: 'A Novella', author: 'Joseph Conrad', year: 1899, chapters: 3,
    unit: 'Part', cloth: '#4b2e24', gutenberg: 219,
    blurb: 'On a yacht in the Thames, a sailor tells of his river journey into Africa in search of a famous ivory agent.',
    meta: 'The complete novella, in three parts'
  },
  'ivan-ilyich': {
    form: 'Novella', featured: true, notes: 362,
    title: 'The Death of Ivan Ilyich', coverTitle: 'The Death of<br>Ivan Ilyich', sub: 'A Novella', author: 'Leo Tolstoy', year: 1886, chapters: 12,
    unit: 'Chapter', cloth: '#2f3a52', gutenberg: 79990, translator: 'Constance Garnett',
    blurb: 'A Russian judge\u2019s colleagues read of his death in the newspaper, and the story goes back to show how he lived.',
    meta: 'The complete novella, in twelve chapters'
  },
  'bartleby': {
    form: 'Story', featured: true, notes: 306,
    title: 'Bartleby, the Scrivener', coverTitle: 'Bartleby,<br>the Scrivener', sub: 'A Story', author: 'Herman Melville', year: 1853, chapters: 6,
    unit: 'Part', cloth: '#5a3e2b', gutenberg: 11231,
    blurb: 'A Wall Street lawyer hires a quiet copyist who answers every request with the same polite refusal.',
    meta: 'The complete story, in six parts'
  },
  'siddhartha': {
    form: 'Novel', notes: 312,
    title: 'Siddhartha', sub: 'An Indian Tale', author: 'Hermann Hesse', year: 1922, chapters: 12,
    unit: 'Chapter', cloth: '#7a4b1c', gutenberg: 2500, translated: true, coverClass: 'xlong',
    titles: ['The Son of the Brahman', 'With the Samanas', 'Gotama', 'Awakening', 'Kamala', 'With the Childlike People', 'Sansara', 'By the River', 'The Ferryman', 'The Son', 'Om', 'Govinda'],
    blurb: 'A young Brahman in ancient India leaves his father\u2019s house to search for peace and finds it only by living.',
    meta: 'The complete novel, in twelve chapters'
  },
  'romantic-poets': {
    form: 'Poetry', featured: true, notes: 732,
    title: 'The Romantic Poets', coverTitle: 'The Romantic<br>Poets', sub: 'From the Golden Treasury', author: 'F. T. Palgrave, ed.', year: 1861, chapters: 12,
    unit: 'Poet', cloth: '#3f4a3a', gutenberg: 19221, verse: true, coverClass: 'xlong',
    titles: ['William Wordsworth', 'Walter Scott', 'Samuel Taylor Coleridge', 'Robert Southey', 'Charles Lamb', 'Thomas Campbell', 'Thomas Moore', 'Lord Byron', 'Percy Bysshe Shelley', 'John Keats', 'Thomas Hood', 'Hartley Coleridge, Allan Cunningham, and Charles Wolfe'],
    textNote: 'Palgrave\u2019s Fourth Book (poems 166 to 288), regrouped by poet and kept in his numbering; his notes and the other three books are not included.',
    blurb: 'A hundred and twenty-three lyrics by the poets of the Romantic age, picked by a Victorian anthologist.',
    meta: 'A selection, in twelve poets'
  },
  'billy-budd': {
    form: 'Novella', notes: 884,
    title: 'Billy Budd, Sailor', coverTitle: 'Billy Budd,<br>Sailor', sub: 'An Inside Narrative', author: 'Herman Melville', year: 1924, chapters: 30,
    unit: 'Chapter', cloth: '#33505a', coverClass: 'long',
    textSource: 'Constable and Company edition (London, 1924), from the Penn State Electronic Classics copy at the Internet Archive, public domain.',
    textNote: 'Melville left the story unfinished at his death in 1891 and it was first printed in 1924; this is that first edition, not the later scholarly text, which differs in places.',
    blurb: 'On a British warship in 1797, the master-at-arms accuses a young, well-loved sailor of plotting mutiny, and a captain must judge him.',
    meta: 'The complete novella, in thirty chapters'
  },
  'great-gatsby': {
    form: 'Novel', featured: true, notes: 826,
    title: 'The Great Gatsby', coverTitle: 'The Great<br>Gatsby', sub: 'A Novel', author: 'F. Scott Fitzgerald', year: 1925, chapters: 9,
    unit: 'Chapter', cloth: '#1b2d45', gutenberg: 64317, coverClass: 'long',
    textNote: 'The dedication and the epigraph are not included in the reader.',
    blurb: 'A young Midwesterner rents a small house on Long Island next to the mansion of a mysterious millionaire who throws lavish parties every weekend.',
    meta: 'The complete novel, in nine chapters'
  },
  'awakening': {
    form: 'Novel', notes: 672,
    title: 'The Awakening', coverTitle: 'The<br>Awakening', sub: 'A Novel', author: 'Kate Chopin', year: 1899, chapters: 39,
    unit: 'Chapter', cloth: '#1f4f58', gutenberg: 160, coverClass: 'long',
    textNote: 'Published with Selected Short Stories in the Project Gutenberg file; only the novel is included here.',
    blurb: 'On a summer island off the Louisiana coast, a young New Orleans wife and mother begins to question the conventions that govern her life.',
    meta: 'The complete novel, in thirty-nine chapters'
  },
  'jekyll-hyde': {
    form: 'Novella', notes: 529,
    title: 'Dr. Jekyll and Mr. Hyde', coverTitle: 'Dr. Jekyll<br>and Mr. Hyde', sub: 'The Strange Case', author: 'Robert Louis Stevenson', year: 1886, chapters: 10,
    unit: 'Chapter', cloth: '#451d24', gutenberg: 42, coverClass: 'long',
    titles: ['Story of the Door', 'Search for Mr. Hyde', 'Dr. Jekyll Was Quite at Ease', 'The Carew Murder Case', 'Incident of the Letter', 'Remarkable Incident of Dr. Lanyon', 'Incident at the Window', 'The Last Night', 'Dr. Lanyon’s Narrative', 'Henry Jekyll’s Full Statement of the Case'],
    textNote: 'Published in 1886 as Strange Case of Dr Jekyll and Mr Hyde; the dedication to Katharine de Mattos is not included in the reader.',
    blurb: 'A London lawyer investigates the strange link between his respectable friend Dr. Henry Jekyll and the violent, mysterious Edward Hyde.',
    meta: 'The complete novella, in ten chapters'
  },
  'frederick-douglass': {
    form: 'Memoir', notes: 328,
    title: 'Narrative of the Life of Frederick Douglass', coverTitle: 'The Life of<br>Douglass', spineTitle: 'Life of Douglass', sub: 'An American Slave', author: 'Frederick Douglass', year: 1845, chapters: 11,
    unit: 'Chapter', cloth: '#2b2438', gutenberg: 23, coverClass: 'long',
    textNote: 'Published in 1845 as Narrative of the Life of Frederick Douglass, an American Slave; the preface by William Lloyd Garrison, the letter from Wendell Phillips, and the appendix are not included in the reader.',
    blurb: 'Born enslaved on Maryland’s Eastern Shore, Frederick Douglass recounts his bondage, self-education, and flight to freedom.',
    meta: 'The complete narrative, in eleven chapters'
  },
  'frankenstein': {
    form: 'Novel', featured: true, notes: 347,
    title: 'Frankenstein', coverTitle: 'Frankenstein', sub: 'Or, The Modern Prometheus', author: 'Mary Shelley', year: 1818, chapters: 28,
    unit: 'Section', cloth: '#243536', gutenberg: 84, coverClass: 'long',
    titles: ['Letter I', 'Letter II', 'Letter III', 'Letter IV', 'Chapter I', 'Chapter II', 'Chapter III', 'Chapter IV', 'Chapter V', 'Chapter VI', 'Chapter VII', 'Chapter VIII', 'Chapter IX', 'Chapter X', 'Chapter XI', 'Chapter XII', 'Chapter XIII', 'Chapter XIV', 'Chapter XV', 'Chapter XVI', 'Chapter XVII', 'Chapter XVIII', 'Chapter XIX', 'Chapter XX', 'Chapter XXI', 'Chapter XXII', 'Chapter XXIII', 'Chapter XXIV'],
    textNote: 'First published in 1818; this is the revised third-edition text of 1831 (with Elizabeth Lavenza introduced as an adopted child rather than Victor’s blood cousin), set in the reader across twenty-eight sections (Letters I–IV and Chapters I–XXIV).',
    blurb: 'Obsessed with uncovering the secret of animation, a young Genevan scientist brings a sentient being to life—and abandons his creation to grief and vengeance.',
    meta: 'The complete 1831 novel, in four letters and twenty-four chapters'
  },
  'time-machine': {
    form: 'Novella', notes: 217,
    title: 'The Time Machine', coverTitle: 'The Time<br>Machine', sub: 'An Invention', author: 'H. G. Wells', year: 1895, chapters: 17,
    unit: 'Chapter', cloth: '#26313d', gutenberg: 35, coverClass: 'long',
    titles: ['Introduction', 'The Machine', 'The Time Traveller Returns', 'Time Travelling', 'In the Golden Age', 'The Sunset of Mankind', 'A Sudden Shock', 'Explanation', 'The Morlocks', 'When Night Came', 'The Palace of Green Porcelain', 'In the Darkness', 'The Trap of the White Sphinx', 'The Further Vision', 'The Time Traveller’s Return', 'After the Story', 'Epilogue'],
    textNote: 'First published in book form in 1895 (Heinemann); text follows Project Gutenberg’s HTML edition with its sixteen numbered chapters and Epilogue preserved, and precomposed ellipses set as three dots for typing mode.',
    blurb: 'A Victorian scientist builds a brass-and-quartz machine to cross the Fourth Dimension and journeys eight hundred thousand years forward—then to the dying edge of Earth.',
    meta: 'The complete 1895 novella, in sixteen chapters and an epilogue'
  },
  'dorian-gray': {
    form: 'Novel', notes: 329,
    title: 'The Picture of Dorian Gray', coverTitle: 'The Picture of<br>Dorian Gray', spineTitle: 'Dorian Gray', sub: 'A Novel', author: 'Oscar Wilde', year: 1891, chapters: 21,
    unit: 'Section', cloth: '#3d1c24', gutenberg: 174, coverClass: 'long',
    titles: ['The Preface', 'Chapter I', 'Chapter II', 'Chapter III', 'Chapter IV', 'Chapter V', 'Chapter VI', 'Chapter VII', 'Chapter VIII', 'Chapter IX', 'Chapter X', 'Chapter XI', 'Chapter XII', 'Chapter XIII', 'Chapter XIV', 'Chapter XV', 'Chapter XVI', 'Chapter XVII', 'Chapter XVIII', 'Chapter XIX', 'Chapter XX'],
    textNote: 'Revised and expanded twenty-chapter edition of 1891 (with its famous Preface), set in the reader across twenty-one sections; precomposed ellipses are set as three dots for typing mode.',
    blurb: 'Charmed by a cynical aristocrat’s gospel of youth and beauty, a handsome young Londoner wishes his newly painted portrait would age and bear his sins in his stead.',
    meta: 'The complete 1891 novel, with its Preface and twenty chapters'
  }
};
