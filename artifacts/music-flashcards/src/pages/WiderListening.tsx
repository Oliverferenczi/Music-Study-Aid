import { Link } from "wouter";
import { Headphones, ChevronRight } from "lucide-react";

const WIDER_LISTENING = [
  {
    category: "Vocal Music",
    items: [
      { composer: "Handel", title: "Messiah – 'Hallelujah' chorus", notes: "Compare with Bach's choral writing and use of counterpoint" },
      { composer: "Purcell", title: "Dido and Aeneas – 'Dido's Lament'", notes: "Ground bass technique vs Bach's cantus firmus" },
    ]
  },
  {
    category: "Instrumental Music",
    items: [
      { composer: "Brahms", title: "Piano Trio No. 1 in B major, Op. 8", notes: "Compare textures and form with Clara Schumann's trio" },
      { composer: "Berlioz", title: "Harold in Italy", notes: "Another programme symphony with recurring idée fixe" },
    ]
  },
  {
    category: "Music for Film",
    items: [
      { composer: "John Williams", title: "Schindler's List – Main Theme", notes: "Solo violin; compare with Herrmann's string-only approach" },
      { composer: "Hans Zimmer", title: "Inception – 'Time'", notes: "Modern orchestral/electronic hybrid; compare with Elfman" },
    ]
  },
  {
    category: "Popular Music & Jazz",
    items: [
      { composer: "Miles Davis", title: "Kind of Blue – 'So What'", notes: "Modal jazz; compare with Courtney Pine's modal improvisation" },
      { composer: "Pink Floyd", title: "The Wall – 'Another Brick in the Wall'", notes: "Studio production techniques; compare with Beatles' Revolver" },
    ]
  },
  {
    category: "Fusions",
    items: [
      { composer: "Ravi Shankar", title: "Concerto for Sitar and Orchestra", notes: "Raga system and Indian classical techniques; compare with Anoushka Shankar" },
      { composer: "Debussy", title: "La Mer", notes: "Orchestral impressionism; compare with Estampes" },
    ]
  },
  {
    category: "New Directions",
    items: [
      { composer: "Messiaen", title: "Quartet for the End of Time", notes: "Modal, rhythmically complex; compare with Stravinsky" },
      { composer: "Stockhausen", title: "Gesang der Jünglinge", notes: "Electronic music; compare with Saariaho's live electronics" },
    ]
  },
];

export default function WiderListening() {
  return (
    <div className="space-y-6 max-w-2xl">
      <header>
        <h1 className="text-2xl font-display font-bold">Wider Listening</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Comparison pieces for Question 6. Use these alongside your set works to discuss similarities and differences.
        </p>
      </header>

      <div className="space-y-5">
        {WIDER_LISTENING.map((section) => (
          <div key={section.category} className="card-panel p-5">
            <h2 className="font-semibold text-foreground mb-3">{section.category}</h2>
            <div className="space-y-3">
              {section.items.map((item, i) => (
                <div key={i} className="flex gap-3 py-3 border-b border-border last:border-0">
                  <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center shrink-0 mt-0.5">
                    <Headphones className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-muted-foreground">{item.composer}</p>
                    <p className="font-medium text-sm text-foreground">{item.title}</p>
                    <p className="text-xs text-muted-foreground mt-1 leading-snug">{item.notes}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="card-panel p-5 bg-muted/30">
        <p className="text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">Tip: </span>
          For Question 6, aim to compare specific musical features (melody, rhythm, texture, harmony) — not just name the piece. Use DR T SMITH as your framework.
        </p>
      </div>
    </div>
  );
}
