import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Search, Download, Filter, ShieldCheck } from "lucide-react";
import { AUDIT_LOGS } from "./str-data";

const ACTION_COLORS: Record<string, string> = {
  "Filed STR": "bg-[hsl(var(--risk-clear-bg))] text-[hsl(var(--risk-clear))]",
  "Approved STR": "bg-[hsl(var(--risk-low-bg))] text-[hsl(var(--status-info))]",
  "Submitted for Review": "bg-[hsl(var(--risk-medium-bg))] text-[hsl(var(--risk-medium))]",
  "Auto-Generated CTR": "bg-muted text-muted-foreground",
  "Reviewed STR": "bg-[hsl(var(--risk-medium-bg))] text-[hsl(var(--risk-medium))]",
  "Created STR Draft": "bg-muted text-foreground",
  "Rule Updated": "bg-[hsl(var(--risk-high-bg))] text-[hsl(var(--risk-high))]",
  "Daily Screening Run": "bg-muted text-muted-foreground",
  "Escalated Alert": "bg-[hsl(var(--risk-high-bg))] text-[hsl(var(--risk-high))]",
  "Login": "bg-muted text-muted-foreground",
  "Risk Rating Batch": "bg-muted text-muted-foreground",
};

const MODULE_OPTIONS = ["All Modules", "STR Filing", "CTR Filing", "AML Monitoring", "Name Screening", "Risk Rating", "AML Rules Engine", "Authentication"];
const ACTION_OPTIONS = ["All Actions", "Filed STR", "Approved STR", "Submitted for Review", "Created STR Draft", "Rule Updated", "Escalated Alert", "Login", "Auto-Generated CTR", "Daily Screening Run"];

export function AuditLogsTab() {
  const [search, setSearch] = useState("");
  const [module, setModule] = useState("All Modules");
  const [action, setAction] = useState("All Actions");

  const filtered = AUDIT_LOGS.filter(l => {
    const q = search.toLowerCase();
    return (
      (module === "All Modules" || l.module === module) &&
      (action === "All Actions" || l.action === action) &&
      (
        l.id.toLowerCase().includes(q) ||
        l.user.toLowerCase().includes(q) ||
        l.recordId.toLowerCase().includes(q) ||
        l.action.toLowerCase().includes(q) ||
        l.module.toLowerCase().includes(q)
      )
    );
  });

  return (
    <div className="space-y-4">
      {/* Tamper-evident banner */}
      <div className="flex items-center gap-2 p-3 rounded-lg border border-[hsl(var(--risk-clear)/0.3)] bg-[hsl(var(--risk-clear-bg))]">
        <ShieldCheck className="w-4 h-4 text-[hsl(var(--risk-clear))] shrink-0" />
        <p className="text-xs text-[hsl(var(--risk-clear))]">
          <span className="font-bold">Tamper-Evident Audit Log — </span>
          All entries are cryptographically hashed (SHA-256) and immutable. Retention: 7 years per PMLA §12 requirement.
          Last integrity check: <span className="font-semibold">Today, 12:00 AM ✓</span>
        </p>
      </div>

      {/* Summary row */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: "Events Today", value: "12,840" },
          { label: "Events (Total)", value: "4.2M" },
          { label: "Retention", value: "7 Years" },
          { label: "Integrity Status", value: "✓ Verified" },
        ].map(c => (
          <Card key={c.label}>
            <CardContent className="p-3">
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">{c.label}</p>
              <p className={`text-xl font-bold mt-0.5 ${c.label === "Integrity Status" ? "text-[hsl(var(--risk-clear))]" : "text-foreground"}`}>{c.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2 justify-between">
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-2 w-3.5 h-3.5 text-muted-foreground" />
            <Input
              placeholder="Search user, action, record ID..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-8 h-8 text-xs w-56"
            />
          </div>
          <select
            value={module}
            onChange={e => setModule(e.target.value)}
            className="input-base h-8 text-xs w-44"
          >
            {MODULE_OPTIONS.map(o => <option key={o}>{o}</option>)}
          </select>
          <select
            value={action}
            onChange={e => setAction(e.target.value)}
            className="input-base h-8 text-xs w-44"
          >
            {ACTION_OPTIONS.map(o => <option key={o}>{o}</option>)}
          </select>
        </div>
        <Button variant="outline" size="sm" className="text-xs h-8">
          <Download className="w-3.5 h-3.5 mr-1" /> Export CSV
        </Button>
      </div>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="text-xs font-semibold">Timestamp</TableHead>
                <TableHead className="text-xs font-semibold">User</TableHead>
                <TableHead className="text-xs font-semibold">Role</TableHead>
                <TableHead className="text-xs font-semibold">Action</TableHead>
                <TableHead className="text-xs font-semibold">Module</TableHead>
                <TableHead className="text-xs font-semibold">Record ID</TableHead>
                <TableHead className="text-xs font-semibold">IP Address</TableHead>
                <TableHead className="text-xs font-semibold">Details</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map(l => (
                <TableRow key={l.id} className="hover:bg-muted/20 transition-colors">
                  <TableCell className="text-[10px] text-muted-foreground font-mono whitespace-nowrap">{l.timestamp}</TableCell>
                  <TableCell>
                    <p className="text-xs font-semibold text-foreground">{l.user}</p>
                  </TableCell>
                  <TableCell className="text-[10px] text-muted-foreground">{l.role}</TableCell>
                  <TableCell>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${ACTION_COLORS[l.action] || "bg-muted text-foreground"}`}>
                      {l.action}
                    </span>
                  </TableCell>
                  <TableCell className="text-xs text-foreground">{l.module}</TableCell>
                  <TableCell className="text-xs font-mono text-primary">{l.recordId}</TableCell>
                  <TableCell className="text-[10px] font-mono text-muted-foreground">{l.ipAddress}</TableCell>
                  <TableCell className="text-[10px] text-muted-foreground max-w-[200px] truncate" title={l.details}>{l.details}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {filtered.length === 0 && (
            <div className="py-12 text-center text-muted-foreground text-sm">No audit log entries match your filters.</div>
          )}
          <div className="px-4 py-2.5 border-t border-border flex items-center justify-between">
            <p className="text-[10px] text-muted-foreground">Showing {filtered.length} of {AUDIT_LOGS.length} entries (preview — full 4.2M in production)</p>
            <p className="text-[10px] text-muted-foreground font-mono">SHA-256 chain: <span className="text-[hsl(var(--risk-clear))]">✓ Intact</span></p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
