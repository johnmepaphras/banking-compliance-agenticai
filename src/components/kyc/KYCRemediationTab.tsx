import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Search, Bell, Users, Upload, Download, CheckCircle2 } from "lucide-react";
import { REMEDIATION_RECORDS, OPS_TEAM, RemediationStatus } from "./kyc-data";

const kycStatusStyle: Record<string, string> = {
  Valid: "bg-[hsl(var(--risk-clear-bg))] text-[hsl(var(--risk-clear))] border-[hsl(var(--risk-clear)/0.25)]",
  Expired: "bg-[hsl(var(--risk-high-bg))] text-[hsl(var(--risk-high))] border-[hsl(var(--risk-high)/0.25)]",
  Pending: "bg-[hsl(var(--risk-medium-bg))] text-[hsl(var(--risk-medium))] border-[hsl(var(--risk-medium)/0.25)]",
  Missing: "bg-destructive/10 text-destructive border-destructive/25",
};

const remStatusStyle: Record<RemediationStatus, string> = {
  Pending: "bg-muted text-muted-foreground border-border",
  "In Progress": "bg-[hsl(var(--risk-medium-bg))] text-[hsl(var(--risk-medium))] border-[hsl(var(--risk-medium)/0.25)]",
  Complete: "bg-[hsl(var(--risk-clear-bg))] text-[hsl(var(--risk-clear))] border-[hsl(var(--risk-clear)/0.25)]",
};

export function KYCRemediationTab() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selected, setSelected] = useState<string[]>([]);
  const [reminderSent, setReminderSent] = useState(false);
  const [assignedTo, setAssignedTo] = useState("");
  const [assigned, setAssigned] = useState(false);

  const filtered = REMEDIATION_RECORDS.filter(r => {
    const q = search.toLowerCase();
    return (
      (statusFilter === "All" || r.remediationStatus === statusFilter) &&
      (r.name.toLowerCase().includes(q) || r.customerId.toLowerCase().includes(q))
    );
  });

  const toggleSelect = (id: string) =>
    setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);

  const toggleAll = () =>
    setSelected(selected.length === filtered.length ? [] : filtered.map(r => r.id));

  return (
    <div className="space-y-4">
      {/* Summary */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: "Total in Remediation", value: REMEDIATION_RECORDS.length },
          { label: "Pending", value: REMEDIATION_RECORDS.filter(r => r.remediationStatus === "Pending").length, red: true },
          { label: "In Progress", value: REMEDIATION_RECORDS.filter(r => r.remediationStatus === "In Progress").length },
          { label: "Complete", value: REMEDIATION_RECORDS.filter(r => r.remediationStatus === "Complete").length },
        ].map(c => (
          <Card key={c.label}>
            <CardContent className="p-3">
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">{c.label}</p>
              <p className={`text-2xl font-black mt-1 ${c.red ? "text-[hsl(var(--risk-high))]" : "text-foreground"}`}>{c.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Upload CSV section */}
      <Card className="border-dashed border-2 border-border">
        <CardContent className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Upload className="w-5 h-5 text-muted-foreground" />
            <div>
              <p className="text-xs font-semibold text-foreground">Upload Master Customer List</p>
              <p className="text-[10px] text-muted-foreground">CSV with Customer ID, Name — system auto-matches KYC records</p>
            </div>
          </div>
          <Button variant="outline" size="sm" className="text-xs">
            <Upload className="w-3.5 h-3.5 mr-1" /> Upload CSV
          </Button>
        </CardContent>
      </Card>

      {/* Filters + Bulk actions */}
      <div className="flex flex-wrap items-center gap-2 justify-between">
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-2 w-3.5 h-3.5 text-muted-foreground" />
            <Input
              placeholder="Search customer..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-8 h-8 text-xs w-52"
            />
          </div>
          {(["All", "Pending", "In Progress", "Complete"] as const).map(s => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${statusFilter === s ? "gradient-primary text-white border-transparent" : "bg-background border-border text-muted-foreground hover:bg-muted"}`}
            >
              {s}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            className="text-xs h-8"
            disabled={selected.length === 0}
            onClick={() => { setReminderSent(true); setTimeout(() => setReminderSent(false), 3000); }}
          >
            <Bell className="w-3.5 h-3.5 mr-1" />
            {reminderSent ? "Reminders Sent ✓" : `Send Reminder (${selected.length})`}
          </Button>
          <div className="flex items-center gap-1">
            <select
              value={assignedTo}
              onChange={e => setAssignedTo(e.target.value)}
              className="input-base h-8 text-xs w-36"
            >
              <option value="">Assign to…</option>
              {OPS_TEAM.map(m => <option key={m}>{m}</option>)}
            </select>
            <Button
              size="sm"
              variant="outline"
              className="text-xs h-8"
              disabled={selected.length === 0 || !assignedTo}
              onClick={() => { setAssigned(true); setTimeout(() => setAssigned(false), 3000); }}
            >
              <Users className="w-3 h-3 mr-1" />
              {assigned ? "Assigned ✓" : "Assign"}
            </Button>
          </div>
          <Button variant="outline" size="sm" className="text-xs h-8">
            <Download className="w-3.5 h-3.5 mr-1" /> Export
          </Button>
        </div>
      </div>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="w-8">
                  <input type="checkbox"
                    checked={selected.length === filtered.length && filtered.length > 0}
                    onChange={toggleAll}
                    className="accent-primary"
                  />
                </TableHead>
                <TableHead className="text-xs font-semibold">Customer</TableHead>
                <TableHead className="text-xs font-semibold">KYC Status</TableHead>
                <TableHead className="text-xs font-semibold">Documents Missing</TableHead>
                <TableHead className="text-xs font-semibold">Last Contacted</TableHead>
                <TableHead className="text-xs font-semibold">Assigned To</TableHead>
                <TableHead className="text-xs font-semibold">Branch</TableHead>
                <TableHead className="text-xs font-semibold">Remediation</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map(r => (
                <TableRow key={r.id} className={`hover:bg-muted/20 transition-colors ${selected.includes(r.id) ? "bg-primary/5" : ""}`}>
                  <TableCell>
                    <input type="checkbox"
                      checked={selected.includes(r.id)}
                      onChange={() => toggleSelect(r.id)}
                      className="accent-primary"
                    />
                  </TableCell>
                  <TableCell>
                    <p className="text-xs font-semibold text-foreground">{r.name}</p>
                    <p className="text-[10px] text-muted-foreground font-mono">{r.customerId}</p>
                  </TableCell>
                  <TableCell>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border ${kycStatusStyle[r.kycStatus]}`}>
                      {r.kycStatus}
                    </span>
                  </TableCell>
                  <TableCell>
                    {r.documentsMissing.length === 0 ? (
                      <span className="flex items-center gap-1 text-[10px] text-[hsl(var(--risk-clear))]">
                        <CheckCircle2 className="w-3 h-3" /> None
                      </span>
                    ) : (
                      <div className="space-y-0.5">
                        {r.documentsMissing.map((d, i) => (
                          <p key={i} className="text-[10px] text-foreground">• {d}</p>
                        ))}
                      </div>
                    )}
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">{r.lastContacted}</TableCell>
                  <TableCell className="text-xs text-foreground">{r.assignedTo}</TableCell>
                  <TableCell className="text-xs text-muted-foreground">{r.branch}</TableCell>
                  <TableCell>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border ${remStatusStyle[r.remediationStatus]}`}>
                      {r.remediationStatus}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
