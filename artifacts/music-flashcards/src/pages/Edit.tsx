import { useState } from "react";
import { useEditableData } from "@/hooks/use-editable-data";
import { useCustomWL } from "@/hooks/use-custom-wl";
import {
  PenLine, Plus, Trash2, RotateCcw, ChevronDown, ChevronRight,
  Check, X, BookOpen, Headphones, Users,
} from "lucide-react";

type Category = string;

interface EditingState {
  deckId: string;
  elementLetter: string;
  featureId: string;
  text: string;
  effect: string;
  widerListening: string;
}

interface AddState {
  composerName?: string;
  pieceName?: string;
  input: string;
  relatesTo: string;
  period: string;
}

export default function Edit() {
  const { getAllDecks, updateFeatureText, addFeature, deleteFeature, resetDeck } = useEditableData();
  const {
    customComposers,
    customTags,
    deletedComposerKeys,
    renamedComposerMap,
    deletedPieceIds,
    renamedPieceMap,
    addComposer,
    deleteComposer,
    renameComposer,
    addPiece,
    deletePiece,
    renamePiece,
  } = useCustomWL();

  const allDecks = getAllDecks();

  // Derive tag options for the add-piece form
  const PERIOD_ORDER = ["Baroque", "Classical", "Romantic", "20th Century", "Contemporary"];
  const wlDecks = allDecks.filter((d) => d.type === "Wider Listening");
  const swDecks = allDecks.filter((d) => d.type === "Set Work");
  const WL_CAT_ORDER = ["Vocal Music", "Instrumental Music", "Film Music", "Popular Music & Jazz", "Fusions", "New Directions"];
  const SW_CAT_ORDER = ["Vocal Music", "Instrumental Music", "Music for Film", "Popular Music & Jazz", "Fusions", "New Directions"];
  const wlCategorySet = new Set(wlDecks.map((d) => d.category).filter(Boolean));
  const swCategorySet = new Set(swDecks.map((d) => d.category).filter(Boolean));
  const wlCategoryList = [...WL_CAT_ORDER.filter((c) => wlCategorySet.has(c)), ...[...wlCategorySet].filter((c) => !WL_CAT_ORDER.includes(c))];
  const swCategoryList = [...SW_CAT_ORDER.filter((c) => swCategorySet.has(c)), ...[...swCategorySet].filter((c) => !SW_CAT_ORDER.includes(c))];
  const dataRelatesToValues = [...new Set(wlDecks.map((d) => d.relatesTo).filter(Boolean) as string[])].sort();
  const allRelatesToOptions = [...new Set([...dataRelatesToValues, ...(customTags?.relatesTo ?? [])])].sort();
  const customExtraPeriods = (customTags?.period ?? []).filter((p) => !PERIOD_ORDER.includes(p));
  const allPeriodOptions = [...PERIOD_ORDER, ...customExtraPeriods];

  const [section, setSection] = useState<"Set Work" | "Wider Listening" | null>(null);

  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  // Stores the *original* composer name (used to filter pieces). Display name is derived via renamedComposerMap.
  const [selectedComposer, setSelectedComposer] = useState<string | null>(null);
  const [openDeck, setOpenDeck] = useState<string | null>(null);
  const [openElement, setOpenElement] = useState<string | null>(null);
  const [editing, setEditing] = useState<EditingState | null>(null);
  const [addState, setAddState] = useState<AddState | null>(null);
  const [renamingPiece, setRenamingPiece] = useState<{ id: string; value: string } | null>(null);
  const [renamingComposer, setRenamingComposer] = useState<{ originalName: string; value: string } | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<
    | { type: "piece"; id: string; label: string }
    | { type: "composer"; originalName: string; label: string }
    | null
  >(null);

  const CATEGORIES = section === "Wider Listening" ? wlCategoryList : swCategoryList;

  const startEdit = (
    deckId: string,
    elementLetter: string,
    featureId: string,
    text: string,
    effect?: string,
    widerListening?: string
  ) => {
    setEditing({ deckId, elementLetter, featureId, text, effect: effect ?? "", widerListening: widerListening ?? "" });
  };

  const saveEdit = () => {
    if (!editing) return;
    updateFeatureText(
      editing.deckId,
      editing.elementLetter,
      editing.featureId,
      editing.text,
      editing.effect || undefined,
      editing.widerListening || undefined
    );
    setEditing(null);
  };

  const cancelEdit = () => setEditing(null);

  const goBack = () => {
    if (selectedComposer) {
      setSelectedComposer(null);
      setOpenDeck(null);
      setOpenElement(null);
      setEditing(null);
      setAddState(null);
      setRenamingPiece(null);
      setRenamingComposer(null);
      setConfirmDelete(null);
    } else if (selectedCategory) {
      setSelectedCategory(null);
      setAddState(null);
      setRenamingComposer(null);
      setConfirmDelete(null);
    } else {
      setSection(null);
    }
  };

  // ── Step 0: Section picker ──────────────────────────────────────────
  if (!section) {
    return (
      <div className="space-y-6 max-w-3xl">
        <header>
          <h1 className="text-2xl font-display font-bold">Edit Cards</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Customise features, add your own composers and pieces.
          </p>
        </header>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            onClick={() => setSection("Set Work")}
            className="card-panel card-hover p-6 text-left group flex items-center gap-4"
          >
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
              <BookOpen className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-foreground">Set Works</h3>
              <p className="text-xs text-muted-foreground mt-0.5">Edit DR T SMITH elements</p>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
          </button>
          <button
            onClick={() => setSection("Wider Listening")}
            className="card-panel card-hover p-6 text-left group flex items-center gap-4"
          >
            <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center shrink-0 group-hover:bg-muted/80 transition-colors">
              <Headphones className="w-5 h-5 text-muted-foreground" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-foreground">Wider Listening</h3>
              <p className="text-xs text-muted-foreground mt-0.5">Edit features · Add composers & pieces</p>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
          </button>
        </div>
      </div>
    );
  }

  const sectionDecks = allDecks.filter((d) => d.type === section);

  // ── Step 1: Category grid ───────────────────────────────────────────
  if (!selectedCategory) {
    return (
      <div className="space-y-6 max-w-3xl">
        <nav className="flex items-center gap-1.5 text-sm">
          <button onClick={() => setSection(null)} className="text-primary font-medium hover:underline">
            Edit Cards
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
          <span className="font-medium">{section === "Set Work" ? "Set Works" : "Wider Listening"}</span>
        </nav>
        <header>
          <h1 className="text-2xl font-display font-bold">
            {section === "Set Work" ? "Set Works" : "Wider Listening"}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">Choose a category.</p>
        </header>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {CATEGORIES.map((cat) => {
            const count = sectionDecks.filter((d) => d.category === cat).length;
            const customCatComps = section === "Wider Listening"
              ? customComposers.filter((c) => c.category === cat).length
              : 0;
            if (count === 0 && customCatComps === 0 && section === "Set Work") return null;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className="card-panel card-hover text-left p-5 group flex items-center gap-3"
              >
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">{cat}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {count} piece{count !== 1 ? "s" : ""}
                    {customCatComps > 0 ? ` · ${customCatComps} custom composer${customCatComps !== 1 ? "s" : ""}` : ""}
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0 group-hover:text-primary transition-colors" />
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const categoryDecks = sectionDecks.filter((d) => d.category === selectedCategory);

  // ── Step 2 (WL only): Composer list ────────────────────────────────
  if (section === "Wider Listening" && !selectedComposer) {
    const baseComposerNames = [...new Set(categoryDecks.map((d) => d.composer))];
    const customCatComposers = customComposers.filter((c) => c.category === selectedCategory);

    // Build unified list: default composers (filtered + renamed) + custom-only composers
    interface ComposerItem {
      originalName: string;
      displayName: string;
      isCustom: boolean;
    }

    const baseItems: ComposerItem[] = baseComposerNames
      .filter((name) => !deletedComposerKeys.has(`${name}::${selectedCategory}`))
      .map((name) => ({
        originalName: name,
        displayName: renamedComposerMap[`${name}::${selectedCategory}`] ?? name,
        isCustom: false,
      }));

    const customOnlyItems: ComposerItem[] = customCatComposers
      .filter((c) => !baseComposerNames.includes(c.name))
      .map((c) => ({
        originalName: c.name,
        displayName: c.name,
        isCustom: true,
      }));

    const allComposerItems: ComposerItem[] = [...baseItems, ...customOnlyItems];

    return (
      <div className="space-y-6 max-w-3xl">
        <nav className="flex items-center gap-1.5 text-sm flex-wrap">
          <button onClick={() => setSection(null)} className="text-primary font-medium hover:underline">Edit Cards</button>
          <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
          <button onClick={goBack} className="text-primary font-medium hover:underline">Wider Listening</button>
          <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
          <span className="font-medium">{selectedCategory}</span>
        </nav>
        <header>
          <h1 className="text-2xl font-display font-bold">{selectedCategory}</h1>
          <p className="text-sm text-muted-foreground mt-1">Select a composer to edit their pieces.</p>
        </header>

        <div className="space-y-2">
          {allComposerItems.map(({ originalName, displayName, isCustom }) => {
            const composerDecks = categoryDecks.filter((d) => d.composer === originalName);
            const pieceCount = composerDecks.filter((d) => !deletedPieceIds.has(d.id)).length;
            const isRenamingThis = renamingComposer?.originalName === originalName;
            const isConfirmingDeleteThis =
              confirmDelete?.type === "composer" && confirmDelete.originalName === originalName;

            if (isRenamingThis && renamingComposer) {
              return (
                <div key={originalName} className="card-panel p-4 space-y-2 border-primary/30">
                  <p className="text-xs font-semibold text-muted-foreground">Rename composer</p>
                  <input
                    autoFocus
                    className="w-full border border-border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                    value={renamingComposer.value}
                    onChange={(e) => setRenamingComposer({ ...renamingComposer, value: e.target.value })}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && renamingComposer.value.trim()) {
                        renameComposer(originalName, selectedCategory, renamingComposer.value);
                        setRenamingComposer(null);
                      }
                      if (e.key === "Escape") setRenamingComposer(null);
                    }}
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        if (renamingComposer.value.trim()) {
                          renameComposer(originalName, selectedCategory, renamingComposer.value);
                        }
                        setRenamingComposer(null);
                      }}
                      className="btn-primary text-xs flex items-center gap-1"
                    >
                      <Check className="w-3 h-3" /> Save
                    </button>
                    <button onClick={() => setRenamingComposer(null)} className="btn-secondary text-xs flex items-center gap-1">
                      <X className="w-3 h-3" /> Cancel
                    </button>
                  </div>
                </div>
              );
            }

            if (isConfirmingDeleteThis) {
              return (
                <div key={originalName} className="card-panel p-4 space-y-2 border-red-200 bg-red-50">
                  <p className="text-sm font-semibold text-destructive">Delete "{displayName}" and all their pieces?</p>
                  <p className="text-xs text-muted-foreground">This cannot be undone.</p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        deleteComposer(originalName, selectedCategory);
                        setConfirmDelete(null);
                      }}
                      className="text-xs px-3 py-1.5 rounded bg-destructive text-white hover:bg-destructive/90 transition-colors font-medium"
                    >
                      Delete
                    </button>
                    <button onClick={() => setConfirmDelete(null)} className="btn-secondary text-xs flex items-center gap-1">
                      <X className="w-3 h-3" /> Cancel
                    </button>
                  </div>
                </div>
              );
            }

            return (
              <div key={originalName} className="flex items-center gap-2">
                <button
                  onClick={() => setSelectedComposer(originalName)}
                  className="card-panel card-hover flex-1 text-left p-4 group flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center shrink-0">
                    <Headphones className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        role="button"
                        tabIndex={0}
                        title="Click to rename"
                        className="font-semibold text-sm hover:text-primary hover:underline cursor-text transition-colors"
                        onClick={(e) => {
                          e.stopPropagation();
                          setConfirmDelete(null);
                          setRenamingComposer({ originalName, value: displayName });
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.stopPropagation();
                            setRenamingComposer({ originalName, value: displayName });
                          }
                        }}
                      >
                        {displayName}
                      </span>
                      {isCustom && (
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-primary/10 text-primary">My addition</span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">{pieceCount} piece{pieceCount !== 1 ? "s" : ""}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0 group-hover:text-primary transition-colors" />
                </button>
                <button
                  onClick={() => {
                    setRenamingComposer(null);
                    setConfirmDelete({ type: "composer", originalName, label: displayName });
                  }}
                  className="p-2 rounded hover:bg-red-50 text-muted-foreground hover:text-destructive transition-colors shrink-0"
                  title="Delete composer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            );
          })}

          {/* Add Composer */}
          {addState && addState.composerName === undefined && addState.pieceName === undefined ? (
            <div className="card-panel p-4 space-y-3 border-primary/30">
              <p className="text-sm font-semibold">New composer / artist</p>
              <input
                autoFocus
                className="w-full border border-border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                placeholder="e.g. John Adams"
                value={addState.input}
                onChange={(e) => setAddState({ ...addState, input: e.target.value })}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && addState.input.trim()) {
                    addComposer(addState.input, selectedCategory);
                    setAddState(null);
                  }
                  if (e.key === "Escape") setAddState(null);
                }}
              />
              <div className="flex gap-2">
                <button
                  onClick={() => { if (addState.input.trim()) { addComposer(addState.input, selectedCategory); setAddState(null); } }}
                  className="btn-primary text-xs flex items-center gap-1"
                >
                  <Check className="w-3 h-3" /> Save
                </button>
                <button onClick={() => setAddState(null)} className="btn-secondary text-xs flex items-center gap-1">
                  <X className="w-3 h-3" /> Cancel
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setAddState({ input: "", relatesTo: "", period: "" })}
              className="w-full flex items-center gap-2 px-4 py-3 rounded-lg border border-dashed border-border text-sm text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
            >
              <Plus className="w-4 h-4" /> Add Composer
            </button>
          )}
        </div>
      </div>
    );
  }

  // ── Step 2 (Set Works) / Step 3 (WL): Deck list ─────────────────────
  const composerDisplayName = selectedComposer
    ? (renamedComposerMap[`${selectedComposer}::${selectedCategory}`] ?? selectedComposer)
    : null;

  const rawDecks = section === "Wider Listening" && selectedComposer
    ? categoryDecks.filter((d) => d.composer === selectedComposer)
    : categoryDecks;

  // Filter out user-deleted default pieces
  const displayDecks = rawDecks.filter((d) => !deletedPieceIds.has(d.id));

  const breadcrumb = section === "Wider Listening" && selectedComposer ? (
    <nav className="flex items-center gap-1.5 text-sm flex-wrap">
      <button onClick={() => setSection(null)} className="text-primary font-medium hover:underline">Edit Cards</button>
      <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
      <button onClick={() => { setSelectedCategory(null); setSelectedComposer(null); }} className="text-primary font-medium hover:underline">Wider Listening</button>
      <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
      <button onClick={() => setSelectedComposer(null)} className="text-primary font-medium hover:underline">{selectedCategory}</button>
      <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
      <span className="font-medium">{composerDisplayName}</span>
    </nav>
  ) : (
    <nav className="flex items-center gap-1.5 text-sm flex-wrap">
      <button onClick={() => setSection(null)} className="text-primary font-medium hover:underline">Edit Cards</button>
      <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
      <button onClick={goBack} className="text-primary font-medium hover:underline">
        {section === "Set Work" ? "Set Works" : "Wider Listening"}
      </button>
      <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
      <span className="font-medium">{selectedCategory}</span>
    </nav>
  );

  return (
    <div className="space-y-6 max-w-3xl">
      {breadcrumb}
      <header>
        <p className="section-label">{section === "Set Work" ? "Set Works" : "Wider Listening"}</p>
        <h1 className="text-2xl font-display font-bold">
          {section === "Wider Listening" && composerDisplayName ? composerDisplayName : selectedCategory}
        </h1>
      </header>

      <div className="space-y-2">
        {displayDecks.map((deck) => {
          const isOpen = openDeck === deck.id;
          const isWL = deck.type === "Wider Listening";
          const isCustomDeck = deck.id.startsWith("custom-wl-");

          // Apply rename override for both custom and default pieces
          const baseShortTitle = deck.title.replace(`${deck.composer} – `, "");
          const shortTitle = renamedPieceMap[deck.id] ?? baseShortTitle;

          const isRenamingThis = renamingPiece?.id === deck.id;
          const isConfirmingDeleteThis = confirmDelete?.type === "piece" && confirmDelete.id === deck.id;

          if (isRenamingThis && renamingPiece) {
            return (
              <div key={deck.id} className="card-panel p-4 space-y-2 border-primary/30">
                <p className="text-xs font-semibold text-muted-foreground">Rename piece</p>
                <input
                  autoFocus
                  className="w-full border border-border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  value={renamingPiece.value}
                  onChange={(e) => setRenamingPiece({ ...renamingPiece, value: e.target.value })}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && renamingPiece.value.trim()) {
                      renamePiece(renamingPiece.id, renamingPiece.value);
                      setRenamingPiece(null);
                    }
                    if (e.key === "Escape") setRenamingPiece(null);
                  }}
                />
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      if (renamingPiece.value.trim()) renamePiece(renamingPiece.id, renamingPiece.value);
                      setRenamingPiece(null);
                    }}
                    className="btn-primary text-xs flex items-center gap-1"
                  >
                    <Check className="w-3 h-3" /> Save
                  </button>
                  <button onClick={() => setRenamingPiece(null)} className="btn-secondary text-xs flex items-center gap-1">
                    <X className="w-3 h-3" /> Cancel
                  </button>
                </div>
              </div>
            );
          }

          return (
            <div key={deck.id} className="card-panel overflow-hidden">
              <div className="flex items-center">
                <button
                  onClick={() => {
                    setOpenDeck(isOpen ? null : deck.id);
                    setOpenElement(null);
                    setEditing(null);
                    setConfirmDelete(null);
                  }}
                  className="flex-1 flex items-center gap-3 p-4 text-left hover:bg-muted/50 transition-colors min-w-0"
                >
                  {isOpen ? (
                    <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" />
                  )}
                  <div className="flex-1 min-w-0">
                    {!isWL && <p className="text-xs text-muted-foreground">{deck.composer}</p>}
                    <span
                      role="button"
                      tabIndex={0}
                      title="Click to rename"
                      className="font-semibold text-sm text-foreground hover:text-primary hover:underline cursor-text transition-colors"
                      onClick={(e) => {
                        e.stopPropagation();
                        setConfirmDelete(null);
                        setRenamingPiece({ id: deck.id, value: shortTitle });
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.stopPropagation();
                          setRenamingPiece({ id: deck.id, value: shortTitle });
                        }
                      }}
                    >
                      {shortTitle}
                    </span>
                  </div>
                </button>

                <div className="flex items-center gap-1 mr-2 shrink-0">
                  {!isCustomDeck && (
                    <button
                      onClick={() => {
                        if (confirm(`Reset "${shortTitle}" features to original data?`)) {
                          resetDeck(deck.id);
                          setOpenDeck(null);
                        }
                      }}
                      className="text-xs text-muted-foreground hover:text-destructive flex items-center gap-1 transition-colors px-2 py-1.5 rounded hover:bg-red-50"
                      title="Reset feature edits"
                    >
                      <RotateCcw className="w-3 h-3" />
                    </button>
                  )}
                  <button
                    onClick={() => {
                      setRenamingPiece(null);
                      setConfirmDelete({ type: "piece", id: deck.id, label: shortTitle });
                    }}
                    className="p-2 rounded hover:bg-red-50 text-muted-foreground hover:text-destructive transition-colors"
                    title="Delete piece"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {isConfirmingDeleteThis && (
                <div className="border-t border-red-200 bg-red-50 px-4 py-3 space-y-2">
                  <p className="text-sm font-semibold text-destructive">Delete "{shortTitle}"?</p>
                  <p className="text-xs text-muted-foreground">This cannot be undone.</p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => { deletePiece(deck.id); setConfirmDelete(null); setOpenDeck(null); }}
                      className="text-xs px-3 py-1.5 rounded bg-destructive text-white hover:bg-destructive/90 transition-colors font-medium"
                    >
                      Delete
                    </button>
                    <button onClick={() => setConfirmDelete(null)} className="btn-secondary text-xs flex items-center gap-1">
                      <X className="w-3 h-3" /> Cancel
                    </button>
                  </div>
                </div>
              )}

              {isOpen && (
                <div className="border-t border-border">
                  {isWL ? (
                    <WLFeatureList
                      deck={deck}
                      editing={editing}
                      onStartEdit={startEdit}
                      onSaveEdit={saveEdit}
                      onCancelEdit={cancelEdit}
                      onAdd={() => addFeature(deck.id, deck.elements[0]?.letter ?? "WL")}
                      onDelete={(fId) => {
                        if (deck.elements[0].features.length <= 1) { alert("Must have at least 1 feature."); return; }
                        if (confirm("Delete this feature?")) deleteFeature(deck.id, deck.elements[0].letter, fId);
                      }}
                      setEditing={setEditing}
                    />
                  ) : (
                    <SWElementAccordion
                      deck={deck}
                      openElement={openElement}
                      editing={editing}
                      onToggleElement={(key) => { setOpenElement(openElement === key ? null : key); setEditing(null); }}
                      onStartEdit={startEdit}
                      onSaveEdit={saveEdit}
                      onCancelEdit={cancelEdit}
                      onAdd={(letter) => addFeature(deck.id, letter)}
                      onDelete={(letter, fId) => {
                        if (confirm("Delete this feature?")) deleteFeature(deck.id, letter, fId);
                      }}
                      setEditing={setEditing}
                    />
                  )}
                </div>
              )}
            </div>
          );
        })}

        {/* Add Piece (WL only) */}
        {section === "Wider Listening" && selectedComposer && (
          <>
            {addState && addState.pieceName !== undefined ? (
              <div className="card-panel p-4 space-y-3 border-primary/30">
                <p className="text-sm font-semibold">New piece</p>
                <input
                  autoFocus
                  className="w-full border border-border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  placeholder="e.g. The Planets — Mars"
                  value={addState.input}
                  onChange={(e) => setAddState({ ...addState, input: e.target.value })}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") setAddState(null);
                  }}
                />
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-muted-foreground">Relates to (optional)</label>
                    <input
                      list="wl-relates-to-options"
                      className="w-full border border-border rounded px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                      placeholder="e.g. J.S. Bach"
                      value={addState.relatesTo}
                      onChange={(e) => setAddState({ ...addState, relatesTo: e.target.value })}
                    />
                    <datalist id="wl-relates-to-options">
                      {allRelatesToOptions.map((v) => <option key={v} value={v} />)}
                    </datalist>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-muted-foreground">Period (optional)</label>
                    <input
                      list="wl-period-options"
                      className="w-full border border-border rounded px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                      placeholder="e.g. Baroque"
                      value={addState.period}
                      onChange={(e) => setAddState({ ...addState, period: e.target.value })}
                    />
                    <datalist id="wl-period-options">
                      {allPeriodOptions.map((v) => <option key={v} value={v} />)}
                    </datalist>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">After saving, expand the piece to add features.</p>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      if (addState.input.trim()) {
                        addPiece(selectedComposer, selectedCategory, addState.input, addState.relatesTo || undefined, addState.period || undefined);
                        setAddState(null);
                      }
                    }}
                    className="btn-primary text-xs flex items-center gap-1"
                  >
                    <Check className="w-3 h-3" /> Save
                  </button>
                  <button onClick={() => setAddState(null)} className="btn-secondary text-xs flex items-center gap-1">
                    <X className="w-3 h-3" /> Cancel
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setAddState({ pieceName: "", input: "", relatesTo: "", period: "" })}
                className="w-full flex items-center gap-2 px-4 py-3 rounded-lg border border-dashed border-border text-sm text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
              >
                <Plus className="w-4 h-4" /> Add Piece
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}

