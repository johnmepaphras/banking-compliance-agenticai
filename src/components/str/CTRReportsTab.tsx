import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Search, Eye, Download, Info } from "lucide-react";
import { CTR_REPORTS, CTRStatus } from "./str-data";
import { DataTableWrapper } from "@/components/ui/data-table-wrapper";
import React from "react";

const statusStyle: Record<CTRStatus, string> = {
  Pending: "bg-muted text-muted-foreground border-border",
  "Under Review": "bg-[hsl(var(--risk-medium-bg))] text-[hsl(var(--risk-medium))] border-[hsl(var(--risk-medium)/0.3)]",
  Approved: "bg-[hsl(var(--risk-low-bg))] text-[hsl(var(--status-info))] border-[hsl(var(--status-info)/0.3)]",
  Filed: "bg-[hsl(var(--risk-clear-bg))] text-[hsl(var(--risk-clear))] border-[hsl(var(--risk-clear)/0.3)]",
};

export function CTRReportsTab() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const filtered = CTR_REPORTS.filter(r => {
    const q = search.toLowerCase();
    return (
      (statusFilter === "All" || r.status === statusFilter) &&
      (r.id.toLowerCase().includes(q) || r.customerName.toLowerCase().includes(q) || r.accountNo.toLowerCase().includes(q))
    );
  });

  const paginated = React.useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, currentPage, pageSize]);

  return (
    <div className="space-y-4">
      {/* Regulatory Banner */}
      <div className="flex items-start gap-2 p-3 rounded-lg border border-[hsl(var(--status-info)/0.3)] bg-[hsl(var(--risk-low-bg))]">
        <Info className="w-4 h-4 text-[hsl(var(--status-info))] mt-0.5 shrink-0" />
        <p className="text-xs text-[hsl(var(--status-info))]">
          <span className="font-semibold">RBI Circular: </span>
          Cash Transaction Reports (CTR) are auto-generated for all cash transactions ≥ ₹10,00,000 (₹10 lakh) in a single day per account. Filing to FIU-IND is mandatory within 15 days of the reporting month.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: "CTRs This Month", value: "184", sub: "Cash txns ≥ ₹10L" },
          { label: "Pending Filing", value: "12", sub: "Require action", highlight: true },
          { label: "Filed (MTD)", value: "168", sub: "To FIU-IND" },
          { label: "Avg Filing Time", value: "2.1 Days", sub: "vs 15-day mandate" },
        ].map(c => (
          <Card key={c.label} className={c.highlight ? "border-[hsl(var(--risk-medium)/0.4)]" : ""}>
            <CardContent className="p-4">
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">{c.label}</p>
              <p className={`text-2xl font-bold mt-1 ${c.highlight ? "text-[hsl(var(--risk-medium))]" : "text-foreground"}`}>{c.value}</p>
              <p className="text-[10px] text-muted-foreground mt-0.5">{c.sub}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-2 justify-between">
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-2 w-3.5 h-3.5 text-muted-foreground" />
            <Input
              placeholder="Search CTR ID, customer, account..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-8 h-8 text-xs w-64"
            />
          </div>
          {(["All", "Pending", "Under Review", "Approved", "Filed"] as const).map(s => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors border ${
                statusFilter === s ? "gradient-primary text-white border-transparent" : "bg-background text-muted-foreground border-border hover:bg-muted"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
        <Button variant="outline" size="sm" className="text-xs">
          <Download className="w-3.5 h-3.5 mr-1" /> Export CSV
        </Button>
      </div>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          <DataTableWrapper
            isEmpty={filtered.length === 0}
            totalItems={filtered.length}
            currentPage={currentPage}
            pageSize={pageSize}
            totalPages={Math.ceil(filtered.length / pageSize)}
            onPageChange={setCurrentPage}
            onPageSizeChange={setPageSize}
            showExport={true}
            showPrint={true}
            emptyTitle="No CTR reports found"
            emptyDescription="Try adjusting your filters or search terms."
            onExportCsv={() => alert("Exporting CTR Reports CSV")}
            onExportPdf={() => alert("Exporting CTR Reports PDF")}
          >
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="text-xs font-semibold">CTR ID</TableHead>
                <TableHead className="text-xs font-semibold">Customer</TableHead>
                <TableHead className="text-xs font-semibold">Account No.</TableHead>
                <TableHead className="text-xs font-semibold">Branch</TableHead>
                <TableHead className="text-xs font-semibold">Cash Amount</TableHead>
                <TableHead className="text-xs font-semibold">Txn Date</TableHead>
                <TableHead className="text-xs font-semibold">Type</TableHead>
                <TableHead className="text-xs font-semibold">Prepared By</TableHead>
                <TableHead className="text-xs font-semibold">Status</TableHead>
                <TableHead className="text-xs font-semibold">Filed</TableHead>
                <TableHead className="text-xs font-semibold">FIU Ref No.</TableHead>
                <TableHead className="text-xs font-semibold">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginated.map(r => (
                <TableRow key={r.id} className="hover:bg-muted/30 transition-colors">
                  <TableCell className="text-xs font-mono font-semibold text-primary">{r.id}</TableCell>
                  <TableCell>
                    <p className="text-xs font-medium text-foreground">{r.customerName}</p>
                    <p className="text-[10px] text-muted-foreground">{r.customerId}</p>
                  </TableCell>
                  <TableCell className="text-xs font-mono text-muted-foreground">{r.accountNo}</TableCell>
                  <TableCell className="text-xs text-foreground">{r.branch}</TableCell>
                  <TableCell className="text-xs font-semibold text-foreground">{r.cashAmount}</TableCell>
                  <TableCell className="text-xs text-muted-foreground">{r.transactionDate}</TableCell>
                  <TableCell className="text-xs text-foreground">{r.transactionType}</TableCell>
                  <TableCell className="text-xs text-foreground">{r.preparedBy}</TableCell>
                  <TableCell>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border ${statusStyle[r.status]}`}>
                      {r.status}
                    </span>
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">{r.filingDate}</TableCell>
                  <TableCell className="text-xs font-mono text-muted-foreground">{r.fiuRefNo}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon" className="h-7 w-7">
                      <Eye className="w-3.5 h-3.5 text-muted-foreground" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          </DataTableWrapper>
        </CardContent>
      </Card>
    </div>
  );
}
