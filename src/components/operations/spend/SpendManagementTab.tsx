/* ─────────────────────────────────────────────
   Spend Management Tab
───────────────────────────────────────────── */
import { useState } from "react";
import {
  Plus, Download, CheckCircle2, Clock, X, AlertTriangle,
  ChevronDown, Filter, TrendingUp,
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from "recharts";
import { cn } from "@/lib/utils";
import {
  TRANSACTIONS, DEPT_BUDGETS, CATEGORY_SPEND, MONTHLY_SPEND,
  type SpendStatus, type SpendTransaction, type Department, type SpendCategory,
} from "./spend-data";

/* ── helpers ── */
function fmtINR(n: number) {
  if (n >= 1_00_00_000) return `₹${(n / 1_00_00_000).toFixed(2)} Cr`;
  if (n >= 1_00_000) return `₹${(n / 1_00_000).toFixed(2)} L`;
  if (n >= 1000) return `₹${(n / 1000).toFixed(0)}K`;
  return `₹${n.toLocaleString("en-IN")}`;
}

const STATUS_PILL: Record<SpendStatus, string> = {
  Approved:      "bg-risk-clear-bg text-risk-clear border-risk-clear/25",
  Pending:       "bg-risk-medium-bg text-risk-medium border-risk-medium/25",
  Rejected:      "bg-risk-high-bg text-risk-high border-risk-high/25",
  "Under Review": "bg-risk-low-bg text-risk-low border-risk-low/25",
};

const STATUS_ICON: Record<SpendStatus, React.ElementType> = {
  Approved:       CheckCircle2,
  Pending:        Clock,
  Rejected:       X,
  "Under Review": AlertTriangle,
};

const CATEGORIES: SpendCategory[] = [
  "Regulatory Fees", "External Counsel", "Technology",
  "Training & Certification", "Audit & Assurance", "Miscellaneous",
];
const DEPARTMENTS: Department[] = [
  "AML & Compliance", "KYC Operations", "Legal", "Risk & Audit", "IT & Technology", "Operations",
];

/* ── Add Expense Modal ── */
function AddExpenseModal({ onClose }: { onClose: () => void }) {
  const [form, setForm] = useState({
    vendor: "", department: "AML & Compliance" as Department,
    category: "Technology" as SpendCategory,
    amount: "", description: "", date: "",
  });
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-4 py-8 px-5">
        <div className="w-16 h-16 rounded-full bg-risk-clear-bg flex items-center justify-center">
          <CheckCircle2 size={32} className="text-risk-clear" />
        </div>
        <div className="text-center">
          <p className="text-sm font-black text-foreground">Expense Submitted</p>
          <p className="text-xs text-muted-foreground mt-1">Sent for approval · Ref: SPD-{String(TRANSACTIONS.length + 1).padStart(3, "0")}</p>
        </div>
        <button onClick={onClose} className="h-8 px-5 rounded-lg border border-border text-xs font-semibold text-foreground hover:bg-muted transition-colors">
          Close
        </button>
      </div>
    );
  }

  return (
    <div className="p-5 space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <div className="col-span-2">
          <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Vendor / Payee *</label>
          <input value={form.vendor} onChange={e => setForm(f => ({ ...f, vendor: e.target.value }))}
            placeholder="e.g. Deloitte India, AWS India" className="input-base h-9 text-xs" />
        </div>
        <div>
          <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Department *</label>
          <select value={form.department} onChange={e => setForm(f => ({ ...f, department: e.target.value as Department }))}
            className="input-base h-9 text-xs">
            {DEPARTMENTS.map(d => <option key={d}>{d}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Category *</label>
          <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value as SpendCategory }))}
            className="input-base h-9 text-xs">
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Amount (₹) *</label>
          <input value={form.amount} onChange={e => setForm(f => ({ ...f, amount: e.target.value }))}
            placeholder="Amount in ₹" type="number" className="input-base h-9 text-xs" />
        </div>
        <div>
          <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Date *</label>
          <input value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
            type="date" className="input-base h-9 text-xs" />
        </div>
        <div className="col-span-2">
          <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Description</label>
          <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
            placeholder="Brief description of expense…" rows={2}
            className="input-base text-xs resize-none py-2" />
        </div>
      </div>
      <div className="flex items-center gap-2 pt-1">
        <button onClick={onClose} className="flex-1 h-9 rounded-lg border border-border text-xs font-semibold text-foreground hover:bg-muted transition-colors">
          Cancel
        </button>
        <button
          onClick={() => setSubmitted(true)}
          disabled={!form.vendor || !form.amount || !form.date}
          className="flex-1 h-9 rounded-lg bg-primary text-primary-foreground text-xs font-bold disabled:opacity-40 hover:bg-primary-light transition-colors"
        >
          Submit for Approval
        </button>
      </div>
    </div>
  );
}