// ── Sub-components ──────────────────────────────────────────────────────

interface WLFeatureListProps {
  deck: ReturnType<ReturnType<typeof useEditableData>["getAllDecks"]>[number];
  editing: EditingState | null;
  onStartEdit: (deckId: string, letter: string, fId: string, text: string, effect?: string, wl?: string) => void;
  onSaveEdit: () => void;
  onCancelEdit: () => void;
  onAdd: () => void;
  onDelete: (fId: string) => void;
  setEditing: (e: EditingState | null) => void;
}

function WLFeatureList({ deck, editing, onStartEdit, onSaveEdit, onCancelEdit, onAdd, onDelete, setEditing }: WLFeatureListProps) {
  return (
    <div className="px-4 pb-4 pt-3 space-y-2">
      {deck.elements[0]?.features.map((f) => {
        const isThis = editing?.featureId === f.id && editing?.deckId === deck.id;
        if (isThis && editing) {
          return (
            <div key={f.id} className="bg-white rounded-lg p-3 border border-primary/30 space-y-2">
              <label className="section-label block mb-1">Feature</label>
              <textarea
                autoFocus
                className="w-full border border-border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
                rows={3}
                value={editing.text}
                onChange={(e) => setEditing({ ...editing, text: e.target.value })}
              />
              <div className="flex gap-2">
                <button onClick={onSaveEdit} className="btn-primary text-xs flex items-center gap-1">
                  <Check className="w-3 h-3" /> Save
                </button>
                <button onClick={onCancelEdit} className="btn-secondary text-xs flex items-center gap-1">
                  <X className="w-3 h-3" /> Cancel
                </button>
              </div>
            </div>
          );
        }
        return (
          <div key={f.id} className="bg-white rounded-lg p-3 group flex gap-3 items-start border border-transparent hover:border-border transition-colors">
            <div className="flex-1 min-w-0">
              <p className="text-sm text-foreground leading-snug">{f.text}</p>
            </div>
            <div className="flex gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
              <button onClick={() => onStartEdit(deck.id, deck.elements[0].letter, f.id, f.text)} className="p-1.5 rounded hover:bg-muted text-muted-foreground hover:text-foreground transition-colors" title="Edit">
                <PenLine className="w-3.5 h-3.5" />
              </button>
              <button onClick={() => onDelete(f.id)} className="p-1.5 rounded hover:bg-red-50 text-muted-foreground hover:text-destructive transition-colors" title="Delete">
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        );
      })}
      <button onClick={onAdd} className="w-full flex items-center gap-2 px-3 py-2 rounded-lg border border-dashed border-border text-sm text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors">
        <Plus className="w-4 h-4" /> Add feature
      </button>
    </div>
  );
}

