/* ─────────────────────────────────────────────
   Insider Trading — Tab 2: Designated Persons
───────────────────────────────────────────── */
import { useState } from "react";
import {
  Search, Plus, X, ChevronRight, UserCheck, Clock,
  LogOut, ShieldCheck, AlertTriangle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { DESIGNATED_PERSONS, TRADES, type DesignatedPerson, type DPStatus } from "./insider-data";

const STATUS_PILL: Record<DPStatus, string> = {
  Active:    "bg-risk-clear-bg text-risk-clear border-risk-clear/25",
  "On Leave":"bg-risk-medium-bg text-risk-medium border-risk-medium/25",
  Exited:    "bg-muted text-muted-foreground border-border",
};
const STATUS_ICON: Record<DPStatus, React.ElementType> = {
  Active:    UserCheck,
  "On Leave": Clock,
  Exited:    LogOut,
};

const ACCESS_PILL: Record<string, string> = {
  "Level 1 — Board":       "bg-risk-high-bg text-risk-high border-risk-high/25",
  "Level 2 — Senior Mgmt": "bg-risk-medium-bg text-risk-medium border-risk-medium/25",
  "Level 3 — KMP":         "bg-risk-low-bg text-risk-low border-risk-low/25",
  "Level 4 — Connected":   "bg-muted text-muted-foreground border-border",
};

function DPDrawer({ dp, onClose }: { dp: DesignatedPerson; onClose: () => void }) {
  const trades = TRADES.filter(t => t.employeeName === dp.name);

  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <aside className="fixed top-0 right-0 h-full w-full max-w-[480px] z-50 bg-card border-l border-border shadow-2xl flex flex-col animate-fade-in overflow-hidden">
        {/* Header */}
        <div className="flex items-start justify-between px-5 py-4 border-b border-border shrink-0">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-bold text-sm text-foreground">{dp.name}</span>
              <span className={cn("text-xs font-bold px-2 py-0.5 rounded-full border", STATUS_PILL[dp.status])}>
                {dp.status}
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">{dp.designation} · {dp.department}</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors">
            <X size={16} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto scrollbar-thin p-5 space-y-5">
          {/* Access Level */}
          <div className={cn("flex items-center gap-3 p-4 rounded-xl border", ACCESS_PILL[dp.accessLevel])}>
            <ShieldCheck size={20} className="shrink-0" />
            <div>
              <p className="text-sm font-bold">{dp.accessLevel}</p>
              <p className="text-xs mt-0.5 opacity-80">Has access to Unpublished Price Sensitive Information</p>
            </div>
          </div>

          {/* Profile */}
          <section>
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Profile</p>
            <div className="rounded-lg border border-border overflow-hidden divide-y divide-border">
              {[
                ["Employee ID", dp.id],
                ["PAN", dp.pan],
                ["DP Account", dp.dpAccount],
                ["Join Date", dp.joinDate],
                ["Trades (This Year)", dp.tradesThisYear.toString()],
                ["Last Trade", dp.lastTrade],
                ["Pending Clearances", dp.pendingClearances.toString()],
              ].map(([l, v]) => (
                <div key={l} className="flex items-start justify-between gap-3 py-2.5 px-3">
                  <span className="text-xs text-muted-foreground shrink-0 w-40">{l}</span>
                  <span className="text-xs font-semibold text-foreground text-right font-mono">{v}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Pending Clearances Warning */}
          {dp.pendingClearances > 0 && (
            <div className="flex items-start gap-3 p-3 rounded-xl border border-risk-medium/30 bg-risk-medium-bg">
              <AlertTriangle size={15} className="text-risk-medium mt-0.5 shrink-0" />
              <p className="text-xs text-risk-medium font-semibold">
                {dp.pendingClearances} pre-clearance request{dp.pendingClearances > 1 ? "s" : ""} pending approval
              </p>
            </div>
          )}

          {/* Trade History */}
          <section>
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Recent Trades</p>
            {trades.length === 0 ? (
              <p className="text-xs text-muted-foreground text-center py-6 bg-muted/20 rounded-lg border border-border">
                No trades in current monitoring window
              </p>
            ) : (
              <div className="rounded-lg border border-border overflow-hidden divide-y divide-border">
                {trades.map(t => (
                  <div key={t.id} className={cn("flex items-center gap-3 px-3 py-3",
                    t.alertFlag === "Yes" && "bg-risk-high-bg/40"
                  )}>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-foreground">{t.id}</span>
                        {t.alertFlag === "Yes" && <AlertTriangle size={11} className="text-risk-high" />}
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">{t.scrip} · {t.side} · {t.tradeDate}</p>
                    </div>
                    <span className={cn("text-xs font-bold px-2 py-0.5 rounded-full border shrink-0",
                      t.windowStatus === "Closed" ? "bg-risk-high-bg text-risk-high border-risk-high/25" : "bg-risk-clear-bg text-risk-clear border-risk-clear/25"
                    )}>
                      {t.windowStatus}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        <div className="px-4 py-3.5 border-t border-border bg-card shrink-0 grid grid-cols-2 gap-2">
          <button className="h-9 rounded-lg bg-primary text-primary-foreground text-xs font-bold hover:bg-primary-light transition-colors">
            Edit Profile
          </button>
          <button className="h-9 rounded-lg border border-border text-foreground text-xs font-semibold hover:bg-muted transition-colors">
            View Pre-clearances
          </button>
        </div>
      </aside>
    </>
  );
}

export function DesignatedPersonsTab() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | DPStatus>("All");
  const [selected, setSelected] = useState<DesignatedPerson | null>(null);

  const filtered = DESIGNATED_PERSONS.filter(dp => {
    const q = search.toLowerCase();
    const matchQ = !q || dp.name.toLowerCase().includes(q) || dp.department.toLowerCase().includes(q) || dp.designation.toLowerCase().includes(q);
    const matchS = statusFilter === "All" || dp.status === statusFilter;
    return matchQ && matchS;
  });

  return (
    <div className="space-y-4">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Total Designated Persons", value: DESIGNATED_PERSONS.length.toString() },
          { label: "Active", value: DESIGNATED_PERSONS.filter(d => d.status === "Active").length.toString() },
          { label: "Pending Clearances", value: DESIGNATED_PERSONS.reduce((s, d) => s + d.pendingClearances, 0).toString() },
        ].map(s => (
          <div key={s.label} className="bg-card border border-border rounded-lg p-3">
            <p className="text-xs text-muted-foreground">{s.label}</p>
            <p className="text-2xl font-black text-foreground mt-0.5">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-48">
          <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search name, department…"
            className="input-base pl-7 h-8 text-xs"
          />
        </div>
        {(["All", "Active", "On Leave", "Exited"] as const).map(s => (
          <button
            key={s}
            onClick={() => setStatusFilter(s === "All" ? "All" : s as DPStatus)}
            className={cn(
              "h-8 px-3 rounded-lg border text-xs font-semibold transition-colors",
              statusFilter === s
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card text-muted-foreground border-border hover:border-primary/50"
            )}
          >{s}</button>
        ))}
        <button className="h-8 px-3 rounded-lg bg-primary text-primary-foreground text-xs font-bold flex items-center gap-1.5 ml-auto hover:bg-primary-light transition-colors">
          <Plus size={13} /> Add Designated Person
        </button>
      </div>

      {/* Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                {["Employee Name", "Designation", "Department", "Access Level", "PAN", "DP Account", "Status", "Pending"].map(h => (
                  <th key={h} className="text-left px-3 py-3 text-xs font-bold text-muted-foreground uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
                <th className="px-3 py-3 w-8" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map(dp => {
                const StatusIcon = STATUS_ICON[dp.status];
                return (
                  <tr key={dp.id} onClick={() => setSelected(dp)} className="cursor-pointer hover:bg-muted/30 transition-colors">
                    <td className="px-3 py-3 font-semibold text-foreground whitespace-nowrap">{dp.name}</td>
                    <td className="px-3 py-3 text-muted-foreground whitespace-nowrap">{dp.designation}</td>
                    <td className="px-3 py-3 text-muted-foreground whitespace-nowrap">{dp.department}</td>
                    <td className="px-3 py-3 whitespace-nowrap">
                      <span className={cn("text-xs font-bold px-2 py-0.5 rounded-full border", ACCESS_PILL[dp.accessLevel])}>
                        {dp.accessLevel}
                      </span>
                    </td>
                    <td className="px-3 py-3 font-mono text-muted-foreground whitespace-nowrap">{dp.pan}</td>
                    <td className="px-3 py-3 font-mono text-muted-foreground whitespace-nowrap">{dp.dpAccount}</td>
                    <td className="px-3 py-3 whitespace-nowrap">
                      <span className={cn("flex items-center gap-1.5 text-xs font-bold px-2 py-0.5 rounded-full border w-fit", STATUS_PILL[dp.status])}>
                        <StatusIcon size={10} /> {dp.status}
                      </span>
                    </td>
                    <td className="px-3 py-3 whitespace-nowrap">
                      {dp.pendingClearances > 0
                        ? <span className="text-xs font-bold text-risk-medium">{dp.pendingClearances}</span>
                        : <span className="text-xs text-muted-foreground">—</span>
                      }
                    </td>
                    <td className="px-3 py-3"><ChevronRight size={14} className="text-muted-foreground" /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {selected && <DPDrawer dp={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
