import { useState } from "react";
import { useEditableData } from "@/hooks/use-editable-data";
import { ELEMENT_COLORS } from "@/data/flashcardData";
import { PenLine, Plus, Trash2, RotateCcw, ChevronDown, ChevronRight, Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface EditingState {
  deckId: string;
  elementLetter: string;
  featureId: string;
  text: string;
  effect: string;
}

export default function Edit() {
  const { getAllDecks, updateFeatureText, addFeature, deleteFeature, resetDeck } = useEditableData();
  const allDecks = getAllDecks().filter((d) => d.type === "Set Work");

  const [openDeck, setOpenDeck] = useState<string | null>(null);
  const [openElement, setOpenElement] = useState<string | null>(null);
  const [editing, setEditing] = useState<EditingState | null>(null);

  const startEdit = (deckId: string, elementLetter: string, featureId: string, text: string, effect?: string) => {
    setEditing({ deckId, elementLetter, featureId, text, effect: effect ?? "" });
  };

  const saveEdit = () => {
    if (!editing) return;
    updateFeatureText(editing.deckId, editing.elementLetter, editing.featureId, editing.text, editing.effect || undefined);
    setEditing(null);
  };

  const cancelEdit = () => setEditing(null);

  return (
    <div className="space-y-6 max-w-3xl">
      <header>
        <h1 className="text-2xl font-display font-bold">Edit Cards</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Customise any feature. Your edits are saved locally and don't affect others.
        </p>
      </header>

      <div className="space-y-2">
        {allDecks.map((deck) => {
          const isOpen = openDeck === deck.id;
          const shortTitle = deck.title.replace(`${deck.composer} – `, "");

          return (
            <div key={deck.id} className="card-panel overflow-hidden">
              {/* Deck header */}
              <button
                onClick={() => { setOpenDeck(isOpen ? null : deck.id); setOpenElement(null); setEditing(null); }}
                className="w-full flex items-center gap-3 p-4 text-left hover:bg-muted/50 transition-colors"
              >
                {isOpen ? <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0" /> : <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" />}
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-muted-foreground">{deck.composer}</p>
                  <p className="font-semibold text-sm text-foreground">{shortTitle}</p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (confirm(`Reset "${shortTitle}" to original data?`)) resetDeck(deck.id);
                  }}
                  className="text-xs text-muted-foreground hover:text-destructive flex items-center gap-1 transition-colors px-2 py-1 rounded hover:bg-red-50"
                >
                  <RotateCcw className="w-3 h-3" /> Reset
                </button>
              </button>

              {/* Elements */}
              {isOpen && (
                <div className="border-t border-border">
                  {deck.elements.map((el) => {
                    const col = ELEMENT_COLORS[el.letter];
                    const elKey = `${deck.id}::${el.letter}`;
                    const isElOpen = openElement === elKey;

                    return (
                      <div key={el.letter} className="border-b border-border last:border-0">
                        <button
                          onClick={() => { setOpenElement(isElOpen ? null : elKey); setEditing(null); }}
                          className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-muted/30 transition-colors"
                        >
                          <span
                            className="w-6 h-6 rounded text-[10px] font-bold flex items-center justify-center shrink-0"
                            style={{ backgroundColor: col?.bg, color: col?.text }}
                          >
                            {el.letter}
                          </span>
                          <span className="text-sm font-medium flex-1">{el.element}</span>
                          <span className="text-xs text-muted-foreground">{el.features.length} features</span>
                          {isElOpen ? <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" /> : <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />}
                        </button>

                        {isElOpen && (
                          <div className="px-4 pb-3 space-y-2" style={{ backgroundColor: col?.bg + "33" }}>
                            {el.features.map((f) => {
                              const isThis = editing?.featureId === f.id && editing?.deckId === deck.id;

                              if (isThis && editing) {
                                return (
                                  <div key={f.id} className="bg-white rounded-lg p-3 border border-primary/30 space-y-2">
                                    <div>
                                      <label className="section-label block mb-1">Feature</label>
                                      <textarea
                                        autoFocus
                                        className="w-full border border-border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
                                        rows={3}
                                        value={editing.text}
                                        onChange={(e) => setEditing({ ...editing, text: e.target.value })}
                                      />
                                    </div>
                                    <div>
                                      <label className="section-label block mb-1">Effect (optional)</label>
                                      <input
                                        className="w-full border border-border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                                        value={editing.effect}
                                        onChange={(e) => setEditing({ ...editing, effect: e.target.value })}
                                        placeholder="Why does this technique matter?"
                                      />
                                    </div>
                                    <div className="flex gap-2">
                                      <button onClick={saveEdit} className="btn-primary text-xs flex items-center gap-1">
                                        <Check className="w-3 h-3" /> Save
                                      </button>
                                      <button onClick={cancelEdit} className="btn-secondary text-xs flex items-center gap-1">
                                        <X className="w-3 h-3" /> Cancel
                                      </button>
                                    </div>
                                  </div>
                                );
                              }

                              return (
                                <div
                                  key={f.id}
                                  className="bg-white rounded-lg p-3 group flex gap-3 items-start border border-transparent hover:border-border transition-colors"
                                >
                                  <div className="flex-1 min-w-0">
                                    <p className="text-sm text-foreground leading-snug">{f.text}</p>
                                    {f.effect && (
                                      <p className="text-xs mt-1 italic" style={{ color: col?.text }}>→ {f.effect}</p>
                                    )}
                                  </div>
                                  <div className="flex gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button
                                      onClick={() => startEdit(deck.id, el.letter, f.id, f.text, f.effect)}
                                      className="p-1.5 rounded hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                                      title="Edit"
                                    >
                                      <PenLine className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                      onClick={() => { if (confirm("Delete this feature?")) deleteFeature(deck.id, el.letter, f.id); }}
                                      className="p-1.5 rounded hover:bg-red-50 text-muted-foreground hover:text-destructive transition-colors"
                                      title="Delete"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </div>
                              );
                            })}

                            <button
                              onClick={() => addFeature(deck.id, el.letter)}
                              className="w-full flex items-center gap-2 px-3 py-2 rounded-lg border border-dashed border-border text-sm text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
                            >
                              <Plus className="w-4 h-4" /> Add feature
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