interface SWElementAccordionProps {
  deck: ReturnType<ReturnType<typeof useEditableData>["getAllDecks"]>[number];
  openElement: string | null;
  editing: EditingState | null;
  onToggleElement: (key: string) => void;
  onStartEdit: (deckId: string, letter: string, fId: string, text: string, effect?: string, wl?: string) => void;
  onSaveEdit: () => void;
  onCancelEdit: () => void;
  onAdd: (letter: string) => void;
  onDelete: (letter: string, fId: string) => void;
  setEditing: (e: EditingState | null) => void;
}

function SWElementAccordion({
  deck, openElement, editing, onToggleElement,
  onStartEdit, onSaveEdit, onCancelEdit, onAdd, onDelete, setEditing,
}: SWElementAccordionProps) {
  return (
    <>
      {deck.elements.map((el) => {
        const elKey = `${deck.id}::${el.letter}`;
        const isElOpen = openElement === elKey;
        const isContext = el.letter === "C";

        return (
          <div key={el.letter} className="border-b border-border last:border-0">
            <button
              onClick={() => onToggleElement(elKey)}
              className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-muted/30 transition-colors"
            >
              <span className="w-6 h-6 rounded text-[10px] font-bold flex items-center justify-center shrink-0 bg-muted text-muted-foreground">
                {el.letter}
              </span>
              <span className="text-sm font-medium flex-1">{el.element}</span>
              {isContext && (
                <span className="flex items-center gap-1 text-[10px] text-muted-foreground mr-1">
                  <Users className="w-3 h-3" /> Shared
                </span>
              )}
              <span className="text-xs text-muted-foreground">{el.features.length} features</span>
              {isElOpen ? <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" /> : <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />}
            </button>

            {isElOpen && (
              <div className="px-4 pb-3 space-y-2 bg-muted/20">
                {isContext && (
                  <div className="flex items-start gap-2 text-xs text-muted-foreground bg-white rounded-lg px-3 py-2 border border-border mb-2">
                    <Users className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>Context is shared across all <strong>{deck.composer}</strong> pieces. Editing here updates it everywhere.</span>
                  </div>
                )}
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
                        {!isContext && (
                          <div>
                            <label className="section-label block mb-1">Wider Listening (optional)</label>
                            <input
                              className="w-full border border-border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                              value={editing.widerListening}
                              onChange={(e) => setEditing({ ...editing, widerListening: e.target.value })}
                              placeholder="e.g. Handel Water Music — similar use of terraced dynamics"
                            />
                          </div>
                        )}
                        <div className="flex gap-2">
                          <button onClick={onSaveEdit} className="btn-primary text-xs flex items-center gap-1">
                            <Check className="w-3 h-3" /> Save
                          </button>
                          <button onClick={onCancelEdit} className="btn-secondary text-xs flex items-center gap-1">
                            <X className="w-3 h-3" /> Cancel
                          </button>
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div key={f.id} className="bg-white rounded-lg p-3 group flex gap-3 items-start border border-transparent hover:border-border transition-colors">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-foreground leading-snug">{f.text}</p>
                        {f.effect && <p className="text-xs mt-1 italic text-muted-foreground">→ {f.effect}</p>}
                        {f.widerListening && (
                          <p className="text-xs mt-1 text-muted-foreground border-l-2 border-muted pl-2">
                            <span className="font-semibold">WL: </span>{f.widerListening}
                          </p>
                        )}
                      </div>
                      <div className="flex gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => onStartEdit(deck.id, el.letter, f.id, f.text, f.effect, f.widerListening)}
                          className="p-1.5 rounded hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                          title="Edit"
                        >
                          <PenLine className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => onDelete(el.letter, f.id)}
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
                  onClick={() => onAdd(el.letter)}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg border border-dashed border-border text-sm text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
                >
                  <Plus className="w-4 h-4" /> Add feature
                </button>
              </div>
            )}
          </div>
        );
      })}
    </>
  );
}