/* ── Custom tooltip for bar chart ── */
function SpendTooltip({ active, payload, label }: { active?: boolean; payload?: { value: number }[]; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-card border border-border rounded-lg px-3 py-2 shadow-lg text-xs">
      <p className="font-bold text-foreground">{label}</p>
      <p className="text-primary font-semibold mt-0.5">₹{payload[0].value}L</p>
    </div>
  );
}

/* ── Main Tab ── */
export function SpendManagementTab() {
  const [showAdd, setShowAdd] = useState(false);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [deptFilter, setDeptFilter] = useState<"All" | Department>("All");
  const [statusFilter, setStatusFilter] = useState<"All" | SpendStatus>("All");

  const totalSpend = TRANSACTIONS.filter(t => t.status === "Approved").reduce((s, t) => s + t.amount, 0);
  const pendingCount = TRANSACTIONS.filter(t => t.status === "Pending" || t.status === "Under Review").length;
  const overBudget = DEPT_BUDGETS.filter(d => d.spent >= d.budget * 0.9).length;

  const filtered = TRANSACTIONS.filter(t => {
    const matchD = deptFilter === "All" || t.department === deptFilter;
    const matchS = statusFilter === "All" || t.status === statusFilter;
    return matchD && matchS;
  });

  const toggleSelect = (id: string) => {
    setSelected(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const chartData = DEPT_BUDGETS.map(d => ({
    name: d.department.split(" ")[0],
    Budget: Math.round(d.budget / 1_00_000),
    Spent: Math.round(d.spent / 1_00_000),
  }));

  return (
    <div className="space-y-5">

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Total Spend (MTD)", value: fmtINR(totalSpend), color: "text-foreground" },
          { label: "Pending Approvals", value: pendingCount.toString(), color: "text-risk-medium" },
          { label: "Active Vendors", value: "18", color: "text-primary" },
          { label: "Near-Budget Depts", value: overBudget.toString(), color: "text-risk-high" },
        ].map(s => (
          <div key={s.label} className="bg-card border border-border rounded-xl p-3">
            <p className="text-xs text-muted-foreground">{s.label}</p>
            <p className={cn("text-2xl font-black mt-1", s.color)}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* Bar Chart — Department Budget vs Spend */}
        <div className="lg:col-span-2 bg-card border border-border rounded-xl p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-foreground">Spend by Department — Budget vs Actual (₹ Lakhs)</h3>
            <TrendingUp size={15} className="text-muted-foreground" />
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={chartData} barGap={4} barCategoryGap="25%">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
              <Tooltip content={<SpendTooltip />} />
              <Bar dataKey="Budget" fill="hsl(var(--muted))" radius={[4, 4, 0, 0]} name="Budget" />
              <Bar dataKey="Spent" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} name="Spent" />
            </BarChart>
          </ResponsiveContainer>
          <div className="flex items-center gap-4 mt-2 justify-center">
            <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-muted" /><span className="text-xs text-muted-foreground">Budget</span></div>
            <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-primary" /><span className="text-xs text-muted-foreground">Spent</span></div>
          </div>
        </div>

        {/* Donut — Spend by Category */}
        <div className="bg-card border border-border rounded-xl p-4">
          <h3 className="text-sm font-bold text-foreground mb-3">Spend by Category</h3>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={CATEGORY_SPEND}
                cx="50%" cy="50%"
                innerRadius={48} outerRadius={72}
                dataKey="value"
              >
                {CATEGORY_SPEND.map((entry, i) => (
                  <Cell key={i} fill={entry.fill} stroke="hsl(var(--card))" strokeWidth={2} />
                ))}
              </Pie>
              <Tooltip formatter={(v: number) => [fmtINR(v), ""]} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-1">
            {CATEGORY_SPEND.map(c => (
              <div key={c.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: c.fill }} />
                  <span className="text-muted-foreground truncate max-w-[100px]">{c.name}</span>
                </div>
                <span className="font-semibold text-foreground">{fmtINR(c.value)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-2">
        <select
          value={deptFilter}
          onChange={e => setDeptFilter(e.target.value as "All" | Department)}
          className="input-base h-8 text-xs w-auto px-2"
        >
          <option value="All">All Departments</option>
          {DEPARTMENTS.map(d => <option key={d}>{d}</option>)}
        </select>
        <select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value as "All" | SpendStatus)}
          className="input-base h-8 text-xs w-auto px-2"
        >
          <option value="All">All Statuses</option>
          {["Approved", "Pending", "Under Review", "Rejected"].map(s => <option key={s}>{s}</option>)}
        </select>

        {selected.size > 0 && (
          <button className="h-8 px-3 rounded-lg bg-risk-clear text-white text-xs font-bold flex items-center gap-1.5 hover:opacity-90 transition-opacity">
            <CheckCircle2 size={12} /> Approve Selected ({selected.size})
          </button>
        )}

        <div className="flex items-center gap-2 ml-auto">
          <button
            onClick={() => setShowAdd(true)}
            className="h-8 px-3 rounded-lg bg-primary text-primary-foreground text-xs font-bold flex items-center gap-1.5 hover:bg-primary-light transition-colors"
          >
            <Plus size={13} /> Add Expense
          </button>
          <button className="h-8 px-3 rounded-lg border border-border text-xs font-semibold text-foreground hover:bg-muted transition-colors flex items-center gap-1.5">
            <Download size={13} /> Export Report
          </button>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="w-10 px-3 py-3" />
                {["Date", "Vendor", "Department", "Category", "Amount", "Approved By", "Status"].map(h => (
                  <th key={h} className="text-left px-3 py-3 font-bold text-muted-foreground uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map(txn => {
                const Icon = STATUS_ICON[txn.status];
                const isSelected = selected.has(txn.id);
                const isPending = txn.status === "Pending" || txn.status === "Under Review";
                return (
                  <tr key={txn.id} className={cn("transition-colors",
                    isSelected ? "bg-primary-muted" : "hover:bg-muted/20"
                  )}>
                    <td className="px-3 py-3">
                      {isPending && (
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleSelect(txn.id)}
                          className="w-4 h-4 rounded border-border cursor-pointer accent-primary"
                        />
                      )}
                    </td>
                    <td className="px-3 py-3 text-muted-foreground whitespace-nowrap">{txn.date}</td>
                    <td className="px-3 py-3 font-semibold text-foreground whitespace-nowrap">{txn.vendor}</td>
                    <td className="px-3 py-3 text-muted-foreground whitespace-nowrap">{txn.department}</td>
                    <td className="px-3 py-3 text-muted-foreground whitespace-nowrap">{txn.category}</td>
                    <td className="px-3 py-3 font-bold text-foreground whitespace-nowrap">{fmtINR(txn.amount)}</td>
                    <td className="px-3 py-3 whitespace-nowrap">
                      {txn.approvedBy === "Pending"
                        ? <span className="text-muted-foreground italic">Pending</span>
                        : <span className="text-foreground font-semibold">{txn.approvedBy}</span>
                      }
                    </td>
                    <td className="px-3 py-3 whitespace-nowrap">
                      <span className={cn("flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full border w-fit", STATUS_PILL[txn.status])}>
                        <Icon size={10} /> {txn.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="py-10 text-center text-sm text-muted-foreground">No transactions match your filters.</div>
        )}
      </div>

      {/* Add Expense Modal */}
      {showAdd && (
        <>
          <div className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm" onClick={() => setShowAdd(false)} />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="bg-card border border-border rounded-2xl w-full max-w-md shadow-2xl animate-fade-in overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-border">
                <h3 className="text-sm font-bold text-foreground">Add Expense</h3>
                <button onClick={() => setShowAdd(false)} className="w-7 h-7 rounded-lg hover:bg-muted flex items-center justify-center text-muted-foreground transition-colors">
                  <X size={14} />
                </button>
              </div>
              <AddExpenseModal onClose={() => setShowAdd(false)} />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
