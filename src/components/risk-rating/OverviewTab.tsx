/* ─────────────────────────────────────────────
   Risk Rating — Tab 1: Overview
───────────────────────────────────────────── */
import { useState } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { Users, AlertTriangle, Clock, XCircle, ChevronUp, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  RATED_CUSTOMERS, RISK_DISTRIBUTION,
  type RatedCustomer, type RiskTier,
  tierColor, scoreColor,
} from "./risk-data";

/* ── Custom donut tooltip ── */
function DonutTooltip({ active, payload }: { active?: boolean; payload?: { payload: typeof RISK_DISTRIBUTION[0] }[] }) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-popover border border-border rounded-lg px-3 py-2 shadow-modal text-xs">
      <p className="font-bold text-foreground">{d.tier}</p>
      <p className="text-muted-foreground">{d.count.toLocaleString("en-IN")} customers</p>
      <p className="text-muted-foreground">{d.pct}%</p>
    </div>
  );
}

/* ── Sort ── */
type SortKey = "riskScore" | "lastRatedDate" | "nextReviewDue";
type SortDir = "asc" | "desc";

export function OverviewTab() {
  const [sortKey, setSortKey] = useState<SortKey>("riskScore");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [tierFilter, setTierFilter] = useState<RiskTier | "All">("All");
  const [selectedCustomer, setSelectedCustomer] = useState<RatedCustomer | null>(null);

  const cycleSort = (k: SortKey) => {
    if (sortKey === k) setSortDir(d => d === "asc" ? "desc" : "asc");
    else { setSortKey(k); setSortDir("desc"); }
  };

  const SortIcon = ({ col }: { col: SortKey }) =>
    sortKey === col
      ? sortDir === "desc" ? <ChevronDown size={12} className="text-primary" /> : <ChevronUp size={12} className="text-primary" />
      : <ChevronDown size={12} className="opacity-30" />;

  const filtered = [...RATED_CUSTOMERS]
    .filter(c => tierFilter === "All" || c.riskTier === tierFilter)
    .sort((a, b) => {
      if (sortKey === "riskScore") return sortDir === "desc" ? b.riskScore - a.riskScore : a.riskScore - b.riskScore;
      const av = sortKey === "lastRatedDate" ? a.lastRatedDate : a.nextReviewDue;
      const bv = sortKey === "lastRatedDate" ? b.lastRatedDate : b.nextReviewDue;
      return sortDir === "desc" ? bv.localeCompare(av) : av.localeCompare(bv);
    });

  const SUMMARY = [
    { label: "Total Customers Rated", value: "18,140", icon: Users, bg: "bg-primary-muted", iconCls: "text-primary" },
    { label: "High Risk", value: "842", icon: AlertTriangle, bg: "bg-risk-high-bg", iconCls: "text-risk-high" },
    { label: "Due for Review This Month", value: "214", icon: Clock, bg: "bg-risk-medium-bg", iconCls: "text-risk-medium" },
    { label: "Overdue Reviews", value: "67", icon: XCircle, bg: "bg-risk-high-bg", iconCls: "text-risk-high", isAlert: true },
  ];

  return (
    <div className="space-y-5">

      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {SUMMARY.map(m => {
          const Icon = m.icon;
          return (
            <div key={m.label} className="bg-card border border-border rounded-xl px-4 py-3 flex items-center gap-3">
              <div className={cn("w-9 h-9 rounded-lg flex items-center justify-center shrink-0", m.bg)}>
                <Icon size={16} className={m.iconCls} />
              </div>
              <div className="min-w-0">
                <p className="text-2xs text-muted-foreground font-medium">{m.label}</p>
                <div className="flex items-center gap-2">
                  <p className="text-xl font-black text-foreground leading-tight">{m.value}</p>
                  {m.isAlert && (
                    <span className="px-1.5 py-0.5 rounded-full text-2xs font-bold bg-risk-high text-white">
                      Action Req.
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Donut chart + legend */}
      <div className="bg-card border border-border rounded-xl p-5">
        <h3 className="text-sm font-bold text-foreground mb-4">Risk Distribution — All Customers</h3>
        <div className="flex flex-col md:flex-row items-center gap-6">
          {/* Donut */}
          <div className="w-48 h-48 shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={RISK_DISTRIBUTION}
                  dataKey="count"
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={72}
                  paddingAngle={2}
                >
                  {RISK_DISTRIBUTION.map((d) => (
                    <Cell key={d.tier} fill={d.color} stroke="transparent" />
                  ))}
                </Pie>
                <Tooltip content={<DonutTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Legend table */}
          <div className="flex-1 w-full">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {RISK_DISTRIBUTION.map(d => (
                <button
                  key={d.tier}
                  onClick={() => setTierFilter(t => t === d.tier ? "All" : d.tier)}
                  className={cn(
                    "rounded-xl border p-3 text-left transition-all",
                    tierFilter === d.tier ? "border-primary shadow-sm" : "border-border hover:border-muted-foreground/40"
                  )}
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: d.color }} />
                    <span className="text-xs font-semibold text-foreground">{d.tier}</span>
                  </div>
                  <p className="text-xl font-black text-foreground leading-none">{d.count.toLocaleString("en-IN")}</p>
                  <p className="text-2xs text-muted-foreground mt-0.5">{d.pct}% of portfolio</p>
                </button>
              ))}
            </div>
            {tierFilter !== "All" && (
              <button
                onClick={() => setTierFilter("All")}
                className="mt-3 text-xs text-primary underline"
              >
                Clear tier filter
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Recently rated table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3 border-b border-border">
          <h3 className="text-sm font-bold text-foreground">
            Recently Rated Customers
            {tierFilter !== "All" && (
              <span className={cn("ml-2 px-2 py-0.5 rounded-full text-2xs border", tierColor(tierFilter as RiskTier))}>
                {tierFilter} only
              </span>
            )}
          </h3>
          <p className="text-2xs text-muted-foreground">{filtered.length} records</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[800px]">
            <thead>
              <tr className="bg-muted/50 border-b border-border">
                <th className="px-5 py-3 text-2xs font-bold text-muted-foreground uppercase tracking-wider">Customer</th>
                <th className="px-4 py-3 text-2xs font-bold text-muted-foreground uppercase tracking-wider">Segment</th>
                <th
                  className="px-4 py-3 text-2xs font-bold text-muted-foreground uppercase tracking-wider cursor-pointer hover:text-foreground"
                  onClick={() => cycleSort("riskScore")}
                >
                  <span className="flex items-center gap-1">Risk Score <SortIcon col="riskScore" /></span>
                </th>
                <th className="px-4 py-3 text-2xs font-bold text-muted-foreground uppercase tracking-wider">Tier</th>
                <th
                  className="px-4 py-3 text-2xs font-bold text-muted-foreground uppercase tracking-wider cursor-pointer hover:text-foreground"
                  onClick={() => cycleSort("lastRatedDate")}
                >
                  <span className="flex items-center gap-1">Last Rated <SortIcon col="lastRatedDate" /></span>
                </th>
                <th
                  className="px-4 py-3 text-2xs font-bold text-muted-foreground uppercase tracking-wider cursor-pointer hover:text-foreground"
                  onClick={() => cycleSort("nextReviewDue")}
                >
                  <span className="flex items-center gap-1">Next Review <SortIcon col="nextReviewDue" /></span>
                </th>
                <th className="px-4 py-3 text-2xs font-bold text-muted-foreground uppercase tracking-wider">Assigned To</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map(c => (
                <tr
                  key={c.id}
                  onClick={() => setSelectedCustomer(s => s?.id === c.id ? null : c)}
                  className="hover:bg-primary/[0.03] cursor-pointer transition-colors"
                >
                  <td className="px-5 py-3">
                    <p className="text-xs font-semibold text-foreground">{c.name}</p>
                    <p className="text-2xs text-muted-foreground font-mono mt-0.5">{c.customerId}</p>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{c.segment}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      {/* Mini score bar */}
                      <div className="w-16 h-1.5 rounded-full bg-muted overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{
                            width: `${c.riskScore}%`,
                            background: c.riskScore >= 75
                              ? "hsl(var(--risk-high))"
                              : c.riskScore >= 40
                              ? "hsl(var(--risk-medium))"
                              : "hsl(var(--risk-clear))"
                          }}
                        />
                      </div>
                      <span className={cn("px-2 py-0.5 rounded-full text-2xs font-bold border", scoreColor(c.riskScore))}>
                        {c.riskScore}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={cn("px-2 py-0.5 rounded-full text-2xs font-bold border", tierColor(c.riskTier))}>
                      {c.riskTier}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{c.lastRatedDate}</td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{c.nextReviewDue}</td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{c.assignedTo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Inline detail panel */}
      {selectedCustomer && (
        <div className="bg-card border border-border rounded-xl p-5 animate-fade-in">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-foreground">{selectedCustomer.name}</h3>
              <p className="text-2xs text-muted-foreground font-mono">{selectedCustomer.customerId} · {selectedCustomer.branch}</p>
            </div>
            <button onClick={() => setSelectedCustomer(null)} className="text-muted-foreground hover:text-foreground text-lg leading-none">×</button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              ["Account Type", selectedCustomer.accountType],
              ["Constitution", selectedCustomer.constitution],
              ["Onboarding Date", selectedCustomer.onboardingDate],
              ["Segment", selectedCustomer.segment],
              ["Risk Score", String(selectedCustomer.riskScore)],
              ["Risk Tier", selectedCustomer.riskTier],
              ["Last Rated", selectedCustomer.lastRatedDate],
              ["Next Review", selectedCustomer.nextReviewDue],
            ].map(([label, val]) => (
              <div key={label} className="bg-muted/40 rounded-lg p-3">
                <p className="text-2xs text-muted-foreground font-medium">{label}</p>
                <p className="text-xs font-semibold text-foreground mt-0.5">{val}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
