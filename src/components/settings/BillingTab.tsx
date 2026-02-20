import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Download, CreditCard, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

const USAGE = [
  { module: "AML Monitoring", calls: "12,400", cost: "₹24,800" },
  { module: "Name Screening", calls: "1,12,480", cost: "₹56,240" },
  { module: "KYC / CKYC", calls: "3,200", cost: "₹9,600" },
  { module: "STR / CTR Filing", calls: "142", cost: "₹2,840" },
  { module: "Risk Rating", calls: "8,400", cost: "₹12,600" },
  { module: "Aadhaar Masking", calls: "4,100", cost: "₹4,100" },
  { module: "FATCA / CRS", calls: "28", cost: "₹840" },
];

const INVOICES = [
  { id: "INV-2025-02", period: "February 2025", amount: "₹1,11,020", status: "Pending", dueDate: "05 Mar 2025" },
  { id: "INV-2025-01", period: "January 2025", amount: "₹98,450", status: "Paid", dueDate: "05 Feb 2025" },
  { id: "INV-2024-12", period: "December 2024", amount: "₹1,02,300", status: "Paid", dueDate: "05 Jan 2025" },
  { id: "INV-2024-11", period: "November 2024", amount: "₹95,200", status: "Paid", dueDate: "05 Dec 2024" },
];

export function BillingTab() {
  const totalCost = "₹1,11,020";

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-base font-bold text-foreground">Billing & Usage</h3>
        <p className="text-xs text-muted-foreground">Current plan, module-wise usage, and invoice history.</p>
      </div>

      {/* Plan card */}
      <Card>
        <CardContent className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center">
              <CreditCard size={18} className="text-white" />
            </div>
            <div>
              <p className="text-sm font-bold text-foreground">Enterprise Plan</p>
              <p className="text-xs text-muted-foreground">Pay-per-use · All modules enabled · Priority support</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-lg font-black text-foreground">{totalCost}</p>
            <p className="text-[10px] text-muted-foreground">This month (Feb 2025)</p>
          </div>
        </CardContent>
      </Card>

      {/* Usage breakdown */}
      <Card>
        <CardContent className="p-4">
          <h4 className="text-sm font-bold text-foreground mb-3 flex items-center gap-2">
            <TrendingUp size={14} className="text-primary" /> Module Usage — February 2025
          </h4>
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="text-[10px] font-bold uppercase">Module</TableHead>
                <TableHead className="text-[10px] font-bold uppercase text-right">API Calls</TableHead>
                <TableHead className="text-[10px] font-bold uppercase text-right">Cost</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {USAGE.map((u) => (
                <TableRow key={u.module}>
                  <TableCell className="text-xs font-semibold text-foreground">{u.module}</TableCell>
                  <TableCell className="text-xs text-muted-foreground text-right font-mono">{u.calls}</TableCell>
                  <TableCell className="text-xs font-semibold text-foreground text-right">{u.cost}</TableCell>
                </TableRow>
              ))}
              <TableRow className="border-t-2 border-border">
                <TableCell className="text-xs font-black text-foreground">Total</TableCell>
                <TableCell />
                <TableCell className="text-xs font-black text-foreground text-right">{totalCost}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Invoice history */}
      <Card>
        <CardContent className="p-4">
          <h4 className="text-sm font-bold text-foreground mb-3">Invoice History</h4>
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="text-[10px] font-bold uppercase">Invoice ID</TableHead>
                <TableHead className="text-[10px] font-bold uppercase">Period</TableHead>
                <TableHead className="text-[10px] font-bold uppercase">Amount</TableHead>
                <TableHead className="text-[10px] font-bold uppercase">Due Date</TableHead>
                <TableHead className="text-[10px] font-bold uppercase">Status</TableHead>
                <TableHead className="text-[10px] font-bold uppercase">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {INVOICES.map((inv) => (
                <TableRow key={inv.id}>
                  <TableCell className="text-xs font-mono text-primary">{inv.id}</TableCell>
                  <TableCell className="text-xs text-foreground">{inv.period}</TableCell>
                  <TableCell className="text-xs font-semibold text-foreground">{inv.amount}</TableCell>
                  <TableCell className="text-[11px] text-muted-foreground">{inv.dueDate}</TableCell>
                  <TableCell>
                    <span className={cn(
                      "text-[10px] font-bold px-2 py-0.5 rounded-full",
                      inv.status === "Paid" ? "bg-[hsl(var(--risk-clear-bg))] text-[hsl(var(--risk-clear))]" : "bg-[hsl(var(--risk-medium-bg))] text-[hsl(var(--risk-medium))]"
                    )}>{inv.status}</span>
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm" className="text-[10px] h-6 px-2">
                      <Download size={11} className="mr-1" /> Download
                    </Button>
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
