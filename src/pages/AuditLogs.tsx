import { useState } from "react";
import { History, ShieldCheck, Search, Download, Calendar, ChevronDown, ChevronRight, AlertTriangle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  AUDIT_ENTRIES,
  USERS_LIST,
  MODULE_OPTIONS,
  ACTION_OPTIONS,
  RISK_OPTIONS,
  type AuditEntry,
} from "@/components/audit/audit-data";
import { cn } from "@/lib/utils";

/* ── Risk badge styling ── */
const RISK_STYLE: Record<string, string> = {
  Normal: "bg-muted text-muted-foreground",
  Elevated: "bg-[hsl(var(--risk-medium-bg))] text-[hsl(var(--risk-medium))]",
  Critical: "bg-[hsl(var(--risk-high-bg))] text-[hsl(var(--risk-high))]",
};

const CRITICAL_ACTIONS = ["Submit", "Approve", "Delete", "Export"];

/* ── Expandable Row ── */
function AuditRow({ entry }: { entry: AuditEntry }) {
  const [open, setOpen] = useState(false);
  const isCriticalAction = CRITICAL_ACTIONS.includes(entry.action) && entry.riskLevel === "Critical";

  return (
    <>
      <TableRow
        onClick={() => setOpen((p) => !p)}
        className={cn(
          "cursor-pointer transition-colors hover:bg-muted/30",
          isCriticalAction && "bg-[hsl(var(--risk-high-bg))]/30"
        )}
      >
        <TableCell className="w-6 px-2">
          {open ? (
            <ChevronDown size={12} className="text-muted-foreground" />
          ) : (
            <ChevronRight size={12} className="text-muted-foreground" />
          )}
        </TableCell>
        <TableCell className="text-[11px] font-mono text-muted-foreground whitespace-nowrap">{entry.timestamp}</TableCell>
        <TableCell className="text-xs font-semibold text-foreground">{entry.user}</TableCell>
        <TableCell className="text-[11px] text-muted-foreground">{entry.role}</TableCell>
        <TableCell>
          <span className={cn(
            "inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold",
            isCriticalAction
              ? "bg-[hsl(var(--risk-high))] text-white"
              : "bg-muted text-foreground"
          )}>
            {entry.action}
          </span>
        </TableCell>
        <TableCell className="text-xs text-foreground">{entry.module}</TableCell>
        <TableCell className="text-xs font-mono text-primary">{entry.recordId}</TableCell>
        <TableCell className="text-[11px] text-muted-foreground max-w-[220px] truncate" title={entry.details}>{entry.details}</TableCell>
        <TableCell className="text-[11px] font-mono text-muted-foreground">{entry.ipAddress}</TableCell>
        <TableCell>
          <span className={cn("inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold", RISK_STYLE[entry.riskLevel])}>
            {entry.riskLevel}
          </span>
        </TableCell>
      </TableRow>

      {/* Expanded details */}
      {open && (
        <TableRow className="bg-muted/20">
          <TableCell colSpan={10} className="py-3 px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="space-y-2">
                <p><span className="font-bold text-foreground">Full Details:</span> <span className="text-muted-foreground">{entry.details}</span></p>
                {entry.sessionId && (
                  <p><span className="font-bold text-foreground">Session:</span> <span className="font-mono text-muted-foreground">{entry.sessionId}</span></p>
                )}
              </div>
              <div className="space-y-2">
                {entry.beforeValue && (
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-foreground">Before:</span>
                    <span className="px-2 py-0.5 rounded bg-[hsl(var(--risk-high-bg))] text-[hsl(var(--risk-high))] font-mono text-[11px]">{entry.beforeValue}</span>
                    <span className="text-muted-foreground">→</span>
                    <span className="px-2 py-0.5 rounded bg-[hsl(var(--risk-clear-bg))] text-[hsl(var(--risk-clear))] font-mono text-[11px]">{entry.afterValue}</span>
                  </div>
                )}
                <p>
                  <span className="font-bold text-foreground">SHA-256:</span>{" "}
                  <span className="font-mono text-[10px] text-muted-foreground break-all">{entry.sha256}</span>
                </p>
              </div>
            </div>
          </TableCell>
        </TableRow>
      )}
    </>
  );
}

