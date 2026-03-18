import { widerListeningData } from "./widerListeningData";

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
  category:
    | "Vocal Music"
    | "Instrumental Music"
    | "Music for Film"
    | "Popular Music & Jazz"
    | "Fusions"
    | "New Directions";
  type: "Set Work" | "Wider Listening";
  elements: ElementData[];
  relatesTo?: string;
  period?: string;
}

export const ELEMENT_COLORS: Record<
  string,
  { bg: string; text: string; border: string; label: string }
> = {
  D: {
    bg: "rgba(239,82,57,0.15)",
    text: "#ef5239",
    border: "rgba(239,82,57,0.4)",
    label: "Dynamics",
  },
  R: {
    bg: "rgba(37,150,255,0.15)",
    text: "#2596ff",
    border: "rgba(37,150,255,0.4)",
    label: "Rhythm & Metre",
  },
  T1: {
    bg: "rgba(163,72,246,0.15)",
    text: "#a348f6",
    border: "rgba(163,72,246,0.4)",
    label: "Tempo",
  },
  S: {
    bg: "rgba(34,197,94,0.15)",
    text: "#22c55e",
    border: "rgba(34,197,94,0.4)",
    label: "Structure",
  },
  M: {
    bg: "rgba(234,179,8,0.15)",
    text: "#eab308",
    border: "rgba(234,179,8,0.4)",
    label: "Melody",
  },
  I: {
    bg: "rgba(236,72,153,0.15)",
    text: "#ec4899",
    border: "rgba(236,72,153,0.4)",
    label: "Instrumentation / Sonority",
  },
  T2: {
    bg: "rgba(20,184,166,0.15)",
    text: "#14b8a6",
    border: "rgba(20,184,166,0.4)",
    label: "Tonality",
  },
  T3: {
    bg: "rgba(99,102,241,0.15)",
    text: "#6366f1",
    border: "rgba(99,102,241,0.4)",
    label: "Texture",
  },
  H: {
    bg: "rgba(245,158,11,0.15)",
    text: "#f59e0b",
    border: "rgba(245,158,11,0.4)",
    label: "Harmony",
  },
  C: {
    bg: "rgba(100,116,139,0.15)",
    text: "#94a3b8",
    border: "rgba(100,116,139,0.4)",
    label: "Context",
  },
};

