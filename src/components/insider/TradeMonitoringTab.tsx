/* ─────────────────────────────────────────────
   Insider Trading — Tab 1: Trade Monitoring
───────────────────────────────────────────── */
import { useState } from "react";
import {
  AlertTriangle, ChevronRight, Search, Filter, X,
  TrendingUp, TrendingDown, CheckCircle2, XCircle,
  AlertCircle, FileText, MessageSquare, Bell, ShieldOff,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { TRADES, type Trade, type TradingWindowStatus, type PreClearanceStatus } from "./insider-data";

/* ── helpers ── */
function fmtINR(n: number) {
  if (n >= 1_00_00_000) return `₹${(n / 1_00_00_000).toFixed(2)} Cr`;
  if (n >= 1_00_000) return `₹${(n / 1_00_000).toFixed(2)} L`;
  return `₹${n.toLocaleString("en-IN")}`;
}

const WINDOW_PILL: Record<TradingWindowStatus, string> = {
  Open:       "bg-risk-clear-bg text-risk-clear border-risk-clear/25",
  Closed:     "bg-risk-high-bg text-risk-high border-risk-high/25",
  Restricted: "bg-risk-medium-bg text-risk-medium border-risk-medium/25",
};

const PRE_PILL: Record<PreClearanceStatus, string> = {
  Obtained:       "bg-risk-clear-bg text-risk-clear border-risk-clear/25",
  "Not Required": "bg-muted text-muted-foreground border-border",
  Missing:        "bg-risk-high-bg text-risk-high border-risk-high/25",
};

/* ── Drawer ── */
function TradeDrawer({ trade, onClose }: { trade: Trade; onClose: () => void }) {
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState<string[]>(
    trade.explanation ? [`Employee explanation: ${trade.explanation}`] : []
  );

  const addNote = () => {
    if (!note.trim()) return;
    setNotes(p => [`${new Date().toLocaleTimeString("en-IN")} — ${note.trim()}`, ...p]);
    setNote("");
  };

  const windowViolation = trade.windowStatus === "Closed" && trade.alertFlag === "Yes";

  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <aside className="fixed top-0 right-0 h-full w-full max-w-[480px] z-50 bg-card border-l border-border shadow-2xl flex flex-col animate-fade-in overflow-hidden">
        {/* Header */}
        <div className="flex items-start justify-between px-5 py-4 border-b border-border shrink-0">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-mono text-sm font-black text-foreground">{trade.id}</span>
              <span className={cn("text-xs font-bold px-2 py-0.5 rounded-full border", WINDOW_PILL[trade.windowStatus])}>
                Window {trade.windowStatus}
              </span>
              {trade.alertFlag === "Yes" && (
                <span className="text-xs font-bold px-2 py-0.5 rounded-full border bg-risk-high-bg text-risk-high border-risk-high/25 flex items-center gap-1">
                  <AlertTriangle size={10} /> Flagged
                </span>
              )}
            </div>
            <p className="text-xs text-muted-foreground mt-1">{trade.employeeName} · {trade.designation}</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors">
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto scrollbar-thin p-5 space-y-5">

          {/* Window Violation Warning */}
          {windowViolation && (
            <div className="flex items-start gap-3 p-4 rounded-xl border border-risk-high/30 bg-risk-high-bg">
              <AlertTriangle size={18} className="text-risk-high mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-bold text-risk-high">Trading Window Violation</p>
                <p className="text-xs text-risk-high/80 mt-1">
                  This trade was executed during a <strong>Closed trading window</strong>.
                  This may constitute a violation of SEBI PIT Regulations 2015.
                </p>
              </div>
            </div>
          )}

          {/* Trade Details */}
          <section>
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Trade Details</p>
            <div className="rounded-lg border border-border overflow-hidden divide-y divide-border">
              {[
                ["Trade ID", trade.id],
                ["Security / Scrip", trade.scrip],
                ["Side", trade.side],
                ["Quantity", trade.quantity.toLocaleString("en-IN") + " shares"],
                ["Trade Value", fmtINR(trade.tradeValue)],
                ["Trade Date", trade.tradeDate],
              ].map(([l, v]) => (
                <div key={l} className="flex items-start justify-between gap-3 py-2.5 px-3">
                  <span className="text-xs text-muted-foreground shrink-0 w-36">{l}</span>
                  <span className="text-xs font-semibold text-foreground text-right">{v}</span>
                </div>
              ))}
              <div className="flex items-start justify-between gap-3 py-2.5 px-3">
                <span className="text-xs text-muted-foreground shrink-0 w-36">Pre-clearance</span>
                <span className={cn("text-xs font-bold px-2 py-0.5 rounded-full border", PRE_PILL[trade.preClearance])}>
                  {trade.preClearance}
                </span>
              </div>
              {trade.preClearanceRef && (
                <div className="flex items-start justify-between gap-3 py-2.5 px-3">
                  <span className="text-xs text-muted-foreground shrink-0 w-36">Clearance Ref</span>
                  <span className="text-xs font-semibold text-foreground font-mono text-right">{trade.preClearanceRef}</span>
                </div>
              )}
            </div>
          </section>

          {/* Employee Profile */}
          <section>
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Employee Profile</p>
            <div className="rounded-lg border border-border overflow-hidden divide-y divide-border">
              {[
                ["Name", trade.employeeName],
                ["Designation", trade.designation],
                ["PAN", trade.pan],
                ["DP Account", trade.dpId],
              ].map(([l, v]) => (
                <div key={l} className="flex items-start justify-between gap-3 py-2.5 px-3">
                  <span className="text-xs text-muted-foreground shrink-0 w-36">{l}</span>
                  <span className="text-xs font-semibold text-foreground text-right font-mono">{v}</span>
                </div>
              ))}
              <div className="flex items-start justify-between gap-3 py-2.5 px-3">
                <span className="text-xs text-muted-foreground shrink-0 w-36">UPSI Access</span>
                <span className={cn("flex items-center gap-1 text-xs font-bold",
                  trade.upsiAccess ? "text-risk-high" : "text-risk-clear"
                )}>
                  {trade.upsiAccess
                    ? <><AlertCircle size={11} /> Yes — UPSI Access</>
                    : <><CheckCircle2 size={11} /> No UPSI Access</>}
                </span>
              </div>
            </div>
          </section>

          {/* Investigation Notes */}
          <section>
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Investigation Notes</p>
            <div className="space-y-2">
              {notes.map((n, i) => (
                <div key={i} className="p-3 bg-primary-muted rounded-lg border border-primary/15 text-xs text-foreground leading-relaxed">
                  {n}
                </div>
              ))}
              <div className="flex gap-2">
                <textarea
                  value={note}
                  onChange={e => setNote(e.target.value)}
                  placeholder="Add investigation note…"
                  rows={2}
                  className="flex-1 px-3 py-2 rounded-lg border border-border bg-background text-xs text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none scrollbar-thin"
                />
                <button
                  onClick={addNote}
                  disabled={!note.trim()}
                  className="w-9 h-9 self-end rounded-lg bg-primary text-primary-foreground flex items-center justify-center disabled:opacity-40 hover:bg-primary-light transition-colors"
                >
                  <MessageSquare size={14} />
                </button>
              </div>
            </div>
          </section>
        </div>

        {/* Actions Footer */}
        <div className="px-4 py-3.5 border-t border-border bg-card shrink-0 space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <button className="h-9 rounded-lg bg-risk-high text-white text-xs font-bold hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5">
              <Bell size={13} /> Raise Alert
            </button>
            <button className="h-9 rounded-lg bg-risk-clear text-white text-xs font-bold hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5">
              <CheckCircle2 size={13} /> Mark Clear
            </button>
          </div>
          <button className="w-full h-9 rounded-lg border border-border text-foreground text-xs font-semibold hover:bg-muted transition-colors flex items-center justify-center gap-1.5">
            <FileText size={13} /> Request Explanation from Employee
          </button>
        </div>
      </aside>
    </>
  );
}