/* ── Main Page ── */
export default function AuditLogs() {
  const [search, setSearch] = useState("");
  const [userFilter, setUserFilter] = useState("All Users");
  const [moduleFilter, setModuleFilter] = useState<string>("All");
  const [actionFilter, setActionFilter] = useState<string>("All");
  const [riskFilter, setRiskFilter] = useState<string>("All");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [integrityStatus, setIntegrityStatus] = useState<"idle" | "running" | "valid">("idle");

  const filtered = AUDIT_ENTRIES.filter((e) => {
    const q = search.toLowerCase();
    const matchSearch =
      !q ||
      e.id.toLowerCase().includes(q) ||
      e.user.toLowerCase().includes(q) ||
      e.recordId.toLowerCase().includes(q) ||
      e.details.toLowerCase().includes(q) ||
      e.module.toLowerCase().includes(q);
    const matchUser = userFilter === "All Users" || e.user === userFilter;
    const matchModule = moduleFilter === "All" || e.module === moduleFilter;
    const matchAction = actionFilter === "All" || e.action === actionFilter;
    const matchRisk = riskFilter === "All" || e.riskLevel === riskFilter;
    const matchDateFrom = !dateFrom || e.timestamp >= dateFrom;
    const matchDateTo = !dateTo || e.timestamp <= dateTo + " 23:59:59";
    return matchSearch && matchUser && matchModule && matchAction && matchRisk && matchDateFrom && matchDateTo;
  });

  const runIntegrityCheck = () => {
    setIntegrityStatus("running");
    setTimeout(() => setIntegrityStatus("valid"), 2000);
  };

  const criticalCount = AUDIT_ENTRIES.filter((e) => e.riskLevel === "Critical").length;
  const elevatedCount = AUDIT_ENTRIES.filter((e) => e.riskLevel === "Elevated").length;
  const todayCount = AUDIT_ENTRIES.filter((e) => e.timestamp.startsWith("2025-02-19")).length;

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-foreground tracking-tight flex items-center gap-2.5">
          <History size={22} className="text-primary" />
          Audit Logs
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          Tamper-evident activity trail across all NiyamIQ modules
        </p>
      </div>

      {/* Security banner */}
      <div className="flex items-center gap-2 p-3 rounded-lg border border-[hsl(var(--risk-clear)/0.3)] bg-[hsl(var(--risk-clear-bg))]">
        <ShieldCheck className="w-4 h-4 text-[hsl(var(--risk-clear))] shrink-0" />
        <p className="text-xs text-[hsl(var(--risk-clear))]">
          <span className="font-bold">Immutable Audit Trail — </span>
          All logs are cryptographically signed (SHA-256). Exported logs include integrity hash for verification.
          Retention: 7 years per PMLA §12.
        </p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { label: "Total Events", value: AUDIT_ENTRIES.length.toLocaleString(), sub: "in preview" },
          { label: "Today", value: todayCount.toString() },
          { label: "Critical", value: criticalCount.toString(), color: "text-[hsl(var(--risk-high))]" },
          { label: "Elevated", value: elevatedCount.toString(), color: "text-[hsl(var(--risk-medium))]" },
          { label: "Integrity", value: "✓ Valid", color: "text-[hsl(var(--risk-clear))]" },
        ].map((c) => (
          <Card key={c.label}>
            <CardContent className="p-3">
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">{c.label}</p>
              <p className={cn("text-xl font-bold mt-0.5", c.color || "text-foreground")}>{c.value}</p>
              {c.sub && <p className="text-[10px] text-muted-foreground">{c.sub}</p>}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filter bar */}
      <div className="flex flex-wrap items-end gap-2 p-3 rounded-lg bg-muted/30 border border-border">
        <div>
          <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium block mb-1">From</label>
          <Input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className="h-8 text-xs w-36" />
        </div>
        <div>
          <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium block mb-1">To</label>
          <Input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} className="h-8 text-xs w-36" />
        </div>
        <div>
          <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium block mb-1">User</label>
          <select value={userFilter} onChange={(e) => setUserFilter(e.target.value)} className="input-base h-8 text-xs w-40">
            {USERS_LIST.map((u) => <option key={u}>{u}</option>)}
          </select>
        </div>
        <div>
          <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium block mb-1">Module</label>
          <select value={moduleFilter} onChange={(e) => setModuleFilter(e.target.value)} className="input-base h-8 text-xs w-36">
            {MODULE_OPTIONS.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div>
          <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium block mb-1">Action</label>
          <select value={actionFilter} onChange={(e) => setActionFilter(e.target.value)} className="input-base h-8 text-xs w-32">
            {ACTION_OPTIONS.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div>
          <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium block mb-1">Risk</label>
          <select value={riskFilter} onChange={(e) => setRiskFilter(e.target.value)} className="input-base h-8 text-xs w-28">
            {RISK_OPTIONS.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div className="relative flex-1 min-w-[180px]">
          <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium block mb-1">Search</label>
          <Search className="absolute left-2.5 bottom-2 w-3.5 h-3.5 text-muted-foreground" />
          <Input placeholder="User, record, details..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-8 h-8 text-xs" />
        </div>
        <Button variant="outline" size="sm" className="text-xs h-8">
          <Download className="w-3.5 h-3.5 mr-1" /> Export CSV
        </Button>
      </div>

      {/* Logs table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="w-6 px-2" />
                <TableHead className="text-[10px] font-bold uppercase tracking-wider">Timestamp</TableHead>
                <TableHead className="text-[10px] font-bold uppercase tracking-wider">User</TableHead>
                <TableHead className="text-[10px] font-bold uppercase tracking-wider">Role</TableHead>
                <TableHead className="text-[10px] font-bold uppercase tracking-wider">Action</TableHead>
                <TableHead className="text-[10px] font-bold uppercase tracking-wider">Module</TableHead>
                <TableHead className="text-[10px] font-bold uppercase tracking-wider">Record ID</TableHead>
                <TableHead className="text-[10px] font-bold uppercase tracking-wider">Details</TableHead>
                <TableHead className="text-[10px] font-bold uppercase tracking-wider">IP Address</TableHead>
                <TableHead className="text-[10px] font-bold uppercase tracking-wider">Risk Level</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((e) => (
                <AuditRow key={e.id} entry={e} />
              ))}
            </TableBody>
          </Table>
          {filtered.length === 0 && (
            <div className="py-12 text-center text-muted-foreground text-sm">No audit log entries match your filters.</div>
          )}
          <div className="px-4 py-2 border-t border-border">
            <p className="text-[10px] text-muted-foreground">
              Showing {filtered.length} of {AUDIT_ENTRIES.length} entries (preview subset — full 4.2M events in production)
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Integrity panel */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[hsl(var(--risk-clear-bg))] flex items-center justify-center">
                <ShieldCheck size={18} className="text-[hsl(var(--risk-clear))]" />
              </div>
              <div>
                <p className="text-sm font-bold text-foreground">Chain Integrity Verification</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Last check: <span className="font-semibold text-[hsl(var(--risk-clear))]">Today, 12:00 AM — Valid</span>
                  <span className="mx-2 text-border">|</span>
                  Hash algorithm: SHA-256
                  <span className="mx-2 text-border">|</span>
                  Chain length: 4,218,403 events
                </p>
              </div>
            </div>
            <Button
              size="sm"
              variant={integrityStatus === "valid" ? "outline" : "default"}
              className="text-xs h-8"
              onClick={runIntegrityCheck}
              disabled={integrityStatus === "running"}
            >
              {integrityStatus === "running" ? (
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                  Verifying…
                </span>
              ) : integrityStatus === "valid" ? (
                <span className="flex items-center gap-1 text-[hsl(var(--risk-clear))]">
                  <ShieldCheck size={14} /> Verified ✓
                </span>
              ) : (
                "Run Integrity Check"
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
