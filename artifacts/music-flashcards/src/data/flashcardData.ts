export interface Feature {
  id: string;
  text: string;
  effect?: string;
  widerListening?: string;
}

export interface ElementData {
  element: string;
  letter: string;
  features: Feature[];
}

export interface Deck {
  id: string;
  title: string;
  composer: string;
  category: "Vocal Music" | "Instrumental Music" | "Music for Film" | "Popular Music & Jazz" | "Fusions" | "New Directions";
  type: "Set Work" | "Wider Listening";
  elements: ElementData[];
}

export const ELEMENT_COLORS: Record<string, { bg: string; text: string; border: string; label: string }> = {
  D:  { bg: "rgba(239,82,57,0.15)",  text: "#ef5239", border: "rgba(239,82,57,0.35)",  label: "Dynamics" },
  R:  { bg: "rgba(37,150,255,0.15)", text: "#2596ff", border: "rgba(37,150,255,0.35)", label: "Rhythm & Metre" },
  T1: { bg: "rgba(163,72,246,0.15)", text: "#a348f6", border: "rgba(163,72,246,0.35)", label: "Tempo" },
  S:  { bg: "rgba(34,197,94,0.15)",  text: "#22c55e", border: "rgba(34,197,94,0.35)",  label: "Structure" },
  M:  { bg: "rgba(234,179,8,0.15)",  text: "#eab308", border: "rgba(234,179,8,0.35)",  label: "Melody" },
  I:  { bg: "rgba(236,72,153,0.15)", text: "#ec4899", border: "rgba(236,72,153,0.35)", label: "Instrumentation / Sonority" },
  T2: { bg: "rgba(20,184,166,0.15)", text: "#14b8a6", border: "rgba(20,184,166,0.35)", label: "Tonality" },
  T3: { bg: "rgba(99,102,241,0.15)", text: "#6366f1", border: "rgba(99,102,241,0.35)", label: "Texture" },
  H:  { bg: "rgba(245,158,11,0.15)", text: "#f59e0b", border: "rgba(245,158,11,0.35)", label: "Harmony" },
  C:  { bg: "rgba(100,116,139,0.15)",text: "#94a3b8", border: "rgba(100,116,139,0.35)",label: "Context" },
};

