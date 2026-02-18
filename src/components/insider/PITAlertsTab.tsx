/* ─────────────────────────────────────────────
   Insider Trading — Tab 5: PIT Alerts
───────────────────────────────────────────── */
import { useState } from "react";
import {
  AlertTriangle, ChevronRight, X, CheckCircle2,
  Clock, ArrowUpRight, MessageSquare, Plus,
  ShieldAlert, TrendingUp, Activity,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { PIT_ALERTS, type PITAlert, type Severity, type PITAlertStatus, type PITAlertType } from "./insider-data";

const SEVERITY_PILL: Record<Severity, string> = {
  High:   "bg-risk-high-bg text-risk-high border-risk-high/25",
  Medium: "bg-risk-medium-bg text-risk-medium border-risk-medium/25",
  Low:    "bg-risk-low-bg text-risk-low border-risk-low/25",
};

const STATUS_PILL: Record<PITAlertStatus, string> = {
  Open:          "bg-risk-high-bg text-risk-high border-risk-high/25",
  "Under Review":"bg-risk-medium-bg text-risk-medium border-risk-medium/25",
  Escalated:     "bg-accent-muted text-accent border-accent/25",
  Closed:        "bg-risk-clear-bg text-risk-clear border-risk-clear/25",
};

const TYPE_ICON: Record<PITAlertType, React.ElementType> = {
  "Trading Window Violation": ShieldAlert,
  "Pre-clearance Missing":    AlertTriangle,
  "Excessive Trading":        TrendingUp,
  "Pattern Anomaly":          Activity,
  "Contra Trade":             ArrowUpRight,
};

function AlertDrawer({ alert, onClose }: { alert: PITAlert; onClose: () => void }) {
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState<string[]>(alert.investigationNotes);

  const addNote = () => {
    if (!note.trim()) return;
    setNotes(p => [`${new Date().toLocaleTimeString("en-IN")} — ${note.trim()}`, ...p]);
    setNote("");
  };

  const TypeIcon = TYPE_ICON[alert.type];

  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <aside className="fixed top-0 right-0 h-full w-full max-w-[480px] z-50 bg-card border-l border-border shadow-2xl flex flex-col animate-fade-in overflow-hidden">
        <div className="flex items-start justify-between px-5 py-4 border-b border-border shrink-0">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-mono text-sm font-black text-foreground">{alert.id}</span>
              <span className={cn("text-xs font-bold px-2 py-0.5 rounded-full border", SEVERITY_PILL[alert.severity])}>
                {alert.severity} Severity
              </span>
              <span className={cn("text-xs font-bold px-2 py-0.5 rounded-full border", STATUS_PILL[alert.status])}>
                {alert.status}
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">{alert.type}</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors">
            <X size={16} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto scrollbar-thin p-5 space-y-5">
          {/* Alert type card */}
          <div className={cn("flex items-start gap-3 p-4 rounded-xl border",
            alert.severity === "High"
              ? "border-risk-high/30 bg-risk-high-bg"
              : "border-risk-medium/30 bg-risk-medium-bg"
          )}>
            <TypeIcon size={20} className={alert.severity === "High" ? "text-risk-high mt-0.5 shrink-0" : "text-risk-medium mt-0.5 shrink-0"} />
            <div>
              <p className={cn("text-sm font-bold", alert.severity === "High" ? "text-risk-high" : "text-risk-medium")}>
                {alert.type}
              </p>
              <p className={cn("text-xs mt-1 leading-relaxed", alert.severity === "High" ? "text-risk-high/80" : "text-risk-medium/80")}>
                {alert.description}
              </p>
            </div>
          </div>

          {/* Details */}
          <section>
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Alert Details</p>
            <div className="rounded-lg border border-border overflow-hidden divide-y divide-border">
              {[
                ["Alert ID", alert.id],
                ["Employee", alert.employeeName],
                ["Designation", alert.designation],
                ["Scrip / Security", alert.scrip],
                ["Related Trade ID", alert.tradeId],
                ["Date Detected", alert.date],
                ["Assigned To", alert.assignedTo ?? "Unassigned"],
              ].map(([l, v]) => (
                <div key={l} className="flex items-start justify-between gap-3 py-2.5 px-3">
                  <span className="text-xs text-muted-foreground shrink-0 w-40">{l}</span>
                  <span className={cn("text-xs font-semibold text-right",
                    l === "Assigned To" && !alert.assignedTo ? "text-muted-foreground italic" : "text-foreground"
                  )}>{v}</span>
                </div>
              ))}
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
                  <Plus size={14} />
                </button>
              </div>
            </div>
          </section>
        </div>

        <div className="px-4 py-3.5 border-t border-border bg-card shrink-0 space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <button className="h-9 rounded-lg bg-risk-high text-white text-xs font-bold hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5">
              <ArrowUpRight size={13} /> Escalate to SEBI
            </button>
            <button className="h-9 rounded-lg border border-border text-foreground text-xs font-semibold hover:bg-muted transition-colors flex items-center justify-center gap-1.5">
              <MessageSquare size={13} /> Request Explanation
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button className="h-8 rounded-lg border border-border text-foreground text-xs font-semibold hover:bg-muted transition-colors flex items-center justify-center gap-1.5">
              <Clock size={12} /> Mark Under Review
            </button>
            <button className="h-8 rounded-lg border border-border text-risk-clear text-xs font-semibold hover:bg-risk-clear-bg transition-colors flex items-center justify-center gap-1.5">
              <CheckCircle2 size={12} /> Close Alert
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}

export function PITAlertsTab() {
  const [search, setSearch] = useState("");
  const [severityFilter, setSeverityFilter] = useState<"All" | Severity>("All");
  const [statusFilter, setStatusFilter] = useState<"All" | PITAlertStatus>("All");
  const [selected, setSelected] = useState<PITAlert | null>(null);

  const filtered = PIT_ALERTS.filter(a => {
    const q = search.toLowerCase();
    const matchQ = !q || a.employeeName.toLowerCase().includes(q) || a.id.toLowerCase().includes(q) || a.scrip.toLowerCase().includes(q);
    const matchSev = severityFilter === "All" || a.severity === severityFilter;
    const matchStat = statusFilter === "All" || a.status === statusFilter;
    return matchQ && matchSev && matchStat;
  });

  const openCount = PIT_ALERTS.filter(a => a.status === "Open").length;
  const highCount = PIT_ALERTS.filter(a => a.severity === "High").length;
  const escalatedCount = PIT_ALERTS.filter(a => a.status === "Escalated").length;

  return (
    <div className="space-y-4">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Total Alerts (YTD)", value: PIT_ALERTS.length.toString(), color: "text-foreground" },
          { label: "Open Alerts", value: openCount.toString(), color: "text-risk-high" },
          { label: "High Severity", value: highCount.toString(), color: "text-risk-high" },
          { label: "Escalated", value: escalatedCount.toString(), color: "text-accent" },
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
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search employee, alert ID, scrip…"
            className="input-base pl-3 h-8 text-xs"
          />
        </div>
        {(["All", "High", "Medium", "Low"] as const).map(s => (
          <button
            key={s}
            onClick={() => setSeverityFilter(s === "All" ? "All" : s as Severity)}
            className={cn(
              "h-8 px-3 rounded-lg border text-xs font-semibold transition-colors",
              severityFilter === s
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card text-muted-foreground border-border hover:border-primary/50"
            )}
          >{s === "All" ? "All Severities" : s}</button>
        ))}
        <select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value as "All" | PITAlertStatus)}
          className="input-base h-8 text-xs w-auto px-2"
        >
          {["All", "Open", "Under Review", "Escalated", "Closed"].map(s => (
            <option key={s} value={s}>{s === "All" ? "All Statuses" : s}</option>
          ))}
        </select>
      </div>

      {/* Alerts Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                {["Alert ID", "Type", "Employee", "Scrip", "Severity", "Status", "Date"].map(h => (
                  <th key={h} className="text-left px-3 py-3 text-xs font-bold text-muted-foreground uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
                <th className="px-3 py-3 w-8" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map(alert => {
                const TypeIcon = TYPE_ICON[alert.type];
                return (
                  <tr
                    key={alert.id}
                    onClick={() => setSelected(alert)}
                    className={cn(
                      "cursor-pointer transition-colors hover:bg-muted/30",
                      alert.severity === "High" && alert.status === "Open" && "bg-risk-high-bg/20 hover:bg-risk-high-bg/40"
                    )}
                  >
                    <td className="px-3 py-3 font-mono font-semibold text-foreground whitespace-nowrap">{alert.id}</td>
                    <td className="px-3 py-3 whitespace-nowrap">
                      <span className="flex items-center gap-1.5 text-muted-foreground">
                        <TypeIcon size={13} className="shrink-0 text-primary" />
                        <span className="truncate max-w-[160px]">{alert.type}</span>
                      </span>
                    </td>
                    <td className="px-3 py-3 whitespace-nowrap">
                      <p className="font-semibold text-foreground">{alert.employeeName}</p>
                      <p className="text-muted-foreground">{alert.designation}</p>
                    </td>
                    <td className="px-3 py-3 font-bold text-primary whitespace-nowrap">{alert.scrip}</td>
                    <td className="px-3 py-3 whitespace-nowrap">
                      <span className={cn("text-xs font-bold px-2 py-0.5 rounded-full border", SEVERITY_PILL[alert.severity])}>
                        {alert.severity}
                      </span>
                    </td>
                    <td className="px-3 py-3 whitespace-nowrap">
                      <span className={cn("text-xs font-bold px-2 py-0.5 rounded-full border", STATUS_PILL[alert.status])}>
                        {alert.status}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-muted-foreground whitespace-nowrap">{alert.date}</td>
                    <td className="px-3 py-3"><ChevronRight size={14} className="text-muted-foreground" /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="py-12 text-center text-sm text-muted-foreground">No alerts match your filters.</div>
        )}
      </div>

      {selected && <AlertDrawer alert={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
