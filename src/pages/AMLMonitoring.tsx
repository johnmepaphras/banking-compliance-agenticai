/* ─────────────────────────────────────────────
   AML & Transaction Monitoring — Main Page
───────────────────────────────────────────── */
import { useState, useMemo } from "react";
import {
  Shield, Download, X, Search, Filter,
  Eye, UserPlus, ChevronDown, ChevronUp,
  AlertTriangle, FileText, Users, CheckCircle2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { CaseDrawer } from "@/components/aml/CaseDrawer";
import { RuleEngineTab } from "@/components/aml/RuleEngineTab";
import { AML_ALERTS, ANALYSTS, ALERT_TYPES, type AMLAlert, type AlertStatus, type RiskLevel } from "@/components/aml/aml-data";

/* ─── helpers ─── */
const STATUS_PILL: Record<AlertStatus, string> = {
  Open:           "bg-risk-high-bg text-risk-high border-risk-high/25",
  "Under Review": "bg-risk-medium-bg text-risk-medium border-risk-medium/25",
  Escalated:      "bg-accent-muted text-accent border-accent/25",
  Closed:         "bg-risk-clear-bg text-risk-clear border-risk-clear/25",
};

function riskScoreStyle(s: number): string {
  if (s >= 75) return "text-risk-high bg-risk-high-bg border-risk-high/30";
  if (s >= 40) return "text-risk-medium bg-risk-medium-bg border-risk-medium/30";
  return "text-risk-clear bg-risk-clear-bg border-risk-clear/30";
}

const PAGE_TABS = [
  { id: "alerts",  label: "Alerts Inventory",    icon: Shield },
  { id: "rules",   label: "Detection Rule Engine", icon: FileText },
];

/* ─── Sort indicator ─── */
type SortKey = "riskScore" | "lastUpdated" | "amount";
type SortDir = "asc" | "desc";

/* ─────────────────────────────────────────────
   Main Component
───────────────────────────────────────────── */
export default function AMLMonitoring() {
  /* Tabs */
  const [tab, setTab] = useState<"alerts" | "rules">("alerts");

  /* Filters */
  const [riskFilter, setRiskFilter]     = useState<RiskLevel | "All">("All");
  const [statusFilter, setStatusFilter] = useState<AlertStatus | "All">("All");
  const [typeFilter, setTypeFilter]     = useState("All Types");
  const [analystFilter, setAnalystFilter] = useState("All Analysts");
  const [searchTerm, setSearchTerm]     = useState("");
  const [filtersOpen, setFiltersOpen]   = useState(false);

  /* Sort */
  const [sortKey, setSortKey] = useState<SortKey>("riskScore");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  /* Drawer */
  const [selectedAlert, setSelectedAlert] = useState<AMLAlert | null>(null);

  const cycleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortKey(key); setSortDir("desc"); }
  };

  const SortIcon = ({ col }: { col: SortKey }) =>
    sortKey === col
      ? sortDir === "desc"
        ? <ChevronDown size={12} className="text-primary" />
        : <ChevronUp size={12} className="text-primary" />
      : <ChevronDown size={12} className="opacity-30" />;

  /* Filtered & sorted data */
  const filtered = useMemo(() => {
    let rows = [...AML_ALERTS];

    if (riskFilter !== "All") {
      rows = rows.filter((r) =>
        riskFilter === "High" ? r.riskScore >= 75 :
        riskFilter === "Medium" ? r.riskScore >= 40 && r.riskScore < 75 :
        r.riskScore < 40
      );
    }
    if (statusFilter !== "All") rows = rows.filter((r) => r.status === statusFilter);
    if (typeFilter !== "All Types") rows = rows.filter((r) => r.alertType === typeFilter);
    if (analystFilter !== "All Analysts") rows = rows.filter((r) => r.assignedTo === analystFilter);
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      rows = rows.filter(
        (r) => r.id.toLowerCase().includes(q) || r.customer.toLowerCase().includes(q)
      );
    }

    rows.sort((a, b) => {
      let av = 0, bv = 0;
      if (sortKey === "riskScore") { av = a.riskScore; bv = b.riskScore; }
      else if (sortKey === "amount") {
        av = parseFloat(a.amount.replace(/[₹,]/g, ""));
        bv = parseFloat(b.amount.replace(/[₹,]/g, ""));
      }
      return sortDir === "desc" ? bv - av : av - bv;
    });

    return rows;
  }, [riskFilter, statusFilter, typeFilter, analystFilter, searchTerm, sortKey, sortDir]);

  const clearFilters = () => {
    setRiskFilter("All"); setStatusFilter("All");
    setTypeFilter("All Types"); setAnalystFilter("All Analysts");
    setSearchTerm("");
  };

  const hasFilter = riskFilter !== "All" || statusFilter !== "All" ||
    typeFilter !== "All Types" || analystFilter !== "All Analysts" || !!searchTerm;

  return (
    <div className="space-y-5 animate-fade-in">

      {/* ── PAGE HEADER ── */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center shrink-0">
              <Shield size={15} className="text-white" />
            </div>
            <h1 className="text-xl font-black text-foreground tracking-tight">
              AML — Transaction Monitoring
            </h1>
          </div>
          <p className="text-xs text-muted-foreground ml-10">
            PMLA 2002 &nbsp;|&nbsp; RBI AML/CFT Circulars &nbsp;|&nbsp; FIU-IND Reporting
          </p>
        </div>
        <button className="flex items-center gap-2 h-9 px-3.5 rounded-lg border border-border bg-card text-foreground text-xs font-semibold hover:bg-muted transition-colors shrink-0 self-start">
          <Download size={14} />
          Export CSV
        </button>
      </div>

      {/* ── SUMMARY STRIP ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: "Total Alerts",    value: "1,240", icon: Shield,       iconBg: "bg-primary-muted",   iconColor: "text-primary",       delta: "+48 today" },
          { label: "High Risk",       value: "156",   icon: AlertTriangle, iconBg: "bg-risk-high-bg",   iconColor: "text-risk-high",     delta: "↑ 12 new" },
          { label: "Pending Review",  value: "342",   icon: Users,         iconBg: "bg-risk-medium-bg", iconColor: "text-risk-medium",   delta: "Avg age: 2.4 days" },
          { label: "Closed Today",    value: "48",    icon: CheckCircle2,  iconBg: "bg-risk-clear-bg",  iconColor: "text-risk-clear",    delta: "↓ False +ve 14%" },
        ].map((m) => {
          const Icon = m.icon;
          return (
            <div key={m.label} className="bg-card border border-border rounded-xl px-4 py-3 flex items-center gap-3">
              <div className={cn("w-9 h-9 rounded-lg flex items-center justify-center shrink-0", m.iconBg)}>
                <Icon size={16} className={m.iconColor} />
              </div>
              <div className="min-w-0">
                <p className="text-2xs text-muted-foreground font-medium">{m.label}</p>
                <p className="text-xl font-black text-foreground leading-tight">{m.value}</p>
                <p className="text-2xs text-muted-foreground leading-none mt-0.5">{m.delta}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── PAGE TABS ── */}
      <div className="flex items-center gap-1 border-b border-border">
        {PAGE_TABS.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id as "alerts" | "rules")}
              className={cn(
                "flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold border-b-2 -mb-px transition-colors",
                tab === t.id
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon size={13} />
              {t.label}
            </button>
          );
        })}
      </div>

      {tab === "rules" ? (
        <RuleEngineTab />
      ) : (
        <div className="space-y-4">

          {/* ── FILTER BAR ── */}
          <div className="bg-card border border-border rounded-xl p-4 space-y-3">
            {/* Search + filter toggle row */}
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search by Alert ID or Customer Name…"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="input-base pl-9 h-9"
                />
              </div>
              <button
                onClick={() => setFiltersOpen((p) => !p)}
                className={cn(
                  "flex items-center gap-2 h-9 px-3.5 rounded-lg border text-xs font-semibold transition-colors shrink-0",
                  filtersOpen || hasFilter
                    ? "border-primary bg-primary-muted text-primary"
                    : "border-border bg-background text-foreground hover:bg-muted"
                )}
              >
                <Filter size={13} />
                Filters
                {hasFilter && (
                  <span className="w-4 h-4 rounded-full bg-primary text-primary-foreground text-2xs flex items-center justify-center font-black">
                    !
                  </span>
                )}
              </button>
              {hasFilter && (
                <button
                  onClick={clearFilters}
                  className="flex items-center gap-1.5 h-9 px-3 rounded-lg border border-border text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-muted transition-colors shrink-0"
                >
                  <X size={13} /> Clear
                </button>
              )}
            </div>

            {/* Expanded filters */}
            {filtersOpen && (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-2 border-t border-border animate-fade-in">
                {/* Risk Level */}
                <div className="space-y-1.5">
                  <label className="text-2xs font-bold text-muted-foreground uppercase tracking-wider">Risk Level</label>
                  <div className="flex flex-wrap gap-1">
                    {(["All", "High", "Medium", "Low"] as const).map((v) => (
                      <button
                        key={v}
                        onClick={() => setRiskFilter(v)}
                        className={cn(
                          "px-2.5 py-1 rounded-full text-2xs font-bold border transition-colors",
                          riskFilter === v
                            ? v === "High" ? "bg-risk-high text-white border-risk-high"
                            : v === "Medium" ? "bg-risk-medium text-white border-risk-medium"
                            : v === "Low" ? "bg-risk-low text-white border-risk-low"
                            : "bg-primary text-primary-foreground border-primary"
                            : "border-border text-muted-foreground hover:border-foreground"
                        )}
                      >{v}</button>
                    ))}
                  </div>
                </div>

                {/* Status */}
                <div className="space-y-1.5">
                  <label className="text-2xs font-bold text-muted-foreground uppercase tracking-wider">Status</label>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value as AlertStatus | "All")}
                    className="input-base h-8 text-xs"
                  >
                    <option value="All">All Statuses</option>
                    <option>Open</option>
                    <option>Under Review</option>
                    <option>Escalated</option>
                    <option>Closed</option>
                  </select>
                </div>

                {/* Alert Type */}
                <div className="space-y-1.5">
                  <label className="text-2xs font-bold text-muted-foreground uppercase tracking-wider">Alert Type</label>
                  <select
                    value={typeFilter}
                    onChange={(e) => setTypeFilter(e.target.value)}
                    className="input-base h-8 text-xs"
                  >
                    {ALERT_TYPES.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </div>

                {/* Assigned Analyst */}
                <div className="space-y-1.5">
                  <label className="text-2xs font-bold text-muted-foreground uppercase tracking-wider">Assigned Analyst</label>
                  <select
                    value={analystFilter}
                    onChange={(e) => setAnalystFilter(e.target.value)}
                    className="input-base h-8 text-xs"
                  >
                    {ANALYSTS.map((a) => <option key={a}>{a}</option>)}
                  </select>
                </div>
              </div>
            )}
          </div>

          {/* ── ALERTS TABLE ── */}
          <div className="bg-card border border-border rounded-xl overflow-hidden">
            {/* Table toolbar */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-border">
              <p className="text-xs text-muted-foreground">
                <span className="font-bold text-foreground">{filtered.length}</span> alerts
                {hasFilter && " matching current filters"}
              </p>
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1.5 text-2xs font-bold text-status-active">
                  <span className="w-1.5 h-1.5 rounded-full bg-status-active animate-pulse-soft" />
                  Real-time
                </span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left min-w-[960px]">
                <thead>
                  <tr className="bg-muted/50 border-b border-border">
                    <th className="px-5 py-3 text-2xs font-bold text-muted-foreground uppercase tracking-wider">Alert ID</th>
                    <th className="px-4 py-3 text-2xs font-bold text-muted-foreground uppercase tracking-wider">Customer</th>
                    <th className="px-4 py-3 text-2xs font-bold text-muted-foreground uppercase tracking-wider">Alert Type</th>
                    <th
                      className="px-4 py-3 text-2xs font-bold text-muted-foreground uppercase tracking-wider cursor-pointer hover:text-foreground select-none"
                      onClick={() => cycleSort("amount")}
                    >
                      <span className="flex items-center gap-1">Amount <SortIcon col="amount" /></span>
                    </th>
                    <th
                      className="px-4 py-3 text-2xs font-bold text-muted-foreground uppercase tracking-wider cursor-pointer hover:text-foreground select-none"
                      onClick={() => cycleSort("riskScore")}
                    >
                      <span className="flex items-center gap-1">Risk Score <SortIcon col="riskScore" /></span>
                    </th>
                    <th className="px-4 py-3 text-2xs font-bold text-muted-foreground uppercase tracking-wider">Assigned To</th>
                    <th className="px-4 py-3 text-2xs font-bold text-muted-foreground uppercase tracking-wider">Status</th>
                    <th className="px-4 py-3 text-2xs font-bold text-muted-foreground uppercase tracking-wider">Last Updated</th>
                    <th className="px-4 py-3 text-2xs font-bold text-muted-foreground uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filtered.length === 0 ? (
                    <tr>
                      <td colSpan={9} className="px-5 py-12 text-center">
                        <Search size={32} className="text-muted-foreground mx-auto mb-2 opacity-40" />
                        <p className="text-sm font-semibold text-muted-foreground">No alerts match the current filters</p>
                        <button onClick={clearFilters} className="text-xs text-primary underline mt-1">
                          Clear all filters
                        </button>
                      </td>
                    </tr>
                  ) : filtered.map((alert) => (
                    <tr
                      key={alert.id}
                      onClick={() => setSelectedAlert(alert)}
                      className="hover:bg-primary/[0.03] transition-colors cursor-pointer group"
                    >
                      {/* Alert ID */}
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2">
                          <span className={cn(
                            "w-1.5 h-1.5 rounded-full shrink-0",
                            alert.riskScore >= 75 ? "bg-risk-high high-risk-pulse" :
                            alert.riskScore >= 40 ? "bg-risk-medium" : "bg-risk-low"
                          )} />
                          <span className="font-mono text-xs font-bold text-foreground group-hover:text-primary transition-colors">
                            {alert.id}
                          </span>
                        </div>
                      </td>

                      {/* Customer */}
                      <td className="px-4 py-3">
                        <p className="text-xs font-semibold text-foreground max-w-[160px] truncate">{alert.customer}</p>
                        <p className="text-2xs text-muted-foreground font-mono mt-0.5">{alert.customerId}</p>
                      </td>

                      {/* Alert Type */}
                      <td className="px-4 py-3">
                        <span className="text-xs text-foreground font-medium">{alert.alertType}</span>
                      </td>

                      {/* Amount */}
                      <td className="px-4 py-3">
                        <span className="text-xs font-bold text-foreground tabular-nums">{alert.amount}</span>
                      </td>

                      {/* Risk Score badge */}
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          {/* Mini circular gauge */}
                          <div className="relative w-8 h-8 shrink-0">
                            <svg className="w-full h-full -rotate-90" viewBox="0 0 28 28">
                              <circle cx="14" cy="14" r="11" fill="none" stroke="hsl(var(--border))" strokeWidth="2.5" />
                              <circle
                                cx="14" cy="14" r="11" fill="none"
                                stroke={alert.riskScore >= 75 ? "hsl(var(--risk-high))" : alert.riskScore >= 40 ? "hsl(var(--risk-medium))" : "hsl(var(--risk-clear))"}
                                strokeWidth="2.5"
                                strokeDasharray={`${(alert.riskScore / 100) * 69.1} 69.1`}
                                strokeLinecap="round"
                              />
                            </svg>
                            <span className="absolute inset-0 flex items-center justify-center text-[9px] font-black text-foreground">
                              {alert.riskScore}
                            </span>
                          </div>
                          <span className={cn("text-2xs font-bold px-1.5 py-0.5 rounded border", riskScoreStyle(alert.riskScore))}>
                            {alert.riskScore >= 75 ? "High" : alert.riskScore >= 40 ? "Med" : "Low"}
                          </span>
                        </div>
                      </td>

                      {/* Assigned To */}
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5">
                          <div className="w-6 h-6 rounded-full bg-primary-muted flex items-center justify-center shrink-0">
                            <span className="text-[8px] font-black text-primary">
                              {alert.assignedTo.split(" ").map((n) => n[0]).join("")}
                            </span>
                          </div>
                          <span className="text-xs text-foreground font-medium truncate max-w-[80px]">
                            {alert.assignedTo.split(" ")[0]}
                          </span>
                        </div>
                      </td>

                      {/* Status */}
                      <td className="px-4 py-3">
                        <span className={cn("text-2xs font-bold px-2 py-0.5 rounded-full border", STATUS_PILL[alert.status])}>
                          {alert.status}
                        </span>
                      </td>

                      {/* Last Updated */}
                      <td className="px-4 py-3">
                        <span className="text-2xs text-muted-foreground whitespace-nowrap">{alert.lastUpdated}</span>
                      </td>

                      {/* Actions */}
                      <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => setSelectedAlert(alert)}
                            title="View case"
                            className="w-7 h-7 rounded flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary-muted transition-colors"
                          >
                            <Eye size={14} />
                          </button>
                          <button
                            title="Assign analyst"
                            className="w-7 h-7 rounded flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary-muted transition-colors"
                          >
                            <UserPlus size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Table footer */}
            <div className="px-5 py-3 border-t border-border bg-muted/20 flex items-center justify-between">
              <span className="text-2xs text-muted-foreground">
                Showing {filtered.length} of 1,240 alerts · Sorted by{" "}
                {sortKey === "riskScore" ? "risk score" : "amount"} ({sortDir === "desc" ? "highest first" : "lowest first"})
              </span>
              <button className="text-xs text-primary font-semibold hover:underline">
                Load more
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Case Detail Drawer ── */}
      {selectedAlert && (
        <CaseDrawer alert={selectedAlert} onClose={() => setSelectedAlert(null)} />
      )}
    </div>
  );
}
