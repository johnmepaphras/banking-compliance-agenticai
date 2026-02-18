/* ─────────────────────────────────────────────
   Risk Rating — Tab 3: Periodic Review Queue
───────────────────────────────────────────── */
import { useState, useMemo } from "react";
import { Filter, Download, UserPlus, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  REVIEW_QUEUE, RR_ANALYSTS,
  type ReviewQueueItem, type RiskTier, type ReviewStatus,
  tierColor,
} from "./risk-data";

const STATUS_PILL: Record<ReviewStatus, string> = {
  Overdue:     "bg-risk-high-bg text-risk-high border-risk-high/30",
  Due:         "bg-risk-medium-bg text-risk-medium border-risk-medium/30",
  "In Progress":"bg-risk-low-bg text-risk-low border-risk-low/30",
  Completed:   "bg-risk-clear-bg text-risk-clear border-risk-clear/30",
};

export function PeriodicReviewTab() {
  const [tierFilter, setTierFilter]       = useState<RiskTier | "All">("All");
  const [analystFilter, setAnalystFilter] = useState("All Analysts");
  const [overdueOnly, setOverdueOnly]     = useState(false);
  const [selected, setSelected]           = useState<Set<string>>(new Set());

  const filtered = useMemo(() => {
    let rows = [...REVIEW_QUEUE];
    if (tierFilter !== "All")        rows = rows.filter(r => r.currentTier === tierFilter);
    if (analystFilter !== "All Analysts") rows = rows.filter(r => r.assignedTo === analystFilter);
    if (overdueOnly)                 rows = rows.filter(r => r.daysOverdue > 0);
    return rows.sort((a, b) => b.daysOverdue - a.daysOverdue);
  }, [tierFilter, analystFilter, overdueOnly]);

  const toggleSelect = (id: string) => {
    setSelected(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    if (selected.size === filtered.length) setSelected(new Set());
    else setSelected(new Set(filtered.map(r => r.id)));
  };

  const overdueCount = REVIEW_QUEUE.filter(r => r.daysOverdue > 0).length;

  return (
    <div className="space-y-4">

      {/* Overdue alert banner */}
      {overdueCount > 0 && (
        <div className="flex items-center gap-3 bg-risk-high-bg border border-risk-high/30 rounded-xl px-4 py-3 animate-fade-in">
          <AlertCircle size={16} className="text-risk-high shrink-0" />
          <p className="text-xs font-semibold text-risk-high">
            {overdueCount} reviews are overdue. Action required to maintain regulatory compliance (PMLA 2002 §12 — CDD obligations).
          </p>
          <button
            onClick={() => setOverdueOnly(true)}
            className="ml-auto text-2xs font-bold text-risk-high underline shrink-0"
          >
            View overdue only
          </button>
        </div>
      )}

      {/* Filter bar */}
      <div className="bg-card border border-border rounded-xl p-4 flex flex-wrap items-center gap-3">
        <Filter size={14} className="text-muted-foreground shrink-0" />

        {/* Tier filter */}
        <div className="flex items-center gap-1.5">
          <label className="text-2xs font-bold text-muted-foreground uppercase tracking-wider">Tier:</label>
          {(["All", "High", "Medium", "Low"] as const).map(v => (
            <button
              key={v}
              onClick={() => setTierFilter(v)}
              className={cn(
                "px-2.5 py-1 rounded-full text-2xs font-bold border transition-colors",
                tierFilter === v
                  ? v === "High"   ? "bg-risk-high text-white border-risk-high"
                  : v === "Medium" ? "bg-risk-medium text-white border-risk-medium"
                  : v === "Low"    ? "bg-risk-clear text-white border-risk-clear"
                  : "bg-primary text-primary-foreground border-primary"
                  : "border-border text-muted-foreground hover:border-foreground"
              )}
            >{v}</button>
          ))}
        </div>

        {/* Analyst filter */}
        <select
          value={analystFilter}
          onChange={e => setAnalystFilter(e.target.value)}
          className="input-base h-8 text-xs w-40 shrink-0"
        >
          {RR_ANALYSTS.map(a => <option key={a}>{a}</option>)}
        </select>

        {/* Overdue toggle */}
        <label className="flex items-center gap-2 cursor-pointer shrink-0">
          <div
            onClick={() => setOverdueOnly(p => !p)}
            className={cn(
              "w-8 h-4 rounded-full transition-colors relative cursor-pointer",
              overdueOnly ? "bg-risk-high" : "bg-muted"
            )}
          >
            <div className={cn(
              "absolute top-0.5 w-3 h-3 rounded-full bg-white shadow transition-all",
              overdueOnly ? "left-[18px]" : "left-0.5"
            )} />
          </div>
          <span className="text-xs font-medium text-foreground">Overdue only</span>
        </label>

        <div className="ml-auto flex items-center gap-2">
          {selected.size > 0 && (
            <>
              <button className="flex items-center gap-1.5 h-8 px-3 rounded-lg bg-primary-muted border border-primary/30 text-primary text-xs font-semibold hover:bg-primary/20 transition-colors">
                <UserPlus size={12} />
                Assign {selected.size} selected
              </button>
            </>
          )}
          <button className="flex items-center gap-1.5 h-8 px-3 rounded-lg border border-border text-xs font-semibold text-foreground hover:bg-muted transition-colors">
            <Download size={12} />
            Export CSV
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3 border-b border-border">
          <p className="text-xs text-muted-foreground">
            <span className="font-bold text-foreground">{filtered.length}</span> customers in queue
          </p>
          {selected.size > 0 && (
            <p className="text-xs text-primary font-semibold">{selected.size} selected</p>
          )}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[920px]">
            <thead>
              <tr className="bg-muted/50 border-b border-border">
                <th className="px-5 py-3 w-8">
                  <input
                    type="checkbox"
                    checked={selected.size === filtered.length && filtered.length > 0}
                    onChange={toggleAll}
                    className="rounded border-border cursor-pointer accent-primary"
                  />
                </th>
                <th className="px-4 py-3 text-2xs font-bold text-muted-foreground uppercase tracking-wider">Customer</th>
                <th className="px-4 py-3 text-2xs font-bold text-muted-foreground uppercase tracking-wider">Tier</th>
                <th className="px-4 py-3 text-2xs font-bold text-muted-foreground uppercase tracking-wider">Last Review</th>
                <th className="px-4 py-3 text-2xs font-bold text-muted-foreground uppercase tracking-wider">Due Date</th>
                <th className="px-4 py-3 text-2xs font-bold text-muted-foreground uppercase tracking-wider">Days Overdue</th>
                <th className="px-4 py-3 text-2xs font-bold text-muted-foreground uppercase tracking-wider">Assigned To</th>
                <th className="px-4 py-3 text-2xs font-bold text-muted-foreground uppercase tracking-wider">Status</th>
                <th className="px-4 py-3 text-2xs font-bold text-muted-foreground uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map(r => (
                <tr
                  key={r.id}
                  className={cn(
                    "hover:bg-primary/[0.03] transition-colors",
                    selected.has(r.id) && "bg-primary-muted/40"
                  )}
                >
                  <td className="px-5 py-3">
                    <input
                      type="checkbox"
                      checked={selected.has(r.id)}
                      onChange={() => toggleSelect(r.id)}
                      className="rounded border-border cursor-pointer accent-primary"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-xs font-semibold text-foreground">{r.name}</p>
                    <p className="text-2xs text-muted-foreground font-mono">{r.customerId}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span className={cn("px-2 py-0.5 rounded-full text-2xs font-bold border", tierColor(r.currentTier))}>
                      {r.currentTier}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{r.lastReviewDate}</td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{r.dueDate}</td>
                  <td className="px-4 py-3">
                    {r.daysOverdue > 0 ? (
                      <span className="flex items-center gap-1 text-xs font-bold text-risk-high">
                        <span className="w-1.5 h-1.5 rounded-full bg-risk-high high-risk-pulse" />
                        {r.daysOverdue} days
                      </span>
                    ) : (
                      <span className="text-xs font-medium text-risk-clear">
                        Due in {Math.abs(r.daysOverdue)} days
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{r.assignedTo}</td>
                  <td className="px-4 py-3">
                    <span className={cn("px-2 py-0.5 rounded-full text-2xs font-bold border", STATUS_PILL[r.status])}>
                      {r.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <button className="px-2.5 py-1 rounded-lg bg-primary-muted text-primary text-2xs font-bold hover:bg-primary/20 transition-colors">
                      Begin Review
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={9} className="px-5 py-10 text-center">
                    <p className="text-sm font-semibold text-muted-foreground">No items match the current filters</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