/* ── Main Tab ── */
export function TradeMonitoringTab() {
  const [search, setSearch] = useState("");
  const [windowFilter, setWindowFilter] = useState<"All" | TradingWindowStatus>("All");
  const [alertFilter, setAlertFilter] = useState<"All" | "Flagged">("All");
  const [selectedTrade, setSelectedTrade] = useState<Trade | null>(null);

  const filtered = TRADES.filter(t => {
    const q = search.toLowerCase();
    const matchQ = !q || t.employeeName.toLowerCase().includes(q) || t.scrip.toLowerCase().includes(q) || t.id.toLowerCase().includes(q);
    const matchW = windowFilter === "All" || t.windowStatus === windowFilter;
    const matchA = alertFilter === "All" || (alertFilter === "Flagged" && t.alertFlag === "Yes");
    return matchQ && matchW && matchA;
  });

  const flaggedCount = TRADES.filter(t => t.alertFlag === "Yes").length;

  return (
    <div className="space-y-4">
      {/* Stats strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Total Trades (MTD)", value: TRADES.length.toString(), color: "text-foreground" },
          { label: "Flagged Trades", value: flaggedCount.toString(), color: "text-risk-high" },
          { label: "Window Violations", value: "3", color: "text-risk-high" },
          { label: "Clearances Pending", value: "2", color: "text-risk-medium" },
        ].map(s => (
          <div key={s.label} className="bg-card border border-border rounded-lg p-3">
            <p className="text-xs text-muted-foreground">{s.label}</p>
            <p className={cn("text-2xl font-black mt-0.5", s.color)}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-48">
          <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search employee, scrip, trade ID…"
            className="input-base pl-7 h-8 text-xs"
          />
        </div>
        {(["All", "Open", "Closed", "Restricted"] as const).map(w => (
          <button
            key={w}
            onClick={() => setWindowFilter(w === "All" ? "All" : w as TradingWindowStatus)}
            className={cn(
              "h-8 px-3 rounded-lg border text-xs font-semibold transition-colors",
              windowFilter === w
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card text-muted-foreground border-border hover:border-primary/50"
            )}
          >
            {w === "All" ? "All Windows" : `Window ${w}`}
          </button>
        ))}
        <button
          onClick={() => setAlertFilter(p => p === "All" ? "Flagged" : "All")}
          className={cn(
            "h-8 px-3 rounded-lg border text-xs font-semibold transition-colors flex items-center gap-1.5",
            alertFilter === "Flagged"
              ? "bg-risk-high text-white border-risk-high"
              : "bg-card text-muted-foreground border-border hover:border-risk-high/50"
          )}
        >
          <AlertTriangle size={11} /> Flagged Only
        </button>
      </div>

      {/* Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                {["Trade ID", "Employee", "Scrip", "Side", "Quantity", "Trade Value", "Date", "Window", "Pre-clearance", "Alert"].map(h => (
                  <th key={h} className="text-left px-3 py-3 text-xs font-bold text-muted-foreground uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
                <th className="px-3 py-3 w-10" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map(trade => (
                <tr
                  key={trade.id}
                  onClick={() => setSelectedTrade(trade)}
                  className={cn(
                    "cursor-pointer transition-colors hover:bg-muted/30",
                    trade.alertFlag === "Yes" && "bg-risk-high-bg/30 hover:bg-risk-high-bg/50"
                  )}
                >
                  <td className="px-3 py-3 font-mono font-semibold text-foreground whitespace-nowrap">{trade.id}</td>
                  <td className="px-3 py-3 whitespace-nowrap">
                    <p className="font-semibold text-foreground">{trade.employeeName}</p>
                    <p className="text-muted-foreground text-xs">{trade.designation}</p>
                  </td>
                  <td className="px-3 py-3 font-bold text-primary whitespace-nowrap">{trade.scrip}</td>
                  <td className="px-3 py-3 whitespace-nowrap">
                    <span className={cn("flex items-center gap-1 font-bold",
                      trade.side === "Buy" ? "text-risk-clear" : "text-risk-high"
                    )}>
                      {trade.side === "Buy" ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                      {trade.side}
                    </span>
                  </td>
                  <td className="px-3 py-3 font-semibold text-foreground whitespace-nowrap">{trade.quantity.toLocaleString("en-IN")}</td>
                  <td className="px-3 py-3 font-bold text-foreground whitespace-nowrap">{fmtINR(trade.tradeValue)}</td>
                  <td className="px-3 py-3 text-muted-foreground whitespace-nowrap">{trade.tradeDate}</td>
                  <td className="px-3 py-3 whitespace-nowrap">
                    <span className={cn("text-xs font-bold px-2 py-0.5 rounded-full border", WINDOW_PILL[trade.windowStatus])}>
                      {trade.windowStatus}
                    </span>
                  </td>
                  <td className="px-3 py-3 whitespace-nowrap">
                    <span className={cn("text-xs font-bold px-2 py-0.5 rounded-full border", PRE_PILL[trade.preClearance])}>
                      {trade.preClearance}
                    </span>
                  </td>
                  <td className="px-3 py-3 whitespace-nowrap">
                    {trade.alertFlag === "Yes"
                      ? <AlertTriangle size={15} className="text-risk-high" />
                      : <CheckCircle2 size={15} className="text-risk-clear" />
                    }
                  </td>
                  <td className="px-3 py-3">
                    <ChevronRight size={14} className="text-muted-foreground" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="py-12 text-center text-sm text-muted-foreground">No trades match your filters.</div>
        )}
      </div>

      {selectedTrade && <TradeDrawer trade={selectedTrade} onClose={() => setSelectedTrade(null)} />}
    </div>
  );
}
