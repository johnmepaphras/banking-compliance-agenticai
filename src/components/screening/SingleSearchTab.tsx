/* ─────────────────────────────────────────────
   Single Search Tab
───────────────────────────────────────────── */
import { useState } from "react";
import {
  Search, SlidersHorizontal, ChevronDown, Loader2, CheckCircle2,
  AlertTriangle, ShieldAlert, X, BookOpen, ExternalLink, Flag,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  MOCK_HITS, CATEGORY_STYLES, type WatchlistHit, type MatchStatus,
} from "./screening-data";

/* ─── helpers ─── */
const MATCH_TYPE_STYLE: Record<string, string> = {
  Exact:    "bg-primary-muted text-primary border-primary/25",
  Fuzzy:    "bg-risk-medium-bg text-risk-medium border-risk-medium/25",
  Phonetic: "bg-accent-muted text-accent border-accent/25",
  Alias:    "bg-risk-low-bg text-risk-low border-risk-low/25",
};

function scoreBg(s: number) {
  if (s >= 85) return "bg-risk-high text-white";
  if (s >= 70) return "bg-risk-medium text-white";
  return "bg-risk-low text-white";
}

/* ─── EDD drawer ─── */
function EDDDrawer({ hit, onClose }: { hit: WatchlistHit; onClose: () => void }) {
  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <aside className="fixed top-0 right-0 h-full w-full max-w-[460px] z-50 bg-card border-l border-border shadow-modal flex flex-col animate-slide-in-right">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border shrink-0">
          <div>
            <h3 className="text-sm font-bold text-foreground">Enhanced Due Diligence</h3>
            <p className="text-xs text-muted-foreground mt-0.5">{hit.watchlistName}</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors">
            <X size={15} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto scrollbar-thin p-5 space-y-5">
          {/* Header pill */}
          <div className={cn("inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold border", CATEGORY_STYLES[hit.category])}>
            <ShieldAlert size={13} />
            {hit.category} · {hit.watchlistName}
          </div>

          {/* Score */}
          <div className="flex items-center gap-4 p-4 rounded-xl bg-muted/40 border border-border">
            <div className={cn("w-16 h-16 rounded-full flex items-center justify-center text-xl font-black shrink-0", scoreBg(hit.matchScore))}>
              {hit.matchScore}
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Match Score</p>
              <p className="text-base font-black text-foreground">
                {hit.matchScore >= 85 ? "High Confidence Match" : hit.matchScore >= 70 ? "Probable Match" : "Possible Match"}
              </p>
              <span className={cn("text-2xs font-bold px-2 py-0.5 rounded border mt-1 inline-block", MATCH_TYPE_STYLE[hit.matchType])}>
                {hit.matchType} Match
              </span>
            </div>
          </div>

          {/* Entry details */}
          <div>
            <p className="text-2xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Entry Details</p>
            <div className="bg-muted/30 rounded-lg border border-border divide-y divide-border overflow-hidden">
              {[
                ["Matched Name", hit.matchedName],
                ["Listed Reason", hit.listedReason],
                ["Listed Date", hit.listedDate],
                ["Listed By", hit.listedBy],
              ].map(([label, value]) => (
                <div key={label} className="flex items-start gap-3 px-3 py-2.5">
                  <span className="text-xs text-muted-foreground w-28 shrink-0">{label}</span>
                  <span className="text-xs font-semibold text-foreground leading-relaxed">{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Full entry */}
          <div>
            <p className="text-2xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Full Entry</p>
            <p className="text-xs text-foreground leading-relaxed p-3 bg-muted/30 rounded-lg border border-border">
              {hit.entryDetails}
            </p>
          </div>

          {/* Regulatory guidance */}
          <div className="p-3 bg-primary-muted rounded-lg border border-primary/20">
            <div className="flex items-center gap-2 mb-1.5">
              <BookOpen size={13} className="text-primary" />
              <p className="text-xs font-bold text-primary">Required EDD Actions (PMLA / FATF)</p>
            </div>
            <ul className="space-y-1">
              {[
                "Obtain source of funds declaration with supporting docs",
                "Perform in-person / video KYC re-verification",
                "Escalate to Principal Officer within 24 hours",
                hit.category === "Sanctions" ? "Freeze account immediately pending legal review" : "Apply enhanced monitoring — 90-day transaction review",
                "File STR with FIU-IND within 7 working days if suspicious",
              ].map((a) => (
                <li key={a} className="flex items-start gap-2 text-2xs text-muted-foreground leading-relaxed">
                  <span className="text-primary shrink-0 mt-0.5">›</span>
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="px-4 py-3.5 border-t border-border shrink-0 grid grid-cols-2 gap-2">
          <button className="h-9 rounded-lg bg-risk-high text-white text-xs font-bold hover:bg-risk-high/90 transition-colors flex items-center justify-center gap-1.5">
            <Flag size={13} /> Flag for Review
          </button>
          <button className="h-9 rounded-lg border border-border text-foreground text-xs font-semibold hover:bg-muted transition-colors flex items-center justify-center gap-1.5">
            <ExternalLink size={13} /> Raise Alert
          </button>
        </div>
      </aside>
    </>
  );
}

/* ─── Result Card ─── */
function HitCard({ hit, onEDD }: { hit: WatchlistHit; onEDD: () => void }) {
  return (
    <div className={cn(
      "rounded-xl border p-4 space-y-3 transition-all",
      hit.category === "Sanctions" ? "border-risk-high/30 bg-risk-high-bg/30" :
      hit.category === "PEP"       ? "border-accent/30 bg-accent-muted/30" :
      hit.category === "Enforcement" ? "border-risk-low/30 bg-risk-low-bg/30" :
      "border-risk-medium/30 bg-risk-medium-bg/30"
    )}>
      {/* Card header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className={cn("text-2xs font-bold px-2 py-0.5 rounded-full border", CATEGORY_STYLES[hit.category])}>
            {hit.category}
          </span>
          <span className="text-xs font-semibold text-foreground">{hit.watchlistName}</span>
        </div>
        <div className={cn("px-2.5 py-1 rounded-lg text-xs font-black shrink-0", scoreBg(hit.matchScore))}>
          {hit.matchScore}% match
        </div>
      </div>

      {/* Match row */}
      <div className="grid grid-cols-2 gap-3 text-xs">
        <div>
          <p className="text-2xs text-muted-foreground mb-0.5">Matched Name</p>
          <p className="font-bold text-foreground">{hit.matchedName}</p>
        </div>
        <div>
          <p className="text-2xs text-muted-foreground mb-0.5">Match Type</p>
          <span className={cn("text-2xs font-bold px-2 py-0.5 rounded border inline-block", MATCH_TYPE_STYLE[hit.matchType])}>
            {hit.matchType}
          </span>
        </div>
        <div className="col-span-2">
          <p className="text-2xs text-muted-foreground mb-0.5">Listed Reason</p>
          <p className="text-foreground leading-relaxed">{hit.listedReason}</p>
        </div>
        <div>
          <p className="text-2xs text-muted-foreground mb-0.5">Listed Date</p>
          <p className="font-medium text-foreground">{hit.listedDate}</p>
        </div>
        <div>
          <p className="text-2xs text-muted-foreground mb-0.5">Listed By</p>
          <p className="font-medium text-foreground truncate">{hit.listedBy}</p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 pt-1 border-t border-border/50">
        <button
          onClick={onEDD}
          className="flex items-center gap-1.5 h-8 px-3 rounded-lg bg-primary text-primary-foreground text-2xs font-bold hover:bg-primary-light transition-colors"
        >
          <BookOpen size={12} /> Enhanced Due Diligence
        </button>
        <button className="flex items-center gap-1.5 h-8 px-3 rounded-lg border border-risk-high text-risk-high text-2xs font-bold hover:bg-risk-high-bg transition-colors">
          <Flag size={12} /> Flag for Review
        </button>
        <button className="flex items-center gap-1.5 h-8 px-3 rounded-lg border border-border text-muted-foreground text-2xs font-semibold hover:bg-muted transition-colors ml-auto">
          <X size={12} /> Clear
        </button>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Single Search Tab
───────────────────────────────────────────── */
const SUGGESTION_QUERIES = [
  "Dawood Ibrahim",
  "Vijay Mallya",
  "Mehul Choksi",
  "Priya Sharma",
];

const WATCHLIST_OPTIONS = [
  { id: "sanctions", label: "Sanctions (UAPA, UNSC, OFAC)" },
  { id: "pep",       label: "PEP — Politically Exposed Persons" },
  { id: "regulatory",label: "Regulatory (RBI, SEBI, IRDAI, NHB)" },
  { id: "enforcement",label: "Enforcement (EOW, Interpol)" },
];

export function SingleSearchTab() {
  const [query, setQuery]                 = useState("");
  const [showAdvanced, setShowAdvanced]   = useState(false);
  const [fuzzyThreshold, setFuzzyThreshold] = useState(75);
  const [matchTypes, setMatchTypes]       = useState({ Exact: true, Fuzzy: true, Phonetic: true });
  const [watchlistCats, setWatchlistCats] = useState({ sanctions: true, pep: true, regulatory: true, enforcement: true });
  const [searching, setSearching]         = useState(false);
  const [result, setResult]               = useState<{ status: MatchStatus; hits: WatchlistHit[]; query: string; ts: string } | null>(null);
  const [eddHit, setEddHit]               = useState<WatchlistHit | null>(null);

  const runSearch = async () => {
    if (!query.trim()) return;
    setSearching(true);
    setResult(null);
    await new Promise((r) => setTimeout(r, 1400));
    const key = query.trim().toLowerCase();
    const hits = MOCK_HITS[key] ?? [];
    const filtered = hits.filter((h) =>
      (watchlistCats.sanctions   && h.category === "Sanctions")   ||
      (watchlistCats.pep         && h.category === "PEP")         ||
      (watchlistCats.regulatory  && h.category === "Regulatory")  ||
      (watchlistCats.enforcement && h.category === "Enforcement")
    );
    setResult({
      status: filtered.length > 0 ? (filtered.some(h => h.matchScore >= 85) ? "Matched" : "Review") : "Clear",
      hits: filtered,
      query: query.trim(),
      ts: new Date().toLocaleString("en-IN"),
    });
    setSearching(false);
  };

  const toggleMatchType = (k: keyof typeof matchTypes) =>
    setMatchTypes((p) => ({ ...p, [k]: !p[k] }));

  const toggleCat = (k: keyof typeof watchlistCats) =>
    setWatchlistCats((p) => ({ ...p, [k]: !p[k] }));

  return (
    <div className="space-y-5">
      {/* Search bar */}
      <div className="bg-card border border-border rounded-xl p-5 space-y-4">
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search customer name, entity, or ID…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && runSearch()}
              className="w-full h-12 pl-11 pr-4 rounded-xl border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
            />
          </div>
          <button
            onClick={runSearch}
            disabled={!query.trim() || searching}
            className="h-12 px-6 rounded-xl bg-primary text-primary-foreground text-sm font-bold hover:bg-primary-light transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 shrink-0"
          >
            {searching ? <Loader2 size={16} className="animate-spin" /> : <Search size={16} />}
            {searching ? "Screening…" : "Screen Now"}
          </button>
        </div>

        {/* Suggestions */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-2xs text-muted-foreground font-medium">Try:</span>
          {SUGGESTION_QUERIES.map((q) => (
            <button
              key={q}
              onClick={() => { setQuery(q); setResult(null); }}
              className="text-2xs px-2.5 py-1 rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Advanced toggle */}
        <button
          onClick={() => setShowAdvanced((p) => !p)}
          className="flex items-center gap-2 text-xs font-semibold text-primary hover:text-primary-light transition-colors"
        >
          <SlidersHorizontal size={13} />
          Advanced Options
          <ChevronDown size={13} className={cn("transition-transform", showAdvanced && "rotate-180")} />
        </button>

        {showAdvanced && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-3 border-t border-border animate-fade-in">
            {/* Fuzzy threshold */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-foreground">
                Fuzzy Match Threshold —{" "}
                <span className="text-primary">{fuzzyThreshold}%</span>
              </label>
              <input
                type="range"
                min={60} max={100} step={5}
                value={fuzzyThreshold}
                onChange={(e) => setFuzzyThreshold(Number(e.target.value))}
                className="w-full accent-primary h-2"
              />
              <div className="flex justify-between text-2xs text-muted-foreground">
                <span>60% (broad)</span><span>100% (exact)</span>
              </div>
            </div>

            {/* Match Types */}
            <div className="space-y-2">
              <p className="text-xs font-bold text-foreground">Match Types</p>
              <div className="space-y-1.5">
                {(["Exact", "Fuzzy", "Phonetic"] as const).map((t) => (
                  <label key={t} className="flex items-center gap-2 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={matchTypes[t]}
                      onChange={() => toggleMatchType(t)}
                      className="w-3.5 h-3.5 rounded accent-primary"
                    />
                    <span className="text-xs text-foreground group-hover:text-primary transition-colors">{t} Match</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Watchlists */}
            <div className="space-y-2">
              <p className="text-xs font-bold text-foreground">Watchlist Categories</p>
              <div className="space-y-1.5">
                {WATCHLIST_OPTIONS.map((wl) => (
                  <label key={wl.id} className="flex items-center gap-2 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={watchlistCats[wl.id as keyof typeof watchlistCats]}
                      onChange={() => toggleCat(wl.id as keyof typeof watchlistCats)}
                      className="w-3.5 h-3.5 rounded accent-primary"
                    />
                    <span className="text-xs text-foreground group-hover:text-primary transition-colors">{wl.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Results */}
      {searching && (
        <div className="flex flex-col items-center justify-center py-12 bg-card border border-border rounded-xl space-y-3">
          <Loader2 size={32} className="text-primary animate-spin" />
          <p className="text-sm font-semibold text-foreground">Screening across 11 watchlists…</p>
          <p className="text-xs text-muted-foreground">UAPA · UNSC · OFAC · RBI · PEP · Interpol</p>
        </div>
      )}

      {result && !searching && (
        <div className="space-y-4 animate-fade-in">
          {/* Result banner */}
          {result.status === "Clear" ? (
            <div className="flex items-center gap-4 p-4 bg-risk-clear-bg border border-risk-clear/30 rounded-xl">
              <div className="w-10 h-10 rounded-full bg-status-active/20 flex items-center justify-center shrink-0">
                <CheckCircle2 size={22} className="text-status-active" />
              </div>
              <div className="flex-1">
                <p className="font-bold text-status-active text-sm">No Watchlist Match Found</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  <span className="font-mono font-semibold">"{result.query}"</span> screened against 11 active watchlists — no matches above {fuzzyThreshold}% threshold.
                </p>
              </div>
              <p className="text-2xs text-muted-foreground shrink-0 text-right font-mono">{result.ts}</p>
            </div>
          ) : (
            <div className="flex items-center gap-4 p-4 bg-risk-high-bg border border-risk-high/30 rounded-xl">
              <div className="w-10 h-10 rounded-full bg-risk-high/20 flex items-center justify-center shrink-0">
                <AlertTriangle size={22} className="text-risk-high" />
              </div>
              <div className="flex-1">
                <p className="font-bold text-risk-high text-sm">
                  {result.hits.length} Watchlist {result.hits.length === 1 ? "Match" : "Matches"} Found
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  <span className="font-mono font-semibold">"{result.query}"</span> — immediate review required.
                </p>
              </div>
              <p className="text-2xs text-muted-foreground shrink-0 text-right font-mono">{result.ts}</p>
            </div>
          )}

          {/* Hit cards */}
          {result.hits.map((hit, i) => (
            <HitCard key={i} hit={hit} onEDD={() => setEddHit(hit)} />
          ))}
        </div>
      )}

      {eddHit && <EDDDrawer hit={eddHit} onClose={() => setEddHit(null)} />}
    </div>
  );
}
