/* ─────────────────────────────────────────────
   Watchlist Management Tab
───────────────────────────────────────────── */
import { useState } from "react";
import {
  RefreshCw, CheckCircle2, AlertTriangle, Database,
  ToggleLeft, ToggleRight, ExternalLink, Upload,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { WATCHLISTS, CATEGORY_STYLES, type Watchlist } from "./screening-data";

type CatFilter = "All" | "Sanctions" | "PEP" | "Regulatory" | "Enforcement";

const FEED_BADGE: Record<string, string> = {
  Auto:   "bg-risk-clear-bg text-risk-clear border-risk-clear/25",
  Manual: "bg-risk-low-bg text-risk-low border-risk-low/25",
};

export function WatchlistManagementTab() {
  const [lists, setLists] = useState<Watchlist[]>(WATCHLISTS);
  const [catFilter, setCatFilter] = useState<CatFilter>("All");

  const toggle = (id: string) =>
    setLists((prev) =>
      prev.map((w) => w.id === id ? { ...w, status: w.status === "Active" ? "Inactive" : "Active" } : w)
    );

  const visible = lists.filter((w) => catFilter === "All" || w.category === catFilter);

  const catCounts = {
    All: lists.length,
    Sanctions: lists.filter((w) => w.category === "Sanctions").length,
    PEP: lists.filter((w) => w.category === "PEP").length,
    Regulatory: lists.filter((w) => w.category === "Regulatory").length,
    Enforcement: lists.filter((w) => w.category === "Enforcement").length,
  };

  const totalRecords = lists.reduce((a, w) => a + w.totalRecords, 0);
  const activeCount  = lists.filter((w) => w.status === "Active").length;

  return (
    <div className="space-y-5">
      {/* Summary strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Total Watchlists",  value: lists.length,    sub: `${activeCount} active` },
          { label: "Total Records",     value: totalRecords.toLocaleString("en-IN"), sub: "Across all lists" },
          { label: "Auto-Feed Lists",   value: lists.filter((w) => w.feedType === "Auto").length, sub: "API / Scheduled sync" },
          { label: "Last Global Sync",  value: "Today, 05:00 AM", sub: "Interpol — most recent" },
        ].map((s) => (
          <div key={s.label} className="bg-card border border-border rounded-xl px-4 py-3">
            <p className="text-2xs text-muted-foreground font-medium">{s.label}</p>
            <p className="text-xl font-black text-foreground mt-0.5">{s.value}</p>
            <p className="text-2xs text-muted-foreground mt-0.5">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Filter + actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Category filter tabs */}
        <div className="flex items-center gap-1 bg-muted/50 border border-border rounded-lg p-1">
          {(["All", "Sanctions", "PEP", "Regulatory", "Enforcement"] as CatFilter[]).map((f) => (
            <button
              key={f}
              onClick={() => setCatFilter(f)}
              className={cn(
                "px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap",
                catFilter === f
                  ? "bg-card border border-border text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {f}
              <span className="ml-1 text-muted-foreground">({catCounts[f]})</span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button className="flex items-center gap-1.5 h-9 px-3 rounded-lg border border-border text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
            <Upload size={13} /> Upload Manual List
          </button>
          <button className="flex items-center gap-1.5 h-9 px-3 rounded-lg border border-border text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
            <RefreshCw size={13} /> Sync All Feeds
          </button>
        </div>
      </div>

      {/* Watchlists table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[900px]">
            <thead>
              <tr className="bg-muted/50 border-b border-border">
                {[
                  "Watchlist Name",
                  "Category",
                  "Source / Provider",
                  "Last Updated",
                  "Total Records",
                  "Feed Type",
                  "Status",
                  "Toggle",
                ].map((h) => (
                  <th key={h} className="px-4 py-3 text-2xs font-bold text-muted-foreground uppercase tracking-wider whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {visible.map((wl) => (
                <tr key={wl.id} className="hover:bg-muted/20 transition-colors group">
                  {/* Name */}
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-primary-muted flex items-center justify-center shrink-0">
                        <Database size={12} className="text-primary" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-foreground leading-tight">{wl.name}</p>
                        <p className="text-2xs text-muted-foreground mt-0.5">{wl.subType}</p>
                      </div>
                    </div>
                  </td>

                  {/* Category */}
                  <td className="px-4 py-3.5">
                    <span className={cn("text-2xs font-bold px-2 py-0.5 rounded-full border", CATEGORY_STYLES[wl.category])}>
                      {wl.category}
                    </span>
                  </td>

                  {/* Source */}
                  <td className="px-4 py-3.5">
                    <p className="text-xs text-muted-foreground max-w-[180px] leading-relaxed">{wl.source}</p>
                  </td>

                  {/* Last Updated */}
                  <td className="px-4 py-3.5">
                    <p className="text-xs text-foreground font-medium whitespace-nowrap">{wl.lastUpdated.split(",")[0]}</p>
                    <p className="text-2xs text-muted-foreground">{wl.updateFrequency}</p>
                  </td>

                  {/* Records */}
                  <td className="px-4 py-3.5">
                    <span className="text-xs font-bold text-foreground tabular-nums">
                      {wl.totalRecords.toLocaleString("en-IN")}
                    </span>
                  </td>

                  {/* Feed type */}
                  <td className="px-4 py-3.5">
                    <span className={cn("text-2xs font-bold px-2 py-0.5 rounded-full border", FEED_BADGE[wl.feedType])}>
                      {wl.feedType}
                    </span>
                  </td>

                  {/* Status */}
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-1.5">
                      {wl.status === "Active"
                        ? <CheckCircle2 size={13} className="text-status-active" />
                        : <AlertTriangle size={13} className="text-muted-foreground" />}
                      <span className={cn(
                        "text-xs font-semibold",
                        wl.status === "Active" ? "text-status-active" : "text-muted-foreground"
                      )}>
                        {wl.status}
                      </span>
                    </div>
                  </td>

                  {/* Toggle */}
                  <td className="px-4 py-3.5">
                    <button onClick={() => toggle(wl.id)} title={`${wl.status === "Active" ? "Disable" : "Enable"}`}>
                      {wl.status === "Active"
                        ? <ToggleRight size={24} className="text-status-active hover:text-muted-foreground transition-colors" />
                        : <ToggleLeft  size={24} className="text-muted-foreground hover:text-status-active transition-colors" />}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-5 py-3 border-t border-border bg-muted/20 flex items-center justify-between flex-wrap gap-2">
          <span className="text-2xs text-muted-foreground">
            {visible.length} watchlists · {totalRecords.toLocaleString("en-IN")} total records ·
            Sources: MHA · UN · US Treasury · RBI · SEBI · IRDAI · NHB · Refinitiv · Interpol
          </span>
          <button className="flex items-center gap-1 text-xs text-primary font-semibold hover:underline">
            <ExternalLink size={12} /> View Regulatory Sources
          </button>
        </div>
      </div>

      {/* Info box */}
      <div className="p-4 bg-primary-muted border border-primary/20 rounded-xl">
        <p className="text-xs font-bold text-primary mb-1">Screenzaa™ Intelligence Engine</p>
        <p className="text-xs text-muted-foreground leading-relaxed">
          NiyamIQ's proprietary screening engine applies <strong className="text-foreground">multi-lingual phonetic matching</strong> (Soundex, NYSIIS, Double Metaphone), 
          <strong className="text-foreground"> transliteration normalisation</strong> for Devanagari / Arabic / Chinese scripts, and 
          <strong className="text-foreground"> alias resolution</strong> across all 11 watchlists simultaneously. 
          FATF Recommendation 6 (Targeted Financial Sanctions) and RBI AML/CFT Master Direction 2016 compliant.
        </p>
      </div>
    </div>
  );
}