export const flashcardData: Deck[] = [
  // ─── VOCAL MUSIC ────────────────────────────────────────────────
  {
    id: "bach-bwv80-mvt1",
    title: "Bach – Cantata BWV 80, Movement 1",
    composer: "J. S. Bach",
    category: "Vocal Music",
    type: "Set Work",
    elements: [
      {
        element: "Context", letter: "C",
        features: [
          { id: "c1", text: "Bach was one of the greatest composers of the Baroque era (1600–1750) and worked as Cantor of St Thomas Church, Leipzig, for 27 years." },
          { id: "c2", text: "A cantata is a vocal composition with instrumental accompaniment comprising many movements — often linked to a Lutheran church sermon.", effect: "Linked to Lutheran (Protestant) church tradition." },
          { id: "c3", text: "Ein feste Burg is a chorale cantata based on a Lutheran hymn by Martin Luther; it uses a cantus firmus (pre-existing melody).", effect: "Composed for Reformation Day (31 October); Cantus firmus technique was common Baroque practice." },
          { id: "c4", text: "Performing forces: SATB choir, four soloists, three oboes (including a taille = tenor oboe), two basso continuo groups (cello & harpsichord; violone & organ), violins I & II." },
        ]
      },
      {
        element: "Melody", letter: "M",
        features: [
          { id: "m1", text: "Luther's chorale melody is closely followed, with passing notes added.", effect: "Common practice in Baroque Lutheran choral music." },
          { id: "m2", text: "Melody starts with a repeated tonic note, falls to the dominant, then returns to tonic.", effect: "Closely follows cantus firmus; repeated notes = declarations." },
          { id: "m3", text: "Predominantly conjunct with only small leaps of a 4th or 5th." },
          { id: "m4", text: "Subject transposed down a fourth to provide the fugal 'answer', with a countersubject heard beneath it.", effect: "Standard fugal writing technique." },
          { id: "m5", text: "Mainly diatonic but with some chromaticism.", effect: "Could express the 'ancient wicked enemy' mentioned in the text." },
          { id: "m6", text: "Extended melismas on important words.", effect: "Characteristic of Baroque religious choral works; emphasises key words." },
        ]
      },
      {
        element: "Structure", letter: "S",
        features: [
          { id: "s1", text: "Chorale fantasia form: each phrase of the chorale is presented in turn as a fugue.", effect: "Highly complex contrapuntal form; Bach was master of the fugue." },
          { id: "s2", text: "Finishes with a canonic version for oboes and violone based on the unembellished cantus firmus." },
        ]
      },
      {
        element: "Rhythm & Metre", letter: "R",
        features: [
          { id: "r1", text: "Cut common time (4 minims per bar) — implies a brisk pace." },
          { id: "r2", text: "Rhythms range from semibreves to quavers; melismatic passages use continuous quavers." },
          { id: "r3", text: "Tied notes in the main theme.", effect: "Creates forward drive, adds grandeur and importance." },
          { id: "r4", text: "Occasional dotted rhythms.", effect: "Adds a regal quality." },
        ]
      },
      {
        element: "Tempo", letter: "T1",
        features: [
          { id: "t1", text: "No tempo marking written — performers relied on the time signature and general character." },
          { id: "t2", text: "Cut common time (4 minims per bar) implies a brisk, stately pace." },
        ]
      },
      {
        element: "Tonality", letter: "T2",
        features: [
          { id: "t2a", text: "In D major (the chorale's key).", effect: "Bright key with open strings on string instruments." },
          { id: "t2b", text: "Modulates to related keys: E minor (rel. minor of IV), B minor (rel. minor), F# minor (rel. minor of V), and A major (V).", effect: "Contrasting minor keys heighten drama and importance." },
        ]
      },
      {
        element: "Texture", letter: "T3",
        features: [
          { id: "tx1", text: "Contrapuntal (polyphonic) throughout; fugal style with subject, answer and countersubject." },
          { id: "tx2", text: "Fugal entries layered from Tenor, Alto, Soprano, Bass.", effect: "As if rising from below — symbolising praise ascending." },
          { id: "tx3", text: "Canon between the oboes and second continuo part.", effect: "Intricate polyphonic writing, a key Baroque feature." },
        ]
      },
      {
        element: "Dynamics", letter: "D",
        features: [
          { id: "d1", text: "No dynamics indicated in the score (typical Baroque practice).", effect: "Contrasts in dynamics achieved by contrasts in texture." },
          { id: "d2", text: "Terraced dynamics — no gradual crescendos or diminuendos." },
        ]
      },
      {
        element: "Harmony", letter: "H",
        features: [
          { id: "h1", text: "Functional harmonic writing with figured bass and diatonic chords.", effect: "Bach is the master of Baroque harmony." },
          { id: "h2", text: "Clearly defined cadences used to confirm new keys." },
          { id: "h3", text: "Long tonic pedal note for 4 bars at the end of the movement.", effect: "Creates a majestic, solemn effect." },
          { id: "h4", text: "Frequent suspensions and secondary/dominant sevenths." },
        ]
      },
      {
        element: "Instrumentation / Sonority", letter: "I",
        features: [
          { id: "i1", text: "SATB choir doubled by the full orchestra (tutti)." },
          { id: "i2", text: "Violins and viola double SAT voices; cello shadows the bass, sometimes elaborating (creating heterophony)." },
          { id: "i3", text: "Two basso continuo groups (violone & organ; cello & harpsichord).", effect: "Unusual — adds magnificence and grandeur." },
          { id: "i4", text: "Recording uses period (Baroque) instruments and performance practice — smaller ensembles, little vibrato, period bows." },
        ]
      },
    ]
  },
  {
    id: "bach-bwv80-mvt2",
    title: "Bach – Cantata BWV 80, Movement 2",
    composer: "J. S. Bach",
    category: "Vocal Music",
    type: "Set Work",
    elements: [
      {
        element: "Context", letter: "C",
        features: [
          { id: "c1", text: "This aria is a duet for soprano and bass with string accompaniment and solo obbligato oboe." },
          { id: "c2", text: "Bass sings a challenging aria based on a poem by Salomo Franck; soprano sings an ornamented version of the chorale melody doubled by the oboe.", effect: "The two texts complement each other in praise." },
        ]
      },
      {
        element: "Melody", letter: "M",
        features: [
          { id: "m1", text: "Soprano sings an ornamented (embellished) version of the chorale melody.", effect: "Gives cohesion to the cantata." },
          { id: "m2", text: "The bass line is highly scalic and melismatic, considerably more ornate than the soprano.", effect: "Main leading part." },
          { id: "m3", text: "Trills in soprano and oboe.", effect: "Baroque melodies = highly ornamented." },
          { id: "m4", text: "Emphatic melisma on the word 'Macht' (power) and 'Alles' (all).", effect: "Word-painting — highlights key words." },
        ]
      },
      {
        element: "Structure", letter: "S",
        features: [
          { id: "s1", text: "Ritornello structure: the instrumental theme recurs at various points (a type of rondo form)." },
          { id: "s2", text: "Over the bass aria, the soprano simultaneously states the chorale." },
        ]
      },
      {
        element: "Rhythm & Metre", letter: "R",
        features: [
          { id: "r1", text: "Simple quadruple time (4/4)." },
          { id: "r2", text: "Moto perpetuo semiquavers in the opening.", effect: "Gives the music drive and forward momentum." },
          { id: "r3", text: "Bass semiquavers are highly complex; demisemiquavers and dotted rhythms feature.", effect: "Typical Baroque ornamentation and complexity." },
          { id: "r4", text: "Syncopations." },
        ]
      },
      {
        element: "Tonality", letter: "T2",
        features: [
          { id: "t2a", text: "D major." },
          { id: "t2b", text: "Modulations to closely related keys: A major (V) and B minor (rel. minor)." },
        ]
      },
      {
        element: "Texture", letter: "T3",
        features: [
          { id: "tx1", text: "Orchestral sections = melody-dominated homophony (strings play a semiquaver triadic line; lower strings accompany with quaver offbeat leaps; walking bass)." },
          { id: "tx2", text: "When soprano and bass enter = highly contrapuntal." },
          { id: "tx3", text: "Soprano and oboe are heterophonic.", effect: "Adds complexity." },
        ]
      },
      {
        element: "Instrumentation / Sonority", letter: "I",
        features: [
          { id: "i1", text: "Soprano sings the ornamented chorale melody; bass sings an almost independent aria." },
          { id: "i2", text: "Solo oboe doubles the soprano line (sometimes in heterophony)." },
          { id: "i3", text: "Violins I, II and violas play an obbligato line in unison — an essential independent melody." },
          { id: "i4", text: "Basso continuo." },
        ]
      },
    ]
  },
  {
    id: "bach-bwv80-mvt8",
    title: "Bach – Cantata BWV 80, Movement 8",
    composer: "J. S. Bach",
    category: "Vocal Music",
    type: "Set Work",
    elements: [
      {
        element: "Context", letter: "C",
        features: [
          { id: "c1", text: "Final movement, bringing the cantata back to its core (the chorale).", effect: "The congregation would have been able to join in, as they knew the melody." },
          { id: "c2", text: "Text: God gives strength and 'his kingdom shall remain ours'." },
        ]
      },
      {
        element: "Melody", letter: "M",
        features: [
          { id: "m1", text: "Entirely syllabic.", effect: "The congregation could join in singing." },
          { id: "m2", text: "Conjunct and diatonic with only occasional small leaps.", effect: "Typical of a hymn tune; most closely resembles Luther's original melody." },
          { id: "m3", text: "Some 2-note melismas for lower parts but not soprano." },
        ]
      },
      {
        element: "Structure", letter: "S",
        features: [
          { id: "s1", text: "9-line chorale with repetitions." },
          { id: "s2", text: "Bars 1–4: 2-bar phrase repeated; Bars 5–12: five separate phrases." },
        ]
      },
      {
        element: "Rhythm & Metre", letter: "R",
        features: [
          { id: "r1", text: "Simple quadruple time (4/4)." },
          { id: "r2", text: "Starts with an anacrusis (upbeat)." },
          { id: "r3", text: "Predominantly crotchets with quavers as passing notes." },
        ]
      },
      {
        element: "Tempo", letter: "T1",
        features: [
          { id: "t1", text: "Pauses at the end of every phrase.", effect: "Typical of chorale writing; halts the tempo." },
        ]
      },
      {
        element: "Tonality", letter: "T2",
        features: [
          { id: "t2a", text: "D major." },
          { id: "t2b", text: "Modulations to A major (V) and E minor (rel. minor of IV).", effect: "Shows Bach's ingenuity." },
        ]
      },
      {
        element: "Texture", letter: "T3",
        features: [
          { id: "tx1", text: "Chordal homophony throughout.", effect: "Typical chorale writing." },
        ]
      },
      {
        element: "Harmony", letter: "H",
        features: [
          { id: "h1", text: "Frequent perfect cadences, often confirming modulations to new keys.", effect: "Demonstrates Bach's mastery of chorale harmonisation." },
          { id: "h2", text: "A rare example of an imperfect cadence." },
        ]
      },
      {
        element: "Instrumentation / Sonority", letter: "I",
        features: [
          { id: "i1", text: "Four-part SATB choir with full orchestral accompaniment doubling the vocal lines exactly.", effect: "Grand, definitive statement of the chorale." },
          { id: "i2", text: "Taille (tenor oboe) reinforces the tenor part." },
        ]
      },
    ]
  },
  {
    id: "mozart-magic-flute-zittre",
    title: "Mozart – The Magic Flute: 'O Zittre Nicht'",
    composer: "W. A. Mozart",
    category: "Vocal Music",
    type: "Set Work",
    elements: [
      {
        element: "Context", letter: "C",
        features: [
          { id: "c1", text: "Classical-period opera (1750–1820); Singspiel = German opera with vernacular language and spoken passages.", effect: "More accessible to middle-class audiences (Enlightenment ideal)." },
          { id: "c2", text: "Reflects Enlightenment and Freemasonry ideals: use of the magic number 3, good vs evil, Masonic number key Eb major.", effect: "Mozart and librettist Schikaneder explored ideals of reason, knowledge and humanity." },
          { id: "c3", text: "Queen of the Night = high coloratura soprano; first appears grief-stricken telling Tamino her daughter has been taken by Sarastro." },
        ]
      },
      {
        element: "Melody", letter: "M",
        features: [
          { id: "m1", text: "Aggressive coloratura (rapid ornamented passages) at very high tessitura.", effect: "Shows anger, hysteria and the Queen's power." },
          { id: "m2", text: "Recitative section at opening is more syllabic and simple.", effect: "Allows her to convey grief in a more controlled way." },
          { id: "m3", text: "Word-painting throughout — e.g. short phrases for helplessness, high leaps for power." },
        ]
      },
      {
        element: "Structure", letter: "S",
        features: [
          { id: "s1", text: "Through-composed, with clearly defined sections reflecting the course of the action." },
          { id: "s2", text: "Begins with a slow recitative, then moves to a faster, more dramatic aria section." },
        ]
      },
      {
        element: "Rhythm & Metre", letter: "R",
        features: [
          { id: "r1", text: "Cut common time (in minims), then 4/4." },
          { id: "r2", text: "Rests within the melody of the Andante section.", effect: "Creates a sense of breathing and less animation." },
          { id: "r3", text: "Note values are generally simple (crotchets and quavers) to emphasise the comic/human nature." },
        ]
      },
      {
        element: "Tempo", letter: "T1",
        features: [
          { id: "t1", text: "Allegro (fast) — Andante (moderately slow).", effect: "Reflects the shifting emotional states of the Queen." },
        ]
      },
      {
        element: "Tonality", letter: "T2",
        features: [
          { id: "t2a", text: "Starts in Bb major; moves to F major (dominant) as the three ladies help." },
          { id: "t2b", text: "Stern G minor for the 'truth' message of Freemasonry." },
          { id: "t2c", text: "Returns to Eb major (IV key) as Ladies try to calm Papageno." },
        ]
      },
      {
        element: "Texture", letter: "T3",
        features: [
          { id: "tx1", text: "2-part counterpoint in dialogue at start.", effect: "Sounds like a conversation between two characters." },
          { id: "tx2", text: "2-part homophony for the three ladies.", effect: "Unity of the magical number 3; dignified." },
          { id: "tx3", text: "Unison/octaves on important 'truth' sections.", effect: "Emphasises the unity and importance of the message." },
        ]
      },
      {
        element: "Dynamics", letter: "D",
        features: [
          { id: "d1", text: "Sotto voce passages.", effect: "Creates a sense of warning or secrecy." },
          { id: "d2", text: "Loud/quiet contrasts.", effect: "Emphasises drama and word-painting." },
          { id: "d3", text: "Music fades away at the end." },
        ]
      },
      {
        element: "Harmony", letter: "H",
        features: [
          { id: "h1", text: "'Feminine' cadences (cadential 6/4).", effect: "Elegance; a Classical feature." },
          { id: "h2", text: "Standard perfect cadences, usually with V7." },
          { id: "h3", text: "Augmented 6th chords.", effect: "Creates drama." },
        ]
      },
      {
        element: "Instrumentation / Sonority", letter: "I",
        features: [
          { id: "i1", text: "Full Classical orchestra with clarinets added in the final Andante section (dolce).", effect: "New mood, mellower." },
          { id: "i2", text: "Bass-line: violins pizzicato in the Andante.", effect: "Ethereal, magical effect." },
          { id: "i3", text: "Vocal quintet plus orchestra; orchestra takes various roles: accompaniment, doubling, independent melodies." },
        ]
      },
    ]
  },
  {
    id: "mozart-magic-flute-manner",
    title: "Mozart – The Magic Flute: 'Bei Männern'",
    composer: "W. A. Mozart",
    category: "Vocal Music",
    type: "Set Work",
    elements: [
      {
        element: "Context", letter: "C",
        features: [
          { id: "c1", text: "A duet sung by Pamina and Papageno about the power of love between men and women." },
          { id: "c2", text: "Reflects Enlightenment and Masonic ideals — simplicity, naturalness, partnership." },
        ]
      },
      {
        element: "Melody", letter: "M",
        features: [
          { id: "m1", text: "Simple, diatonic, folk-like melody for Pamina and Papageno." },
          { id: "m2", text: "Short, symmetrical phrases.", effect: "Reflects the simple, natural characters." },
          { id: "m3", text: "Almost entirely syllabic.", effect: "Enables clear delivery of the text." },
        ]
      },
      {
        element: "Structure", letter: "S",
        features: [
          { id: "s1", text: "Modified strophic form (verse-like repetitions)." },
          { id: "s2", text: "Two verses with a middle instrumental section." },
        ]
      },
      {
        element: "Texture", letter: "T3",
        features: [
          { id: "tx1", text: "Melody-dominated homophony for most of the duet." },
          { id: "tx2", text: "Voices sing together in parallel thirds and sixths at times.", effect: "Represents the union and partnership of the characters." },
        ]
      },
      {
        element: "Tonality", letter: "T2",
        features: [
          { id: "t2a", text: "In Eb major throughout, with minimal modulation.", effect: "Eb major was a key associated by Mozart with Masonic simplicity and nobility." },
        ]
      },
      {
        element: "Instrumentation / Sonority", letter: "I",
        features: [
          { id: "i1", text: "Simple Classical orchestra accompaniment; strings provide light harmonic support." },
          { id: "i2", text: "Vocal duet for soprano (Pamina) and baritone (Papageno)." },
        ]
      },
    ]
  },
  {
    id: "vw-wenlock-edge-1",
    title: "Vaughan Williams – On Wenlock Edge, No. 1",
    composer: "Vaughan Williams",
    category: "Vocal Music",
    type: "Set Work",
    elements: [
      {
        element: "Context", letter: "C",
        features: [
          { id: "c1", text: "Song cycle setting poems from A.E. Housman's 'A Shropshire Lad'. A2 set work." },
          { id: "c2", text: "Scored unusually for tenor voice, piano and string quartet.", effect: "For colouristic and impressionistic timbral effects." },
          { id: "c3", text: "Strongly influenced by French Impressionism (Ravel, Debussy) and English folk/Tudor music." },
        ]
      },
      {
        element: "Melody", letter: "M",
        features: [
          { id: "m1", text: "Mainly syllabic vocal line in a modal style." },
          { id: "m2", text: "Mainly conjunct; some word-painting with wider leaps." },
          { id: "m3", text: "Whole-tone figuration in piano.", effect: "Impressionism." },
        ]
      },
      {
        element: "Structure", letter: "S",
        features: [
          { id: "s1", text: "Strophic form in three pairs of verses, with the final pair being a variation on the first two (AABBA)." },
        ]
      },
      {
        element: "Rhythm & Metre", letter: "R",
        features: [
          { id: "r1", text: "Simple quadruple time." },
          { id: "r2", text: "Triplets and sextuplets from the beginning.", effect: "Create a stormy atmosphere." },
          { id: "r3", text: "Sextuplet semiquavers create a cross-rhythm with the piano left hand." },
          { id: "r4", text: "Rippling hemidemisemiquavers in piano from bar 31." },
        ]
      },
      {
        element: "Tempo", letter: "T1",
        features: [
          { id: "t1", text: "Allegro moderato." },
          { id: "t2", text: "agitato (agitated); tranquillo (calm) as the gale subsides." },
        ]
      },
      {
        element: "Tonality", letter: "T2",
        features: [
          { id: "t2a", text: "Tonality is largely ambiguous, suggesting G minor pentatonic.", effect: "Heightens tension; the listener feels unsettled." },
          { id: "t2b", text: "Bitonality (Ab against G minor) in places.", effect: "Blurring of tonality creates a lost, unsure feeling." },
        ]
      },
      {
        element: "Texture", letter: "T3",
        features: [
          { id: "tx1", text: "Mainly homophonic but textures constantly varied.", effect: "Clarity of text." },
          { id: "tx2", text: "Parallel first inversion chords at start — piano doubles upper strings.", effect: "Impressionism." },
          { id: "tx3", text: "From bar 7: ostinato sextuplets in piano RH; unison trills in 2nd violin and viola; cello and piano LH double the voice part two octaves below." },
        ]
      },
      {
        element: "Dynamics", letter: "D",
        features: [
          { id: "d1", text: "Plenty of crescendos and diminuendos.", effect: "Represents the rise and fall of the storm." },
          { id: "d2", text: "Sudden fp and fz.", effect: "Contributes to drama." },
          { id: "d3", text: "Dynamics vary from pp to f." },
        ]
      },
      {
        element: "Harmony", letter: "H",
        features: [
          { id: "h1", text: "Mainly diatonic chords but with parallel first inversions (Impressionism)." },
          { id: "h2", text: "False relations (e.g. Cb and C simultaneously).", effect: "Common in Tudor music." },
          { id: "h3", text: "Quartal harmony (chords built on 4ths) in instrumental intro.", effect: "Neither major nor minor; gives a modal character." },
          { id: "h4", text: "Chromatic chordal movement (chords moving down by semitone) on 'heaving hill'." },
        ]
      },
      {
        element: "Instrumentation / Sonority", letter: "I",
        features: [
          { id: "i1", text: "Unusual scoring: string quartet + piano with tenor voice.", effect: "For colouristic impressionistic purposes." },
          { id: "i2", text: "String techniques: tremolo, long trills (sul ponticello = near bridge = harsh tone), pizzicato.", effect: "Represents the storm." },
          { id: "i3", text: "Piano: rippling RH, flourishes of demisemiquavers in interludes, tremolo chords.", effect: "Suggests the gale." },
        ]
      },
    ]
  },
  {
    id: "vw-wenlock-edge-3",
    title: "Vaughan Williams – On Wenlock Edge, No. 3 'Is My Team Ploughing?'",
    composer: "Vaughan Williams",
    category: "Vocal Music",
    type: "Set Work",
    elements: [
      {
        element: "Context", letter: "C",
        features: [
          { id: "c1", text: "A conversation between a dead man and his living friend, with the devastating implication in the final stanza that his girlfriend is now with his living friend." },
          { id: "c2", text: "Modal, folk-song inspired style with Impressionist harmonic language." },
        ]
      },
      {
        element: "Melody", letter: "M",
        features: [
          { id: "m1", text: "Recitative-style at start; Dorian mode.", effect: "Evokes English folk tradition." },
          { id: "m2", text: "Simple diatonic modal beginning leads to more chromatic style.", effect: "Contrast of gentle folk style with dramatic chromaticism." },
          { id: "m3", text: "Dead man's voice = middle of tenor's range, rising at the end of phrases.", effect: "Sounds like a question." },
          { id: "m4", text: "Living man's voice = generally much higher tessitura.", effect: "Feeling of unease and tension." },
          { id: "m5", text: "Last stanza: living man's response is particularly high.", effect: "Devastating answer." },
          { id: "m6", text: "Predominantly syllabic with occasional 2-note slurred groups." },
        ]
      },
      {
        element: "Structure", letter: "S",
        features: [
          { id: "s1", text: "Modified strophic with three pairs of verses: AB, AB, A'B' (variation).", effect: "Reflects English folk song tradition." },
        ]
      },
      {
        element: "Rhythm & Metre", letter: "R",
        features: [
          { id: "r1", text: "Dead man = 4/4 (sad calmness); living man's beat initially divided in triplets.", effect: "Depicts contrasting inner states of the two characters." },
          { id: "r2", text: "Final response in 3/4.", effect: "Resolute as living man delivers the final blow." },
          { id: "r3", text: "Lengthening of note values at end of phrases.", effect: "As in speech — end of a sentence or question." },
        ]
      },
      {
        element: "Tempo", letter: "T1",
        features: [
          { id: "t1", text: "Dead man = slow (sad calmness); living man's responses = faster.", effect: "Depicts each character's feelings." },
          { id: "t2", text: "Additional performance directions: misterioso, quasi da lontano (as from a distance), agitato, affretando (hurrying)." },
        ]
      },
      {
        element: "Tonality", letter: "T2",
        features: [
          { id: "t2a", text: "D Dorian minor at start and end.", effect: "Folk/Tudor sound." },
          { id: "t2b", text: "More Romantic chromatic language clouds the key in the middle.", effect: "Drama and word-painting." },
        ]
      },
      {
        element: "Texture", letter: "T3",
        features: [
          { id: "tx1", text: "Dead man: sustained triads in strings, chordal texture.", effect: "Still, morbid quality." },
          { id: "tx2", text: "Living man: repeated chords on piano and a cello melody.", effect: "Like a heartbeat — alive, anxious." },
          { id: "tx3", text: "Final stanza: string quartet and piano join the voice — tutti.", effect: "Devastating, tragic climax." },
        ]
      },
      {
        element: "Dynamics", letter: "D",
        features: [
          { id: "d1", text: "Extremes of dynamics (pp to ff), crescendos and decrescendos." },
          { id: "d2", text: "Pianissimo at opening with muted strings.", effect: "Ghostly, distant." },
          { id: "d3", text: "Dead man's stanzas are softer; final question is forte.", effect: "Shows agitation and distress." },
        ]
      },
      {
        element: "Harmony", letter: "H",
        features: [
          { id: "h1", text: "Dorian harmony at beginning.", effect: "Folk/Tudor sound." },
          { id: "h2", text: "Root and first inversion chords with some parallelism.", effect: "Gentle English Renaissance language." },
          { id: "h3", text: "Dead man's stanzas: diatonic chords.", effect: "Lifeless, mono-colour." },
          { id: "h4", text: "Living man's stanzas: more dissonant chords.", effect: "Inner drama and emotions." },
        ]
      },
      {
        element: "Instrumentation / Sonority", letter: "I",
        features: [
          { id: "i1", text: "Con sordino (muted) strings for dead man's stanzas.", effect: "Ghostly, distant." },
          { id: "i2", text: "Mutes removed for final section.", effect: "Impact and added drama." },
          { id: "i3", text: "Solo cello (without mute) accompanies the living man's voice.", effect: "Added drama and tension." },
          { id: "i4", text: "String techniques: pizzicato cello, con sordino, tremolo." },
        ]
      },
    ]
  },
  {
    id: "vw-wenlock-edge-5",
    title: "Vaughan Williams – On Wenlock Edge, No. 5 'Bredon Hill'",
    composer: "Vaughan Williams",
    category: "Vocal Music",
    type: "Set Work",
    elements: [
      {
        element: "Context", letter: "C",
        features: [
          { id: "c1", text: "Poem about two lovers on Bredon Hill; the girl dies in winter, leaving the narrator alone." },
          { id: "c2", text: "Strongly influenced by Ravel (particularly 'La Vallée des Cloches') — the bell imagery is prominent throughout." },
        ]
      },
      {
        element: "Melody", letter: "M",
        features: [
          { id: "m1", text: "Mixolydian mode used in the vocal line.", effect: "English folk sound." },
          { id: "m2", text: "Vocal line mainly stepwise and syllabic." },
          { id: "m3", text: "Melisma on 'happy' and 'pray'.", effect: "Special emphasis on these words." },
          { id: "m4", text: "High tessitura at dramatic moments (e.g. bar 128 — summoning bells).", effect: "Highest registers for moments of drama and distress." },
          { id: "m5", text: "Narrow melodic range for the funeral music.", effect: "Tragic sadness." },
        ]
      },
      {
        element: "Tempo", letter: "T1",
        features: [
          { id: "t1", text: "Slow tempo throughout.", effect: "Calm and resigned tone." },
          { id: "t2", text: "Free tempo at the very end." },
        ]
      },
      {
        element: "Tonality", letter: "T2",
        features: [
          { id: "t2a", text: "Largely in G with varying modal inflections: G pentatonic, Mixolydian and Aeolian.", effect: "Modal inflections; avoidance of cadential harmony." },
        ]
      },
      {
        element: "Texture", letter: "T3",
        features: [
          { id: "tx1", text: "Solemn sustained chords at opening.", effect: "Sounds like tolling bells." },
          { id: "tx2", text: "Melody-dominated homophony.", effect: "Recitative-like freedom." },
          { id: "tx3", text: "Bare, chordal textures in the intro.", effect: "Impressionism à la Debussy." },
          { id: "tx4", text: "Monophonic vocal line at the very end.", effect: "Devastating, bare ending." },
        ]
      },
      {
        element: "Dynamics", letter: "D",
        features: [
          { id: "d1", text: "Extremes of dynamics used frequently, right down to pppp.", effect: "Represents the range of emotions from happiness and bliss to devastating ending." },
        ]
      },
      {
        element: "Harmony", letter: "H",
        features: [
          { id: "h1", text: "Series of long held minor seventh chords in root position at opening.", effect: "Impressionism; parallel harmonic language." },
          { id: "h2", text: "Seventh chords dominate throughout; sevenths become elevenths (bar 52).", effect: "Extended chords = Impressionism." },
          { id: "h3", text: "Parallel chords with octaves, 4ths and 5ths.", effect: "Bell-like sound." },
        ]
      },
      {
        element: "Instrumentation / Sonority", letter: "I",
        features: [
          { id: "i1", text: "Pianissimo muted strings at start with double-stopping in upper strings.", effect: "Creates open, gentle bell scene." },
          { id: "i2", text: "Combination of pizzicato and arco.", effect: "Suggests the sound of bells." },
          { id: "i3", text: "Open harmonics (sound an octave higher, pure bright tone) at end of song.", effect: "Another bell effect." },
          { id: "i4", text: "Tremolo strings and repeated down bows." },
          { id: "i5", text: "Sustain pedal and una corda simultaneously on piano.", effect: "Blurring of harmonies and scene — Debussy technique." },
        ]
      },
    ]
  },

  // ─── INSTRUMENTAL MUSIC ─────────────────────────────────────────
  {
    id: "vivaldi-op3-no11-mvt1",
    title: "Vivaldi – Concerto in D minor, Op. 3 No. 11: Mvt 1",
    composer: "Antonio Vivaldi",
    category: "Instrumental Music",
    type: "Set Work",
    elements: [
      {
        element: "Context", letter: "C",
        features: [
          { id: "c1", text: "Vivaldi was a virtuoso violinist and leading Italian Baroque composer (piece composed 1711) from the collection L'Estro Armonico." },
          { id: "c2", text: "Concerto Grosso format: concertino (solo group) and ripieno (full string orchestra) with two harpsichords.", effect: "Vivaldi began writing more demanding music for soloists than his predecessors." },
          { id: "c3", text: "Typical Baroque features: figured bass, terraced dynamics, Italian performance indications, continuous rhythmic drive." },
        ]
      },
      {
        element: "Melody", letter: "M",
        features: [
          { id: "m1", text: "Starts with broken chords (triadic) and scalic figures." },
          { id: "m2", text: "Decorated melody with changing notes (moving up then down by a 3rd).", effect: "Baroque melodies were ornamented." },
          { id: "m3", text: "Sequences — a defining characteristic of Vivaldi's writing (e.g. bar 20 cello sequence over a circle of 5ths)." },
        ]
      },
      {
        element: "Structure", letter: "S",
        features: [
          { id: "s1", text: "Bars 1–20: introductory section for two unaccompanied solo violins with canon (close imitation) and tonic pedals." },
          { id: "s2", text: "Bars 20 to end: solo cello and continuo, featuring descending and ascending sequences." },
        ]
      },
      {
        element: "Rhythm & Metre", letter: "R",
        features: [
          { id: "r1", text: "Continuous quavers (opening) and semiquavers (cello solo) — typical Vivaldi writing.", effect: "Gives drive; 'motor rhythms' create momentum." },
          { id: "r2", text: "Simple triple time (3/4)." },
        ]
      },
      {
        element: "Tempo", letter: "T1",
        features: [
          { id: "t1", text: "Allegro." },
        ]
      },
      {
        element: "Tonality", letter: "T2",
        features: [
          { id: "t2a", text: "D minor; most of the movement remains in the tonic key.", effect: "In Baroque era a movement would have one 'affection' (mood)." },
        ]
      },
      {
        element: "Texture", letter: "T3",
        features: [
          { id: "tx1", text: "Opens with two-part canon for unaccompanied solo violins with a tonic pedal D below.", effect: "Polyphony = Baroque feature." },
          { id: "tx2", text: "Cello and harpsichord section: melody and accompaniment (homophony)." },
        ]
      },
      {
        element: "Dynamics", letter: "D",
        features: [
          { id: "d1", text: "No dynamics written.", effect: "Typical Baroque practice." },
          { id: "d2", text: "To be played with energy and force." },
        ]
      },
      {
        element: "Harmony", letter: "H",
        features: [
          { id: "h1", text: "Functional, with strong drive to cadences." },
          { id: "h2", text: "Root position chords, first inversions and 7th chords." },
          { id: "h3", text: "Cello solo section moves over a circle of 5ths." },
        ]
      },
      {
        element: "Instrumentation / Sonority", letter: "I",
        features: [
          { id: "i1", text: "Cello has virtuoso (technically difficult) solo music, breaking away from its continuo function.", effect: "Cello gains its own independent line." },
          { id: "i2", text: "The two solo violins play unaccompanied at the opening — unusual.", effect: "Focuses attention entirely on the soloists." },
          { id: "i3", text: "Resonant exploitation of open strings at the start." },
        ]
      },
    ]
  },
  {
    id: "vivaldi-op3-no11-mvt2",
    title: "Vivaldi – Concerto in D minor, Op. 3 No. 11: Mvt 2",
    composer: "Antonio Vivaldi",
    category: "Instrumental Music",
    type: "Set Work",
    elements: [
      {
        element: "Melody", letter: "M",
        features: [
          { id: "m1", text: "Chromatic melody in the Adagio section." },
          { id: "m2", text: "2nd section = quasi-fugal: subject (answer) and two countersubjects — countersubject 1 has repeated notes; countersubject 2 has quaver leaps then descending semiquavers." },
          { id: "m3", text: "Rising scales in the bass line at bar 37." },
        ]
      },
      {
        element: "Structure", letter: "S",
        features: [
          { id: "s1", text: "Section 1: Adagio = introduction (homophonic)." },
          { id: "s2", text: "Section 2: Allegro = fugal with contrasting tutti–solo passages." },
        ]
      },
      {
        element: "Rhythm & Metre", letter: "R",
        features: [
          { id: "r1", text: "Simple quadruple time (4/4)." },
          { id: "r2", text: "'Motor' rhythms in the fugal passage.", effect: "Creates sense of momentum." },
          { id: "r3", text: "Occasional syncopation." },
          { id: "r4", text: "Simple quavers with minim in the Adagio." },
        ]
      },
      {
        element: "Tempo", letter: "T1",
        features: [
          { id: "t1", text: "Adagio e spiccato (slow, with light staccato bowing), then Allegro." },
        ]
      },
      {
        element: "Tonality", letter: "T2",
        features: [
          { id: "t2a", text: "Section 1: D minor. Section 2: D minor with answer in A minor (V), back to D minor.", effect: "Functional tonality." },
        ]
      },
      {
        element: "Texture", letter: "T3",
        features: [
          { id: "tx1", text: "Adagio: homophonic and homorhythmic (chordal).", effect: "Attracts the audience's attention; contrasts with the fugal entries to come." },
          { id: "tx2", text: "Allegro: imitative/fugal texture." },
        ]
      },
    ]
  },
  {
    id: "vivaldi-op3-no11-mvt3",
    title: "Vivaldi – Concerto in D minor, Op. 3 No. 11: Mvt 3",
    composer: "Antonio Vivaldi",
    category: "Instrumental Music",
    type: "Set Work",
    elements: [
      {
        element: "Structure", letter: "S",
        features: [
          { id: "s1", text: "Ritornello form — the opening theme (ritornello) recurs in different keys throughout, alternating with solo episodes." },
        ]
      },
      {
        element: "Melody", letter: "M",
        features: [
          { id: "m1", text: "Main ritornello theme is bold and energetic with scalic runs." },
          { id: "m2", text: "Solo episodes feature virtuosic passages for the violins." },
        ]
      },
      {
        element: "Tempo", letter: "T1",
        features: [
          { id: "t1", text: "Largo (slow) — Allegro (fast), contrasting sections." },
        ]
      },
      {
        element: "Texture", letter: "T3",
        features: [
          { id: "tx1", text: "Contrast between full ripieno (tutti) for ritornello sections and thinner texture for solo episodes." },
        ]
      },
    ]
  },
  {
    id: "clara-schumann-piano-trio",
    title: "Clara Wieck-Schumann – Piano Trio in G minor, Op. 17",
    composer: "Clara Wieck-Schumann",
    category: "Instrumental Music",
    type: "Set Work",
    elements: [
      {
        element: "Context", letter: "C",
        features: [
          { id: "c1", text: "Clara Wieck-Schumann (1819–1896) was a virtuoso pianist and composer in the Romantic era, one of the few female composers to achieve widespread recognition." },
          { id: "c2", text: "Piano Trio = chamber music for violin, cello and piano; the genre was popular in the Romantic era." },
        ]
      },
      {
        element: "Melody", letter: "M",
        features: [
          { id: "m1", text: "Long, lyrical Romantic melodies — first subject in G minor, sweeping and expressive." },
          { id: "m2", text: "Second subject contrasts with a more flowing, diatonic melody." },
          { id: "m3", text: "Melodies passed between violin, cello and piano — dialogue between instruments." },
        ]
      },
      {
        element: "Structure", letter: "S",
        features: [
          { id: "s1", text: "First movement in Sonata form: exposition with two contrasting subjects, development, recapitulation." },
        ]
      },
      {
        element: "Rhythm & Metre", letter: "R",
        features: [
          { id: "r1", text: "Dotted rhythms and syncopation in the development section." },
          { id: "r2", text: "Driving triplet accompaniment in the piano.", effect: "Creates Romantic urgency." },
        ]
      },
      {
        element: "Tonality", letter: "T2",
        features: [
          { id: "t2a", text: "G minor (tonic) for first subject; Bb major (relative major) for second subject — typical Sonata form contrast." },
          { id: "t2b", text: "Wide-ranging modulations in the development section." },
        ]
      },
      {
        element: "Texture", letter: "T3",
        features: [
          { id: "tx1", text: "Melody-dominated homophony for lyrical sections." },
          { id: "tx2", text: "Contrapuntal writing in the development section." },
        ]
      },
      {
        element: "Harmony", letter: "H",
        features: [
          { id: "h1", text: "Rich Romantic chromatic harmony with frequent use of 7th and 9th chords." },
          { id: "h2", text: "Dramatic use of diminished 7th chords in climactic moments." },
        ]
      },
      {
        element: "Instrumentation / Sonority", letter: "I",
        features: [
          { id: "i1", text: "Piano trio: violin, cello and piano — all given equal melodic prominence." },
          { id: "i2", text: "Piano provides rich harmonic support and takes leading melodic role at times." },
        ]
      },
    ]
  },
  {
    id: "berlioz-symphonie-fantastique",
    title: "Berlioz – Symphonie Fantastique",
    composer: "Hector Berlioz",
    category: "Instrumental Music",
    type: "Set Work",
    elements: [
      {
        element: "Context", letter: "C",
        features: [
          { id: "c1", text: "Programme symphony (1830) — Romantic era; each movement depicts scenes from an opium dream about unrequited love." },
          { id: "c2", text: "Idée fixe: a recurring melodic theme representing the beloved, transformed throughout the symphony." },
          { id: "c3", text: "Huge, innovative Romantic orchestra including cor anglais, 2 harps, 4 timpani, and unusual instruments." },
        ]
      },
      {
        element: "Melody", letter: "M",
        features: [
          { id: "m1", text: "Idée fixe — a long, flowing, irregular melody (40+ bars) representing the beloved; appears in all 5 movements transformed.", effect: "Programme music device for narrative coherence." },
          { id: "m2", text: "Grotesque, distorted version of idée fixe in mvt 5 (Dies Irae quotation interweaved).", effect: "The beloved is now a witch at the Witches' Sabbath." },
        ]
      },
      {
        element: "Structure", letter: "S",
        features: [
          { id: "s1", text: "5-movement programme symphony (unusual — standard symphonies have 4 movements)." },
          { id: "s2", text: "Overall structure follows an autobiographical narrative 'programme' written by Berlioz." },
        ]
      },
      {
        element: "Instrumentation / Sonority", letter: "I",
        features: [
          { id: "i1", text: "Huge Romantic orchestra: brass (4 horns, 2 trumpets, 2 cornets, 3 trombones, 2 tubas), 2 harps, cor anglais, clarinets, strings, 4 timpani, bells.", effect: "Massive orchestral effects for programme." },
          { id: "i2", text: "Col legno (playing strings with the wood of the bow) in the final movement.", effect: "Skeleton dance effect." },
          { id: "i3", text: "Idée fixe on oboe (mvt 1), then transformed: on clarinet (mvt 3), then distorted (mvt 5)." },
        ]
      },
      {
        element: "Tonality", letter: "T2",
        features: [
          { id: "t2a", text: "C major overall; wide-ranging modulations reflecting the emotional states in the programme." },
        ]
      },
      {
        element: "Harmony", letter: "H",
        features: [
          { id: "h1", text: "Adventurous, chromatic Romantic harmony; unexpected chord changes for dramatic effect." },
          { id: "h2", text: "Use of the tritone (Devil's interval) in the final movement for grotesque effect." },
        ]
      },
    ]
  },

  // ─── MUSIC FOR FILM ─────────────────────────────────────────────
  {
    id: "elfman-batman-returns",
    title: "Danny Elfman – Batman Returns",
    composer: "Danny Elfman",
    category: "Music for Film",
    type: "Set Work",
    elements: [
      {
        element: "Context", letter: "C",
        features: [
          { id: "c1", text: "Film music (1992); Danny Elfman is known for his quirky, dark, gothic style — particularly associated with Tim Burton films." },
          { id: "c2", text: "Leitmotif technique used throughout: recurring themes associated with characters (Batman, Penguin, Catwoman).", effect: "Helps the audience identify characters and create emotional associations." },
          { id: "c3", text: "Large symphony orchestra plus choir used for a dramatic, cinematic sound." },
        ]
      },
      {
        element: "Melody", letter: "M",
        features: [
          { id: "m1", text: "Batman theme: fanfare-like, heroic, with wide leaps.", effect: "Conveys power and authority." },
          { id: "m2", text: "Penguin's theme: grotesque, minor-key, staccato and angular.", effect: "Reflects the villain's deformed, sinister character." },
          { id: "m3", text: "Catwoman's theme: seductive, sinuous, chromatic melody.", effect: "Reflects her ambiguous, dangerous character." },
        ]
      },
      {
        element: "Instrumentation / Sonority", letter: "I",
        features: [
          { id: "i1", text: "Full symphony orchestra + large choir for main themes." },
          { id: "i2", text: "Choir used for dark, gothic effect in the Penguin's theme." },
          { id: "i3", text: "Woodwinds and pizzicato strings for Catwoman's music." },
          { id: "i4", text: "Powerful brass for Batman theme." },
        ]
      },
      {
        element: "Harmony", letter: "H",
        features: [
          { id: "h1", text: "Mostly minor keys and chromatic harmony for villains.", effect: "Dark, gothic, threatening atmosphere." },
          { id: "h2", text: "Dissonance and unresolved tension during action sequences." },
        ]
      },
      {
        element: "Tonality", letter: "T2",
        features: [
          { id: "t2a", text: "Minor keys predominate, reflecting the dark Gotham City atmosphere." },
          { id: "t2b", text: "Batman's theme occasionally moves to a brief major key feel.", effect: "Heroic contrast." },
        ]
      },
      {
        element: "Rhythm & Metre", letter: "R",
        features: [
          { id: "r1", text: "Driving, relentless rhythms in action sequences." },
          { id: "r2", text: "March-like rhythms for Penguin's army of penguins." },
        ]
      },
    ]
  },
  {
    id: "portman-duchess",
    title: "Rachel Portman – The Duchess",
    composer: "Rachel Portman",
    category: "Music for Film",
    type: "Set Work",
    elements: [
      {
        element: "Context", letter: "C",
        features: [
          { id: "c1", text: "Period drama film music (2008) about Georgiana, Duchess of Devonshire, set in the late 18th century." },
          { id: "c2", text: "Rachel Portman — first female composer to win an Academy Award for Original Score (1996, Emma)." },
          { id: "c3", text: "Score emulates 18th-century Classical style to match the period setting.", effect: "Creates historical authenticity." },
        ]
      },
      {
        element: "Melody", letter: "M",
        features: [
          { id: "m1", text: "Graceful, flowing, ornate melodies reminiscent of Classical period (Haydn/Mozart).", effect: "Creates an authentic 18th-century atmosphere." },
          { id: "m2", text: "Short, fragmented melodic motifs for scenes of distress or tension." },
        ]
      },
      {
        element: "Instrumentation / Sonority", letter: "I",
        features: [
          { id: "i1", text: "Chamber orchestra, often strings dominant — reflects Classical period scoring." },
          { id: "i2", text: "Harpsichord occasionally used to evoke the period." },
          { id: "i3", text: "Solo instruments (cello, oboe) for intimate, emotional scenes." },
        ]
      },
      {
        element: "Harmony", letter: "H",
        features: [
          { id: "h1", text: "Diatonic, functional harmony reflecting Classical period style." },
          { id: "h2", text: "Occasional chromaticism for scenes of sadness or conflict." },
        ]
      },
      {
        element: "Tonality", letter: "T2",
        features: [
          { id: "t2a", text: "Mostly major keys for optimistic/public scenes." },
          { id: "t2b", text: "Minor keys for scenes of suffering and loss." },
        ]
      },
      {
        element: "Texture", letter: "T3",
        features: [
          { id: "tx1", text: "Melody-dominated homophony for most themes." },
          { id: "tx2", text: "Reduced to solo instrument + simple accompaniment for intimate moments." },
        ]
      },
    ]
  },
  {
    id: "herrmann-psycho",
    title: "Bernard Herrmann – Psycho",
    composer: "Bernard Herrmann",
    category: "Music for Film",
    type: "Set Work",
    elements: [
      {
        element: "Context", letter: "C",
        features: [
          { id: "c1", text: "Film score (1960) for Alfred Hitchcock's Psycho; one of the most iconic and innovative film scores ever written. A2 set work." },
          { id: "c2", text: "Scored exclusively for string orchestra — unusual, stark choice.", effect: "Creates a cold, relentless, tense atmosphere." },
          { id: "c3", text: "The shower scene music ('The Murder') uses sul ponticello strings in frantic semiquavers.", effect: "Intensely violent, shocking effect." },
        ]
      },
      {
        element: "Melody", letter: "M",
        features: [
          { id: "m1", text: "Stabbing, angular motifs (strings) rather than lyrical melody.", effect: "Creates aggression and violence." },
          { id: "m2", text: "Chromatic, dissonant melodic lines.", effect: "Psychological unease and terror." },
        ]
      },
      {
        element: "Instrumentation / Sonority", letter: "I",
        features: [
          { id: "i1", text: "Strings only — no woodwind, brass or percussion.", effect: "Stark, relentless, cold." },
          { id: "i2", text: "Sul ponticello (bowing near the bridge) = harsh, scratchy tone.", effect: "Particularly violent in the shower scene." },
          { id: "i3", text: "Pizzicato strings and extended techniques used throughout." },
        ]
      },
      {
        element: "Rhythm & Metre", letter: "R",
        features: [
          { id: "r1", text: "Rapid, driving semiquavers in 'The Murder'.", effect: "Relentless, violent attack." },
          { id: "r2", text: "Sudden silences contrasted with explosive outbursts.", effect: "Creates shock and suspense." },
        ]
      },
      {
        element: "Harmony", letter: "H",
        features: [
          { id: "h1", text: "Clusters, dissonance and unresolved harmonies.", effect: "Psychological instability and terror." },
          { id: "h2", text: "Tritone intervals used prominently.", effect: "Traditional 'devil's interval' = evil." },
        ]
      },
      {
        element: "Tonality", letter: "T2",
        features: [
          { id: "t2a", text: "Largely atonal — avoidance of clear tonal centre.", effect: "Reflects the disturbed, unstable world of Norman Bates." },
        ]
      },
    ]
  },

  // ─── POPULAR MUSIC & JAZZ ───────────────────────────────────────
  {
    id: "courtney-pine-back-in-the-day",
    title: "Courtney Pine – 'Back in the Day'",
    composer: "Courtney Pine",
    category: "Popular Music & Jazz",
    type: "Set Work",
    elements: [
      {
        element: "Context", letter: "C",
        features: [
          { id: "c1", text: "Jazz piece by Courtney Pine (British jazz musician, born 1964), featuring elements of soul and hip-hop alongside jazz improvisation." },
          { id: "c2", text: "Pine plays soprano saxophone; piece features a rhythm section (drums, bass, piano) plus guest vocals." },
        ]
      },
      {
        element: "Melody", letter: "M",
        features: [
          { id: "m1", text: "Uses the jazz head (main theme) then improvised solos." },
          { id: "m2", text: "Blue notes (flattened 3rd, 5th, 7th) throughout.", effect: "Essential jazz/blues sound." },
          { id: "m3", text: "Melodic improvisation over chord changes — highly ornate and spontaneous." },
        ]
      },
      {
        element: "Structure", letter: "S",
        features: [
          { id: "s1", text: "Head–solos–head structure (common jazz form): intro / head (main theme) / improvised solos / head / outro." },
        ]
      },
      {
        element: "Rhythm & Metre", letter: "R",
        features: [
          { id: "r1", text: "Swung quavers throughout.", effect: "Essential jazz feel." },
          { id: "r2", text: "Syncopation and off-beat accents." },
          { id: "r3", text: "Groove-based rhythm section with bass ostinato (riff)." },
        ]
      },
      {
        element: "Tonality", letter: "T2",
        features: [
          { id: "t2a", text: "Based on a jazz chord sequence; modal passages during improvisation." },
          { id: "t2b", text: "Blue notes create modal inflections (blues scale)." },
        ]
      },
      {
        element: "Texture", letter: "T3",
        features: [
          { id: "tx1", text: "Layered texture: rhythm section provides foundation; saxophone improvises on top." },
          { id: "tx2", text: "Call-and-response between saxophone and backing." },
        ]
      },
      {
        element: "Instrumentation / Sonority", letter: "I",
        features: [
          { id: "i1", text: "Soprano saxophone (Pine), piano, bass, drums, guest vocals." },
          { id: "i2", text: "Electronic elements (hip-hop influences) — sampled loops/drum machine." },
        ]
      },
    ]
  },
  {
    id: "kate-bush-hounds-of-love",
    title: "Kate Bush – 'Hounds of Love'",
    composer: "Kate Bush",
    category: "Popular Music & Jazz",
    type: "Set Work",
    elements: [
      {
        element: "Context", letter: "C",
        features: [
          { id: "c1", text: "Title track of Kate Bush's 1985 album; Bush is known for innovative, theatrical, conceptual pop music." },
          { id: "c2", text: "Recorded at her home studio using innovative production techniques including the Fairlight CMI synthesizer." },
        ]
      },
      {
        element: "Melody", letter: "M",
        features: [
          { id: "m1", text: "Distinctive, wide-ranging vocal melody with large leaps and sudden register changes.", effect: "Reflects Kate Bush's dramatic, theatrical vocal style." },
          { id: "m2", text: "Vocal line uses repetition and variation of short motifs." },
          { id: "m3", text: "Cellos play a prominent melodic line in the introduction." },
        ]
      },
      {
        element: "Structure", letter: "S",
        features: [
          { id: "s1", text: "Verse–chorus structure with a distinctive intro featuring solo cello and drums." },
          { id: "s2", text: "Bridge section contrasts with the main verses." },
        ]
      },
      {
        element: "Rhythm & Metre", letter: "R",
        features: [
          { id: "r1", text: "Unusual, propulsive drum pattern with a military/tribal feel.", effect: "Creates urgency and forward momentum." },
          { id: "r2", text: "Syncopation in the vocal line." },
        ]
      },
      {
        element: "Tonality", letter: "T2",
        features: [
          { id: "t2a", text: "Mostly major key with some modal inflections." },
        ]
      },
      {
        element: "Instrumentation / Sonority", letter: "I",
        features: [
          { id: "i1", text: "Solo cello opening — unusual for pop music." },
          { id: "i2", text: "Fairlight CMI synthesizer for distinctive studio sounds." },
          { id: "i3", text: "Layered vocal harmonies and strings." },
        ]
      },
    ]
  },
  {
    id: "kate-bush-cloudbusting",
    title: "Kate Bush – 'Cloudbusting'",
    composer: "Kate Bush",
    category: "Popular Music & Jazz",
    type: "Set Work",
    elements: [
      {
        element: "Context", letter: "C",
        features: [
          { id: "c1", text: "From the 1985 album 'Hounds of Love'; inspired by the book 'A Book of Dreams' by Peter Reich about his father Wilhelm Reich." },
          { id: "c2", text: "Orchestral string arrangement by Michael Kamen; grand, cinematic feel." },
        ]
      },
      {
        element: "Melody", letter: "M",
        features: [
          { id: "m1", text: "Soaring, anthemic vocal melody — conjunct with occasional leaps.", effect: "Creates an epic, cinematic quality." },
          { id: "m2", text: "String riff forms the main melodic hook of the song." },
        ]
      },
      {
        element: "Structure", letter: "S",
        features: [
          { id: "s1", text: "Verse–chorus with an extended instrumental section and dramatic build to the climax." },
        ]
      },
      {
        element: "Instrumentation / Sonority", letter: "I",
        features: [
          { id: "i1", text: "Full string orchestra arranged by Michael Kamen — unusual for pop.", effect: "Creates a cinematic, epic quality." },
          { id: "i2", text: "Propulsive cello/bass riff underpins the song throughout." },
          { id: "i3", text: "Orchestral crescendo builds to emotional climax." },
        ]
      },
      {
        element: "Dynamics", letter: "D",
        features: [
          { id: "d1", text: "Builds from sparse opening to a full orchestral climax." },
          { id: "d2", text: "Dramatic use of dynamic contrast to reflect the narrative." },
        ]
      },
    ]
  },
  {
    id: "beatles-revolver",
    title: "Beatles – Revolver",
    composer: "The Beatles",
    category: "Popular Music & Jazz",
    type: "Set Work",
    elements: [
      {
        element: "Context", letter: "C",
        features: [
          { id: "c1", text: "1966 album — considered one of the greatest albums ever; marks the Beatles' transition from touring to studio band. A2 set work." },
          { id: "c2", text: "Innovative studio production techniques used by George Martin — tape loops, backwards recordings, ADT (automatic double tracking)." },
          { id: "c3", text: "Tracks include: 'Eleanor Rigby' (string octet), 'Tomorrow Never Knows' (tape loops), 'Got to Get You into My Life' (brass)." },
        ]
      },
      {
        element: "Melody", letter: "M",
        features: [
          { id: "m1", text: "'Eleanor Rigby': stark, angular vocal melody — syllabic, short phrases." },
          { id: "m2", text: "'Tomorrow Never Knows': chant-like, monotone vocal line — inspired by Tibetan Book of the Dead.", effect: "Eastern, trance-like quality." },
        ]
      },
      {
        element: "Structure", letter: "S",
        features: [
          { id: "s1", text: "Wide variety of structures across the album: strophic ('Eleanor Rigby'), verse–chorus, through-composed." },
        ]
      },
      {
        element: "Instrumentation / Sonority", letter: "I",
        features: [
          { id: "i1", text: "'Eleanor Rigby': string octet only (no guitars/drums) — revolutionary for pop.", effect: "Cold, stark, classical quality." },
          { id: "i2", text: "'Tomorrow Never Knows': sitars, tambura, tape loops, reversed guitar.", effect: "Eastern, psychedelic influences." },
          { id: "i3", text: "George Martin's orchestrations push boundaries of what was expected in pop." },
        ]
      },
    ]
  },

  // ─── FUSIONS ────────────────────────────────────────────────────
  {
    id: "debussy-estampes-pagodes",
    title: "Debussy – Estampes: 'Pagodes'",
    composer: "Claude Debussy",
    category: "Fusions",
    type: "Set Work",
    elements: [
      {
        element: "Context", letter: "C",
        features: [
          { id: "c1", text: "Piano suite (1903) by Debussy; 'Pagodes' (Pagodas) is inspired by Javanese gamelan music heard at the 1889 Paris World Exposition.", effect: "French Impressionism meets East Asian music." },
          { id: "c2", text: "Debussy never visited Asia but was fascinated by non-Western music." },
        ]
      },
      {
        element: "Melody", letter: "M",
        features: [
          { id: "m1", text: "Based on a pentatonic scale (5-note scale) throughout.", effect: "Creates an exotic, Asian sound world." },
          { id: "m2", text: "Short, repeating melodic motifs rather than long developmental melodies." },
          { id: "m3", text: "Melody often presented in parallel octaves." },
        ]
      },
      {
        element: "Structure", letter: "S",
        features: [
          { id: "s1", text: "Ternary form (ABA): outer sections use a regular pentatonic melody; middle section introduces a new motif." },
        ]
      },
      {
        element: "Rhythm & Metre", letter: "R",
        features: [
          { id: "r1", text: "No strong rhythmic pulse or clear metre — floating, irregular rhythm.", effect: "Gamelan-inspired, meditation-like quality." },
          { id: "r2", text: "Layers of rhythmic ostinati in the accompaniment." },
        ]
      },
      {
        element: "Texture", letter: "T3",
        features: [
          { id: "tx1", text: "Layered texture: bass gong-like notes, inner repeated patterns, melodic motifs on top.", effect: "Imitates Javanese gamelan texture." },
          { id: "tx2", text: "Parallel chords/organum-like movement." },
        ]
      },
      {
        element: "Harmony", letter: "H",
        features: [
          { id: "h1", text: "Pentatonic harmonies — chords built from pentatonic pitches.", effect: "No leading note = no tension/resolution." },
          { id: "h2", text: "Parallel chords (planing) move together without resolving.", effect: "Impressionist harmonic language." },
        ]
      },
      {
        element: "Tonality", letter: "T2",
        features: [
          { id: "t2a", text: "Pentatonic throughout — no clear major or minor tonality.", effect: "Eastern, modal quality." },
        ]
      },
    ]
  },
  {
    id: "debussy-estampes-soiree",
    title: "Debussy – Estampes: 'La Soirée dans Grenade'",
    composer: "Claude Debussy",
    category: "Fusions",
    type: "Set Work",
    elements: [
      {
        element: "Context", letter: "C",
        features: [
          { id: "c1", text: "'The Evening in Granada' — inspired by Spanish culture (Andalusia), particularly flamenco music. Debussy never visited Spain." },
        ]
      },
      {
        element: "Melody", letter: "M",
        features: [
          { id: "m1", text: "Habanera rhythm (Spanish dance) underpins the melody.", effect: "Creates an authentic Spanish atmosphere." },
          { id: "m2", text: "Melodic lines with augmented 2nds and Phrygian mode inflections.", effect: "Characteristic of Flamenco and Andalusian music." },
          { id: "m3", text: "Guitar-like ornamentation in the melody (rapid turns and grace notes)." },
        ]
      },
      {
        element: "Rhythm & Metre", letter: "R",
        features: [
          { id: "r1", text: "Habanera rhythm (dotted note + two shorter notes) throughout.", effect: "Spanish dance character." },
        ]
      },
    ]
  },
  {
    id: "debussy-estampes-jardins",
    title: "Debussy – Estampes: 'Jardins sous la pluie'",
    composer: "Claude Debussy",
    category: "Fusions",
    type: "Set Work",
    elements: [
      {
        element: "Context", letter: "C",
        features: [
          { id: "c1", text: "'Gardens in the Rain' — based on two French nursery rhymes; vivid descriptive piano writing representing a sudden rainstorm." },
        ]
      },
      {
        element: "Melody", letter: "M",
        features: [
          { id: "m1", text: "Based on two French folk songs: 'Dodo, l'enfant do' and 'Nous n'irons plus au bois'." },
          { id: "m2", text: "Fast, running passagework represents the rain." },
        ]
      },
      {
        element: "Rhythm & Metre", letter: "R",
        features: [
          { id: "r1", text: "Rapid, continuous semiquavers and demisemiquavers throughout.", effect: "Depicts the rain driving against the windows." },
        ]
      },
      {
        element: "Texture", letter: "T3",
        features: [
          { id: "tx1", text: "Running right-hand passagework over sustained left-hand harmonies." },
        ]
      },
      {
        element: "Dynamics", letter: "D",
        features: [
          { id: "d1", text: "Wide dynamic range from pp to ff, reflecting the storm building and subsiding." },
        ]
      },
    ]
  },
  {
    id: "familia-valera-miranda",
    title: "Familia Valera Miranda – 'Caña Quema'",
    composer: "Familia Valera Miranda",
    category: "Fusions",
    type: "Set Work",
    elements: [
      {
        element: "Context", letter: "C",
        features: [
          { id: "c1", text: "Cuban Son music — a fusion genre combining African rhythms with Spanish musical traditions. Familia Valera Miranda is a traditional Son group from Santiago de Cuba." },
          { id: "c2", text: "Son is the root of many Cuban genres including Salsa; politically and culturally significant in Cuba." },
        ]
      },
      {
        element: "Melody", letter: "M",
        features: [
          { id: "m1", text: "Call-and-response structure (coro/pregón) between lead singer and backing singers.", effect: "West African musical tradition." },
          { id: "m2", text: "Melodic lines are largely diatonic and conjunct." },
          { id: "m3", text: "Uses improvisation (sonero style) over the coro refrain." },
        ]
      },
      {
        element: "Structure", letter: "S",
        features: [
          { id: "s1", text: "Verse (Son montuno) — chorus (coro) structure; alternates between verse and call-and-response refrain." },
        ]
      },
      {
        element: "Rhythm & Metre", letter: "R",
        features: [
          { id: "r1", text: "Clave rhythm (3+2 or 2+3 pattern) underpins everything — the rhythmic foundation of Son.", effect: "Defines the feel of Cuban Son." },
          { id: "r2", text: "Syncopation and cross-rhythms throughout (polyrhythm).", effect: "African rhythmic traditions." },
        ]
      },
      {
        element: "Texture", letter: "T3",
        features: [
          { id: "tx1", text: "Layered, polyrhythmic texture: bass/clave/guitar/percussion layers.", effect: "Each instrument has its own rhythmic pattern." },
          { id: "tx2", text: "Call-and-response between lead singer and coro (chorus)." },
        ]
      },
      {
        element: "Instrumentation / Sonority", letter: "I",
        features: [
          { id: "i1", text: "Typical Son instrumentation: tres (Cuban guitar), guitar, bass, bongos, clave, maracas, vocals." },
        ]
      },
    ]
  },
  {
    id: "anoushka-shankar",
    title: "Anoushka Shankar – 'Breathing Under Water'",
    composer: "Anoushka Shankar",
    category: "Fusions",
    type: "Set Work",
    elements: [
      {
        element: "Context", letter: "C",
        features: [
          { id: "c1", text: "Indian Classical sitar music fused with Western music. A2 set work. Daughter of Ravi Shankar." },
          { id: "c2", text: "Uses Hindustani classical music traditions: raga, tala, alap improvisation." },
        ]
      },
      {
        element: "Melody", letter: "M",
        features: [
          { id: "m1", text: "Based on a raga — a specific set of pitches with rules about ascending/descending patterns.", effect: "Each raga has an emotional character (rasa)." },
          { id: "m2", text: "Alap section (free-tempo introduction) develops the raga slowly and meditatively." },
          { id: "m3", text: "Extensive ornamentation: meend (glides), gamak (rapid oscillations), kan (grace notes)." },
        ]
      },
      {
        element: "Rhythm & Metre", letter: "R",
        features: [
          { id: "r1", text: "Tala cycle (rhythmic framework) provided by tabla drums.", effect: "The sam (first beat) is the anchor point." },
          { id: "r2", text: "Free rhythm in the alap section; strict tala in the gat sections." },
        ]
      },
      {
        element: "Instrumentation / Sonority", letter: "I",
        features: [
          { id: "i1", text: "Sitar (main melodic instrument), tabla (percussion), tanpura (drone)." },
          { id: "i2", text: "Western instruments added (e.g. bass, pads) for fusion effect." },
        ]
      },
    ]
  },

  // ─── NEW DIRECTIONS ─────────────────────────────────────────────
  {
    id: "cage-three-dances",
    title: "Cage – Three Dances for Two Prepared Pianos",
    composer: "John Cage",
    category: "New Directions",
    type: "Set Work",
    elements: [
      {
        element: "Context", letter: "C",
        features: [
          { id: "c1", text: "Composed 1945 by John Cage — American avant-garde composer; prepared piano = a piano with objects (bolts, screws, rubber) inserted between the strings to alter the timbre.", effect: "Transforms the piano into a percussion ensemble of unique timbres." },
          { id: "c2", text: "Cage was influenced by Eastern philosophy (Zen Buddhism) and sought to remove the composer's ego from music — later used chance operations." },
          { id: "c3", text: "Written for choreographer Merce Cunningham — originally dance music." },
        ]
      },
      {
        element: "Rhythm & Metre", letter: "R",
        features: [
          { id: "r1", text: "Highly complex, non-standard rhythmic patterns using unusual time signatures.", effect: "Reflects African/Balinese percussion influences." },
          { id: "r2", text: "Rhythmic structures based on mathematical patterns (number sequences)." },
          { id: "r3", text: "Polyrhythm and complex interplay between the two pianos." },
        ]
      },
      {
        element: "Melody", letter: "M",
        features: [
          { id: "m1", text: "No traditional melody — the preparation of the piano strings means pitches are transformed into percussive timbres." },
        ]
      },
      {
        element: "Harmony", letter: "H",
        features: [
          { id: "h1", text: "No traditional tonal harmony — the preparations cause atypical, percussive sounds rather than clearly pitched harmonies." },
          { id: "h2", text: "Clusters and unusual intervals used rather than functional chord progressions." },
        ]
      },
      {
        element: "Texture", letter: "T3",
        features: [
          { id: "tx1", text: "Two prepared pianos create a complex, interlocking percussive texture.", effect: "Sounds more like a gamelan than two pianos." },
          { id: "tx2", text: "Layered polyrhythmic patterns between the two pianists." },
        ]
      },
      {
        element: "Instrumentation / Sonority", letter: "I",
        features: [
          { id: "i1", text: "Two prepared pianos — hardware inserted between strings changes timbres dramatically: metallic clicks, buzzes, muffled thumps.", effect: "Creates an entirely new sound world from the piano." },
        ]
      },
      {
        element: "Tonality", letter: "T2",
        features: [
          { id: "t2a", text: "Atonal — no key centre.", effect: "Reflects Cage's rejection of Western tonal traditions." },
        ]
      },
    ]
  },
  {
    id: "saariaho-petals",
    title: "Kaija Saariaho – 'Petals for Violoncello and Live Electronics'",
    composer: "Kaija Saariaho",
    category: "New Directions",
    type: "Set Work",
    elements: [
      {
        element: "Context", letter: "C",
        features: [
          { id: "c1", text: "Finnish composer Kaija Saariaho (1952–2023); composed 1988 at IRCAM (Paris) — a leading centre for computer music." },
          { id: "c2", text: "Spectral music: harmony and texture derived from analysis of the overtone (harmonic) series of sounds." },
          { id: "c3", text: "Live electronics process the cello sound in real time: reverb, delay, live sampling — transforming the solo cello into a multi-layered soundscape." },
        ]
      },
      {
        element: "Melody", letter: "M",
        features: [
          { id: "m1", text: "No traditional melody — pitch used as part of a continuum of sound from pitched tones to noise." },
          { id: "m2", text: "Fluid glissandos and microtonal inflections — pitches slide between notes." },
        ]
      },
      {
        element: "Rhythm & Metre", letter: "R",
        features: [
          { id: "r1", text: "Largely free rhythm — no regular pulse or metre.", effect: "Creates a floating, timeless quality." },
          { id: "r2", text: "Time is organised in sections of intensity rather than regular bars." },
        ]
      },
      {
        element: "Texture", letter: "T3",
        features: [
          { id: "tx1", text: "Single cello, but electronics create layers by processing and delaying the cello signal.", effect: "A single player creates a complex multi-layered texture." },
          { id: "tx2", text: "Texture shifts from sparse single lines to dense electronic clouds." },
        ]
      },
      {
        element: "Harmony", letter: "H",
        features: [
          { id: "h1", text: "Spectral harmony: chords derived from the natural overtone series of sounds." },
          { id: "h2", text: "Microtones (pitches between standard semitones) used throughout." },
        ]
      },
      {
        element: "Tonality", letter: "T2",
        features: [
          { id: "t2a", text: "Atonal — no tonal centre; sound exists on a continuum from pure tone to noise." },
        ]
      },
      {
        element: "Instrumentation / Sonority", letter: "I",
        features: [
          { id: "i1", text: "Solo cello with live electronics (processed in real time at performance).", effect: "Blurs boundary between acoustic and electronic sound." },
          { id: "i2", text: "Extended cello techniques: col legno, sul ponticello, harmonics, pizzicato, bow pressure variations.", effect: "Creates a spectrum of timbres from pure tone to noise." },
          { id: "i3", text: "Electronics include reverb, delay, granular synthesis and live sampling." },
        ]
      },
    ]
  },
  {
    id: "stravinsky-rite-of-spring",
    title: "Stravinsky – The Rite of Spring",
    composer: "Igor Stravinsky",
    category: "New Directions",
    type: "Set Work",
    elements: [
      {
        element: "Context", letter: "C",
        features: [
          { id: "c1", text: "Ballet (1913) for the Ballets Russes (Diaghilev); caused a riot at its premiere — radical for its time. A2 set work." },
          { id: "c2", text: "Programme: pagan Russian rituals — the sacrifice of a young girl who dances herself to death." },
          { id: "c3", text: "Neo-primitivism: deliberately raw, harsh, 'primitive' sound rather than sophisticated Romantic writing." },
        ]
      },
      {
        element: "Melody", letter: "M",
        features: [
          { id: "m1", text: "Opening bassoon melody in an extremely high (unusual) register.", effect: "Eerie, ancient character." },
          { id: "m2", text: "Short, cell-like motifs rather than long lyrical melodies.", effect: "Primitive, ritualistic quality." },
          { id: "m3", text: "Based on Lithuanian folk melodies." },
        ]
      },
      {
        element: "Rhythm & Metre", letter: "R",
        features: [
          { id: "r1", text: "Constantly changing time signatures (e.g. 5/8, 7/8, 3/4, 2/8 in rapid succession).", effect: "Unpredictable, violent, primitive feel." },
          { id: "r2", text: "Accents on unexpected beats: 'The Augurs of Spring' has off-beat string chords.", effect: "Revolutionary, shocking — caused the 1913 riot." },
          { id: "r3", text: "Polyrhythm: multiple contrasting rhythms simultaneously." },
        ]
      },
      {
        element: "Instrumentation / Sonority", letter: "I",
        features: [
          { id: "i1", text: "Huge Romantic orchestra used in a new way — harsh, percussive, non-lyrical.", effect: "Raw, brutal sound world." },
          { id: "i2", text: "Bassoon in extreme high register for opening solo.", effect: "Completely new, shocking sound for the bassoon." },
          { id: "i3", text: "Prominent percussion section (including bass drum) and extreme use of brass (8 horns)." },
        ]
      },
      {
        element: "Harmony", letter: "H",
        features: [
          { id: "h1", text: "Famous 'Petrushka chord' (C major + F# major simultaneously) = polychord (two keys at once).", effect: "Dissonant, violent harmonic clash." },
          { id: "h2", text: "Ostinato chord patterns in repeating, hammered rhythms." },
        ]
      },
      {
        element: "Tonality", letter: "T2",
        features: [
          { id: "t2a", text: "Polytonal — multiple keys simultaneously, destroying traditional tonal clarity." },
          { id: "t2b", text: "Modal passages based on folk music influence." },
        ]
      },
    ]
  },

  // ─── WIDER LISTENING DECKS ──────────────────────────────────────
  {
    id: "wl-bach-handel",
    title: "WL: Bach BWV 48/78/182 & Handel Messiah",
    composer: "Various (Wider Listening)",
    category: "Vocal Music",
    type: "Wider Listening",
    elements: [
      {
        element: "Comparison: Melody", letter: "M",
        features: [
          { id: "wl_m1", text: "Like BWV 80 Mvt 1, Handel's 'Amen' chorus uses highly melismatic passages on 'A' of 'Amen', representing devotion and praise.", effect: "Compare to BWV 80 Mvt 1 extended melismas." },
          { id: "wl_m2", text: "Bach BWV 182 (7th Mvt) also uses a cantus firmus in the soprano while other voices elaborate the words.", effect: "Same technique as BWV 80 Mvt 1." },
          { id: "wl_m3", text: "Bach BWV 48 (3rd Mvt) uses chromaticism to express the pain described in the text — like BWV 80's chromaticism for 'the wicked enemy'." },
        ]
      },
      {
        element: "Comparison: Texture", letter: "T3",
        features: [
          { id: "wl_t1", text: "Handel's Messiah 'Amen' and Bach's BWV 182 both have complex fugal textures similar to BWV 80 Mvt 1." },
          { id: "wl_t2", text: "Messiah uses layered entries from Bass to Soprano (ascending), like BWV 80 Mvt 1." },
        ]
      },
      {
        element: "Comparison: Dynamics", letter: "D",
        features: [
          { id: "wl_d1", text: "Handel's Messiah: dynamic contrasts achieved by changes in texture — same as BWV 80 Mvt 1's terraced dynamics." },
        ]
      },
    ]
  },
  {
    id: "wl-mozart-opera",
    title: "WL: Mozart 'Der Hölle Rache', Gluck, Beethoven, Bizet",
    composer: "Various (Wider Listening)",
    category: "Vocal Music",
    type: "Wider Listening",
    elements: [
      {
        element: "Comparison: Melody", letter: "M",
        features: [
          { id: "wl_m1", text: "Mozart's 'Der Hölle Rache' (Magic Flute Act II) has even more aggressive coloratura than 'O Zittre Nicht' — repeated high notes = insistence.", effect: "Compare the two arias to show character development of Queen of Night." },
          { id: "wl_m2", text: "Gluck's 'Che Farò Senza Euridice' (Orfeo): simple but beautiful melody — focus on drama over ornamentation.", effect: "Early Classical Enlightenment ideal of simplicity." },
          { id: "wl_m3", text: "Bizet's Carmen Quintet: lots of chromaticism portraying scheming characters; chromatic ascending scale = excitement of planning.", effect: "Compare to Magic Flute's use of chromaticism for drama." },
        ]
      },
      {
        element: "Comparison: Texture", letter: "T3",
        features: [
          { id: "wl_t1", text: "Mozart 'Terzetto' (Figaro): three-part counterpoint in the development section — compare to Magic Flute quintet's contrapuntal passages." },
        ]
      },
    ]
  },
  {
    id: "wl-baroque-instrumental",
    title: "WL: Corelli Christmas Concerto & Bach Brandenburg No.2",
    composer: "Various (Wider Listening)",
    category: "Instrumental Music",
    type: "Wider Listening",
    elements: [
      {
        element: "Comparison: Context/Structure", letter: "C",
        features: [
          { id: "wl_c1", text: "Corelli (early Baroque) = created standard concerto grosso; concertino and ripieno use same material. Very short and numerous movements.", effect: "Compare with Vivaldi who developed the form and gave soloists more virtuosic, independent music." },
          { id: "wl_c2", text: "Bach (end-Baroque) Brandenburg No.2 = extends the concerto grosso; concertino instruments have extensive virtuosic solo sections. Establishes the 3-movement solo concerto form.", effect: "Shows the evolution of the concerto grosso genre across the Baroque." },
        ]
      },
      {
        element: "Comparison: Melody", letter: "M",
        features: [
          { id: "wl_m1", text: "Corelli Christmas Concerto Op.6/8 (3rd Mvt): also starts with a triadic melody, like Vivaldi's Concerto Op.3 No.11 Mvt 1." },
          { id: "wl_m2", text: "Bach Brandenburg No.2 (3rd Mvt): fugal-ritornello combines fugue texture with Vivaldi's ritornello principle." },
        ]
      },
    ]
  },
  {
    id: "wl-film-scores",
    title: "WL: Film Music Wider Listening",
    composer: "Various (Wider Listening)",
    category: "Music for Film",
    type: "Wider Listening",
    elements: [
      {
        element: "Comparison: Context/Techniques", letter: "C",
        features: [
          { id: "wl_c1", text: "John Williams uses leitmotifs in Star Wars just as Elfman does in Batman Returns — themes associated with characters help audiences identify emotional content." },
          { id: "wl_c2", text: "Herrmann's use of strings-only in Psycho contrasts with Elfman's full orchestral palette — both create suspense but through different means." },
        ]
      },
      {
        element: "Comparison: Instrumentation", letter: "I",
        features: [
          { id: "wl_i1", text: "Portman uses a chamber-sized orchestra for period authenticity in The Duchess, while Elfman uses a full modern symphony orchestra + choir." },
        ]
      },
    ]
  },
  {
    id: "wl-new-directions",
    title: "WL: Spectral Music & Minimalism",
    composer: "Various (Wider Listening)",
    category: "New Directions",
    type: "Wider Listening",
    elements: [
      {
        element: "Comparison: Context/Approach", letter: "C",
        features: [
          { id: "wl_c1", text: "Cage's prepared piano (Three Dances) and Saariaho's live electronics both transform acoustic instruments into new sound worlds — but via different means (physical vs digital)." },
          { id: "wl_c2", text: "Steve Reich's 'Drumming' (minimalism) shares Cage's interest in rhythm and repetition but creates a hypnotic, grooving effect rather than Cage's disorienting soundscape." },
        ]
      },
      {
        element: "Comparison: Rhythm", letter: "R",
        features: [
          { id: "wl_r1", text: "Stravinsky's Rite of Spring (polyrhythm, asymmetric metres) can be compared to Cage's Three Dances (complex mathematical rhythms) — both challenge the listener's sense of pulse." },
        ]
      },
    ]
  },
  {
    id: "wl-fusions",
    title: "WL: World Music Fusions",
    composer: "Various (Wider Listening)",
    category: "Fusions",
    type: "Wider Listening",
    elements: [
      {
        element: "Comparison: Context/Culture", letter: "C",
        features: [
          { id: "wl_c1", text: "Debussy's 'Pagodes' uses pentatonic scale inspired by Javanese gamelan; compare to actual gamelan recordings — Debussy's is an 'imagining' of the style rather than authentic imitation." },
          { id: "wl_c2", text: "Anoushka Shankar's Breathing Under Water fuses Indian raga with Western studio production — compare to Familia Valera Miranda's fusion of African rhythm and Spanish melody in Son music." },
        ]
      },
      {
        element: "Comparison: Melody", letter: "M",
        features: [
          { id: "wl_m1", text: "Ravi Shankar: traditional Hindustani raga playing — compare to daughter Anoushka's more fusion-oriented approach." },
        ]
      },
    ]
  },
];

export function getDeckById(id: string): Deck | undefined {
  return flashcardData.find((d) => d.id === id);
}

export function getDecksByCategory(type: "Set Work" | "Wider Listening") {
  const filtered = flashcardData.filter((d) => d.type === type);
  const categories = [
    "Vocal Music",
    "Instrumental Music",
    "Music for Film",
    "Popular Music & Jazz",
    "Fusions",
    "New Directions",
  ] as const;

  return categories
    .map((cat) => ({
      category: cat,
      decks: filtered.filter((d) => d.category === cat),
    }))
    .filter((g) => g.decks.length > 0);
}