const _setWorks: Deck[] = [
  // ══════════════════════════════════════════════
  // 1. VOCAL MUSIC
  // ══════════════════════════════════════════════

  {
    id: "bach-bwv80-mvt1",
    title: "Bach – Cantata BWV 80, Movement 1",
    composer: "J. S. Bach",
    category: "Vocal Music",
    type: "Set Work",
    elements: [
      {
        element: "Context",
        letter: "C",
        features: [
          {
            id: "c1",
            text: "Baroque era (1600–1750); Bach worked as Cantor of St Thomas Church, Leipzig for 27 years.",
            effect: "Deeply embedded in Lutheran Protestant church tradition.",
          },
          {
            id: "c2",
            text: "Chorale cantata: vocal work with instrumental accompaniment comprising multiple movements, linked to a Lutheran sermon.",
            effect: "The congregation would have known the chorale melody.",
          },
          {
            id: "c3",
            text: "Based on Martin Luther's hymn 'Ein feste Burg' (A Mighty Fortress) — uses cantus firmus (pre-existing fixed melody).",
            effect:
              "Composed for Reformation Day (31 October); cantus firmus technique was standard Baroque practice.",
          },
          {
            id: "c4",
            text: "Forces: SATB choir, four soloists, three oboes (including a taille = tenor oboe), two basso continuo groups (cello & harpsichord; violone & organ), violins I & II.",
            effect: "Two continuo groups is unusual — adds grandeur.",
          },
        ],
      },
      {
        element: "Melody",
        letter: "M",
        features: [
          {
            id: "m1",
            text: "Luther's chorale melody is closely followed with passing notes added.",
            effect: "Common Baroque practice; maintains link to familiar hymn.",
          },
          {
            id: "m2",
            text: "Predominantly conjunct with only small leaps of a 4th or 5th.",
          },
          {
            id: "m3",
            text: "Subject is transposed down a fourth as a fugal 'answer', with a countersubject heard against it.",
            effect: "Standard fugal writing technique.",
          },
          {
            id: "m4",
            text: "Mainly diatonic but with some chromaticism.",
            effect: "Could represent 'the wicked enemy' mentioned in the text.",
          },
          {
            id: "m5",
            text: "Extended melismas on important words.",
            effect:
              "Characteristic Baroque word-painting; emphasises key words.",
          },
        ],
      },
      {
        element: "Structure",
        letter: "S",
        features: [
          {
            id: "s1",
            text: "Chorale fantasia: each phrase of the chorale is presented as a mini-fugue in turn.",
            effect:
              "Highly complex contrapuntal form — Bach's mastery of the fugue is on full display.",
          },
          {
            id: "s2",
            text: "Finishes with a canon for oboes and violone based on the unembellished cantus firmus.",
          },
        ],
      },
      {
        element: "Rhythm & Metre",
        letter: "R",
        features: [
          {
            id: "r1",
            text: "Cut common time (2/2) — implies a brisk, stately pace.",
          },
          {
            id: "r2",
            text: "Rhythms range from semibreves to quavers; melismatic passages use continuous quavers.",
            effect: "Creates forward drive.",
          },
          {
            id: "r3",
            text: "Tied notes in the main theme.",
            effect: "Creates a sense of grandeur and momentum.",
          },
          {
            id: "r4",
            text: "Occasional dotted rhythms.",
            effect: "Adds a regal, majestic quality.",
          },
        ],
      },
      {
        element: "Tempo",
        letter: "T1",
        features: [
          {
            id: "t1",
            text: "No tempo marking written — performers rely on time signature and character.",
            effect: "Standard Baroque practice.",
          },
          { id: "t2", text: "Cut common time implies a brisk, stately pulse." },
        ],
      },
      {
        element: "Tonality",
        letter: "T2",
        features: [
          {
            id: "t2a",
            text: "D major (the chorale's key).",
            effect:
              "Bright, resonant key — open strings on string instruments.",
          },
          {
            id: "t2b",
            text: "Modulates to related keys: E minor (rel. of IV), B minor (vi), F# minor (rel. of V), A major (V).",
            effect: "Contrasting minor keys heighten drama and importance.",
          },
        ],
      },
      {
        element: "Texture",
        letter: "T3",
        features: [
          {
            id: "tx1",
            text: "Contrapuntal (polyphonic) throughout; fugal with subject, answer and countersubject.",
          },
          {
            id: "tx2",
            text: "Fugal entries layered: Tenor, Alto, Soprano, Bass.",
            effect:
              "As if rising from below — symbolises praise ascending to God.",
          },
          {
            id: "tx3",
            text: "Canon between the oboes and second continuo group at the end.",
            effect: "Intricate polyphony — key Baroque feature.",
          },
        ],
      },
      {
        element: "Dynamics",
        letter: "D",
        features: [
          {
            id: "d1",
            text: "No dynamics indicated in the score (typical Baroque practice).",
            effect: "Dynamic contrasts achieved through changes in texture.",
          },
          {
            id: "d2",
            text: "Terraced dynamics — no gradual crescendos or diminuendos.",
          },
        ],
      },
      {
        element: "Harmony",
        letter: "H",
        features: [
          {
            id: "h1",
            text: "Functional harmonic writing with figured bass and diatonic chords.",
          },
          { id: "h2", text: "Clearly defined cadences to confirm new keys." },
          {
            id: "h3",
            text: "Long tonic pedal note for 4 bars at the end.",
            effect: "Creates a majestic, solemn effect.",
          },
          {
            id: "h4",
            text: "Frequent suspensions and secondary/dominant sevenths.",
          },
        ],
      },
      {
        element: "Instrumentation / Sonority",
        letter: "I",
        features: [
          {
            id: "i1",
            text: "SATB choir doubled by the full orchestra (tutti).",
          },
          {
            id: "i2",
            text: "Cello sometimes elaborates the bass vocal line rather than exactly doubling it (heterophony).",
          },
          {
            id: "i3",
            text: "Two basso continuo groups (unusual) — violone & organ; cello & harpsichord.",
            effect: "Adds magnificence and grandeur.",
          },
          {
            id: "i4",
            text: "Recording uses period (Baroque) instruments — smaller ensembles, little vibrato, period bows.",
            effect: "Creates historically informed sound.",
          },
        ],
      },
    ],
  },

  {
    id: "bach-bwv80-mvt2",
    title: "Bach – Cantata BWV 80, Movement 2",
    composer: "J. S. Bach",
    category: "Vocal Music",
    type: "Set Work",
    elements: [
      {
        element: "Context",
        letter: "C",
        features: [
          {
            id: "c1",
            text: "A duet for soprano and bass — the soprano sings the ornamented chorale melody while the bass sings an independent aria.",
            effect:
              "The two texts complement each other in praise of God's strength.",
          },
          {
            id: "c2",
            text: "Soprano melody is doubled by obbligato oboe — an essential, independent instrumental melody.",
            effect: "Obbligato = cannot be left out.",
          },
        ],
      },
      {
        element: "Melody",
        letter: "M",
        features: [
          {
            id: "m1",
            text: "Soprano sings an ornamented (embellished) version of the chorale melody.",
            effect: "Gives cohesion to the cantata as a whole.",
          },
          {
            id: "m2",
            text: "The bass line is highly scalic and melismatic, considerably more ornate than the soprano.",
            effect: "The bass takes the main 'leading' melodic role.",
          },
          {
            id: "m3",
            text: "Trills in soprano and oboe.",
            effect: "Typical Baroque ornamentation.",
          },
          {
            id: "m4",
            text: "Emphatic melisma on 'Macht' (power) and 'Alles' (all).",
            effect: "Word-painting — highlights key words in the text.",
          },
        ],
      },
      {
        element: "Structure",
        letter: "S",
        features: [
          {
            id: "s1",
            text: "Ritornello structure: the instrumental theme recurs at various points (a type of rondo form).",
          },
          {
            id: "s2",
            text: "Simultaneously, the soprano states the chorale over the bass aria.",
            effect: "Combines two independent musical ideas at once.",
          },
        ],
      },
      {
        element: "Rhythm & Metre",
        letter: "R",
        features: [
          { id: "r1", text: "Simple quadruple time (4/4)." },
          {
            id: "r2",
            text: "Moto perpetuo semiquavers in the opening.",
            effect: "Creates drive and forward momentum.",
          },
          {
            id: "r3",
            text: "Bass line features demisemiquavers and dotted rhythms.",
            effect: "Typical Baroque complexity and ornamentation.",
          },
          { id: "r4", text: "Occasional syncopations." },
        ],
      },
      {
        element: "Tonality",
        letter: "T2",
        features: [
          {
            id: "t2a",
            text: "D major, modulating to A major (V) and B minor (vi).",
            effect: "Functional tonality; closely related keys.",
          },
        ],
      },
      {
        element: "Texture",
        letter: "T3",
        features: [
          {
            id: "tx1",
            text: "Orchestral sections: melody-dominated homophony — strings play a semiquaver triadic line with a walking bass below.",
            effect: "Creates a sense of energy and forward motion.",
          },
          {
            id: "tx2",
            text: "When voices enter: highly contrapuntal — soprano, bass and obbligato oboe all have independent lines.",
            effect: "Three-part counterpoint creates great complexity.",
          },
          {
            id: "tx3",
            text: "Soprano and oboe are heterophonic (slightly different versions of the same melody simultaneously).",
          },
        ],
      },
      {
        element: "Instrumentation / Sonority",
        letter: "I",
        features: [
          {
            id: "i1",
            text: "Solo oboe doubles the soprano line (sometimes heterophonically).",
          },
          {
            id: "i2",
            text: "Violins I, II and violas play an obbligato line in unison — an essential independent instrumental melody.",
          },
          { id: "i3", text: "Basso continuo (harpsichord + cello)." },
        ],
      },
    ],
  },

  {
    id: "bach-bwv80-mvt8",
    title: "Bach – Cantata BWV 80, Movement 8",
    composer: "J. S. Bach",
    category: "Vocal Music",
    type: "Set Work",
    elements: [
      {
        element: "Context",
        letter: "C",
        features: [
          {
            id: "c1",
            text: "Final movement — brings the cantata back to its simplest form: a four-part chorale.",
            effect: "The congregation could join in, as they knew the melody.",
          },
          {
            id: "c2",
            text: "Text: God gives strength and 'his kingdom shall remain ours'.",
          },
        ],
      },
      {
        element: "Melody",
        letter: "M",
        features: [
          {
            id: "m1",
            text: "Entirely syllabic (one note per syllable).",
            effect: "Ensures congregation can easily join in singing.",
          },
          {
            id: "m2",
            text: "Conjunct and diatonic with only occasional small leaps.",
            effect: "Most closely resembles Luther's original hymn melody.",
          },
          {
            id: "m3",
            text: "Some 2-note melismas in lower parts (but not the soprano).",
          },
        ],
      },
      {
        element: "Structure",
        letter: "S",
        features: [
          { id: "s1", text: "9-line chorale with some phrase repetitions." },
          {
            id: "s2",
            text: "Bars 1–4: 2-bar phrase repeated; Bars 5–12: five separate phrases.",
          },
        ],
      },
      {
        element: "Rhythm & Metre",
        letter: "R",
        features: [
          { id: "r1", text: "Simple quadruple time (4/4)." },
          { id: "r2", text: "Starts with an anacrusis (upbeat)." },
          {
            id: "r3",
            text: "Predominantly crotchets with occasional quavers as passing notes.",
          },
        ],
      },
      {
        element: "Tempo",
        letter: "T1",
        features: [
          {
            id: "t1",
            text: "Fermatas (pauses) at the end of every phrase.",
            effect:
              "Typical of chorale writing; brings the music to a momentary halt.",
          },
        ],
      },
      {
        element: "Tonality",
        letter: "T2",
        features: [
          {
            id: "t2a",
            text: "D major, with brief modulations to A major (V) and E minor (rel. of IV).",
            effect:
              "Shows Bach's ingenuity even in a simple chorale harmonisation.",
          },
        ],
      },
      {
        element: "Texture",
        letter: "T3",
        features: [
          {
            id: "tx1",
            text: "Chordal homophony throughout — all four parts move in the same rhythm.",
            effect: "Typical four-part SATB chorale writing.",
          },
        ],
      },
      {
        element: "Harmony",
        letter: "H",
        features: [
          {
            id: "h1",
            text: "Frequent perfect cadences, often confirming modulations to new keys.",
            effect: "Demonstrates Bach's mastery of chorale harmonisation.",
          },
          {
            id: "h2",
            text: "One example of an imperfect cadence (ending on the dominant).",
          },
        ],
      },
      {
        element: "Instrumentation / Sonority",
        letter: "I",
        features: [
          {
            id: "i1",
            text: "Four-part SATB choir with full orchestral accompaniment doubling the vocal lines exactly.",
            effect: "Grand, definitive statement to end the cantata.",
          },
          {
            id: "i2",
            text: "Taille (tenor oboe) reinforces the tenor vocal part.",
          },
        ],
      },
    ],
  },

  {
    id: "vw-wenlock-1",
    title: "Vaughan Williams – On Wenlock Edge, No. 1",
    composer: "Vaughan Williams",
    category: "Vocal Music",
    type: "Set Work",
    elements: [
      {
        element: "Context",
        letter: "C",
        features: [
          {
            id: "c1",
            text: "Song cycle (1909) setting poems from A. E. Housman's 'A Shropshire Lad'. Scored unusually for tenor voice, piano and string quartet.",
            effect:
              "Unusual chamber scoring allows for colouristic, impressionistic timbres.",
          },
          {
            id: "c2",
            text: "Strongly influenced by French Impressionism (Ravel, Debussy) and English folk/Tudor music.",
            effect: "Vaughan Williams studied with Ravel in Paris in 1907–08.",
          },
          {
            id: "c3",
            text: "The poem describes a gale on Wenlock Edge, the same storm that toppled the Roman town of Uriconium.",
          },
        ],
      },
      {
        element: "Melody",
        letter: "M",
        features: [
          {
            id: "m1",
            text: "Mainly syllabic vocal line in a modal style (G minor pentatonic).",
            effect: "Evokes English folk tradition.",
          },
          {
            id: "m2",
            text: "Whole-tone figuration in the piano.",
            effect: "French Impressionism — evokes ambiguity.",
          },
          {
            id: "m3",
            text: "Conjunct movement in the voice with some wider word-painting leaps.",
          },
        ],
      },
      {
        element: "Structure",
        letter: "S",
        features: [
          {
            id: "s1",
            text: "Strophic form in three pairs of verses (AABBA), with the final pair being a varied repeat of the first.",
          },
        ],
      },
      {
        element: "Rhythm & Metre",
        letter: "R",
        features: [
          { id: "r1", text: "Simple quadruple time (4/4)." },
          {
            id: "r2",
            text: "Triplets and sextuplets from the very beginning.",
            effect: "Immediately creates a stormy, turbulent atmosphere.",
          },
          {
            id: "r3",
            text: "Sextuplet semiquavers create a cross-rhythm with the piano left hand.",
          },
          {
            id: "r4",
            text: "Rippling hemidemisemiquavers in piano from bar 31.",
            effect: "Represents the intensifying gale.",
          },
        ],
      },
      {
        element: "Tempo",
        letter: "T1",
        features: [
          { id: "t1", text: "Allegro moderato — moderately fast." },
          {
            id: "t2",
            text: "agitato (agitated) for the stormy verses; tranquillo (calm) as the gale subsides in the final verse.",
          },
        ],
      },
      {
        element: "Tonality",
        letter: "T2",
        features: [
          {
            id: "t2a",
            text: "Largely ambiguous — suggests G minor pentatonic.",
            effect: "Heightens tension; the listener feels unsettled.",
          },
          {
            id: "t2b",
            text: "Bitonality (Ab against G minor) in places.",
            effect: "Blurring of tonality creates a lost, disoriented feeling.",
          },
        ],
      },
      {
        element: "Texture",
        letter: "T3",
        features: [
          {
            id: "tx1",
            text: "Parallel first inversion chords at start — piano doubles upper strings.",
            effect: "French Impressionism — planing.",
          },
          {
            id: "tx2",
            text: "From bar 7: ostinato sextuplets in piano RH; unison trills in 2nd violin and viola; cello and piano LH double the voice two octaves below.",
          },
          {
            id: "tx3",
            text: "Mainly homophonic but textures constantly varied.",
            effect: "Ensures clarity of the text delivery.",
          },
        ],
      },
      {
        element: "Dynamics",
        letter: "D",
        features: [
          { id: "d1", text: "Wide dynamic range — pp to forte." },
          {
            id: "d2",
            text: "Sudden fp and fz.",
            effect: "Creates drama and word-painting for storm imagery.",
          },
          {
            id: "d3",
            text: "Crescendos and diminuendos.",
            effect: "Represents the rise and fall of the wind.",
          },
        ],
      },
      {
        element: "Harmony",
        letter: "H",
        features: [
          {
            id: "h1",
            text: "Parallel first inversion chords (planing) — borrowed from French Impressionism.",
            effect: "Avoids traditional functional harmony.",
          },
          {
            id: "h2",
            text: "False relations (e.g. Cb and C heard simultaneously).",
            effect: "Common in Tudor music — folk/English quality.",
          },
          {
            id: "h3",
            text: "Quartal harmony (chords built on 4ths) in the instrumental intro.",
            effect: "Neither major nor minor — modal, unsettled character.",
          },
          {
            id: "h4",
            text: "Chromatic chordal movement (chords sliding down by semitone) on 'heaving hill'.",
            effect: "Word-painting for the moving hill-top.",
          },
        ],
      },
      {
        element: "Instrumentation / Sonority",
        letter: "I",
        features: [
          {
            id: "i1",
            text: "Unusual scoring: string quartet + piano with tenor voice.",
            effect: "For colouristic, impressionistic timbral effects.",
          },
          {
            id: "i2",
            text: "String techniques: tremolo, long trills sul ponticello (near bridge = harsh, scratchy tone), pizzicato.",
            effect: "Represents the wind-torn trees and the storm.",
          },
          {
            id: "i3",
            text: "Piano: rippling RH sextuplets, flourishes of demisemiquavers in interludes, tremolo chords.",
            effect: "Suggests the turbulence of the gale.",
          },
        ],
      },
    ],
  },

  {
    id: "vw-wenlock-3",
    title: "Vaughan Williams – On Wenlock Edge, No. 3 'Is My Team Ploughing?'",
    composer: "Vaughan Williams",
    category: "Vocal Music",
    type: "Set Work",
    elements: [
      {
        element: "Context",
        letter: "C",
        features: [
          {
            id: "c1",
            text: "A dialogue between a dead man and his living friend — with the devastating twist that the friend is now with the dead man's former girlfriend.",
            effect: "One of the most dramatically ironic songs in the cycle.",
          },
          {
            id: "c2",
            text: "Modal, folk-song inspired style with Impressionist harmonic language.",
          },
        ],
      },
      {
        element: "Melody",
        letter: "M",
        features: [
          {
            id: "m1",
            text: "Dead man's voice: Dorian mode, simple, narrow range, rising at the end of phrases.",
            effect:
              "Sounds like calm questioning from beyond; rises like a question mark.",
          },
          {
            id: "m2",
            text: "Living man's voice: generally higher tessitura with more chromatic inflections.",
            effect: "Inner unease and tension — he knows the painful truth.",
          },
          {
            id: "m3",
            text: "Final living man stanza: highest, most chromatic melody.",
            effect: "The devastating answer — maximum dramatic intensity.",
          },
          {
            id: "m4",
            text: "Predominantly syllabic with occasional 2-note slurred groups.",
          },
        ],
      },
      {
        element: "Structure",
        letter: "S",
        features: [
          {
            id: "s1",
            text: "Modified strophic: three pairs of verses (AB, AB, A'B') — dead man asks, living man answers.",
            effect:
              "Reflects English folk song tradition; the variation intensifies with each repeat.",
          },
        ],
      },
      {
        element: "Rhythm & Metre",
        letter: "R",
        features: [
          {
            id: "r1",
            text: "Dead man's stanzas: 4/4 (calm sadness); living man's stanzas: triplets in the beat.",
            effect: "Depicts contrasting inner states of the two characters.",
          },
          {
            id: "r2",
            text: "Final response: 3/4.",
            effect:
              "Resolute and direct as the living man delivers the final blow.",
          },
          {
            id: "r3",
            text: "Note values lengthen at the ends of phrases.",
            effect: "As in natural speech — end of a sentence or question.",
          },
        ],
      },
      {
        element: "Tempo",
        letter: "T1",
        features: [
          {
            id: "t1",
            text: "Dead man: slow (sad calmness); living man: faster.",
            effect: "Depicts each character's emotional state.",
          },
          {
            id: "t2",
            text: "Performance directions include: misterioso, quasi da lontano (as from a distance), agitato, affretando (hurrying).",
          },
        ],
      },
      {
        element: "Tonality",
        letter: "T2",
        features: [
          {
            id: "t2a",
            text: "D Dorian minor at start and end.",
            effect:
              "Folk/Tudor sound — ancient, otherworldly quality for the dead man.",
          },
          {
            id: "t2b",
            text: "More Romantic chromatic language in the middle sections.",
            effect: "Drama and emotional turmoil of the living man.",
          },
        ],
      },
      {
        element: "Texture",
        letter: "T3",
        features: [
          {
            id: "tx1",
            text: "Dead man: sustained triads in strings (con sordino), chordal texture.",
            effect: "Still, morbid, ghost-like quality.",
          },
          {
            id: "tx2",
            text: "Living man: repeated chords on piano and a solo cello melody.",
            effect: "Like a heartbeat — alive, anxious, driven.",
          },
          {
            id: "tx3",
            text: "Final stanza: tutti — string quartet and piano join the voice.",
            effect: "Devastating, tragic climax.",
          },
        ],
      },
      {
        element: "Dynamics",
        letter: "D",
        features: [
          {
            id: "d1",
            text: "Pianissimo opening with muted strings.",
            effect: "Ghostly, distant — the dead man speaks quietly.",
          },
          {
            id: "d2",
            text: "Extremes of dynamics (pp to ff) used across the song.",
            effect: "Reflects the emotional journey from calm to devastating.",
          },
          {
            id: "d3",
            text: "Dead man's stanzas are softer; living man's responses grow louder.",
          },
        ],
      },
      {
        element: "Harmony",
        letter: "H",
        features: [
          {
            id: "h1",
            text: "Dorian harmony at beginning — root and first inversion chords with some parallelism.",
            effect: "Folk/Tudor sound.",
          },
          {
            id: "h2",
            text: "Dead man's stanzas: diatonic chords.",
            effect: "Lifeless, one-colour palette.",
          },
          {
            id: "h3",
            text: "Living man's stanzas: more dissonant chords.",
            effect: "Reflects his inner drama and guilt.",
          },
        ],
      },
      {
        element: "Instrumentation / Sonority",
        letter: "I",
        features: [
          {
            id: "i1",
            text: "Con sordino (muted) strings for dead man's stanzas.",
            effect: "Ghostly, distant — otherworldly sound.",
          },
          {
            id: "i2",
            text: "Mutes removed for the final section.",
            effect: "Impact and added dramatic force at the climax.",
          },
          {
            id: "i3",
            text: "Solo cello (without mute) accompanies the living man's voice.",
            effect: "Added drama and tension — sounds like a heartbeat.",
          },
        ],
      },
    ],
  },

  {
    id: "vw-wenlock-5",
    title: "Vaughan Williams – On Wenlock Edge, No. 5 'Bredon Hill'",
    composer: "Vaughan Williams",
    category: "Vocal Music",
    type: "Set Work",
    elements: [
      {
        element: "Context",
        letter: "C",
        features: [
          {
            id: "c1",
            text: "Poem about two lovers on Bredon Hill who hear church bells — the girl dies in winter, leaving the narrator alone.",
            effect: "Bittersweet love song that ends in devastating tragedy.",
          },
          {
            id: "c2",
            text: "Strongly influenced by Ravel's 'La Vallée des Cloches' — the bell imagery is prominent throughout.",
            effect:
              "Debussy/Ravel impressionist techniques for depicting bells.",
          },
        ],
      },
      {
        element: "Melody",
        letter: "M",
        features: [
          {
            id: "m1",
            text: "Mixolydian mode in the vocal line (major scale with a flattened 7th).",
            effect: "English folk sound — timeless, pastoral quality.",
          },
          {
            id: "m2",
            text: "Mainly stepwise and syllabic; melisma on 'happy' and 'pray'.",
            effect: "Special emphasis on these key emotional words.",
          },
          {
            id: "m3",
            text: "High tessitura at dramatic moments (e.g. bar 128 — 'summon me').",
            effect: "Highest registers for moments of drama and distress.",
          },
          {
            id: "m4",
            text: "Narrow melodic range for the funeral music.",
            effect: "Tragic sadness — constrained, grief-laden.",
          },
        ],
      },
      {
        element: "Tempo",
        letter: "T1",
        features: [
          {
            id: "t1",
            text: "Slow throughout; free tempo (senza misura) at the very end.",
            effect: "Calm, resigned tone reflecting the acceptance of loss.",
          },
        ],
      },
      {
        element: "Tonality",
        letter: "T2",
        features: [
          {
            id: "t2a",
            text: "G with varying modal inflections: G pentatonic, Mixolydian and Aeolian.",
            effect:
              "Avoidance of cadential harmony — impressionistic, floating quality.",
          },
        ],
      },
      {
        element: "Texture",
        letter: "T3",
        features: [
          {
            id: "tx1",
            text: "Sustained, solemn chords at the opening.",
            effect: "Sounds like tolling bells — immediately sets the scene.",
          },
          { id: "tx2", text: "Melody-dominated homophony throughout." },
          {
            id: "tx3",
            text: "Monophonic vocal line at the very end.",
            effect: "Bare, devastating ending — the narrator is utterly alone.",
          },
        ],
      },
      {
        element: "Dynamics",
        letter: "D",
        features: [
          {
            id: "d1",
            text: "Extremes used — from pppp to forte.",
            effect:
              "Reflects the range of emotions: happiness/bliss to the devastating ending.",
          },
        ],
      },
      {
        element: "Harmony",
        letter: "H",
        features: [
          {
            id: "h1",
            text: "Series of long held minor seventh chords in root position at opening.",
            effect:
              "Impressionism — parallel chords avoid functional resolution.",
          },
          {
            id: "h2",
            text: "Seventh chords dominate throughout; extended to elevenths (bar 52).",
            effect: "Impressionist extended harmonies.",
          },
          {
            id: "h3",
            text: "Parallel chords using octaves, 4ths and 5ths.",
            effect: "Bell-like resonance — open, hollow sound.",
          },
        ],
      },
      {
        element: "Instrumentation / Sonority",
        letter: "I",
        features: [
          {
            id: "i1",
            text: "Pianissimo muted strings at start with double-stopping in upper strings.",
            effect: "Creates an open, gentle bell scene.",
          },
          {
            id: "i2",
            text: "Combination of pizzicato and arco throughout.",
            effect: "Suggests the clapper of a bell.",
          },
          {
            id: "i3",
            text: "Open harmonics in strings at end of song (sound an octave higher, pure bright tone).",
            effect: "Another bell-like effect — ethereal and distant.",
          },
          {
            id: "i4",
            text: "Sustain pedal and una corda simultaneously on piano.",
            effect:
              "Blurring of harmonies — Debussy's technique for impressionistic haze.",
          },
        ],
      },
    ],
  },

  // ══════════════════════════════════════════════
  // 2. INSTRUMENTAL MUSIC
  // ══════════════════════════════════════════════

  {
    id: "clara-schumann-trio-mvt1",
    title: "Clara Schumann – Piano Trio in G minor, Op. 17: Movement 1",
    composer: "Clara Wieck-Schumann",
    category: "Instrumental Music",
    type: "Set Work",
    elements: [
      {
        element: "Context",
        letter: "C",
        features: [
          {
            id: "c1",
            text: "Clara Wieck-Schumann (1819–1896) was a virtuoso pianist and one of the most celebrated performers of the Romantic era.",
            effect:
              "One of very few women composers to achieve widespread recognition in the 19th century.",
          },
          {
            id: "c2",
            text: "Piano Trio (1846): chamber music for piano, violin and cello — a popular Romantic genre.",
            effect:
              "Composed after the birth of her first child; shows her maturity as a composer.",
          },
          {
            id: "c3",
            text: "Influenced by Robert Schumann and Mendelssohn — reflects the high Romantic style.",
            effect: "Lyrical, expressive melodies with rich chromatic harmony.",
          },
        ],
      },
      {
        element: "Melody",
        letter: "M",
        features: [
          {
            id: "m1",
            text: "First subject: long, sweeping, passionate theme in G minor introduced by violin and cello in octaves.",
            effect: "Lyrical Romantic melody — expressive and cantabile.",
          },
          {
            id: "m2",
            text: "Second subject: more flowing, diatonic melody in Bb major (relative major).",
            effect:
              "Contrasts with the passionate first subject — more lyrical and elegant.",
          },
          {
            id: "m3",
            text: "Melodies passed between violin, cello and piano — dialogue between instruments.",
            effect:
              "Typical Romantic chamber music; all three instruments given equal importance.",
          },
          {
            id: "m4",
            text: "Development section features fragmentation and transformation of both themes.",
            effect: "Typical sonata form development technique.",
          },
        ],
      },
      {
        element: "Structure",
        letter: "S",
        features: [
          {
            id: "s1",
            text: "Sonata form: Exposition (first subject G minor, second subject Bb major) — Development — Recapitulation.",
          },
          {
            id: "s2",
            text: "Exposition is repeated (standard Classical/Romantic practice).",
          },
          {
            id: "s3",
            text: "Development: wide-ranging modulations and fragmentation of themes.",
            effect:
              "Creates tension before the recapitulation brings resolution.",
          },
        ],
      },
      {
        element: "Rhythm & Metre",
        letter: "R",
        features: [
          {
            id: "r1",
            text: "Compound duple time (6/8) — a flowing, lilting rhythm.",
            effect: "Creates a feeling of forward momentum and elegance.",
          },
          {
            id: "r2",
            text: "Dotted rhythms and syncopation in the development section.",
            effect: "Creates Romantic urgency and drive.",
          },
          {
            id: "r3",
            text: "Driving triplet accompaniment in the piano.",
            effect: "Propulsive energy — common Romantic piano writing.",
          },
          {
            id: "r4",
            text: "Cross-rhythms between piano and strings at climactic moments.",
            effect: "Adds rhythmic interest and tension.",
          },
        ],
      },
      {
        element: "Tempo",
        letter: "T1",
        features: [
          {
            id: "t1",
            text: "Allegro moderato — moderately fast, but with expressive flexibility.",
          },
          {
            id: "t2",
            text: "Romantic tempo flexibility (rubato) implied throughout.",
            effect: "Allows expressive shaping of phrases.",
          },
        ],
      },
      {
        element: "Tonality",
        letter: "T2",
        features: [
          {
            id: "t2a",
            text: "G minor (tonic) for first subject; Bb major (relative major) for second subject.",
            effect: "Standard Romantic minor-key sonata form contrast.",
          },
          {
            id: "t2b",
            text: "Wide-ranging modulations in the development — briefly visiting many keys.",
            effect: "Romantic harmonic restlessness; creates tension.",
          },
          {
            id: "t2c",
            text: "Recapitulation: both subjects return in G minor (tonic).",
            effect:
              "Resolution after the harmonic turbulence of the development.",
          },
        ],
      },
      {
        element: "Texture",
        letter: "T3",
        features: [
          {
            id: "tx1",
            text: "Melody-dominated homophony for lyrical sections — strings carry the tune, piano accompanies.",
            effect: "Clear, expressive texture.",
          },
          {
            id: "tx2",
            text: "Contrapuntal writing in the development section.",
            effect: "Adds intellectual complexity.",
          },
          {
            id: "tx3",
            text: "Piano takes over the melody at times while strings accompany.",
            effect: "All three instruments are equal partners.",
          },
        ],
      },
      {
        element: "Dynamics",
        letter: "D",
        features: [
          {
            id: "d1",
            text: "Wide dynamic range from pp to ff, with many crescendos and diminuendos.",
            effect: "Typical of expressive Romantic writing.",
          },
          {
            id: "d2",
            text: "Sudden sforzando accents at dramatic moments.",
            effect: "Creates surprise and emotional impact.",
          },
        ],
      },
      {
        element: "Harmony",
        letter: "H",
        features: [
          {
            id: "h1",
            text: "Rich chromatic Romantic harmony with frequent 7th and 9th chords.",
            effect: "Creates lush, expressive harmonic colour.",
          },
          {
            id: "h2",
            text: "Dramatic use of diminished 7th chords at climactic moments.",
            effect: "Tension and instability — creates a need for resolution.",
          },
          {
            id: "h3",
            text: "Secondary dominants and chromatic passing chords throughout.",
            effect:
              "Smooth voice-leading between harmonies — typical Romantic style.",
          },
        ],
      },
      {
        element: "Instrumentation / Sonority",
        letter: "I",
        features: [
          {
            id: "i1",
            text: "Piano trio: piano, violin and cello — all three given equal melodic prominence.",
            effect: "Unlike earlier Classical trios where piano dominated.",
          },
          {
            id: "i2",
            text: "Violin and cello often play in octaves for the main themes.",
            effect: "Rich, warm, powerful unison sound.",
          },
          {
            id: "i3",
            text: "Piano provides rich harmonic support with a full Romantic sound (both hands).",
            effect: "Romantic piano writing — resonant, full, expressive.",
          },
        ],
      },
    ],
  },

  {
    id: "berlioz-symphonie-mvt1",
    title: "Berlioz – Symphonie Fantastique, Movement 1",
    composer: "Hector Berlioz",
    category: "Instrumental Music",
    type: "Set Work",
    elements: [
      {
        element: "Context",
        letter: "C",
        features: [
          {
            id: "c1",
            text: "Programme symphony (1830): each movement depicts scenes from an opium-induced dream about unrequited love. First movement: 'Reveries — Passions'.",
            effect:
              "Berlioz wrote a detailed programme (story) for audiences to follow.",
          },
          {
            id: "c2",
            text: "Idée fixe: a recurring melodic theme representing the beloved; appears in all 5 movements in transformed versions.",
            effect:
              "Revolutionary narrative device — gives the symphony a storytelling quality.",
          },
          {
            id: "c3",
            text: "Huge, innovative Romantic orchestra: full strings, woodwind, brass (4 horns, 2 trumpets, 2 cornets, 3 trombones, 2 tubas), 2 harps, 4 timpani.",
            effect:
              "Unprecedented orchestral forces for the time — Berlioz expanded what an orchestra could be.",
          },
        ],
      },
      {
        element: "Melody",
        letter: "M",
        features: [
          {
            id: "m1",
            text: "Idée fixe: a long, lyrical, irregular melody (40+ bars) for flute and violin — the main theme of the movement.",
            effect: "Unusually long melody that defies Classical symmetry.",
          },
          {
            id: "m2",
            text: "Slow introduction (Largo) features a simple, improvisatory melody — the dreamer's world before the beloved appears.",
            effect: "Contrasts with the passionate idée fixe of the Allegro.",
          },
          {
            id: "m3",
            text: "The idée fixe is fragmented and transformed throughout the movement.",
            effect: "Represents the narrator's obsessive, all-consuming love.",
          },
        ],
      },
      {
        element: "Structure",
        letter: "S",
        features: [
          {
            id: "s1",
            text: "Modified sonata form: slow introduction (Largo) — Allegro agitato e appassionato (main section) — idée fixe presented, developed and recapitulated.",
            effect:
              "Berlioz adapts Classical sonata form to his programme narrative.",
          },
          {
            id: "s2",
            text: "Introduction (bars 1–71): slow, atmospheric; Allegro (bar 72 onwards): passionate outburst.",
          },
        ],
      },
      {
        element: "Rhythm & Metre",
        letter: "R",
        features: [
          {
            id: "r1",
            text: "Slow 4/4 introduction; then Allegro agitato in 4/4.",
          },
          {
            id: "r2",
            text: "Syncopation and off-beat accents in the Allegro.",
            effect:
              "Creates rhythmic restlessness, reflecting the narrator's passion.",
          },
          {
            id: "r3",
            text: "Long sustained notes in the idée fixe melody.",
            effect: "Lyrical, yearning quality.",
          },
        ],
      },
      {
        element: "Tempo",
        letter: "T1",
        features: [
          {
            id: "t1",
            text: "Largo (very slow) for the introduction; Allegro agitato e appassionato (fast and passionate) for the main body.",
            effect:
              "Dramatic contrast between the dreamy intro and the passionate outburst.",
          },
        ],
      },
      {
        element: "Tonality",
        letter: "T2",
        features: [
          {
            id: "t2a",
            text: "C major overall for the movement; wide modulations throughout.",
            effect: "C major = the home key of the entire symphony.",
          },
          {
            id: "t2b",
            text: "Extended passages in minor keys during the turbulent development.",
            effect: "Represents the narrator's anguish and uncertainty.",
          },
        ],
      },
      {
        element: "Texture",
        letter: "T3",
        features: [
          {
            id: "tx1",
            text: "Introduction: sparse, solo strings and woodwind — thin, atmospheric texture.",
            effect: "Creates a dreamlike, isolated quality.",
          },
          {
            id: "tx2",
            text: "Main Allegro: rich, full orchestral texture when the idée fixe enters.",
            effect:
              "The beloved's appearance brings the full orchestra to life.",
          },
          {
            id: "tx3",
            text: "Melody-dominated homophony for the idée fixe, with complex accompaniment patterns beneath.",
            effect: "Keeps the melody prominent and singable.",
          },
        ],
      },
      {
        element: "Dynamics",
        letter: "D",
        features: [
          {
            id: "d1",
            text: "Introduction: mostly pp and p — dreamlike and hushed.",
            effect: "Sets the scene before the passionate outburst.",
          },
          {
            id: "d2",
            text: "Main Allegro: wide dynamic range from p to ff, with sudden dramatic contrasts.",
            effect: "Reflects the turbulent emotional journey.",
          },
          {
            id: "d3",
            text: "Berlioz uses hairpin crescendos and decrescendos — Romantic expressivity.",
            effect:
              "More nuanced dynamic shaping than Classical terraced dynamics.",
          },
        ],
      },
      {
        element: "Harmony",
        letter: "H",
        features: [
          {
            id: "h1",
            text: "Introduction: simple diatonic harmony in C major — innocent, serene.",
            effect: "The world before love enters.",
          },
          {
            id: "h2",
            text: "Adventurous chromatic harmony in the Allegro; unexpected chord changes.",
            effect: "Romantic harmonic language — expressing intense emotions.",
          },
          {
            id: "h3",
            text: "Long dominant pedal before the recapitulation.",
            effect: "Creates mounting tension before the resolution.",
          },
        ],
      },
      {
        element: "Instrumentation / Sonority",
        letter: "I",
        features: [
          {
            id: "i1",
            text: "Idée fixe first presented by flute and first violins.",
            effect: "Bright, lyrical timbre for the beloved's theme.",
          },
          {
            id: "i2",
            text: "Two harps used in the orchestra.",
            effect:
              "Unusual for a symphony — creates an ethereal, dreamlike quality.",
          },
          {
            id: "i3",
            text: "Four timpani players used simultaneously at climaxes.",
            effect: "Unprecedented percussion power — creates enormous impact.",
          },
          {
            id: "i4",
            text: "Muted strings in the introduction.",
            effect: "Hushed, mysterious, dreamlike.",
          },
        ],
      },
    ],
  },

  // ══════════════════════════════════════════════
  // 3. MUSIC FOR FILM
  // ══════════════════════════════════════════════

  // ── Danny Elfman – Batman Returns (4 cues) ──────────────────

  {
    id: "elfman-batman-birth-penguin-1",
    title: "Danny Elfman – Birth of a Penguin Pt.I",
    composer: "Danny Elfman",
    category: "Music for Film",
    type: "Set Work",
    elements: [
      {
        element: "Context",
        letter: "C",
        features: [
          { id: "c1", text: "Film score (1992) for Tim Burton's Batman Returns; Danny Elfman is known for his dark, gothic, quirky style.", effect: "Elfman's style perfectly matched Burton's dark aesthetic." },
          { id: "c2", text: "Leitmotif technique: recurring themes associated with specific characters (Batman, Penguin, Catwoman).", effect: "Helps audiences identify and emotionally associate with characters — technique from Wagner's operas." },
          { id: "c3", text: "Large symphony orchestra plus choir for cinematic scope.", effect: "Full orchestral forces create epic, cinematic sound." },
        ],
      },
      {
        element: "Melody",
        letter: "M",
        features: [
          { id: "m1", text: "Batman theme: fanfare-like, heroic, angular melody with wide leaps.", effect: "Conveys power, authority, mystery." },
          { id: "m2", text: "Penguin's theme: grotesque, chromatic, staccato — angular and unsettling.", effect: "Reflects the villain's deformed, sinister character." },
          { id: "m3", text: "Catwoman's theme: seductive, sinuous, chromatic melody with cat-like grace.", effect: "Reflects her ambiguous, dangerous, feline character." },
          { id: "m4", text: "Penguin's theme uses a waltz-like melody for the 'march of the penguins' sequence.", effect: "Ironic, darkly comic effect." },
        ],
      },
      {
        element: "Structure",
        letter: "S",
        features: [
          { id: "s1", text: "Cue-based structure: individual pieces of music composed to fit specific scenes and lengths.", effect: "Film music must hit precise timings — unlike concert music." },
          { id: "s2", text: "Leitmotifs provide structural coherence across the whole score.", effect: "Recurring themes unify the film musically." },
        ],
      },
      {
        element: "Rhythm & Metre",
        letter: "R",
        features: [
          { id: "r1", text: "Driving, march-like rhythms for action sequences.", effect: "Creates excitement and urgency." },
          { id: "r2", text: "Waltz rhythm (3/4) for Penguin's march sequence.", effect: "Darkly comic — penguins marching in time to a waltz." },
          { id: "r3", text: "Sudden rhythmic stops and starts to sync with film action.", effect: "Mickey-mousing — music directly follows on-screen action." },
        ],
      },
      { element: "Tempo", letter: "T1", features: [{ id: "t1", text: "Contrasting tempos for different characters and scenes: slow and menacing for tension; fast and driving for action.", effect: "Tempo directly reflects on-screen mood." }] },
      {
        element: "Tonality",
        letter: "T2",
        features: [
          { id: "t2a", text: "Minor keys dominate — reflecting the dark Gotham City atmosphere.", effect: "Sets a consistently gloomy, threatening mood." },
          { id: "t2b", text: "Batman's theme occasionally shifts to a brief major feel.", effect: "Heroic contrast — hope against the darkness." },
          { id: "t2c", text: "Catwoman's theme uses chromatic, tonally ambiguous harmony.", effect: "Reflects her morally ambiguous character — is she villain or hero?" },
        ],
      },
      {
        element: "Texture",
        letter: "T3",
        features: [
          { id: "tx1", text: "Full orchestral texture (tutti) for climactic action scenes.", effect: "Maximum impact for the biggest moments." },
          { id: "tx2", text: "Reduced, sparse texture for suspense.", effect: "Silence and space create tension — less is more." },
          { id: "tx3", text: "Choir adds weight to the Penguin's most menacing cues.", effect: "Dark, gothic choral texture — ominous and threatening." },
        ],
      },
      {
        element: "Dynamics",
        letter: "D",
        features: [
          { id: "d1", text: "Wide dynamic range from pp (suspense) to fff (action climaxes).", effect: "Dynamic contrast heightens drama." },
          { id: "d2", text: "Sudden dynamic changes to sync with film cuts.", effect: "Music reinforces visual impact." },
        ],
      },
      {
        element: "Harmony",
        letter: "H",
        features: [
          { id: "h1", text: "Mostly chromatic, minor-key harmony for villain themes.", effect: "Dark, gothic, threatening atmosphere." },
          { id: "h2", text: "Dissonance and unresolved chords during tense scenes.", effect: "Creates psychological unease." },
          { id: "h3", text: "Tritone intervals (devil's interval) used prominently.", effect: "Traditional association with evil — reinforces the villain's menace." },
        ],
      },
      {
        element: "Instrumentation / Sonority",
        letter: "I",
        features: [
          { id: "i1", text: "Full symphony orchestra: strings, woodwind, brass, percussion.", effect: "Cinematic scale — huge, powerful sound." },
          { id: "i2", text: "Large choir used for the Penguin's darkest cues.", effect: "Gothic, operatic quality — adds grandeur and menace." },
          { id: "i3", text: "Organ used in some cues for gothic atmosphere.", effect: "Gothic church sound — reinforces the dark, twisted tone of the film." },
          { id: "i4", text: "Harp and celesta for ethereal moments.", effect: "Magical, other-worldly effect." },
        ],
      },
    ],
  },

  {
    id: "elfman-batman-birth-penguin-2",
    title: "Danny Elfman – Birth of a Penguin Pt.II",
    composer: "Danny Elfman",
    category: "Music for Film",
    type: "Set Work",
    elements: [
      {
        element: "Context",
        letter: "C",
        features: [
          { id: "c1", text: "Film score (1992) for Tim Burton's Batman Returns; Danny Elfman is known for his dark, gothic, quirky style.", effect: "Elfman's style perfectly matched Burton's dark aesthetic." },
          { id: "c2", text: "Leitmotif technique: recurring themes associated with specific characters (Batman, Penguin, Catwoman).", effect: "Helps audiences identify and emotionally associate with characters — technique from Wagner's operas." },
          { id: "c3", text: "Large symphony orchestra plus choir for cinematic scope.", effect: "Full orchestral forces create epic, cinematic sound." },
        ],
      },
      {
        element: "Melody",
        letter: "M",
        features: [
          { id: "m1", text: "Batman theme: fanfare-like, heroic, angular melody with wide leaps.", effect: "Conveys power, authority, mystery." },
          { id: "m2", text: "Penguin's theme: grotesque, chromatic, staccato — angular and unsettling.", effect: "Reflects the villain's deformed, sinister character." },
          { id: "m3", text: "Catwoman's theme: seductive, sinuous, chromatic melody with cat-like grace.", effect: "Reflects her ambiguous, dangerous, feline character." },
          { id: "m4", text: "Penguin's theme uses a waltz-like melody for the 'march of the penguins' sequence.", effect: "Ironic, darkly comic effect." },
        ],
      },
      {
        element: "Structure",
        letter: "S",
        features: [
          { id: "s1", text: "Cue-based structure: individual pieces of music composed to fit specific scenes and lengths.", effect: "Film music must hit precise timings — unlike concert music." },
          { id: "s2", text: "Leitmotifs provide structural coherence across the whole score.", effect: "Recurring themes unify the film musically." },
        ],
      },
      {
        element: "Rhythm & Metre",
        letter: "R",
        features: [
          { id: "r1", text: "Driving, march-like rhythms for action sequences.", effect: "Creates excitement and urgency." },
          { id: "r2", text: "Waltz rhythm (3/4) for Penguin's march sequence.", effect: "Darkly comic — penguins marching in time to a waltz." },
          { id: "r3", text: "Sudden rhythmic stops and starts to sync with film action.", effect: "Mickey-mousing — music directly follows on-screen action." },
        ],
      },
      { element: "Tempo", letter: "T1", features: [{ id: "t1", text: "Contrasting tempos for different characters and scenes: slow and menacing for tension; fast and driving for action.", effect: "Tempo directly reflects on-screen mood." }] },
      {
        element: "Tonality",
        letter: "T2",
        features: [
          { id: "t2a", text: "Minor keys dominate — reflecting the dark Gotham City atmosphere.", effect: "Sets a consistently gloomy, threatening mood." },
          { id: "t2b", text: "Batman's theme occasionally shifts to a brief major feel.", effect: "Heroic contrast — hope against the darkness." },
          { id: "t2c", text: "Catwoman's theme uses chromatic, tonally ambiguous harmony.", effect: "Reflects her morally ambiguous character — is she villain or hero?" },
        ],
      },
      {
        element: "Texture",
        letter: "T3",
        features: [
          { id: "tx1", text: "Full orchestral texture (tutti) for climactic action scenes.", effect: "Maximum impact for the biggest moments." },
          { id: "tx2", text: "Reduced, sparse texture for suspense.", effect: "Silence and space create tension — less is more." },
          { id: "tx3", text: "Choir adds weight to the Penguin's most menacing cues.", effect: "Dark, gothic choral texture — ominous and threatening." },
        ],
      },
      {
        element: "Dynamics",
        letter: "D",
        features: [
          { id: "d1", text: "Wide dynamic range from pp (suspense) to fff (action climaxes).", effect: "Dynamic contrast heightens drama." },
          { id: "d2", text: "Sudden dynamic changes to sync with film cuts.", effect: "Music reinforces visual impact." },
        ],
      },
      {
        element: "Harmony",
        letter: "H",
        features: [
          { id: "h1", text: "Mostly chromatic, minor-key harmony for villain themes.", effect: "Dark, gothic, threatening atmosphere." },
          { id: "h2", text: "Dissonance and unresolved chords during tense scenes.", effect: "Creates psychological unease." },
          { id: "h3", text: "Tritone intervals (devil's interval) used prominently.", effect: "Traditional association with evil — reinforces the villain's menace." },
        ],
      },
      {
        element: "Instrumentation / Sonority",
        letter: "I",
        features: [
          { id: "i1", text: "Full symphony orchestra: strings, woodwind, brass, percussion.", effect: "Cinematic scale — huge, powerful sound." },
          { id: "i2", text: "Large choir used for the Penguin's darkest cues.", effect: "Gothic, operatic quality — adds grandeur and menace." },
          { id: "i3", text: "Organ used in some cues for gothic atmosphere.", effect: "Gothic church sound — reinforces the dark, twisted tone of the film." },
          { id: "i4", text: "Harp and celesta for ethereal moments.", effect: "Magical, other-worldly effect." },
        ],
      },
    ],
  },

  {
    id: "elfman-batman-vs-circus",
    title: "Danny Elfman – Batman vs Circus",
    composer: "Danny Elfman",
    category: "Music for Film",
    type: "Set Work",
    elements: [
      {
        element: "Context",
        letter: "C",
        features: [
          { id: "c1", text: "Film score (1992) for Tim Burton's Batman Returns; Danny Elfman is known for his dark, gothic, quirky style.", effect: "Elfman's style perfectly matched Burton's dark aesthetic." },
          { id: "c2", text: "Leitmotif technique: recurring themes associated with specific characters (Batman, Penguin, Catwoman).", effect: "Helps audiences identify and emotionally associate with characters — technique from Wagner's operas." },
          { id: "c3", text: "Large symphony orchestra plus choir for cinematic scope.", effect: "Full orchestral forces create epic, cinematic sound." },
        ],
      },
      {
        element: "Melody",
        letter: "M",
        features: [
          { id: "m1", text: "Batman theme: fanfare-like, heroic, angular melody with wide leaps.", effect: "Conveys power, authority, mystery." },
          { id: "m2", text: "Penguin's theme: grotesque, chromatic, staccato — angular and unsettling.", effect: "Reflects the villain's deformed, sinister character." },
          { id: "m3", text: "Catwoman's theme: seductive, sinuous, chromatic melody with cat-like grace.", effect: "Reflects her ambiguous, dangerous, feline character." },
          { id: "m4", text: "Penguin's theme uses a waltz-like melody for the 'march of the penguins' sequence.", effect: "Ironic, darkly comic effect." },
        ],
      },
      {
        element: "Structure",
        letter: "S",
        features: [
          { id: "s1", text: "Cue-based structure: individual pieces of music composed to fit specific scenes and lengths.", effect: "Film music must hit precise timings — unlike concert music." },
          { id: "s2", text: "Leitmotifs provide structural coherence across the whole score.", effect: "Recurring themes unify the film musically." },
        ],
      },
      {
        element: "Rhythm & Metre",
        letter: "R",
        features: [
          { id: "r1", text: "Driving, march-like rhythms for action sequences.", effect: "Creates excitement and urgency." },
          { id: "r2", text: "Waltz rhythm (3/4) for Penguin's march sequence.", effect: "Darkly comic — penguins marching in time to a waltz." },
          { id: "r3", text: "Sudden rhythmic stops and starts to sync with film action.", effect: "Mickey-mousing — music directly follows on-screen action." },
        ],
      },
      { element: "Tempo", letter: "T1", features: [{ id: "t1", text: "Contrasting tempos for different characters and scenes: slow and menacing for tension; fast and driving for action.", effect: "Tempo directly reflects on-screen mood." }] },
      {
        element: "Tonality",
        letter: "T2",
        features: [
          { id: "t2a", text: "Minor keys dominate — reflecting the dark Gotham City atmosphere.", effect: "Sets a consistently gloomy, threatening mood." },
          { id: "t2b", text: "Batman's theme occasionally shifts to a brief major feel.", effect: "Heroic contrast — hope against the darkness." },
          { id: "t2c", text: "Catwoman's theme uses chromatic, tonally ambiguous harmony.", effect: "Reflects her morally ambiguous character — is she villain or hero?" },
        ],
      },
      {
        element: "Texture",
        letter: "T3",
        features: [
          { id: "tx1", text: "Full orchestral texture (tutti) for climactic action scenes.", effect: "Maximum impact for the biggest moments." },
          { id: "tx2", text: "Reduced, sparse texture for suspense.", effect: "Silence and space create tension — less is more." },
          { id: "tx3", text: "Choir adds weight to the Penguin's most menacing cues.", effect: "Dark, gothic choral texture — ominous and threatening." },
        ],
      },
      {
        element: "Dynamics",
        letter: "D",
        features: [
          { id: "d1", text: "Wide dynamic range from pp (suspense) to fff (action climaxes).", effect: "Dynamic contrast heightens drama." },
          { id: "d2", text: "Sudden dynamic changes to sync with film cuts.", effect: "Music reinforces visual impact." },
        ],
      },
      {
        element: "Harmony",
        letter: "H",
        features: [
          { id: "h1", text: "Mostly chromatic, minor-key harmony for villain themes.", effect: "Dark, gothic, threatening atmosphere." },
          { id: "h2", text: "Dissonance and unresolved chords during tense scenes.", effect: "Creates psychological unease." },
          { id: "h3", text: "Tritone intervals (devil's interval) used prominently.", effect: "Traditional association with evil — reinforces the villain's menace." },
        ],
      },
      {
        element: "Instrumentation / Sonority",
        letter: "I",
        features: [
          { id: "i1", text: "Full symphony orchestra: strings, woodwind, brass, percussion.", effect: "Cinematic scale — huge, powerful sound." },
          { id: "i2", text: "Large choir used for the Penguin's darkest cues.", effect: "Gothic, operatic quality — adds grandeur and menace." },
          { id: "i3", text: "Organ used in some cues for gothic atmosphere.", effect: "Gothic church sound — reinforces the dark, twisted tone of the film." },
          { id: "i4", text: "Harp and celesta for ethereal moments.", effect: "Magical, other-worldly effect." },
        ],
      },
    ],
  },

  {
    id: "elfman-batman-rise-fall",
    title: "Danny Elfman – Rise and Fall from Grace",
    composer: "Danny Elfman",
    category: "Music for Film",
    type: "Set Work",
    elements: [
      {
        element: "Context",
        letter: "C",
        features: [
          { id: "c1", text: "Film score (1992) for Tim Burton's Batman Returns; Danny Elfman is known for his dark, gothic, quirky style.", effect: "Elfman's style perfectly matched Burton's dark aesthetic." },
          { id: "c2", text: "Leitmotif technique: recurring themes associated with specific characters (Batman, Penguin, Catwoman).", effect: "Helps audiences identify and emotionally associate with characters — technique from Wagner's operas." },
          { id: "c3", text: "Large symphony orchestra plus choir for cinematic scope.", effect: "Full orchestral forces create epic, cinematic sound." },
        ],
      },
      {
        element: "Melody",
        letter: "M",
        features: [
          { id: "m1", text: "Batman theme: fanfare-like, heroic, angular melody with wide leaps.", effect: "Conveys power, authority, mystery." },
          { id: "m2", text: "Penguin's theme: grotesque, chromatic, staccato — angular and unsettling.", effect: "Reflects the villain's deformed, sinister character." },
          { id: "m3", text: "Catwoman's theme: seductive, sinuous, chromatic melody with cat-like grace.", effect: "Reflects her ambiguous, dangerous, feline character." },
          { id: "m4", text: "Penguin's theme uses a waltz-like melody for the 'march of the penguins' sequence.", effect: "Ironic, darkly comic effect." },
        ],
      },
      {
        element: "Structure",
        letter: "S",
        features: [
          { id: "s1", text: "Cue-based structure: individual pieces of music composed to fit specific scenes and lengths.", effect: "Film music must hit precise timings — unlike concert music." },
          { id: "s2", text: "Leitmotifs provide structural coherence across the whole score.", effect: "Recurring themes unify the film musically." },
        ],
      },
      {
        element: "Rhythm & Metre",
        letter: "R",
        features: [
          { id: "r1", text: "Driving, march-like rhythms for action sequences.", effect: "Creates excitement and urgency." },
          { id: "r2", text: "Waltz rhythm (3/4) for Penguin's march sequence.", effect: "Darkly comic — penguins marching in time to a waltz." },
          { id: "r3", text: "Sudden rhythmic stops and starts to sync with film action.", effect: "Mickey-mousing — music directly follows on-screen action." },
        ],
      },
      { element: "Tempo", letter: "T1", features: [{ id: "t1", text: "Contrasting tempos for different characters and scenes: slow and menacing for tension; fast and driving for action.", effect: "Tempo directly reflects on-screen mood." }] },
      {
        element: "Tonality",
        letter: "T2",
        features: [
          { id: "t2a", text: "Minor keys dominate — reflecting the dark Gotham City atmosphere.", effect: "Sets a consistently gloomy, threatening mood." },
          { id: "t2b", text: "Batman's theme occasionally shifts to a brief major feel.", effect: "Heroic contrast — hope against the darkness." },
          { id: "t2c", text: "Catwoman's theme uses chromatic, tonally ambiguous harmony.", effect: "Reflects her morally ambiguous character — is she villain or hero?" },
        ],
      },
      {
        element: "Texture",
        letter: "T3",
        features: [
          { id: "tx1", text: "Full orchestral texture (tutti) for climactic action scenes.", effect: "Maximum impact for the biggest moments." },
          { id: "tx2", text: "Reduced, sparse texture for suspense.", effect: "Silence and space create tension — less is more." },
          { id: "tx3", text: "Choir adds weight to the Penguin's most menacing cues.", effect: "Dark, gothic choral texture — ominous and threatening." },
        ],
      },
      {
        element: "Dynamics",
        letter: "D",
        features: [
          { id: "d1", text: "Wide dynamic range from pp (suspense) to fff (action climaxes).", effect: "Dynamic contrast heightens drama." },
          { id: "d2", text: "Sudden dynamic changes to sync with film cuts.", effect: "Music reinforces visual impact." },
        ],
      },
      {
        element: "Harmony",
        letter: "H",
        features: [
          { id: "h1", text: "Mostly chromatic, minor-key harmony for villain themes.", effect: "Dark, gothic, threatening atmosphere." },
          { id: "h2", text: "Dissonance and unresolved chords during tense scenes.", effect: "Creates psychological unease." },
          { id: "h3", text: "Tritone intervals (devil's interval) used prominently.", effect: "Traditional association with evil — reinforces the villain's menace." },
        ],
      },
      {
        element: "Instrumentation / Sonority",
        letter: "I",
        features: [
          { id: "i1", text: "Full symphony orchestra: strings, woodwind, brass, percussion.", effect: "Cinematic scale — huge, powerful sound." },
          { id: "i2", text: "Large choir used for the Penguin's darkest cues.", effect: "Gothic, operatic quality — adds grandeur and menace." },
          { id: "i3", text: "Organ used in some cues for gothic atmosphere.", effect: "Gothic church sound — reinforces the dark, twisted tone of the film." },
          { id: "i4", text: "Harp and celesta for ethereal moments.", effect: "Magical, other-worldly effect." },
        ],
      },
    ],
  },

  // ── Bernard Herrmann – Psycho (8 cues) ──────────────────────

  {
    id: "herrmann-psycho-prelude",
    title: "Bernard Herrmann – Prelude",
    composer: "Bernard Herrmann",
    category: "Music for Film",
    type: "Set Work",
    elements: [
      {
        element: "Context",
        letter: "C",
        features: [
          { id: "c1", text: "Film score (1960) for Alfred Hitchcock's Psycho — one of the most iconic and influential film scores ever written.", effect: "Herrmann and Hitchcock had a long creative partnership; the score is inseparable from the film's impact." },
          { id: "c2", text: "Scored exclusively for string orchestra — Hitchcock initially asked for no music in the shower scene.", effect: "Herrmann's insistence on music for the shower scene changed cinema history." },
          { id: "c3", text: "The shower scene cue 'The Murder' uses sul ponticello strings playing rapid semiquavers.", effect: "The stabbing motion of the bows mirrors the violence on screen." },
        ],
      },
      {
        element: "Melody",
        letter: "M",
        features: [
          { id: "m1", text: "Prelude ('The Psycho Theme'): rapid, stabbing string figures — angular, repeated ostinato motifs rather than lyrical melody.", effect: "Creates immediate aggression and tension — no comfort of a singable tune." },
          { id: "m2", text: "Marion's theme: gentle, lilting string melody in the early scenes.", effect: "Innocent, pastoral character — makes her murder more shocking by contrast." },
          { id: "m3", text: "'The Murder': shrieking semiquaver figures — not a melody but a gesture.", effect: "Pure aggression — the sound of violence itself." },
        ],
      },
      {
        element: "Structure",
        letter: "S",
        features: [
          { id: "s1", text: "Cue-based film score with leitmotifs — Prelude sets up the main material, which is then transformed throughout.", effect: "Provides narrative coherence." },
          { id: "s2", text: "'The Murder' cue is precisely timed to the shower scene cuts — 45 seconds of music for 70 cuts.", effect: "One of the most precisely timed cues in film history." },
        ],
      },
      {
        element: "Rhythm & Metre",
        letter: "R",
        features: [
          { id: "r1", text: "Prelude: rapid, driving semiquavers in 3/4 — frantic, relentless.", effect: "Unsettling from the very opening frame." },
          { id: "r2", text: "'The Murder': rapid, irregular semiquaver bursts synchronized to the editing cuts.", effect: "Music reinforces the violence and rhythm of the editing." },
          { id: "r3", text: "Sudden silences followed by explosive entries.", effect: "Creates shock and suspense — silence is weaponized." },
        ],
      },
      {
        element: "Tempo",
        letter: "T1",
        features: [
          { id: "t1", text: "Prelude: very fast (Allegro molto agitato).", effect: "Immediate sense of danger and instability." },
          { id: "t2", text: "Slower, oppressive tempo for scenes in the Bates Motel parlour.", effect: "Slow music creates menace and dread rather than excitement." },
        ],
      },
      {
        element: "Tonality",
        letter: "T2",
        features: [
          { id: "t2a", text: "'The Murder': largely atonal — no clear tonal centre.", effect: "Reflects the disturbed, unstable world of Norman Bates." },
          { id: "t2b", text: "Prelude: ambiguous tonality using chromatic chords.", effect: "Tonal instability creates psychological unease from the start." },
        ],
      },
      {
        element: "Texture",
        letter: "T3",
        features: [
          { id: "tx1", text: "Strings only — no woodwind, brass or percussion.", effect: "Stark, relentless, cold — no colour or warmth." },
          { id: "tx2", text: "'The Murder': dense, full string texture; all registers simultaneously.", effect: "Overwhelming, oppressive — no escape." },
          { id: "tx3", text: "Marion's theme: thin texture — violins only with simple accompaniment.", effect: "Innocence and vulnerability — her eventual fate feels more tragic." },
        ],
      },
      {
        element: "Dynamics",
        letter: "D",
        features: [
          { id: "d1", text: "'The Murder': fff (very loud) throughout.", effect: "Overwhelming and brutal — maximum impact for maximum violence." },
          { id: "d2", text: "Extreme contrast between quiet suspense cues (pp) and violent outbursts (fff).", effect: "Dynamic contrast is Herrmann's main tool for shock." },
        ],
      },
      {
        element: "Harmony",
        letter: "H",
        features: [
          { id: "h1", text: "Chromatic clusters and unresolved dissonances.", effect: "Psychological instability and terror — never resolves to comfort." },
          { id: "h2", text: "Tritone intervals prominently used.", effect: "'Devil's interval' — traditional association with evil and danger." },
          { id: "h3", text: "No traditional cadences — chords never resolve satisfyingly.", effect: "Constant harmonic tension — no safety or closure." },
        ],
      },
      {
        element: "Instrumentation / Sonority",
        letter: "I",
        features: [
          { id: "i1", text: "Strings only — no woodwind, brass or percussion.", effect: "Cold, relentless, monochromatic — the most distinctive sound in film music." },
          { id: "i2", text: "Sul ponticello (bowing near the bridge) in 'The Murder' = harsh, scratchy tone.", effect: "Particularly violent, abrasive sound — the bowing mirrors the stabbing." },
          { id: "i3", text: "Extended string techniques: col legno (with the wood of the bow), sul ponticello, high harmonics.", effect: "Pushes strings to their most extreme, disturbing sounds." },
        ],
      },
    ],
  },

  {
    id: "herrmann-psycho-the-city",
    title: "Bernard Herrmann – The City",
    composer: "Bernard Herrmann",
    category: "Music for Film",
    type: "Set Work",
    elements: [
      {
        element: "Context",
        letter: "C",
        features: [
          { id: "c1", text: "Film score (1960) for Alfred Hitchcock's Psycho — one of the most iconic and influential film scores ever written.", effect: "Herrmann and Hitchcock had a long creative partnership; the score is inseparable from the film's impact." },
          { id: "c2", text: "Scored exclusively for string orchestra — Hitchcock initially asked for no music in the shower scene.", effect: "Herrmann's insistence on music for the shower scene changed cinema history." },
          { id: "c3", text: "The shower scene cue 'The Murder' uses sul ponticello strings playing rapid semiquavers.", effect: "The stabbing motion of the bows mirrors the violence on screen." },
        ],
      },
      {
        element: "Melody",
        letter: "M",
        features: [
          { id: "m1", text: "Prelude ('The Psycho Theme'): rapid, stabbing string figures — angular, repeated ostinato motifs rather than lyrical melody.", effect: "Creates immediate aggression and tension — no comfort of a singable tune." },
          { id: "m2", text: "Marion's theme: gentle, lilting string melody in the early scenes.", effect: "Innocent, pastoral character — makes her murder more shocking by contrast." },
          { id: "m3", text: "'The Murder': shrieking semiquaver figures — not a melody but a gesture.", effect: "Pure aggression — the sound of violence itself." },
        ],
      },
      {
        element: "Structure",
        letter: "S",
        features: [
          { id: "s1", text: "Cue-based film score with leitmotifs — Prelude sets up the main material, which is then transformed throughout.", effect: "Provides narrative coherence." },
          { id: "s2", text: "'The Murder' cue is precisely timed to the shower scene cuts — 45 seconds of music for 70 cuts.", effect: "One of the most precisely timed cues in film history." },
        ],
      },
      {
        element: "Rhythm & Metre",
        letter: "R",
        features: [
          { id: "r1", text: "Prelude: rapid, driving semiquavers in 3/4 — frantic, relentless.", effect: "Unsettling from the very opening frame." },
          { id: "r2", text: "'The Murder': rapid, irregular semiquaver bursts synchronized to the editing cuts.", effect: "Music reinforces the violence and rhythm of the editing." },
          { id: "r3", text: "Sudden silences followed by explosive entries.", effect: "Creates shock and suspense — silence is weaponized." },
        ],
      },
      {
        element: "Tempo",
        letter: "T1",
        features: [
          { id: "t1", text: "Prelude: very fast (Allegro molto agitato).", effect: "Immediate sense of danger and instability." },
          { id: "t2", text: "Slower, oppressive tempo for scenes in the Bates Motel parlour.", effect: "Slow music creates menace and dread rather than excitement." },
        ],
      },
      {
        element: "Tonality",
        letter: "T2",
        features: [
          { id: "t2a", text: "'The Murder': largely atonal — no clear tonal centre.", effect: "Reflects the disturbed, unstable world of Norman Bates." },
          { id: "t2b", text: "Prelude: ambiguous tonality using chromatic chords.", effect: "Tonal instability creates psychological unease from the start." },
        ],
      },
      {
        element: "Texture",
        letter: "T3",
        features: [
          { id: "tx1", text: "Strings only — no woodwind, brass or percussion.", effect: "Stark, relentless, cold — no colour or warmth." },
          { id: "tx2", text: "'The Murder': dense, full string texture; all registers simultaneously.", effect: "Overwhelming, oppressive — no escape." },
          { id: "tx3", text: "Marion's theme: thin texture — violins only with simple accompaniment.", effect: "Innocence and vulnerability — her eventual fate feels more tragic." },
        ],
      },
      {
        element: "Dynamics",
        letter: "D",
        features: [
          { id: "d1", text: "'The Murder': fff (very loud) throughout.", effect: "Overwhelming and brutal — maximum impact for maximum violence." },
          { id: "d2", text: "Extreme contrast between quiet suspense cues (pp) and violent outbursts (fff).", effect: "Dynamic contrast is Herrmann's main tool for shock." },
        ],
      },
      {
        element: "Harmony",
        letter: "H",
        features: [
          { id: "h1", text: "Chromatic clusters and unresolved dissonances.", effect: "Psychological instability and terror — never resolves to comfort." },
          { id: "h2", text: "Tritone intervals prominently used.", effect: "'Devil's interval' — traditional association with evil and danger." },
          { id: "h3", text: "No traditional cadences — chords never resolve satisfyingly.", effect: "Constant harmonic tension — no safety or closure." },
        ],
      },
      {
        element: "Instrumentation / Sonority",
        letter: "I",
        features: [
          { id: "i1", text: "Strings only — no woodwind, brass or percussion.", effect: "Cold, relentless, monochromatic — the most distinctive sound in film music." },
          { id: "i2", text: "Sul ponticello (bowing near the bridge) in 'The Murder' = harsh, scratchy tone.", effect: "Particularly violent, abrasive sound — the bowing mirrors the stabbing." },
          { id: "i3", text: "Extended string techniques: col legno (with the wood of the bow), sul ponticello, high harmonics.", effect: "Pushes strings to their most extreme, disturbing sounds." },
        ],
      },
    ],
  },

  {
    id: "herrmann-psycho-marion",
    title: "Bernard Herrmann – Marion",
    composer: "Bernard Herrmann",
    category: "Music for Film",
    type: "Set Work",
    elements: [
      {
        element: "Context",
        letter: "C",
        features: [
          { id: "c1", text: "Film score (1960) for Alfred Hitchcock's Psycho — one of the most iconic and influential film scores ever written.", effect: "Herrmann and Hitchcock had a long creative partnership; the score is inseparable from the film's impact." },
          { id: "c2", text: "Scored exclusively for string orchestra — Hitchcock initially asked for no music in the shower scene.", effect: "Herrmann's insistence on music for the shower scene changed cinema history." },
          { id: "c3", text: "The shower scene cue 'The Murder' uses sul ponticello strings playing rapid semiquavers.", effect: "The stabbing motion of the bows mirrors the violence on screen." },
        ],
      },
      {
        element: "Melody",
        letter: "M",
        features: [
          { id: "m1", text: "Prelude ('The Psycho Theme'): rapid, stabbing string figures — angular, repeated ostinato motifs rather than lyrical melody.", effect: "Creates immediate aggression and tension — no comfort of a singable tune." },
          { id: "m2", text: "Marion's theme: gentle, lilting string melody in the early scenes.", effect: "Innocent, pastoral character — makes her murder more shocking by contrast." },
          { id: "m3", text: "'The Murder': shrieking semiquaver figures — not a melody but a gesture.", effect: "Pure aggression — the sound of violence itself." },
        ],
      },
      {
        element: "Structure",
        letter: "S",
        features: [
          { id: "s1", text: "Cue-based film score with leitmotifs — Prelude sets up the main material, which is then transformed throughout.", effect: "Provides narrative coherence." },
          { id: "s2", text: "'The Murder' cue is precisely timed to the shower scene cuts — 45 seconds of music for 70 cuts.", effect: "One of the most precisely timed cues in film history." },
        ],
      },
      {
        element: "Rhythm & Metre",
        letter: "R",
        features: [
          { id: "r1", text: "Prelude: rapid, driving semiquavers in 3/4 — frantic, relentless.", effect: "Unsettling from the very opening frame." },
          { id: "r2", text: "'The Murder': rapid, irregular semiquaver bursts synchronized to the editing cuts.", effect: "Music reinforces the violence and rhythm of the editing." },
          { id: "r3", text: "Sudden silences followed by explosive entries.", effect: "Creates shock and suspense — silence is weaponized." },
        ],
      },
      {
        element: "Tempo",
        letter: "T1",
        features: [
          { id: "t1", text: "Prelude: very fast (Allegro molto agitato).", effect: "Immediate sense of danger and instability." },
          { id: "t2", text: "Slower, oppressive tempo for scenes in the Bates Motel parlour.", effect: "Slow music creates menace and dread rather than excitement." },
        ],
      },
      {
        element: "Tonality",
        letter: "T2",
        features: [
          { id: "t2a", text: "'The Murder': largely atonal — no clear tonal centre.", effect: "Reflects the disturbed, unstable world of Norman Bates." },
          { id: "t2b", text: "Prelude: ambiguous tonality using chromatic chords.", effect: "Tonal instability creates psychological unease from the start." },
        ],
      },
      {
        element: "Texture",
        letter: "T3",
        features: [
          { id: "tx1", text: "Strings only — no woodwind, brass or percussion.", effect: "Stark, relentless, cold — no colour or warmth." },
          { id: "tx2", text: "'The Murder': dense, full string texture; all registers simultaneously.", effect: "Overwhelming, oppressive — no escape." },
          { id: "tx3", text: "Marion's theme: thin texture — violins only with simple accompaniment.", effect: "Innocence and vulnerability — her eventual fate feels more tragic." },
        ],
      },
      {
        element: "Dynamics",
        letter: "D",
        features: [
          { id: "d1", text: "'The Murder': fff (very loud) throughout.", effect: "Overwhelming and brutal — maximum impact for maximum violence." },
          { id: "d2", text: "Extreme contrast between quiet suspense cues (pp) and violent outbursts (fff).", effect: "Dynamic contrast is Herrmann's main tool for shock." },
        ],
      },
      {
        element: "Harmony",
        letter: "H",
        features: [
          { id: "h1", text: "Chromatic clusters and unresolved dissonances.", effect: "Psychological instability and terror — never resolves to comfort." },
          { id: "h2", text: "Tritone intervals prominently used.", effect: "'Devil's interval' — traditional association with evil and danger." },
          { id: "h3", text: "No traditional cadences — chords never resolve satisfyingly.", effect: "Constant harmonic tension — no safety or closure." },
        ],
      },
      {
        element: "Instrumentation / Sonority",
        letter: "I",
        features: [
          { id: "i1", text: "Strings only — no woodwind, brass or percussion.", effect: "Cold, relentless, monochromatic — the most distinctive sound in film music." },
          { id: "i2", text: "Sul ponticello (bowing near the bridge) in 'The Murder' = harsh, scratchy tone.", effect: "Particularly violent, abrasive sound — the bowing mirrors the stabbing." },
          { id: "i3", text: "Extended string techniques: col legno (with the wood of the bow), sul ponticello, high harmonics.", effect: "Pushes strings to their most extreme, disturbing sounds." },
        ],
      },
    ],
  },

  {
    id: "herrmann-psycho-murder",
    title: "Bernard Herrmann – The Murder (Shower Scene)",
    composer: "Bernard Herrmann",
    category: "Music for Film",
    type: "Set Work",
    elements: [
      {
        element: "Context",
        letter: "C",
        features: [
          { id: "c1", text: "Film score (1960) for Alfred Hitchcock's Psycho — one of the most iconic and influential film scores ever written.", effect: "Herrmann and Hitchcock had a long creative partnership; the score is inseparable from the film's impact." },
          { id: "c2", text: "Scored exclusively for string orchestra — Hitchcock initially asked for no music in the shower scene.", effect: "Herrmann's insistence on music for the shower scene changed cinema history." },
          { id: "c3", text: "The shower scene cue 'The Murder' uses sul ponticello strings playing rapid semiquavers.", effect: "The stabbing motion of the bows mirrors the violence on screen." },
        ],
      },
      {
        element: "Melody",
        letter: "M",
        features: [
          { id: "m1", text: "Prelude ('The Psycho Theme'): rapid, stabbing string figures — angular, repeated ostinato motifs rather than lyrical melody.", effect: "Creates immediate aggression and tension — no comfort of a singable tune." },
          { id: "m2", text: "Marion's theme: gentle, lilting string melody in the early scenes.", effect: "Innocent, pastoral character — makes her murder more shocking by contrast." },
          { id: "m3", text: "'The Murder': shrieking semiquaver figures — not a melody but a gesture.", effect: "Pure aggression — the sound of violence itself." },
        ],
      },
      {
        element: "Structure",
        letter: "S",
        features: [
          { id: "s1", text: "Cue-based film score with leitmotifs — Prelude sets up the main material, which is then transformed throughout.", effect: "Provides narrative coherence." },
          { id: "s2", text: "'The Murder' cue is precisely timed to the shower scene cuts — 45 seconds of music for 70 cuts.", effect: "One of the most precisely timed cues in film history." },
        ],
      },
      {
        element: "Rhythm & Metre",
        letter: "R",
        features: [
          { id: "r1", text: "Prelude: rapid, driving semiquavers in 3/4 — frantic, relentless.", effect: "Unsettling from the very opening frame." },
          { id: "r2", text: "'The Murder': rapid, irregular semiquaver bursts synchronized to the editing cuts.", effect: "Music reinforces the violence and rhythm of the editing." },
          { id: "r3", text: "Sudden silences followed by explosive entries.", effect: "Creates shock and suspense — silence is weaponized." },
        ],
      },
      {
        element: "Tempo",
        letter: "T1",
        features: [
          { id: "t1", text: "Prelude: very fast (Allegro molto agitato).", effect: "Immediate sense of danger and instability." },
          { id: "t2", text: "Slower, oppressive tempo for scenes in the Bates Motel parlour.", effect: "Slow music creates menace and dread rather than excitement." },
        ],
      },
      {
        element: "Tonality",
        letter: "T2",
        features: [
          { id: "t2a", text: "'The Murder': largely atonal — no clear tonal centre.", effect: "Reflects the disturbed, unstable world of Norman Bates." },
          { id: "t2b", text: "Prelude: ambiguous tonality using chromatic chords.", effect: "Tonal instability creates psychological unease from the start." },
        ],
      },
      {
        element: "Texture",
        letter: "T3",
        features: [
          { id: "tx1", text: "Strings only — no woodwind, brass or percussion.", effect: "Stark, relentless, cold — no colour or warmth." },
          { id: "tx2", text: "'The Murder': dense, full string texture; all registers simultaneously.", effect: "Overwhelming, oppressive — no escape." },
          { id: "tx3", text: "Marion's theme: thin texture — violins only with simple accompaniment.", effect: "Innocence and vulnerability — her eventual fate feels more tragic." },
        ],
      },
      {
        element: "Dynamics",
        letter: "D",
        features: [
          { id: "d1", text: "'The Murder': fff (very loud) throughout.", effect: "Overwhelming and brutal — maximum impact for maximum violence." },
          { id: "d2", text: "Extreme contrast between quiet suspense cues (pp) and violent outbursts (fff).", effect: "Dynamic contrast is Herrmann's main tool for shock." },
        ],
      },
      {
        element: "Harmony",
        letter: "H",
        features: [
          { id: "h1", text: "Chromatic clusters and unresolved dissonances.", effect: "Psychological instability and terror — never resolves to comfort." },
          { id: "h2", text: "Tritone intervals prominently used.", effect: "'Devil's interval' — traditional association with evil and danger." },
          { id: "h3", text: "No traditional cadences — chords never resolve satisfyingly.", effect: "Constant harmonic tension — no safety or closure." },
        ],
      },
      {
        element: "Instrumentation / Sonority",
        letter: "I",
        features: [
          { id: "i1", text: "Strings only — no woodwind, brass or percussion.", effect: "Cold, relentless, monochromatic — the most distinctive sound in film music." },
          { id: "i2", text: "Sul ponticello (bowing near the bridge) in 'The Murder' = harsh, scratchy tone.", effect: "Particularly violent, abrasive sound — the bowing mirrors the stabbing." },
          { id: "i3", text: "Extended string techniques: col legno (with the wood of the bow), sul ponticello, high harmonics.", effect: "Pushes strings to their most extreme, disturbing sounds." },
        ],
      },
    ],
  },

  {
    id: "herrmann-psycho-toys",
    title: "Bernard Herrmann – The Toys",
    composer: "Bernard Herrmann",
    category: "Music for Film",
    type: "Set Work",
    elements: [
      {
        element: "Context",
        letter: "C",
        features: [
          { id: "c1", text: "Film score (1960) for Alfred Hitchcock's Psycho — one of the most iconic and influential film scores ever written.", effect: "Herrmann and Hitchcock had a long creative partnership; the score is inseparable from the film's impact." },
          { id: "c2", text: "Scored exclusively for string orchestra — Hitchcock initially asked for no music in the shower scene.", effect: "Herrmann's insistence on music for the shower scene changed cinema history." },
          { id: "c3", text: "The shower scene cue 'The Murder' uses sul ponticello strings playing rapid semiquavers.", effect: "The stabbing motion of the bows mirrors the violence on screen." },
        ],
      },
      {
        element: "Melody",
        letter: "M",
        features: [
          { id: "m1", text: "Prelude ('The Psycho Theme'): rapid, stabbing string figures — angular, repeated ostinato motifs rather than lyrical melody.", effect: "Creates immediate aggression and tension — no comfort of a singable tune." },
          { id: "m2", text: "Marion's theme: gentle, lilting string melody in the early scenes.", effect: "Innocent, pastoral character — makes her murder more shocking by contrast." },
          { id: "m3", text: "'The Murder': shrieking semiquaver figures — not a melody but a gesture.", effect: "Pure aggression — the sound of violence itself." },
        ],
      },
      {
        element: "Structure",
        letter: "S",
        features: [
          { id: "s1", text: "Cue-based film score with leitmotifs — Prelude sets up the main material, which is then transformed throughout.", effect: "Provides narrative coherence." },
          { id: "s2", text: "'The Murder' cue is precisely timed to the shower scene cuts — 45 seconds of music for 70 cuts.", effect: "One of the most precisely timed cues in film history." },
        ],
      },
      {
        element: "Rhythm & Metre",
        letter: "R",
        features: [
          { id: "r1", text: "Prelude: rapid, driving semiquavers in 3/4 — frantic, relentless.", effect: "Unsettling from the very opening frame." },
          { id: "r2", text: "'The Murder': rapid, irregular semiquaver bursts synchronized to the editing cuts.", effect: "Music reinforces the violence and rhythm of the editing." },
          { id: "r3", text: "Sudden silences followed by explosive entries.", effect: "Creates shock and suspense — silence is weaponized." },
        ],
      },
      {
        element: "Tempo",
        letter: "T1",
        features: [
          { id: "t1", text: "Prelude: very fast (Allegro molto agitato).", effect: "Immediate sense of danger and instability." },
          { id: "t2", text: "Slower, oppressive tempo for scenes in the Bates Motel parlour.", effect: "Slow music creates menace and dread rather than excitement." },
        ],
      },
      {
        element: "Tonality",
        letter: "T2",
        features: [
          { id: "t2a", text: "'The Murder': largely atonal — no clear tonal centre.", effect: "Reflects the disturbed, unstable world of Norman Bates." },
          { id: "t2b", text: "Prelude: ambiguous tonality using chromatic chords.", effect: "Tonal instability creates psychological unease from the start." },
        ],
      },
      {
        element: "Texture",
        letter: "T3",
        features: [
          { id: "tx1", text: "Strings only — no woodwind, brass or percussion.", effect: "Stark, relentless, cold — no colour or warmth." },
          { id: "tx2", text: "'The Murder': dense, full string texture; all registers simultaneously.", effect: "Overwhelming, oppressive — no escape." },
          { id: "tx3", text: "Marion's theme: thin texture — violins only with simple accompaniment.", effect: "Innocence and vulnerability — her eventual fate feels more tragic." },
        ],
      },
      {
        element: "Dynamics",
        letter: "D",
        features: [
          { id: "d1", text: "'The Murder': fff (very loud) throughout.", effect: "Overwhelming and brutal — maximum impact for maximum violence." },
          { id: "d2", text: "Extreme contrast between quiet suspense cues (pp) and violent outbursts (fff).", effect: "Dynamic contrast is Herrmann's main tool for shock." },
        ],
      },
      {
        element: "Harmony",
        letter: "H",
        features: [
          { id: "h1", text: "Chromatic clusters and unresolved dissonances.", effect: "Psychological instability and terror — never resolves to comfort." },
          { id: "h2", text: "Tritone intervals prominently used.", effect: "'Devil's interval' — traditional association with evil and danger." },
          { id: "h3", text: "No traditional cadences — chords never resolve satisfyingly.", effect: "Constant harmonic tension — no safety or closure." },
        ],
      },
      {
        element: "Instrumentation / Sonority",
        letter: "I",
        features: [
          { id: "i1", text: "Strings only — no woodwind, brass or percussion.", effect: "Cold, relentless, monochromatic — the most distinctive sound in film music." },
          { id: "i2", text: "Sul ponticello (bowing near the bridge) in 'The Murder' = harsh, scratchy tone.", effect: "Particularly violent, abrasive sound — the bowing mirrors the stabbing." },
          { id: "i3", text: "Extended string techniques: col legno (with the wood of the bow), sul ponticello, high harmonics.", effect: "Pushes strings to their most extreme, disturbing sounds." },
        ],
      },
    ],
  },

  {
    id: "herrmann-psycho-cellar",
    title: "Bernard Herrmann – The Cellar",
    composer: "Bernard Herrmann",
    category: "Music for Film",
    type: "Set Work",
    elements: [
      {
        element: "Context",
        letter: "C",
        features: [
          { id: "c1", text: "Film score (1960) for Alfred Hitchcock's Psycho — one of the most iconic and influential film scores ever written.", effect: "Herrmann and Hitchcock had a long creative partnership; the score is inseparable from the film's impact." },
          { id: "c2", text: "Scored exclusively for string orchestra — Hitchcock initially asked for no music in the shower scene.", effect: "Herrmann's insistence on music for the shower scene changed cinema history." },
          { id: "c3", text: "The shower scene cue 'The Murder' uses sul ponticello strings playing rapid semiquavers.", effect: "The stabbing motion of the bows mirrors the violence on screen." },
        ],
      },
      {
        element: "Melody",
        letter: "M",
        features: [
          { id: "m1", text: "Prelude ('The Psycho Theme'): rapid, stabbing string figures — angular, repeated ostinato motifs rather than lyrical melody.", effect: "Creates immediate aggression and tension — no comfort of a singable tune." },
          { id: "m2", text: "Marion's theme: gentle, lilting string melody in the early scenes.", effect: "Innocent, pastoral character — makes her murder more shocking by contrast." },
          { id: "m3", text: "'The Murder': shrieking semiquaver figures — not a melody but a gesture.", effect: "Pure aggression — the sound of violence itself." },
        ],
      },
      {
        element: "Structure",
        letter: "S",
        features: [
          { id: "s1", text: "Cue-based film score with leitmotifs — Prelude sets up the main material, which is then transformed throughout.", effect: "Provides narrative coherence." },
          { id: "s2", text: "'The Murder' cue is precisely timed to the shower scene cuts — 45 seconds of music for 70 cuts.", effect: "One of the most precisely timed cues in film history." },
        ],
      },
      {
        element: "Rhythm & Metre",
        letter: "R",
        features: [
          { id: "r1", text: "Prelude: rapid, driving semiquavers in 3/4 — frantic, relentless.", effect: "Unsettling from the very opening frame." },
          { id: "r2", text: "'The Murder': rapid, irregular semiquaver bursts synchronized to the editing cuts.", effect: "Music reinforces the violence and rhythm of the editing." },
          { id: "r3", text: "Sudden silences followed by explosive entries.", effect: "Creates shock and suspense — silence is weaponized." },
        ],
      },
      {
        element: "Tempo",
        letter: "T1",
        features: [
          { id: "t1", text: "Prelude: very fast (Allegro molto agitato).", effect: "Immediate sense of danger and instability." },
          { id: "t2", text: "Slower, oppressive tempo for scenes in the Bates Motel parlour.", effect: "Slow music creates menace and dread rather than excitement." },
        ],
      },
      {
        element: "Tonality",
        letter: "T2",
        features: [
          { id: "t2a", text: "'The Murder': largely atonal — no clear tonal centre.", effect: "Reflects the disturbed, unstable world of Norman Bates." },
          { id: "t2b", text: "Prelude: ambiguous tonality using chromatic chords.", effect: "Tonal instability creates psychological unease from the start." },
        ],
      },
      {
        element: "Texture",
        letter: "T3",
        features: [
          { id: "tx1", text: "Strings only — no woodwind, brass or percussion.", effect: "Stark, relentless, cold — no colour or warmth." },
          { id: "tx2", text: "'The Murder': dense, full string texture; all registers simultaneously.", effect: "Overwhelming, oppressive — no escape." },
          { id: "tx3", text: "Marion's theme: thin texture — violins only with simple accompaniment.", effect: "Innocence and vulnerability — her eventual fate feels more tragic." },
        ],
      },
      {
        element: "Dynamics",
        letter: "D",
        features: [
          { id: "d1", text: "'The Murder': fff (very loud) throughout.", effect: "Overwhelming and brutal — maximum impact for maximum violence." },
          { id: "d2", text: "Extreme contrast between quiet suspense cues (pp) and violent outbursts (fff).", effect: "Dynamic contrast is Herrmann's main tool for shock." },
        ],
      },
      {
        element: "Harmony",
        letter: "H",
        features: [
          { id: "h1", text: "Chromatic clusters and unresolved dissonances.", effect: "Psychological instability and terror — never resolves to comfort." },
          { id: "h2", text: "Tritone intervals prominently used.", effect: "'Devil's interval' — traditional association with evil and danger." },
          { id: "h3", text: "No traditional cadences — chords never resolve satisfyingly.", effect: "Constant harmonic tension — no safety or closure." },
        ],
      },
      {
        element: "Instrumentation / Sonority",
        letter: "I",
        features: [
          { id: "i1", text: "Strings only — no woodwind, brass or percussion.", effect: "Cold, relentless, monochromatic — the most distinctive sound in film music." },
          { id: "i2", text: "Sul ponticello (bowing near the bridge) in 'The Murder' = harsh, scratchy tone.", effect: "Particularly violent, abrasive sound — the bowing mirrors the stabbing." },
          { id: "i3", text: "Extended string techniques: col legno (with the wood of the bow), sul ponticello, high harmonics.", effect: "Pushes strings to their most extreme, disturbing sounds." },
        ],
      },
    ],
  },

  {
    id: "herrmann-psycho-discovery",
    title: "Bernard Herrmann – Discovery",
    composer: "Bernard Herrmann",
    category: "Music for Film",
    type: "Set Work",
    elements: [
      {
        element: "Context",
        letter: "C",
        features: [
          { id: "c1", text: "Film score (1960) for Alfred Hitchcock's Psycho — one of the most iconic and influential film scores ever written.", effect: "Herrmann and Hitchcock had a long creative partnership; the score is inseparable from the film's impact." },
          { id: "c2", text: "Scored exclusively for string orchestra — Hitchcock initially asked for no music in the shower scene.", effect: "Herrmann's insistence on music for the shower scene changed cinema history." },
          { id: "c3", text: "The shower scene cue 'The Murder' uses sul ponticello strings playing rapid semiquavers.", effect: "The stabbing motion of the bows mirrors the violence on screen." },
        ],
      },
      {
        element: "Melody",
        letter: "M",
        features: [
          { id: "m1", text: "Prelude ('The Psycho Theme'): rapid, stabbing string figures — angular, repeated ostinato motifs rather than lyrical melody.", effect: "Creates immediate aggression and tension — no comfort of a singable tune." },
          { id: "m2", text: "Marion's theme: gentle, lilting string melody in the early scenes.", effect: "Innocent, pastoral character — makes her murder more shocking by contrast." },
          { id: "m3", text: "'The Murder': shrieking semiquaver figures — not a melody but a gesture.", effect: "Pure aggression — the sound of violence itself." },
        ],
      },
      {
        element: "Structure",
        letter: "S",
        features: [
          { id: "s1", text: "Cue-based film score with leitmotifs — Prelude sets up the main material, which is then transformed throughout.", effect: "Provides narrative coherence." },
          { id: "s2", text: "'The Murder' cue is precisely timed to the shower scene cuts — 45 seconds of music for 70 cuts.", effect: "One of the most precisely timed cues in film history." },
        ],
      },
      {
        element: "Rhythm & Metre",
        letter: "R",
        features: [
          { id: "r1", text: "Prelude: rapid, driving semiquavers in 3/4 — frantic, relentless.", effect: "Unsettling from the very opening frame." },
          { id: "r2", text: "'The Murder': rapid, irregular semiquaver bursts synchronized to the editing cuts.", effect: "Music reinforces the violence and rhythm of the editing." },
          { id: "r3", text: "Sudden silences followed by explosive entries.", effect: "Creates shock and suspense — silence is weaponized." },
        ],
      },
      {
        element: "Tempo",
        letter: "T1",
        features: [
          { id: "t1", text: "Prelude: very fast (Allegro molto agitato).", effect: "Immediate sense of danger and instability." },
          { id: "t2", text: "Slower, oppressive tempo for scenes in the Bates Motel parlour.", effect: "Slow music creates menace and dread rather than excitement." },
        ],
      },
      {
        element: "Tonality",
        letter: "T2",
        features: [
          { id: "t2a", text: "'The Murder': largely atonal — no clear tonal centre.", effect: "Reflects the disturbed, unstable world of Norman Bates." },
          { id: "t2b", text: "Prelude: ambiguous tonality using chromatic chords.", effect: "Tonal instability creates psychological unease from the start." },
        ],
      },
      {
        element: "Texture",
        letter: "T3",
        features: [
          { id: "tx1", text: "Strings only — no woodwind, brass or percussion.", effect: "Stark, relentless, cold — no colour or warmth." },
          { id: "tx2", text: "'The Murder': dense, full string texture; all registers simultaneously.", effect: "Overwhelming, oppressive — no escape." },
          { id: "tx3", text: "Marion's theme: thin texture — violins only with simple accompaniment.", effect: "Innocence and vulnerability — her eventual fate feels more tragic." },
        ],
      },
      {
        element: "Dynamics",
        letter: "D",
        features: [
          { id: "d1", text: "'The Murder': fff (very loud) throughout.", effect: "Overwhelming and brutal — maximum impact for maximum violence." },
          { id: "d2", text: "Extreme contrast between quiet suspense cues (pp) and violent outbursts (fff).", effect: "Dynamic contrast is Herrmann's main tool for shock." },
        ],
      },
      {
        element: "Harmony",
        letter: "H",
        features: [
          { id: "h1", text: "Chromatic clusters and unresolved dissonances.", effect: "Psychological instability and terror — never resolves to comfort." },
          { id: "h2", text: "Tritone intervals prominently used.", effect: "'Devil's interval' — traditional association with evil and danger." },
          { id: "h3", text: "No traditional cadences — chords never resolve satisfyingly.", effect: "Constant harmonic tension — no safety or closure." },
        ],
      },
      {
        element: "Instrumentation / Sonority",
        letter: "I",
        features: [
          { id: "i1", text: "Strings only — no woodwind, brass or percussion.", effect: "Cold, relentless, monochromatic — the most distinctive sound in film music." },
          { id: "i2", text: "Sul ponticello (bowing near the bridge) in 'The Murder' = harsh, scratchy tone.", effect: "Particularly violent, abrasive sound — the bowing mirrors the stabbing." },
          { id: "i3", text: "Extended string techniques: col legno (with the wood of the bow), sul ponticello, high harmonics.", effect: "Pushes strings to their most extreme, disturbing sounds." },
        ],
      },
    ],
  },

  {
    id: "herrmann-psycho-finale",
    title: "Bernard Herrmann – Finale",
    composer: "Bernard Herrmann",
    category: "Music for Film",
    type: "Set Work",
    elements: [
      {
        element: "Context",
        letter: "C",
        features: [
          { id: "c1", text: "Film score (1960) for Alfred Hitchcock's Psycho — one of the most iconic and influential film scores ever written.", effect: "Herrmann and Hitchcock had a long creative partnership; the score is inseparable from the film's impact." },
          { id: "c2", text: "Scored exclusively for string orchestra — Hitchcock initially asked for no music in the shower scene.", effect: "Herrmann's insistence on music for the shower scene changed cinema history." },
          { id: "c3", text: "The shower scene cue 'The Murder' uses sul ponticello strings playing rapid semiquavers.", effect: "The stabbing motion of the bows mirrors the violence on screen." },
        ],
      },
      {
        element: "Melody",
        letter: "M",
        features: [
          { id: "m1", text: "Prelude ('The Psycho Theme'): rapid, stabbing string figures — angular, repeated ostinato motifs rather than lyrical melody.", effect: "Creates immediate aggression and tension — no comfort of a singable tune." },
          { id: "m2", text: "Marion's theme: gentle, lilting string melody in the early scenes.", effect: "Innocent, pastoral character — makes her murder more shocking by contrast." },
          { id: "m3", text: "'The Murder': shrieking semiquaver figures — not a melody but a gesture.", effect: "Pure aggression — the sound of violence itself." },
        ],
      },
      {
        element: "Structure",
        letter: "S",
        features: [
          { id: "s1", text: "Cue-based film score with leitmotifs — Prelude sets up the main material, which is then transformed throughout.", effect: "Provides narrative coherence." },
          { id: "s2", text: "'The Murder' cue is precisely timed to the shower scene cuts — 45 seconds of music for 70 cuts.", effect: "One of the most precisely timed cues in film history." },
        ],
      },
      {
        element: "Rhythm & Metre",
        letter: "R",
        features: [
          { id: "r1", text: "Prelude: rapid, driving semiquavers in 3/4 — frantic, relentless.", effect: "Unsettling from the very opening frame." },
          { id: "r2", text: "'The Murder': rapid, irregular semiquaver bursts synchronized to the editing cuts.", effect: "Music reinforces the violence and rhythm of the editing." },
          { id: "r3", text: "Sudden silences followed by explosive entries.", effect: "Creates shock and suspense — silence is weaponized." },
        ],
      },
      {
        element: "Tempo",
        letter: "T1",
        features: [
          { id: "t1", text: "Prelude: very fast (Allegro molto agitato).", effect: "Immediate sense of danger and instability." },
          { id: "t2", text: "Slower, oppressive tempo for scenes in the Bates Motel parlour.", effect: "Slow music creates menace and dread rather than excitement." },
        ],
      },
      {
        element: "Tonality",
        letter: "T2",
        features: [
          { id: "t2a", text: "'The Murder': largely atonal — no clear tonal centre.", effect: "Reflects the disturbed, unstable world of Norman Bates." },
          { id: "t2b", text: "Prelude: ambiguous tonality using chromatic chords.", effect: "Tonal instability creates psychological unease from the start." },
        ],
      },
      {
        element: "Texture",
        letter: "T3",
        features: [
          { id: "tx1", text: "Strings only — no woodwind, brass or percussion.", effect: "Stark, relentless, cold — no colour or warmth." },
          { id: "tx2", text: "'The Murder': dense, full string texture; all registers simultaneously.", effect: "Overwhelming, oppressive — no escape." },
          { id: "tx3", text: "Marion's theme: thin texture — violins only with simple accompaniment.", effect: "Innocence and vulnerability — her eventual fate feels more tragic." },
        ],
      },
      {
        element: "Dynamics",
        letter: "D",
        features: [
          { id: "d1", text: "'The Murder': fff (very loud) throughout.", effect: "Overwhelming and brutal — maximum impact for maximum violence." },
          { id: "d2", text: "Extreme contrast between quiet suspense cues (pp) and violent outbursts (fff).", effect: "Dynamic contrast is Herrmann's main tool for shock." },
        ],
      },
      {
        element: "Harmony",
        letter: "H",
        features: [
          { id: "h1", text: "Chromatic clusters and unresolved dissonances.", effect: "Psychological instability and terror — never resolves to comfort." },
          { id: "h2", text: "Tritone intervals prominently used.", effect: "'Devil's interval' — traditional association with evil and danger." },
          { id: "h3", text: "No traditional cadences — chords never resolve satisfyingly.", effect: "Constant harmonic tension — no safety or closure." },
        ],
      },
      {
        element: "Instrumentation / Sonority",
        letter: "I",
        features: [
          { id: "i1", text: "Strings only — no woodwind, brass or percussion.", effect: "Cold, relentless, monochromatic — the most distinctive sound in film music." },
          { id: "i2", text: "Sul ponticello (bowing near the bridge) in 'The Murder' = harsh, scratchy tone.", effect: "Particularly violent, abrasive sound — the bowing mirrors the stabbing." },
          { id: "i3", text: "Extended string techniques: col legno (with the wood of the bow), sul ponticello, high harmonics.", effect: "Pushes strings to their most extreme, disturbing sounds." },
        ],
      },
    ],
  },

  // ══════════════════════════════════════════════
  // 4. POPULAR MUSIC & JAZZ
  // ══════════════════════════════════════════════

  {
    id: "kate-bush-cloudbusting",
    title: "Kate Bush – 'Cloudbusting'",
    composer: "Kate Bush",
    category: "Popular Music & Jazz",
    type: "Set Work",
    elements: [
      {
        element: "Context",
        letter: "C",
        features: [
          {
            id: "c1",
            text: "From the 1985 album 'Hounds of Love'; inspired by Peter Reich's book 'A Book of Dreams' about his father Wilhelm Reich (inventor of the 'Orgone Accumulator').",
            effect:
              "One of Kate Bush's most cinematic and narrative-driven songs.",
          },
          {
            id: "c2",
            text: "Orchestral string arrangement by Michael Kamen; uses a large string section — unusual for pop music.",
            effect: "Creates a grand, cinematic, epic quality.",
          },
          {
            id: "c3",
            text: "Kate Bush wrote, produced and performed the song in her home studio using innovative studio techniques.",
            effect:
              "One of the first female artists to fully produce her own albums.",
          },
        ],
      },
      {
        element: "Melody",
        letter: "M",
        features: [
          {
            id: "m1",
            text: "Soaring, anthemic vocal melody — mainly conjunct with occasional wider leaps.",
            effect:
              "Creates an epic, cinematic quality — feels like a film theme.",
          },
          {
            id: "m2",
            text: "String riff (based on a 3-note descending motif) forms the main melodic hook.",
            effect:
              "Instantly recognisable — one of the most famous string riffs in pop.",
          },
          {
            id: "m3",
            text: "Vocal melody is repetitive across verses — slight variation in each repeat.",
            effect: "Creates familiarity and emotional build.",
          },
        ],
      },
      {
        element: "Structure",
        letter: "S",
        features: [
          {
            id: "s1",
            text: "Verse — Chorus structure with a dramatic instrumental build to the climax.",
          },
          {
            id: "s2",
            text: "String riff acts as a recurring motif throughout, functioning like a ritornello.",
            effect: "Gives the song a classical, structural coherence.",
          },
        ],
      },
      {
        element: "Rhythm & Metre",
        letter: "R",
        features: [
          {
            id: "r1",
            text: "Simple quadruple time (4/4) with a propulsive cello/bass riff throughout.",
            effect: "Forward momentum — drives the song relentlessly.",
          },
          {
            id: "r2",
            text: "The cello riff consists of repeated crotchets — simple but powerfully effective.",
            effect: "Creates a running, churning energy like a machine.",
          },
        ],
      },
      {
        element: "Tempo",
        letter: "T1",
        features: [
          {
            id: "t1",
            text: "Moderate tempo throughout, with the orchestral crescendo building to the climax.",
            effect:
              "Epic, heroic quality — not rushed, which gives it grandeur.",
          },
        ],
      },
      {
        element: "Tonality",
        letter: "T2",
        features: [
          {
            id: "t2a",
            text: "Mostly in C major — the key of heroism and clarity.",
            effect: "Open, bright, epic sound.",
          },
          {
            id: "t2b",
            text: "Brief excursions to related minor chords add emotional depth.",
            effect: "Moments of sadness and longing within the heroic context.",
          },
        ],
      },
      {
        element: "Texture",
        letter: "T3",
        features: [
          {
            id: "tx1",
            text: "Builds from sparse opening (drums + cello riff) to full orchestral texture.",
            effect:
              "Dynamic, cinematic build — creates an emotional crescendo.",
          },
          {
            id: "tx2",
            text: "Strings, Kate's vocal, drums and bass provide the main layers.",
            effect: "Layered but uncluttered — each element has space.",
          },
        ],
      },
      {
        element: "Dynamics",
        letter: "D",
        features: [
          {
            id: "d1",
            text: "Builds from sparse, quiet opening to a full, powerful orchestral climax.",
            effect:
              "Reflects the narrative arc — building to an emotional peak.",
          },
          {
            id: "d2",
            text: "Dramatic use of dynamic contrast to reflect the narrative of loss and wonder.",
            effect: "Music reflects Peter Reich's emotional journey.",
          },
        ],
      },
      {
        element: "Harmony",
        letter: "H",
        features: [
          {
            id: "h1",
            text: "Diatonic, simple chord progressions in C major.",
            effect: "Accessible, memorable harmony — not complex.",
          },
          {
            id: "h2",
            text: "String harmonics and high register notes add shimmering colour.",
            effect: "Ethereal, magical quality.",
          },
        ],
      },
      {
        element: "Instrumentation / Sonority",
        letter: "I",
        features: [
          {
            id: "i1",
            text: "Full string orchestra arranged by Michael Kamen — unusual for pop.",
            effect:
              "Creates a cinematic, epic quality that transcends typical pop.",
          },
          {
            id: "i2",
            text: "Propulsive cello/bass riff underpins the entire song.",
            effect:
              "The rhythmic and harmonic foundation — driving, relentless energy.",
          },
          {
            id: "i3",
            text: "Kate Bush's layered vocal harmonies in the chorus.",
            effect: "Creates a rich, choral effect.",
          },
          {
            id: "i4",
            text: "Fairlight CMI synthesizer used for additional textures.",
            effect: "Kate Bush was a pioneer of this innovative instrument.",
          },
        ],
      },
    ],
  },

  {
    id: "kate-bush-dream-of-sheep",
    title: "Kate Bush – 'And Dream of Sheep'",
    composer: "Kate Bush",
    category: "Popular Music & Jazz",
    type: "Set Work",
    elements: [
      {
        element: "Context",
        letter: "C",
        features: [
          {
            id: "c1",
            text: "From Hounds of Love (1985), Side 2 ('The Ninth Wave') — a song cycle about a woman alone at sea, waiting to be rescued.",
            effect:
              "Opens the conceptual Side 2 sequence — a dark, dreamy companion to the bright Side 1.",
          },
          {
            id: "c2",
            text: "The narrator is hallucinating, drifting in and out of consciousness in the cold water.",
            effect: "Music reflects the dreamlike, drowsy state of near-death.",
          },
        ],
      },
      {
        element: "Melody",
        letter: "M",
        features: [
          {
            id: "m1",
            text: "Simple, lullaby-like vocal melody — narrow range, stepwise motion.",
            effect:
              "Creates a lulling, drowsy quality — the woman falling asleep in the water.",
          },
          {
            id: "m2",
            text: "Fragmented vocal phrases with silences between them.",
            effect: "Reflects drifting in and out of consciousness.",
          },
          {
            id: "m3",
            text: "Vocal line is deliberately understated and restrained.",
            effect:
              "Vulnerability and exhaustion — contrasts with Kate Bush's usually dramatic vocal style.",
          },
        ],
      },
      {
        element: "Structure",
        letter: "S",
        features: [
          {
            id: "s1",
            text: "Simple verse structure — no distinct chorus.",
            effect:
              "Reflects the monotony and repetition of the ocean; no dramatic climax.",
          },
          {
            id: "s2",
            text: "Transitions directly into 'Under Ice' without a break.",
            effect: "Part of the continuous Ninth Wave narrative sequence.",
          },
        ],
      },
      {
        element: "Rhythm & Metre",
        letter: "R",
        features: [
          {
            id: "r1",
            text: "Simple, slow pulse; rhythm is understated and gentle.",
            effect:
              "Creates a floating, weightless quality — like drifting on water.",
          },
          {
            id: "r2",
            text: "Rubato (flexible tempo) in the vocal line.",
            effect: "Dreamlike, free quality — time feels distorted.",
          },
        ],
      },
      {
        element: "Tempo",
        letter: "T1",
        features: [
          {
            id: "t1",
            text: "Very slow throughout — Adagio.",
            effect:
              "Drowsy, hypnotic quality — the slowness mirrors the woman's fading consciousness.",
          },
        ],
      },
      {
        element: "Tonality",
        letter: "T2",
        features: [
          {
            id: "t2a",
            text: "Ambiguous, shifting tonality — does not settle firmly in one key.",
            effect:
              "Reflects the dreamlike state and loss of clear perception.",
          },
        ],
      },
      {
        element: "Texture",
        letter: "T3",
        features: [
          {
            id: "tx1",
            text: "Sparse texture: voice, simple piano, ambient pads.",
            effect: "Isolation and vulnerability — the woman is utterly alone.",
          },
          {
            id: "tx2",
            text: "Ambient sound effects (ocean waves, distant sounds).",
            effect: "Creates an immersive, cinematic soundscape.",
          },
        ],
      },
      {
        element: "Dynamics",
        letter: "D",
        features: [
          {
            id: "d1",
            text: "Consistently soft throughout — pp to mp.",
            effect: "Fragility and vulnerability; no energy left to be loud.",
          },
        ],
      },
      {
        element: "Instrumentation / Sonority",
        letter: "I",
        features: [
          {
            id: "i1",
            text: "Voice + sparse piano + ambient synthesizer pads.",
            effect: "Minimal, vulnerable sound — creates intimacy.",
          },
          {
            id: "i2",
            text: "Ambient ocean-like textures created by the Fairlight CMI.",
            effect: "Immersive, realistic soundscaping.",
          },
          {
            id: "i3",
            text: "Light acoustic guitar at points.",
            effect: "Adds warmth and human quality to the sparse texture.",
          },
        ],
      },
    ],
  },

  {
    id: "kate-bush-under-ice",
    title: "Kate Bush – 'Under Ice'",
    composer: "Kate Bush",
    category: "Popular Music & Jazz",
    type: "Set Work",
    elements: [
      {
        element: "Context",
        letter: "C",
        features: [
          {
            id: "c1",
            text: "From 'The Ninth Wave' (Side 2 of Hounds of Love, 1985) — the narrator sees herself ice-skating, then horrifyingly discovers herself trapped beneath the ice.",
            effect: "A nightmare vision during the drowning sequence.",
          },
          {
            id: "c2",
            text: "Stark contrast to the gentle 'And Dream of Sheep' — 'Under Ice' is cold, eerie and disturbing.",
            effect: "The descent into nightmare after the lullaby-like dream.",
          },
        ],
      },
      {
        element: "Melody",
        letter: "M",
        features: [
          {
            id: "m1",
            text: "Vocal melody is fragmented and unsettling — short, clipped phrases.",
            effect:
              "Reflects the shock and horror of the narrator's realisation.",
          },
          {
            id: "m2",
            text: "The melody drops suddenly to very low notes at the key horrific moments.",
            effect:
              "Word-painting — the sudden drop suggests falling under the ice.",
          },
          {
            id: "m3",
            text: "Minimal melodic development — the same short phrases are repeated obsessively.",
            effect: "Creates a nightmarish, circular quality.",
          },
        ],
      },
      {
        element: "Structure",
        letter: "S",
        features: [
          {
            id: "s1",
            text: "Through-composed: narrative builds from an opening sense of wonder to a terrifying climax.",
            effect:
              "Follows the arc of the nightmare vision without repeating sections.",
          },
        ],
      },
      {
        element: "Rhythm & Metre",
        letter: "R",
        features: [
          {
            id: "r1",
            text: "Cold, mechanical, regular pulse — relentless and unyielding.",
            effect: "Like ice — cold, hard, unforgiving.",
          },
          {
            id: "r2",
            text: "Rhythmic patterns feel trapped and repetitive.",
            effect: "Mirrors the trapped sensation under the ice.",
          },
        ],
      },
      {
        element: "Tempo",
        letter: "T1",
        features: [
          {
            id: "t1",
            text: "Moderate, steady tempo — unchanging and mechanical.",
            effect:
              "The coldness and rigidity of ice; no human warmth or flexibility.",
          },
        ],
      },
      {
        element: "Tonality",
        letter: "T2",
        features: [
          {
            id: "t2a",
            text: "Minor key, cold and dark harmonies.",
            effect: "Bleak, desolate, threatening atmosphere.",
          },
          {
            id: "t2b",
            text: "Chromatic inflections add unease.",
            effect: "Reflects the nightmare's distorted reality.",
          },
        ],
      },
      {
        element: "Texture",
        letter: "T3",
        features: [
          {
            id: "tx1",
            text: "Icy, crystalline synthesizer textures.",
            effect:
              "Perfect sound-painting of the frozen, glassy surface of ice.",
          },
          {
            id: "tx2",
            text: "Sparse texture — few instruments, lots of space.",
            effect:
              "Isolation and terror; the vastness of the frozen landscape.",
          },
        ],
      },
      {
        element: "Dynamics",
        letter: "D",
        features: [
          {
            id: "d1",
            text: "Builds from quiet to a climactic moment of horror.",
            effect:
              "Reflects the growing realisation of the narrator's trapped situation.",
          },
        ],
      },
      {
        element: "Instrumentation / Sonority",
        letter: "I",
        features: [
          {
            id: "i1",
            text: "Synthesizers creating icy, crystalline timbres — cold, glass-like sounds.",
            effect: "Perfectly evokes the physical sensation of ice.",
          },
          {
            id: "i2",
            text: "Fairlight CMI used to create unique electronic textures.",
            effect:
              "Kate Bush was one of the earliest artists to fully exploit this sampler.",
          },
          {
            id: "i3",
            text: "Rhythmic, mechanical drum machine pattern.",
            effect: "Cold, inhuman — contrasts with the warm, human voice.",
          },
        ],
      },
    ],
  },

  {
    id: "pine-inner-state",
    title: "Courtney Pine – 'Inner State (of Mind)'",
    composer: "Courtney Pine",
    category: "Popular Music & Jazz",
    type: "Set Work",
    elements: [
      {
        element: "Context",
        letter: "C",
        features: [
          {
            id: "c1",
            text: "Courtney Pine (born 1964): British jazz musician of Jamaican heritage; soprano saxophonist and clarinettist.",
            effect: "Leading figure in British jazz revival of the 1980s/90s.",
          },
          {
            id: "c2",
            text: "From the album 'Back in the Day' (2000): blends jazz with hip-hop, soul and R&B influences.",
            effect:
              "Reflects Pine's interest in fusing jazz tradition with contemporary urban music.",
          },
          {
            id: "c3",
            text: "Jazz fusion: jazz improvisation over hip-hop influenced grooves and samples.",
            effect:
              "Expands the audience for jazz by incorporating contemporary influences.",
          },
        ],
      },
      {
        element: "Melody",
        letter: "M",
        features: [
          {
            id: "m1",
            text: "Jazz head (main theme) played by soprano saxophone — uses blue notes (flattened 3rd, 5th, 7th).",
            effect: "Essential jazz/blues sound.",
          },
          {
            id: "m2",
            text: "Extensive improvisation over the chord changes — saxophone takes the lead.",
            effect: "Improvisation is central to jazz.",
          },
          {
            id: "m3",
            text: "Saxophone melody uses characteristic jazz ornaments: bends, scoops, growls.",
            effect:
              "Expressive jazz articulation — personal and improvisatory.",
          },
        ],
      },
      {
        element: "Structure",
        letter: "S",
        features: [
          {
            id: "s1",
            text: "Head–solos–head structure: intro / main theme (head) / improvised solos / head reprise / outro.",
            effect: "Standard jazz performance structure.",
          },
        ],
      },
      {
        element: "Rhythm & Metre",
        letter: "R",
        features: [
          {
            id: "r1",
            text: "Hip-hop influenced groove: sampled loops and drum machine beats create a driving, syncopated rhythmic foundation.",
            effect: "Fuses jazz and hip-hop traditions.",
          },
          {
            id: "r2",
            text: "Swung quavers in the saxophone over the hip-hop groove.",
            effect:
              "Jazz feel (swing) over urban rhythm — characteristic of Pine's fusion style.",
          },
          {
            id: "r3",
            text: "Syncopation and off-beat accents throughout.",
            effect: "Core jazz rhythmic feature.",
          },
        ],
      },
      {
        element: "Tempo",
        letter: "T1",
        features: [
          {
            id: "t1",
            text: "Moderate, steady groove tempo — typical of hip-hop influenced jazz.",
            effect:
              "Allows both jazz improvisation and hip-hop groove to work together.",
          },
        ],
      },
      {
        element: "Tonality",
        letter: "T2",
        features: [
          {
            id: "t2a",
            text: "Based on a jazz chord sequence; modal passages during improvisation.",
            effect: "Modal jazz — allows freedom within a harmonic framework.",
          },
          {
            id: "t2b",
            text: "Blues scale (with flattened 3rd, 5th and 7th) used in improvisation.",
            effect: "Blues feeling — essential to jazz.",
          },
        ],
      },
      {
        element: "Texture",
        letter: "T3",
        features: [
          {
            id: "tx1",
            text: "Layered texture: sampled hip-hop loops + bass + piano provide the foundation; soprano saxophone improvises on top.",
            effect:
              "Clear foreground (sax) against background (rhythm section).",
          },
          {
            id: "tx2",
            text: "Call-and-response between saxophone and backing vocal/instrumental lines.",
            effect:
              "African-American musical tradition — common in jazz and blues.",
          },
        ],
      },
      {
        element: "Dynamics",
        letter: "D",
        features: [
          {
            id: "d1",
            text: "Dynamics driven by the improvisation — saxophone swells and recedes naturally.",
            effect: "Spontaneous, expressive quality of live jazz performance.",
          },
        ],
      },
      {
        element: "Instrumentation / Sonority",
        letter: "I",
        features: [
          {
            id: "i1",
            text: "Soprano saxophone (Pine), piano, bass, drums, sampled hip-hop loops.",
            effect:
              "Fusion of jazz acoustic instruments with contemporary electronic production.",
          },
          {
            id: "i2",
            text: "Sampled loops and drum machine create the hip-hop rhythmic foundation.",
            effect: "Bridges jazz and hip-hop cultures.",
          },
          {
            id: "i3",
            text: "Guest vocalists used on some tracks on the album.",
            effect: "Soul and R&B influences blended into the jazz framework.",
          },
        ],
      },
    ],
  },

  {
    id: "pine-lady-day",
    title: "Courtney Pine – 'Lady Day and (John Coltrane)'",
    composer: "Courtney Pine",
    category: "Popular Music & Jazz",
    type: "Set Work",
    elements: [
      {
        element: "Context",
        letter: "C",
        features: [
          {
            id: "c1",
            text: "Title references two jazz legends: Billie Holiday ('Lady Day') and John Coltrane — Pine's inspiration and influences.",
            effect:
              "Pine pays tribute to the jazz tradition while creating his own fusion style.",
          },
          {
            id: "c2",
            text: "Gil Scott-Heron's original spoken word poem set to Pine's jazz-hip hop fusion arrangement.",
            effect: "Spoken word and jazz — roots of hip-hop culture.",
          },
        ],
      },
      {
        element: "Melody",
        letter: "M",
        features: [
          {
            id: "m1",
            text: "Saxophone melody is lyrical and bluesy — channelling the spirit of Coltrane and Holiday.",
            effect:
              "Pays homage to the jazz tradition through the melodic language.",
          },
          {
            id: "m2",
            text: "Blue notes and jazz ornaments throughout the saxophone improvisation.",
            effect: "Authentic jazz saxophone style.",
          },
          {
            id: "m3",
            text: "Vocal/spoken word delivery is rhythmically sophisticated over the groove.",
            effect: "Connection between spoken word poetry and jazz.",
          },
        ],
      },
      {
        element: "Structure",
        letter: "S",
        features: [
          {
            id: "s1",
            text: "Based on a recurring chord groove with improvised saxophone solos and spoken word sections.",
            effect:
              "Flexible, groove-based structure — allows improvisation within a framework.",
          },
        ],
      },
      {
        element: "Rhythm & Metre",
        letter: "R",
        features: [
          {
            id: "r1",
            text: "Groove-based rhythm — syncopated bass line and drum pattern.",
            effect: "Hip-hop rhythmic influence.",
          },
          {
            id: "r2",
            text: "Saxophone uses rhythmic displacement — playing across the bar line.",
            effect: "Advanced jazz rhythmic technique.",
          },
        ],
      },
      {
        element: "Tonality",
        letter: "T2",
        features: [
          {
            id: "t2a",
            text: "Minor key with blues scale inflections.",
            effect:
              "Emotional depth and blues feeling — reflects the tribute to Billie Holiday.",
          },
        ],
      },
      {
        element: "Instrumentation / Sonority",
        letter: "I",
        features: [
          {
            id: "i1",
            text: "Soprano saxophone, rhythm section (bass, drums, piano) plus spoken word voice.",
            effect:
              "Jazz meeting spoken word — connection to hip-hop's origins.",
          },
          {
            id: "i2",
            text: "Saxophone tone: warm and lyrical in tribute sections; more intense during improvisation.",
            effect: "Tonal flexibility is key to jazz expression.",
          },
        ],
      },
    ],
  },

  {
    id: "pine-love-and-affection",
    title: "Courtney Pine – 'Love and Affection'",
    composer: "Courtney Pine",
    category: "Popular Music & Jazz",
    type: "Set Work",
    elements: [
      {
        element: "Context",
        letter: "C",
        features: [
          {
            id: "c1",
            text: "Cover of Joan Armatrading's 1976 soul/folk song — reinterpreted in Pine's jazz-fusion style.",
            effect:
              "Shows Pine's ability to recontextualise popular music within jazz.",
          },
          {
            id: "c2",
            text: "Adds jazz improvisation and hip-hop production to a well-known song.",
            effect:
              "Makes jazz more accessible by using familiar source material.",
          },
        ],
      },
      {
        element: "Melody",
        letter: "M",
        features: [
          {
            id: "m1",
            text: "Saxophone takes the lead vocal melody of the original song.",
            effect:
              "The saxophone 'sings' — demonstrates jazz musicians' approach to phrasing.",
          },
          {
            id: "m2",
            text: "Extensively ornamented and varied from the original.",
            effect:
              "Jazz approach — always improvise on the melody rather than playing it straight.",
          },
        ],
      },
      {
        element: "Structure",
        letter: "S",
        features: [
          {
            id: "s1",
            text: "Retains the verse-chorus structure of the original but adds jazz improvisation sections.",
            effect: "Bridges pop and jazz structures.",
          },
        ],
      },
      {
        element: "Rhythm & Metre",
        letter: "R",
        features: [
          {
            id: "r1",
            text: "Retains the soul groove of the original with added jazz rhythmic elements.",
            effect:
              "Accessible rhythmic feel that appeals to both jazz and non-jazz listeners.",
          },
        ],
      },
      {
        element: "Instrumentation / Sonority",
        letter: "I",
        features: [
          {
            id: "i1",
            text: "Soprano saxophone as the lead voice, replacing Joan Armatrading's vocals.",
            effect:
              "The instrument becomes a voice — jazz humanisation of the saxophone.",
          },
          {
            id: "i2",
            text: "Jazz rhythm section + soul/R&B influenced backing.",
            effect: "Fusion of jazz and soul creates a warm, accessible sound.",
          },
        ],
      },
    ],
  },

  {
    id: "beatles-eleanor-rigby",
    title: "The Beatles – 'Eleanor Rigby'",
    composer: "The Beatles",
    category: "Popular Music & Jazz",
    type: "Set Work",
    elements: [
      {
        element: "Context",
        letter: "C",
        features: [
          {
            id: "c1",
            text: "From Revolver (1966) — one of the most celebrated albums ever made, marking the Beatles' transition from touring band to studio pioneers.",
            effect:
              "The Beatles had retired from live performance, allowing full focus on studio experimentation.",
          },
          {
            id: "c2",
            text: "Produced by George Martin; scored for double string quartet (2 violins, viola, cello x2) — NO guitars, bass or drums.",
            effect:
              "Revolutionary for pop music — first major pop song to use a string ensemble without rhythm section.",
          },
          {
            id: "c3",
            text: "Lyrics by Paul McCartney about loneliness and social isolation — a serious social theme unusual in pop at the time.",
            effect: "Showed rock music could explore adult, literary themes.",
          },
        ],
      },
      {
        element: "Melody",
        letter: "M",
        features: [
          {
            id: "m1",
            text: "Stark, angular vocal melody — mainly syllabic, short phrases.",
            effect: "Reflects the lonely, isolated subject matter.",
          },
          {
            id: "m2",
            text: "String motif (staccato, repeated E notes at the opening) is as important as the vocal melody.",
            effect:
              "The strings are not just accompaniment — they carry equal melodic weight.",
          },
          {
            id: "m3",
            text: "Melody barely changes across the verses — minimal variation.",
            effect:
              "Reflects the monotony and lack of joy in the characters' lives.",
          },
        ],
      },
      {
        element: "Structure",
        letter: "S",
        features: [
          {
            id: "s1",
            text: "Verse-chorus (refrain) structure with a two-character narrative: Eleanor Rigby and Father McKenzie.",
            effect:
              "Two separate verses with the same chorus — the two characters never meet.",
          },
          {
            id: "s2",
            text: "Coda: the two stories come together — Eleanor dies; Father McKenzie buries her.",
            effect: "Devastating narrative resolution.",
          },
        ],
      },
      {
        element: "Rhythm & Metre",
        letter: "R",
        features: [
          {
            id: "r1",
            text: "Simple 4/4 throughout — regular pulse.",
            effect:
              "The regularity emphasises the monotony of the characters' lives.",
          },
          {
            id: "r2",
            text: "String motif uses staccato quavers — short, sharp, urgent.",
            effect: "Unsettling energy — not comfortable or relaxing.",
          },
        ],
      },
      {
        element: "Tempo",
        letter: "T1",
        features: [
          {
            id: "t1",
            text: "Moderate, steady tempo — Andante.",
            effect:
              "Measured, deliberate — the music is serious and purposeful.",
          },
        ],
      },
      {
        element: "Tonality",
        letter: "T2",
        features: [
          {
            id: "t2a",
            text: "E minor — dark, melancholic.",
            effect:
              "Reflects the loneliness and sadness of the subject matter.",
          },
          {
            id: "t2b",
            text: "Chorus briefly moves to C major before returning to E minor.",
            effect:
              "Momentary warmth — asking 'where do they all belong?' — but never truly resolved.",
          },
        ],
      },
      {
        element: "Texture",
        letter: "T3",
        features: [
          {
            id: "tx1",
            text: "Double string quartet only — 8 players, NO rhythm section.",
            effect:
              "Cold, stark, classical quality — utterly unlike standard pop.",
          },
          {
            id: "tx2",
            text: "Homophonic texture: upper strings carry the melody; lower strings accompany.",
            effect: "Clear melodic focus despite the unusual instrumentation.",
          },
          {
            id: "tx3",
            text: "George Martin scored the strings to play 'like a rock group' — forceful, not romantic.",
            effect:
              "Aggressive string playing is unusual — Martin subverted the traditional string sound.",
          },
        ],
      },
      {
        element: "Dynamics",
        letter: "D",
        features: [
          {
            id: "d1",
            text: "Consistently mp–mf — no dramatic dynamic contrasts.",
            effect:
              "Reflects the flatness and monotony of the characters' lives — no joy, no drama.",
          },
        ],
      },
      {
        element: "Harmony",
        letter: "H",
        features: [
          {
            id: "h1",
            text: "Simple, modal-flavoured harmony — Em with emphasis on C and D chords.",
            effect:
              "Modal quality gives it a melancholic, slightly archaic feel.",
          },
          {
            id: "h2",
            text: "No complex jazz chords or chord extensions — deliberately plain.",
            effect:
              "Plainness reflects the plainness of the characters' lives.",
          },
        ],
      },
      {
        element: "Instrumentation / Sonority",
        letter: "I",
        features: [
          {
            id: "i1",
            text: "Double string quartet (2 violins, viola, cello — doubled): NO guitars, bass or drums.",
            effect:
              "Completely overturns expectations of what a pop song should sound like.",
          },
          {
            id: "i2",
            text: "Strings scored to be played aggressively — like a rock band, not a classical ensemble.",
            effect:
              "George Martin's innovative orchestration challenges classical string conventions.",
          },
        ],
      },
    ],
  },

  {
    id: "beatles-im-only-sleeping",
    title: "The Beatles – 'I'm Only Sleeping'",
    composer: "The Beatles",
    category: "Popular Music & Jazz",
    type: "Set Work",
    elements: [
      {
        element: "Context",
        letter: "C",
        features: [
          {
            id: "c1",
            text: "From Revolver (1966); written by John Lennon — celebrates laziness and the dream-world over the waking world.",
            effect:
              "Perfectly reflects Lennon's personality and 1966 countercultural values.",
          },
          {
            id: "c2",
            text: "Features a backward guitar solo — a studio innovation requiring the solo to be played in reverse and then the tape flipped.",
            effect:
              "Impossible to perform live; only achievable in the studio.",
          },
        ],
      },
      {
        element: "Melody",
        letter: "M",
        features: [
          {
            id: "m1",
            text: "Dreamy, languid vocal melody — floating, unhurried.",
            effect: "Reflects the subject matter: half-asleep, dreaming.",
          },
          {
            id: "m2",
            text: "Backward guitar solo sounds alien and dreamlike — notes swell and decay in reverse.",
            effect:
              "Sound-painting for the dream state — otherworldly and hypnotic.",
          },
          {
            id: "m3",
            text: "Vocal harmonies (Lennon doubled, Harrison harmonising) create a lush, layered sound.",
            effect:
              "Studio technique — impossible live; creates a dreamy choir effect.",
          },
        ],
      },
      {
        element: "Structure",
        letter: "S",
        features: [
          {
            id: "s1",
            text: "Verse–bridge structure; backwards guitar solo appears as an instrumental break.",
            effect:
              "The solo break is structurally placed like a traditional guitar solo — but sounds completely different.",
          },
        ],
      },
      {
        element: "Rhythm & Metre",
        letter: "R",
        features: [
          {
            id: "r1",
            text: "3/4 time — a waltz feel, unusual for rock music.",
            effect: "Creates a swaying, dreamlike, lullaby quality.",
          },
          {
            id: "r2",
            text: "Lazy, relaxed feel — tempo seems unhurried.",
            effect: "Matches the song's subject of languorous sleep.",
          },
        ],
      },
      {
        element: "Tempo",
        letter: "T1",
        features: [
          {
            id: "t1",
            text: "Slow to moderate — dreamy and unhurried.",
            effect: "Tempo directly represents the sleepy, half-awake state.",
          },
        ],
      },
      {
        element: "Tonality",
        letter: "T2",
        features: [
          {
            id: "t2a",
            text: "E minor — modal, slightly dream-like tonality.",
            effect:
              "E minor has a slightly other-worldly, introspective quality.",
          },
        ],
      },
      {
        element: "Texture",
        letter: "T3",
        features: [
          {
            id: "tx1",
            text: "Layered studio production: lead vocal, doubled vocal (ADT), harmonies, guitar, bass, drums.",
            effect: "Multiple layers create a lush, immersive sound.",
          },
          {
            id: "tx2",
            text: "The backward guitar solo creates a unique, unrecognisable textural layer.",
            effect: "New sonic dimension never heard before in popular music.",
          },
        ],
      },
      {
        element: "Instrumentation / Sonority",
        letter: "I",
        features: [
          {
            id: "i1",
            text: "Standard rock group (guitar, bass, drums) + acoustic guitar + lead electric guitar — BUT guitar solo recorded and then played back in reverse.",
            effect:
              "One of the first uses of backwards recording in popular music.",
          },
          {
            id: "i2",
            text: "ADT (Automatic Double Tracking) on Lennon's vocal — an Abbey Road innovation.",
            effect: "Creates a slightly blurred, dreamy doubling of the voice.",
          },
        ],
      },
    ],
  },

  {
    id: "beatles-here-there-everywhere",
    title: "The Beatles – 'Here, There and Everywhere'",
    composer: "The Beatles",
    category: "Popular Music & Jazz",
    type: "Set Work",
    elements: [
      {
        element: "Context",
        letter: "C",
        features: [
          {
            id: "c1",
            text: "From Revolver (1966); written by Paul McCartney — widely regarded as one of the most beautiful love songs in pop history.",
            effect:
              "McCartney was inspired by the Beach Boys' 'God Only Knows'.",
          },
          {
            id: "c2",
            text: "Influenced by American vocal pop and doo-wop harmony tradition.",
            effect:
              "Shows the Beatles' range — from avant-garde to tender ballad within the same album.",
          },
        ],
      },
      {
        element: "Melody",
        letter: "M",
        features: [
          {
            id: "m1",
            text: "Graceful, lyrical vocal melody — mostly conjunct with gentle curves.",
            effect:
              "Beauty and tenderness — one of McCartney's most perfect melodic creations.",
          },
          {
            id: "m2",
            text: "Vocal harmonies (McCartney doubled by Harrison and Lennon) in thirds and sixths.",
            effect:
              "Warm, rich, close-harmony vocal blend — like a vocal trio.",
          },
        ],
      },
      {
        element: "Structure",
        letter: "S",
        features: [
          {
            id: "s1",
            text: "Verse–bridge–verse structure with a gentle introduction.",
            effect: "Simple, song-like structure — accessible and memorable.",
          },
        ],
      },
      {
        element: "Rhythm & Metre",
        letter: "R",
        features: [
          {
            id: "r1",
            text: "Simple 4/4 with a gentle, flowing rhythm.",
            effect:
              "Unobtrusive — the rhythm serves the melody without drawing attention to itself.",
          },
        ],
      },
      {
        element: "Tempo",
        letter: "T1",
        features: [
          {
            id: "t1",
            text: "Slow and tender — Andante.",
            effect: "Intimacy and warmth.",
          },
        ],
      },
      {
        element: "Tonality",
        letter: "T2",
        features: [
          {
            id: "t2a",
            text: "G major — warm, bright, comfortable.",
            effect: "Key reflects the loving, warm subject matter.",
          },
          {
            id: "t2b",
            text: "Bridge modulates briefly — adds emotional colour before returning to G major.",
            effect: "Creates variety and emotional depth.",
          },
        ],
      },
      {
        element: "Texture",
        letter: "T3",
        features: [
          {
            id: "tx1",
            text: "Sparse, intimate texture: guitar, bass, drums + vocal harmonies.",
            effect:
              "Allows the delicate melody and harmonies to be clearly heard.",
          },
          {
            id: "tx2",
            text: "Close-harmony three-part vocals in the chorus.",
            effect: "Warm, blended sound — vocal texture is the main feature.",
          },
        ],
      },
      {
        element: "Harmony",
        letter: "H",
        features: [
          {
            id: "h1",
            text: "Chromatic chord movements — G → Bb → C — unexpected but smooth.",
            effect:
              "Harmonic surprise adds emotional depth; McCartney's sophisticated sense of harmony.",
          },
          {
            id: "h2",
            text: "Jazz-influenced chord substitutions in the bridge.",
            effect:
              "Shows the Beatles' harmonic sophistication beyond simple pop.",
          },
        ],
      },
      {
        element: "Instrumentation / Sonority",
        letter: "I",
        features: [
          {
            id: "i1",
            text: "Acoustic guitar + bass + simple drum kit — deliberately minimal.",
            effect:
              "The simplicity allows the vocal harmonies to be the focus.",
          },
          {
            id: "i2",
            text: "Three-part vocal harmony (McCartney, Harrison, Lennon) is the centrepiece of the instrumentation.",
            effect: "Voice becomes the primary instrument.",
          },
        ],
      },
    ],
  },

  {
    id: "beatles-tomorrow-never-knows",
    title: "The Beatles – 'Tomorrow Never Knows'",
    composer: "The Beatles",
    category: "Popular Music & Jazz",
    type: "Set Work",
    elements: [
      {
        element: "Context",
        letter: "C",
        features: [
          {
            id: "c1",
            text: "Closing track of Revolver (1966); written by John Lennon inspired by the Tibetan Book of the Dead and LSD experiences.",
            effect:
              "One of the most radical and influential recordings in pop history.",
          },
          {
            id: "c2",
            text: "Features multiple tape loops — loops of recordings running simultaneously and randomly, manipulated by the band.",
            effect:
              "Early example of musique concrète and experimental studio composition.",
          },
          {
            id: "c3",
            text: "Produced by George Martin; required entirely new techniques — George Harrison processed vocals through a revolving Leslie speaker.",
            effect:
              "Abbey Road was used as a laboratory for sound experimentation.",
          },
        ],
      },
      {
        element: "Melody",
        letter: "M",
        features: [
          {
            id: "m1",
            text: "Lennon's vocal is almost entirely on a single repeated note (C) — chant-like and monotone.",
            effect:
              "Eastern, trance-like quality — inspired by Tibetan Buddhist chanting.",
          },
          {
            id: "m2",
            text: "Tape loop melodies create strange, backwards, sped-up sounds — not recognisable as traditional melody.",
            effect: "Challenges the very idea of melody in pop music.",
          },
          {
            id: "m3",
            text: "Seagull loop (a sped-up McCartney guitar) creates a strange, bird-like melodic fragment.",
            effect:
              "Unrecognisable but adds to the psychedelic, otherworldly soundscape.",
          },
        ],
      },
      {
        element: "Structure",
        letter: "S",
        features: [
          {
            id: "s1",
            text: "No traditional verse-chorus structure — a single continuous groove with tape loops overlaid randomly.",
            effect: "Revolutionary: abandons conventional pop song structure.",
          },
          {
            id: "s2",
            text: "Tape loops enter and exit at random — structure is fluid, not fixed.",
            effect:
              "Aleatory (chance-based) element — no two performances (if it could be performed) would be identical.",
          },
        ],
      },
      {
        element: "Rhythm & Metre",
        letter: "R",
        features: [
          {
            id: "r1",
            text: "Ringo Starr plays a repeated, hypnotic drum pattern (single bar, repeated throughout).",
            effect: "Trance-like, circular — unlike normal rock drumming.",
          },
          {
            id: "r2",
            text: "Tambura drone provides a constant, rhythmically ambiguous foundation.",
            effect:
              "Indian classical influence — creates a floating, timeless quality.",
          },
          {
            id: "r3",
            text: "Tape loops have their own independent rhythms — multiple simultaneous tempos.",
            effect: "Polyrhythmic; chaotic yet cohesive.",
          },
        ],
      },
      {
        element: "Tempo",
        letter: "T1",
        features: [
          {
            id: "t1",
            text: "Moderate, steady groove tempo — fixed and hypnotic.",
            effect: "The constancy is deliberate — trance-inducing.",
          },
        ],
      },
      {
        element: "Tonality",
        letter: "T2",
        features: [
          {
            id: "t2a",
            text: "C major with a drone on C — no movement away from the tonic.",
            effect:
              "Modal, static harmony — no tension/resolution; reflects Eastern musical philosophy.",
          },
          {
            id: "t2b",
            text: "Tape loops create momentary harmonic clashes.",
            effect: "Dissonance from the random overlapping of loops.",
          },
        ],
      },
      {
        element: "Texture",
        letter: "T3",
        features: [
          {
            id: "tx1",
            text: "Multiple layers of randomly triggered tape loops — a new kind of texture.",
            effect:
              "Unlike anything previously recorded in pop — closer to experimental art music.",
          },
          {
            id: "tx2",
            text: "Lennon's vocal processed through a revolving Leslie speaker — creates a swirling, disembodied effect.",
            effect:
              "The voice sounds inhuman, distant — as if from another plane of existence.",
          },
          {
            id: "tx3",
            text: "Tambura drone underpins everything — a constant, unchanging foundation.",
            effect: "Indian classical influence — creates timelessness.",
          },
        ],
      },
      {
        element: "Dynamics",
        letter: "D",
        features: [
          {
            id: "d1",
            text: "Tape loops enter and exit creating dynamic variation — not controlled by the performers in real time.",
            effect:
              "Dynamic control passes to chance — radical departure from normal pop.",
          },
        ],
      },
      {
        element: "Harmony",
        letter: "H",
        features: [
          {
            id: "h1",
            text: "Single chord on C — static, drone-based harmony with no movement.",
            effect:
              "Avoids Western functional harmony; reflects Indian classical music's drone-based approach.",
          },
          {
            id: "h2",
            text: "Tape loops occasionally create unintended dissonances.",
            effect:
              "Adds unpredictability and edge to the static harmonic framework.",
          },
        ],
      },
      {
        element: "Instrumentation / Sonority",
        letter: "I",
        features: [
          {
            id: "i1",
            text: "Multiple tape loops (recordings of sitar, backwards guitar, sped-up voices, distorted sounds).",
            effect:
              "The studio becomes the instrument — musique concrète in pop.",
          },
          {
            id: "i2",
            text: "Lennon's vocals through a Leslie rotating speaker — creates a swirling, psychedelic effect.",
            effect: "Completely new vocal sound — a pioneering use of effects.",
          },
          {
            id: "i3",
            text: "Standard rock kit (Ringo Starr) playing a very simple, repetitive pattern.",
            effect: "The simplest drumming grounds the chaos of the loops.",
          },
          {
            id: "i4",
            text: "Tambura provides the constant drone underneath.",
            effect:
              "Indian classical influence — fundamental to the sonic identity of the track.",
          },
        ],
      },
    ],
  },

  // ══════════════════════════════════════════════
  // 5. FUSIONS
  // ══════════════════════════════════════════════

  {
    id: "debussy-pagodes",
    title: "Debussy – Estampes No. 1: 'Pagodes'",
    composer: "Claude Debussy",
    category: "Fusions",
    type: "Set Work",
    elements: [
      {
        element: "Context",
        letter: "C",
        features: [
          {
            id: "c1",
            text: "From Estampes (1903); 'Pagodes' (Pagodas) is inspired by Javanese gamelan music Debussy heard at the 1889 Paris World Exposition.",
            effect:
              "French Impressionism meets East Asian music — one of the earliest Western fusions with Asian music.",
          },
          {
            id: "c2",
            text: "Debussy never visited Asia but was fascinated by non-Western music and used it to escape the restrictions of Western harmony.",
            effect:
              "The Exposition opened European ears to radically different musical traditions.",
          },
        ],
      },
      {
        element: "Melody",
        letter: "M",
        features: [
          {
            id: "m1",
            text: "Based entirely on a pentatonic scale (5-note scale — no semitones).",
            effect:
              "Creates an immediately exotic, Asian sound world — avoids the leading note of Western music.",
          },
          {
            id: "m2",
            text: "Short, repeating melodic motifs rather than long developmental melodies.",
            effect:
              "Gamelan-like — melodies are cyclic and hypnotic, not developmental.",
          },
          {
            id: "m3",
            text: "Melody presented in parallel octaves.",
            effect:
              "Gamelan instruments often play in parallel — authentic fusion touch.",
          },
        ],
      },
      {
        element: "Structure",
        letter: "S",
        features: [
          {
            id: "s1",
            text: "Loose ternary form (ABA): outer sections use the regular pentatonic melody; middle section introduces a new motif.",
            effect: "Formal structure is Western; sound world is Eastern.",
          },
        ],
      },
      {
        element: "Rhythm & Metre",
        letter: "R",
        features: [
          {
            id: "r1",
            text: "Layered ostinato patterns in different registers — each layer has its own rhythmic pattern.",
            effect:
              "Imitates the interlocking rhythmic layers of Javanese gamelan.",
          },
          {
            id: "r2",
            text: "No strong single rhythmic pulse — the rhythms float and interlock.",
            effect:
              "Creates a meditation-like, timeless quality — unlike Western metric regularity.",
          },
        ],
      },
      {
        element: "Tempo",
        letter: "T1",
        features: [
          {
            id: "t1",
            text: "Modéré (moderate); markings include: doucement et sans rigueur (sweetly and without rigour).",
            effect:
              "Unhurried, timeless quality — no sense of urgency or Western forward drive.",
          },
        ],
      },
      {
        element: "Tonality",
        letter: "T2",
        features: [
          {
            id: "t2a",
            text: "Pentatonic throughout — no clear major or minor tonality.",
            effect:
              "No leading note = no Western tension/resolution; creates a floating, Eastern quality.",
          },
        ],
      },
      {
        element: "Texture",
        letter: "T3",
        features: [
          {
            id: "tx1",
            text: "Three distinct layers: low 'gong' notes in the bass, inner rhythmic ostinato patterns, melodic motifs on top.",
            effect:
              "Imitates gamelan texture: low gong (bass), metallophone patterns (middle), melodic layer (top).",
          },
          {
            id: "tx2",
            text: "Parallel chords (planing) — chords move together without resolving.",
            effect:
              "Impressionist harmonic language — borrowed from Debussy's own style.",
          },
        ],
      },
      {
        element: "Dynamics",
        letter: "D",
        features: [
          {
            id: "d1",
            text: "Mostly pp and p throughout — delicate and restrained.",
            effect:
              "Creates a quiet, meditative atmosphere — like distant temple bells.",
          },
          {
            id: "d2",
            text: "Occasional mf climaxes.",
            effect: "Moments of warmth within the prevailing quietness.",
          },
        ],
      },
      {
        element: "Harmony",
        letter: "H",
        features: [
          {
            id: "h1",
            text: "Pentatonic harmonies — chords built only from pentatonic pitches.",
            effect:
              "No semitone dissonances; all chords are consonant and open.",
          },
          {
            id: "h2",
            text: "Parallel chords (planing) — adjacent chords share the same shape and move in parallel.",
            effect:
              "Avoids functional Western harmony; creates a static, shimmering quality.",
          },
          {
            id: "h3",
            text: "Added note chords (6ths, 9ths) used.",
            effect:
              "Impressionist harmonic colour — extra richness without classical dissonance.",
          },
        ],
      },
      {
        element: "Instrumentation / Sonority",
        letter: "I",
        features: [
          {
            id: "i1",
            text: "Solo piano — but Debussy exploits the full range and sustaining pedal to create gamelan-like resonance.",
            effect: "The piano imitates a whole gamelan ensemble.",
          },
          {
            id: "i2",
            text: "Sustain pedal blurs harmonies together.",
            effect:
              "Impressionist blurring — chords melt into each other like colours.",
          },
          {
            id: "i3",
            text: "Low bass notes imitating gong strikes.",
            effect:
              "Authentic gamelan reference — the gong is fundamental to gamelan texture.",
          },
        ],
      },
    ],
  },

  {
    id: "debussy-soiree-grenade",
    title: "Debussy – Estampes No. 2: 'La Soirée dans Grenade'",
    composer: "Claude Debussy",
    category: "Fusions",
    type: "Set Work",
    elements: [
      {
        element: "Context",
        letter: "C",
        features: [
          {
            id: "c1",
            text: "'The Evening in Granada' — inspired by Spanish Andalusian culture and flamenco music.",
            effect:
              "Debussy never visited Spain — the piece is an impressionist evocation, not a documentary.",
          },
          {
            id: "c2",
            text: "Manuel de Falla (a Spanish composer) praised it as the most perfect musical evocation of Spain ever written by a non-Spaniard.",
            effect:
              "Shows how Debussy absorbed the style deeply, even without visiting.",
          },
        ],
      },
      {
        element: "Melody",
        letter: "M",
        features: [
          {
            id: "m1",
            text: "Melodic lines use augmented 2nd intervals and Phrygian mode inflections (characteristic of Flamenco).",
            effect:
              "Authentic Andalusian flavour — the augmented 2nd is synonymous with Spanish/Arabic music.",
          },
          {
            id: "m2",
            text: "Guitar-like ornamentation: rapid turns, grace notes, strummed effects.",
            effect:
              "Debussy imitates the sound of the Spanish guitar on the piano.",
          },
          {
            id: "m3",
            text: "A brief, haunting theme in the middle section — lyrical and song-like.",
            effect: "Represents a voice singing into the Granada night.",
          },
        ],
      },
      {
        element: "Structure",
        letter: "S",
        features: [
          {
            id: "s1",
            text: "Ternary (ABA') form — opening habanera, contrasting middle section, modified return.",
            effect: "Traditional form used for an impressionist purpose.",
          },
        ],
      },
      {
        element: "Rhythm & Metre",
        letter: "R",
        features: [
          {
            id: "r1",
            text: "Habanera rhythm underpins the entire piece: long-short-short (dotted note + two shorter notes).",
            effect:
              "Immediately evokes Spanish/Cuban dance — the habanera is synonymous with Spanish music.",
          },
          {
            id: "r2",
            text: "Habanera pattern maintained throughout most of the piece as an ostinato.",
            effect:
              "Creates a hypnotic, repetitive quality — the persistent rhythm of a dance.",
          },
        ],
      },
      {
        element: "Tempo",
        letter: "T1",
        features: [
          {
            id: "t1",
            text: "Mouvement de Habanera (in the tempo of a habanera); avec de lentes ondulations (with slow undulations).",
            effect:
              "Slow, swaying quality — the languid ease of an evening in Andalusia.",
          },
        ],
      },
      {
        element: "Tonality",
        letter: "T2",
        features: [
          {
            id: "t2a",
            text: "Phrygian mode and Spanish/Andalusian scale — featuring flattened 2nd degree.",
            effect:
              "The Phrygian mode is fundamental to flamenco music — the 'Spanish' sound.",
          },
          {
            id: "t2b",
            text: "Ambiguous tonality — does not confirm a clear major or minor key.",
            effect:
              "Impressionist avoidance of functional harmony — music floats.",
          },
        ],
      },
      {
        element: "Texture",
        letter: "T3",
        features: [
          {
            id: "tx1",
            text: "Three-layer texture: bass (habanera rhythm), inner harmonic layer, melodic line on top.",
            effect: "Like a guitar: bass notes, strummed chords, and melody.",
          },
          {
            id: "tx2",
            text: "Sudden silences and thin textures.",
            effect: "Creates mystery and space — the silence of a warm night.",
          },
        ],
      },
      {
        element: "Dynamics",
        letter: "D",
        features: [
          {
            id: "d1",
            text: "Starts pp; gradually builds; returns to pp at end.",
            effect:
              "Creates the impression of a musician passing in the distance — music fades in and out like a memory.",
          },
        ],
      },
      {
        element: "Harmony",
        letter: "H",
        features: [
          {
            id: "h1",
            text: "Chromatic chords and Spanish augmented 6th chords.",
            effect: "Adds Spanish colour and harmonic richness.",
          },
          {
            id: "h2",
            text: "Unresolved dissonances — chords left hanging in the air.",
            effect:
              "Impressionist ambiguity — things are felt rather than stated.",
          },
          {
            id: "h3",
            text: "Parallel chord movement (planing) at points.",
            effect:
              "Impressionist harmonic technique — movement without functional resolution.",
          },
        ],
      },
      {
        element: "Instrumentation / Sonority",
        letter: "I",
        features: [
          {
            id: "i1",
            text: "Solo piano imitates the Spanish guitar: bass notes (thumb), strummed chord patterns (inner voices), melody (top).",
            effect:
              "The piano becomes a guitar — a remarkable feat of tone painting.",
          },
          {
            id: "i2",
            text: "Uses the sustain pedal to blur textures.",
            effect:
              "Creates impressionist haze — the warm, soft air of a Spanish evening.",
          },
        ],
      },
    ],
  },

  {
    id: "shankar-burn",
    title: "Anoushka Shankar – 'Burn'",
    composer: "Anoushka Shankar",
    category: "Fusions",
    type: "Set Work",
    elements: [
      {
        element: "Context",
        letter: "C",
        features: [
          {
            id: "c1",
            text: "Anoushka Shankar (born 1981): daughter of Ravi Shankar; one of the world's leading sitar players and composers. 'Breathing Under Water' (2007).",
            effect:
              "Bridges the worlds of Indian classical music and Western contemporary music.",
          },
          {
            id: "c2",
            text: "Fusion of Hindustani classical sitar music with Western studio production, flamenco and ambient electronics.",
            effect:
              "Each track on the album fuses a different world music tradition with Indian classical music.",
          },
          {
            id: "c3",
            text: "Uses the Hindustani raga system: specific pitches and melodic rules governing ascent and descent.",
            effect:
              "Each raga has an emotional character (rasa) and is associated with a time of day or season.",
          },
        ],
      },
      {
        element: "Melody",
        letter: "M",
        features: [
          {
            id: "m1",
            text: "Based on a raga — specific pitches with different notes used ascending vs. descending.",
            effect: "Each raga creates a particular emotional mood (rasa).",
          },
          {
            id: "m2",
            text: "Alap (free-tempo improvisation) develops the raga slowly and meditatively.",
            effect:
              "Traditional Indian classical opening — explores the raga's character.",
          },
          {
            id: "m3",
            text: "Ornaments: meend (glides between notes), gamak (fast oscillations), kan (grace notes).",
            effect:
              "Essential to Indian classical style — each ornament has a specific name and character.",
          },
          {
            id: "m4",
            text: "Melody uses microtones (pitches between Western semitones).",
            effect:
              "Creates the characteristic 'swooping', expressive quality of Indian classical music.",
          },
        ],
      },
      {
        element: "Structure",
        letter: "S",
        features: [
          {
            id: "s1",
            text: "Alap (free, unmetered intro) → Jor (rhythmic intro without tabla) → Gat (main section with tabla in tala) → Jhala (climactic fast section).",
            effect:
              "Traditional Hindustani classical structure with Western fusion elements added.",
          },
        ],
      },
      {
        element: "Rhythm & Metre",
        letter: "R",
        features: [
          {
            id: "r1",
            text: "Free rhythm (no pulse) in the Alap section.",
            effect:
              "Meditative, timeless quality — music exists outside measured time.",
          },
          {
            id: "r2",
            text: "Tala cycle (rhythmic framework) provided by tabla in the Gat sections; Sam = the first beat where all parts align.",
            effect:
              "The tala provides the rhythmic structure; landing on Sam is a mark of skill.",
          },
          {
            id: "r3",
            text: "Teentaal (16-beat cycle) used — one of the most common north Indian talas.",
            effect: "Standard framework for Hindustani classical music.",
          },
        ],
      },
      {
        element: "Tempo",
        letter: "T1",
        features: [
          {
            id: "t1",
            text: "Free tempo in Alap; slow (Vilambit) then gradually accelerating to fast (Drut) in Gat sections.",
            effect:
              "Traditional Indian classical progression from slow meditation to fast climax.",
          },
        ],
      },
      {
        element: "Tonality",
        letter: "T2",
        features: [
          {
            id: "t2a",
            text: "Based on a specific raga (not a Western key) — the raga defines which notes are used and how.",
            effect:
              "Completely different tonal system from Western major/minor.",
          },
          {
            id: "t2b",
            text: "Tanpura drone on the tonic throughout.",
            effect:
              "Defines the tonal centre; all improvisation returns to the drone.",
          },
        ],
      },
      {
        element: "Texture",
        letter: "T3",
        features: [
          {
            id: "tx1",
            text: "Sitar (melody) + tabla (rhythm) + tanpura (drone) — traditional trio.",
            effect: "Classic Hindustani chamber music texture.",
          },
          {
            id: "tx2",
            text: "Western instruments (bass, synth pads) added as additional layers.",
            effect:
              "Fusion element — adds Western studio production while retaining the Indian classical core.",
          },
        ],
      },
      {
        element: "Dynamics",
        letter: "D",
        features: [
          {
            id: "d1",
            text: "Builds from quiet, meditative alap to an intense, climactic jhala.",
            effect:
              "Follows the traditional Indian classical dynamic arch — from stillness to exhilaration.",
          },
        ],
      },
      {
        element: "Instrumentation / Sonority",
        letter: "I",
        features: [
          {
            id: "i1",
            text: "Sitar (main melodic instrument) — 21 strings including sympathetic strings that resonate freely.",
            effect:
              "The sympathetic strings create the characteristic resonant halo around each note.",
          },
          {
            id: "i2",
            text: "Tabla (percussion pair) — provides the tala rhythmic framework.",
            effect:
              "Tabla has an extraordinary range of tones and is central to Hindustani music.",
          },
          {
            id: "i3",
            text: "Tanpura provides a continuous drone.",
            effect:
              "Fundamental to Indian classical music — grounds all improvisation tonally.",
          },
          {
            id: "i4",
            text: "Flamenco guitar added as a Western fusion element.",
            effect:
              "Connects two different world music traditions — Indian and Spanish.",
          },
        ],
      },
    ],
  },

  {
    id: "shankar-breathing-under-water",
    title: "Anoushka Shankar – 'Breathing Under Water'",
    composer: "Anoushka Shankar",
    category: "Fusions",
    type: "Set Work",
    elements: [
      {
        element: "Context",
        letter: "C",
        features: [
          {
            id: "c1",
            text: "Title track of the album 'Breathing Under Water' (2007). Fuses Indian sitar with ambient electronica and Western studio production.",
            effect:
              "The title refers to the difficulty of inhabiting two worlds — Indian classical tradition and the modern West.",
          },
          {
            id: "c2",
            text: "Shankar collaborates with Western producers to create cross-cultural fusions that retain the Indian classical core.",
            effect:
              "The album explores many different cultural fusions — each track is a different collaboration.",
          },
        ],
      },
      {
        element: "Melody",
        letter: "M",
        features: [
          {
            id: "m1",
            text: "Sitar melody based on a raga — fluid, ornamented, improvisatory.",
            effect:
              "Indian classical melodic language dominates despite the Western production.",
          },
          {
            id: "m2",
            text: "Vocal melody (where present) uses Indian ornaments — gamak, meend.",
            effect: "Vocal style is classical Hindustani, not Western pop.",
          },
          {
            id: "m3",
            text: "Floating, lyrical melodic lines without clear phrase endings.",
            effect:
              "Creates an ambient, meditative quality — the melody breathes.",
          },
        ],
      },
      {
        element: "Structure",
        letter: "S",
        features: [
          {
            id: "s1",
            text: "Less strictly structured than a classical raga performance — more ambient, flowing form influenced by Western album production.",
            effect:
              "Fusion — structure is between Indian classical and Western pop/ambient.",
          },
        ],
      },
      {
        element: "Rhythm & Metre",
        letter: "R",
        features: [
          {
            id: "r1",
            text: "Tabla provides rhythmic tala framework in the faster sections.",
            effect: "Maintains Indian classical rhythmic tradition.",
          },
          {
            id: "r2",
            text: "Electronic rhythm elements (ambient beats) added.",
            effect:
              "Western studio production blended with Indian classical rhythm.",
          },
        ],
      },
      {
        element: "Tonality",
        letter: "T2",
        features: [
          {
            id: "t2a",
            text: "Raga-based — pentatonic or heptatonic scale with specific ascending/descending rules.",
            effect: "Indian tonal system distinct from Western major/minor.",
          },
          {
            id: "t2b",
            text: "Drone on the tonic throughout.",
            effect:
              "Indian classical fundamental — all melody relates back to the drone.",
          },
        ],
      },
      {
        element: "Instrumentation / Sonority",
        letter: "I",
        features: [
          {
            id: "i1",
            text: "Sitar + tabla + tanpura (Indian classical core) + Western ambient synthesizers and production.",
            effect:
              "Core Indian classical instruments surrounded by a Western electronic soundscape.",
          },
          {
            id: "i2",
            text: "Ambient textures created by electronic processing of acoustic sounds.",
            effect:
              "Dissolves the boundary between acoustic and electronic sound.",
          },
        ],
      },
    ],
  },

  {
    id: "shankar-easy",
    title: "Anoushka Shankar – 'Easy'",
    composer: "Anoushka Shankar",
    category: "Fusions",
    type: "Set Work",
    elements: [
      {
        element: "Context",
        letter: "C",
        features: [
          {
            id: "c1",
            text: "From 'Breathing Under Water' (2007); more pop-influenced than the other tracks — features Western singer Norah Jones.",
            effect:
              "The collaboration makes Indian classical sounds accessible to a Western pop audience.",
          },
          {
            id: "c2",
            text: "A more commercial, accessible track — shows how Indian classical music can reach mainstream audiences through fusion.",
            effect:
              "Fusion can serve as a gateway for listeners unfamiliar with Indian classical music.",
          },
        ],
      },
      {
        element: "Melody",
        letter: "M",
        features: [
          {
            id: "m1",
            text: "Vocal melody (Norah Jones) is Western pop in style — accessible, melodic, with clear phrase structure.",
            effect:
              "Makes the track immediately accessible to Western listeners.",
          },
          {
            id: "m2",
            text: "Sitar provides counter-melodies in Indian classical style.",
            effect:
              "The fusion creates dialogue between two melodic traditions.",
          },
        ],
      },
      {
        element: "Structure",
        letter: "S",
        features: [
          {
            id: "s1",
            text: "Western pop song structure (verse–chorus) — unusual for Shankar.",
            effect:
              "Shows the adaptation of Indian classical music to Western commercial formats.",
          },
        ],
      },
      {
        element: "Rhythm & Metre",
        letter: "R",
        features: [
          {
            id: "r1",
            text: "Western pop groove with tabla flavour.",
            effect:
              "The rhythmic fusion makes the track feel both Indian and Western.",
          },
        ],
      },
      {
        element: "Tonality",
        letter: "T2",
        features: [
          {
            id: "t2a",
            text: "Raga-influenced but with more Western tonal clarity than the other tracks.",
            effect: "Makes the harmony accessible to Western ears.",
          },
        ],
      },
      {
        element: "Instrumentation / Sonority",
        letter: "I",
        features: [
          {
            id: "i1",
            text: "Voice (Norah Jones) + sitar + Western rhythm section.",
            effect:
              "Accessible pop instrumentation with Indian classical sitar as the distinctive element.",
          },
          {
            id: "i2",
            text: "Sitar's resonant, shimmering tone contrasts with Jones's warm, bluesy voice.",
            effect: "Timbral contrast highlights the cultural fusion.",
          },
        ],
      },
    ],
  },

  // ══════════════════════════════════════════════
  // 6. NEW DIRECTIONS
  // ══════════════════════════════════════════════

  {
    id: "stravinsky-rite-introduction",
    title: "Stravinsky – Rite of Spring: 'Introduction'",
    composer: "Igor Stravinsky",
    category: "New Directions",
    type: "Set Work",
    elements: [
      {
        element: "Context",
        letter: "C",
        features: [
          {
            id: "c1",
            text: "Ballet (1913) for the Ballets Russes (Diaghilev); caused a near-riot at its premiere in Paris.",
            effect:
              "One of the most celebrated 'scandals' in music history — the work was too radical for the 1913 audience.",
          },
          {
            id: "c2",
            text: "Programme: pagan Russian spring rituals — the 'Introduction' depicts the awakening of the earth from winter.",
            effect:
              "Neo-primitivism — deliberately raw and 'primitive' rather than sophisticated and Romantic.",
          },
          {
            id: "c3",
            text: "Uses Lithuanian folk melodies as source material.",
            effect:
              "Stravinsky connects to an ancient, pre-Christian folk tradition.",
          },
        ],
      },
      {
        element: "Melody",
        letter: "M",
        features: [
          {
            id: "m1",
            text: "Opening: bassoon solo in an extremely high register (almost the highest note on the instrument).",
            effect:
              "Eerie, ancient, strained quality — completely unexpected sound from the bassoon.",
          },
          {
            id: "m2",
            text: "The opening melody is a direct quotation of a Lithuanian folk song.",
            effect: "Connects to ancient, pre-civilisation human music.",
          },
          {
            id: "m3",
            text: "Short, cell-like melodic motifs rather than long developed melodies.",
            effect:
              "Primitive, ritualistic quality — melody fragments are building blocks, not lyrical lines.",
          },
          {
            id: "m4",
            text: "Melodies often repeated obsessively with slight variations.",
            effect: "Trance-like, ritualistic character.",
          },
        ],
      },
      {
        element: "Structure",
        letter: "S",
        features: [
          {
            id: "s1",
            text: "A slow awakening: instruments gradually add to the solo bassoon, creating a cumulative texture.",
            effect:
              "Represents the earth warming and creatures emerging from winter.",
          },
          {
            id: "s2",
            text: "No clear formal structure — through-composed, continuously evolving.",
            effect: "Rejects Classical formal structures.",
          },
        ],
      },
      {
        element: "Rhythm & Metre",
        letter: "R",
        features: [
          {
            id: "r1",
            text: "Irregular, free-flowing rhythms in the opening — the bassoon melody has no regular pulse.",
            effect:
              "Ancient, improvisatory quality — music before the age of the metronome.",
          },
          {
            id: "r2",
            text: "Gradual addition of regular pulsing rhythms as more instruments enter.",
            effect:
              "Represents the awakening of life — heartbeat emerging from silence.",
          },
        ],
      },
      {
        element: "Tempo",
        letter: "T1",
        features: [
          {
            id: "t1",
            text: "Slow throughout — Lento.",
            effect: "The gradual awakening of the earth from winter sleep.",
          },
        ],
      },
      {
        element: "Tonality",
        letter: "T2",
        features: [
          {
            id: "t2a",
            text: "Modal — based on folk-music modes rather than major/minor.",
            effect:
              "Ancient, pre-tonal quality — music before Western functional harmony.",
          },
          {
            id: "t2b",
            text: "Tonality is ambiguous and unstable throughout.",
            effect:
              "Reflects the uncertainty and chaos of the awakening earth.",
          },
        ],
      },
      {
        element: "Texture",
        letter: "T3",
        features: [
          {
            id: "tx1",
            text: "Begins monophonically: solo bassoon alone.",
            effect: "Complete emptiness — the void of winter.",
          },
          {
            id: "tx2",
            text: "Instruments gradually layer in, creating increasingly complex polyphonic texture.",
            effect: "Mimics the process of awakening — layer by layer.",
          },
          {
            id: "tx3",
            text: "Overlapping ostinato figures in different instruments create a complex, dense texture.",
            effect:
              "Represents the emergence of many creatures simultaneously.",
          },
        ],
      },
      {
        element: "Dynamics",
        letter: "D",
        features: [
          {
            id: "d1",
            text: "Begins pp (solo bassoon) and gradually builds as more instruments enter.",
            effect:
              "The dynamics mirror the awakening process — growing from nothing.",
          },
        ],
      },
      {
        element: "Harmony",
        letter: "H",
        features: [
          {
            id: "h1",
            text: "Chords are built by layering modal scale patterns — not functional progressions.",
            effect: "No tension/resolution; harmony is static, drone-like.",
          },
          {
            id: "h2",
            text: "Dissonant clusters as more instruments pile in.",
            effect: "Chaotic, primordial energy.",
          },
        ],
      },
      {
        element: "Instrumentation / Sonority",
        letter: "I",
        features: [
          {
            id: "i1",
            text: "Bassoon in extreme high register opens alone — revolutionary.",
            effect:
              "Completely unexpected — no one had used the bassoon this high before; it sounds strained, ancient, strange.",
          },
          {
            id: "i2",
            text: "Woodwind and horn solos gradually join — each instrument sounds exposed and vulnerable.",
            effect: "Each instrument emerges like a creature from hibernation.",
          },
          {
            id: "i3",
            text: "Clarinets in chalumeau register (very low, dark, hollow).",
            effect: "Ancient, mysterious, primordial quality.",
          },
        ],
      },
    ],
  },

  {
    id: "stravinsky-rite-augurs",
    title: "Stravinsky – Rite of Spring: 'The Augurs of Spring'",
    composer: "Igor Stravinsky",
    category: "New Directions",
    type: "Set Work",
    elements: [
      {
        element: "Context",
        letter: "C",
        features: [
          {
            id: "c1",
            text: "The second section of Part I: 'The Kiss of the Earth'. The augurs (wise men) look for omens in the awakening spring.",
            effect: "Depicts pagan ritual divination.",
          },
          {
            id: "c2",
            text: "The famous 'Augurs chord' caused outrage at the 1913 premiere — audiences booed and jeered.",
            effect:
              "The aggressive, relentless off-beat chords were unlike anything heard before in concert music.",
          },
        ],
      },
      {
        element: "Melody",
        letter: "M",
        features: [
          {
            id: "m1",
            text: "Bassoon and other instruments play folk-like melodic fragments over the hammered chord pattern.",
            effect:
              "Folk melody against aggressive harmony — the old world against the new sound.",
          },
          {
            id: "m2",
            text: "Melodic fragments are short and cell-like — not developed in traditional ways.",
            effect: "Primitive, ritualistic repetition.",
          },
        ],
      },
      {
        element: "Structure",
        letter: "S",
        features: [
          {
            id: "s1",
            text: "Blocks of contrasting material — the hammered chord pattern alternates with folk-melody sections.",
            effect:
              "Block construction rather than developmental structure — highly influential on later 20th-century music.",
          },
        ],
      },
      {
        element: "Rhythm & Metre",
        letter: "R",
        features: [
          {
            id: "r1",
            text: "The 'Augurs chord' is repeated with accents on irregular, unexpected beats — NOT on the downbeat.",
            effect:
              "REVOLUTIONARY — listeners in 1913 had never experienced accents so systematically displaced.",
          },
          {
            id: "r2",
            text: "Constant quaver pulse in the strings; accents fall on different quavers each bar.",
            effect: "Creates a frantic, violent, unpredictable energy.",
          },
          {
            id: "r3",
            text: "Polyrhythm: multiple simultaneous rhythmic patterns.",
            effect:
              "Complexity far beyond anything in Western music up to that point.",
          },
        ],
      },
      {
        element: "Tempo",
        letter: "T1",
        features: [
          {
            id: "t1",
            text: "Tempo giusto (strict time) — fast and relentless.",
            effect:
              "Machine-like precision amplifies the aggression of the rhythm.",
          },
        ],
      },
      {
        element: "Tonality",
        letter: "T2",
        features: [
          {
            id: "t2a",
            text: "'Petrushka chord': two triads a tritone apart (e.g. C major + F# major) played simultaneously = polychord.",
            effect:
              "Viciously dissonant — two keys clashing creates maximum harmonic tension.",
          },
          {
            id: "t2b",
            text: "Polytonal throughout — two or more keys simultaneously.",
            effect: "Destroys traditional tonal clarity — radical for 1913.",
          },
        ],
      },
      {
        element: "Texture",
        letter: "T3",
        features: [
          {
            id: "tx1",
            text: "Strings hold the hammered chord pattern; woodwind/brass add melodic fragments above.",
            effect: "Rhythmic ostinato foundation with melodic layer on top.",
          },
          {
            id: "tx2",
            text: "Full orchestra at climactic moments — massive, dense texture.",
            effect:
              "Overwhelming sonic assault — the full force of a huge Romantic orchestra deployed brutally.",
          },
        ],
      },
      {
        element: "Dynamics",
        letter: "D",
        features: [
          {
            id: "d1",
            text: "Sudden ff sforzando accents on the unexpected beats.",
            effect: "Shock accents — the aural equivalent of a punch.",
          },
          {
            id: "d2",
            text: "Extreme dynamics: from pp to fff.",
            effect: "No subtlety or gradation — brutal contrasts.",
          },
        ],
      },
      {
        element: "Harmony",
        letter: "H",
        features: [
          {
            id: "h1",
            text: "The 'Augurs chord': Eb7 in strings with Fb major pizzicato below — a brutally dissonant polychord.",
            effect:
              "The chord was so harsh that some audience members left in 1913.",
          },
          {
            id: "h2",
            text: "Repeated hammer-blow harmonic ostinato — the same chord pounded repeatedly.",
            effect: "Rhythmic use of harmony — harmony becomes percussion.",
          },
        ],
      },
      {
        element: "Instrumentation / Sonority",
        letter: "I",
        features: [
          {
            id: "i1",
            text: "Full Romantic orchestra used with raw brutality — brass and strings hammering.",
            effect:
              "The large orchestra is used as a percussion ensemble for maximum impact.",
          },
          {
            id: "i2",
            text: "Strings play the Augurs chord aggressively — not with the usual string delicacy.",
            effect:
              "Stravinsky demands a non-traditional approach to orchestral playing.",
          },
          {
            id: "i3",
            text: "Eight horns used to add power and weight.",
            effect:
              "Unprecedented horn section size — massive, primitive sound.",
          },
        ],
      },
    ],
  },

  {
    id: "stravinsky-rite-abduction",
    title: "Stravinsky – Rite of Spring: 'Ritual of Abduction'",
    composer: "Igor Stravinsky",
    category: "New Directions",
    type: "Set Work",
    elements: [
      {
        element: "Context",
        letter: "C",
        features: [
          {
            id: "c1",
            text: "The abduction of a girl who will be chosen as the sacrificial victim for the spring ritual.",
            effect:
              "Violence and terror depicted through music — Stravinsky's most aggressive writing.",
          },
          {
            id: "c2",
            text: "Extremely fast and violent — one of the most technically demanding passages in the orchestral repertoire.",
            effect:
              "Stravinsky deliberately pushed performers to their absolute limits.",
          },
        ],
      },
      {
        element: "Melody",
        letter: "M",
        features: [
          {
            id: "m1",
            text: "No recognisable melody — music is pure rhythmic and textural violence.",
            effect:
              "Melody has been completely abandoned in favour of rhythm and texture.",
          },
          {
            id: "m2",
            text: "Short screaming brass and woodwind fragments — not melodic but gestural.",
            effect: "Music becomes primal sound — raw, aggressive, incoherent.",
          },
        ],
      },
      {
        element: "Structure",
        letter: "S",
        features: [
          {
            id: "s1",
            text: "Through-composed, continuous forward drive with no repetition or return.",
            effect: "The music reflects the chaotic, violent action on stage.",
          },
        ],
      },
      {
        element: "Rhythm & Metre",
        letter: "R",
        features: [
          {
            id: "r1",
            text: "Constantly changing time signatures — bars of 9/8, 2/8, 8/8, 7/8, 3/8 in rapid succession.",
            effect:
              "Creates violent unpredictability — the listener cannot settle into a comfortable pattern.",
          },
          {
            id: "r2",
            text: "Off-beat accents and syncopation throughout.",
            effect: "Physical violence translated into rhythmic terms.",
          },
          {
            id: "r3",
            text: "Extremely fast tempo — makes the constant metre changes even harder to follow.",
            effect: "Maximum rhythmic complexity and difficulty.",
          },
        ],
      },
      {
        element: "Tempo",
        letter: "T1",
        features: [
          {
            id: "t1",
            text: "Presto (very fast) — one of Stravinsky's fastest tempos.",
            effect:
              "Breathless, frantic — the physical sensation of running and abduction.",
          },
        ],
      },
      {
        element: "Tonality",
        letter: "T2",
        features: [
          {
            id: "t2a",
            text: "Atonal and polytonal — no settled tonal centre.",
            effect:
              "Complete harmonic disorientation mirrors the chaos on stage.",
          },
        ],
      },
      {
        element: "Texture",
        letter: "T3",
        features: [
          {
            id: "tx1",
            text: "Full orchestra — dense, thick, overwhelming texture.",
            effect: "Sonic wall of sound — no escape, no rest.",
          },
          {
            id: "tx2",
            text: "Rapid figuration in all sections simultaneously — no instruments resting.",
            effect: "Maximum energy and density.",
          },
        ],
      },
      {
        element: "Dynamics",
        letter: "D",
        features: [
          {
            id: "d1",
            text: "Predominantly fff throughout.",
            effect:
              "Maximum volume maintained — relentless, physically overwhelming.",
          },
          {
            id: "d2",
            text: "Sudden sforzando accents add extra violence.",
            effect: "Shocks within an already shocking context.",
          },
        ],
      },
      {
        element: "Harmony",
        letter: "H",
        features: [
          {
            id: "h1",
            text: "Dense chromatic clusters and dissonant chords.",
            effect:
              "Harmonic language reflects the violence — no consonance, no rest.",
          },
          {
            id: "h2",
            text: "Rapid harmonic changes — chords change every beat or faster.",
            effect:
              "No time for any chord to settle — constant harmonic violence.",
          },
        ],
      },
      {
        element: "Instrumentation / Sonority",
        letter: "I",
        features: [
          {
            id: "i1",
            text: "Full Romantic orchestra deployed at maximum force.",
            effect: "The vast forces create an overwhelming, brutal sound.",
          },
          {
            id: "i2",
            text: "Brass: 4 trumpets, 8 horns, 3 trombones — all playing at full power.",
            effect:
              "Brass dominate — creating a wall of aggressive, aggressive noise.",
          },
          {
            id: "i3",
            text: "Percussion driving the rhythm — bass drum, timpani, side drum.",
            effect:
              "Percussion becomes the motor that drives the relentless forward motion.",
          },
        ],
      },
    ],
  },

  {
    id: "saariaho-petals",
    title: "Saariaho – 'Petals' for Violoncello and Live Electronics",
    composer: "Kaija Saariaho",
    category: "New Directions",
    type: "Set Work",
    elements: [
      {
        element: "Context",
        letter: "C",
        features: [
          {
            id: "c1",
            text: "Finnish composer Kaija Saariaho (1952–2023); composed 1988 at IRCAM (Paris) — the world's leading centre for computer/electronic music research.",
            effect:
              "IRCAM was founded by Pierre Boulez to research new musical technologies.",
          },
          {
            id: "c2",
            text: "Spectral music: harmony and texture derived from scientific analysis of the overtone (harmonic) series of sounds.",
            effect:
              "Spectralism uses physics/acoustics as compositional material — a radical new approach.",
          },
          {
            id: "c3",
            text: "Live electronics process the cello sound in real time during performance: reverb, delay, granular synthesis, live sampling.",
            effect:
              "The electronics are not pre-recorded — they respond to the cellist's playing live.",
          },
        ],
      },
      {
        element: "Melody",
        letter: "M",
        features: [
          {
            id: "m1",
            text: "No traditional melody — pitch exists on a continuum from pure tone to noise.",
            effect: "Challenges the very definition of melody and pitch.",
          },
          {
            id: "m2",
            text: "Fluid glissandos and microtonal inflections — pitches slide continuously between notes.",
            effect:
              "Spectral approach — in nature, pitches are not fixed but continuously variable.",
          },
          {
            id: "m3",
            text: "Brief melodic gestures that are immediately transformed by the electronics.",
            effect:
              "The live processing means no sound stays as it was — everything evolves.",
          },
        ],
      },
      {
        element: "Structure",
        letter: "S",
        features: [
          {
            id: "s1",
            text: "No traditional formal structure — organised in sections of growing intensity then release.",
            effect:
              "Structure based on tension and release of energy rather than theme and development.",
          },
          {
            id: "s2",
            text: "Title 'Petals' suggests an organic, natural unfolding rather than architectural structure.",
            effect: "Nature as a structural model — growth and decay.",
          },
        ],
      },
      {
        element: "Rhythm & Metre",
        letter: "R",
        features: [
          {
            id: "r1",
            text: "Largely free rhythm — no regular pulse or metre.",
            effect:
              "Creates a floating, timeless quality — music outside measured time.",
          },
          {
            id: "r2",
            text: "Time is organised in sections of increasing or decreasing intensity.",
            effect:
              "Gestural, breath-like rhythm — follows the natural rhythm of music-making.",
          },
        ],
      },
      {
        element: "Tempo",
        letter: "T1",
        features: [
          {
            id: "t1",
            text: "No fixed tempo — the performer controls the pace through gesture.",
            effect:
              "Gives the cellist expressive freedom; tempo serves the sound rather than controlling it.",
          },
        ],
      },
      {
        element: "Tonality",
        letter: "T2",
        features: [
          {
            id: "t2a",
            text: "Atonal — no tonal centre; sound exists on a continuum from pure tone to noise.",
            effect:
              "Spectral approach: harmony derived from acoustic physics, not Western functional harmony.",
          },
          {
            id: "t2b",
            text: "Microtones used throughout — pitches between standard Western semitones.",
            effect:
              "Spectral harmonics exist at pitches not available on fixed-pitch instruments.",
          },
        ],
      },
      {
        element: "Texture",
        letter: "T3",
        features: [
          {
            id: "tx1",
            text: "Solo cello + live electronics — the electronics create multiple layers from a single instrument.",
            effect:
              "A solo player creates an entire, complex, multi-layered texture.",
          },
          {
            id: "tx2",
            text: "Texture shifts from sparse single lines to dense electronic clouds.",
            effect:
              "Dramatic textural contrasts — from emptiness to overwhelming density.",
          },
          {
            id: "tx3",
            text: "The electronics layer delayed versions of the cello on top of itself.",
            effect:
              "Creates a canon with the cellist playing against their own recent past.",
          },
        ],
      },
      {
        element: "Dynamics",
        letter: "D",
        features: [
          {
            id: "d1",
            text: "Wide dynamic range — from barely audible ppp to overwhelming fff.",
            effect: "Electronics can amplify quiet sounds to dramatic levels.",
          },
          {
            id: "d2",
            text: "The electronics can sustain and fade notes beyond what the cello bow can achieve.",
            effect: "Electronics extend the cello's natural dynamic decay.",
          },
        ],
      },
      {
        element: "Harmony",
        letter: "H",
        features: [
          {
            id: "h1",
            text: "Spectral harmony: intervals derived from the overtone series (harmonics 1, 2, 3, 4... of a fundamental pitch).",
            effect:
              "Harmonics from the physics of sound become the building blocks of harmony.",
          },
          {
            id: "h2",
            text: "Microtonal intervals (between standard semitones) are central to the harmonic language.",
            effect:
              "Standard equal temperament is abandoned — harmony drawn from nature rather than convention.",
          },
        ],
      },
      {
        element: "Instrumentation / Sonority",
        letter: "I",
        features: [
          {
            id: "i1",
            text: "Solo cello with live electronics (processed in real time during performance).",
            effect:
              "A unique, irreproducible performance event — the electronics respond to the specific performance.",
          },
          {
            id: "i2",
            text: "Extended cello techniques: col legno (bow wood), sul ponticello (near bridge = harsh), harmonics, bow pressure variations.",
            effect:
              "Creates a spectrum from pure tone to complete noise — the core of Saariaho's sound world.",
          },
          {
            id: "i3",
            text: "Electronics include reverb, delay, granular synthesis and live sampling.",
            effect:
              "Each technique transforms the cello in a different way — creating a vast palette of timbres.",
          },
          {
            id: "i4",
            text: "The result blurs the boundary between acoustic and electronic sound.",
            effect:
              "You cannot always tell whether you are hearing the cello or the electronics — a new hybrid sound.",
          },
        ],
      },
    ],
  },
];

export const flashcardData: Deck[] = [..._setWorks, ...widerListeningData];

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
