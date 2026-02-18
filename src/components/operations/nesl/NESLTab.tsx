/* ─────────────────────────────────────────────
   NESL Information Utility Tab
   Insolvency and Bankruptcy Code 2016
───────────────────────────────────────────── */
import { useState } from "react";
import {
  Search, Upload, Send, CheckCircle2, Clock, X,
  AlertTriangle, Database, FileText, Download,
  Building2, ChevronRight, Plus,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  NESL_SUBMISSIONS, DEMO_BORROWER_RESULT, DEBT_TYPES,
  type NESLStatus, type DebtType,
} from "./nesl-data";

/* ── helpers ── */
function fmtINR(n: number) {
  if (n >= 1_00_00_000) return `₹${(n / 1_00_00_000).toFixed(2)} Cr`;
  if (n >= 1_00_000) return `₹${(n / 1_00_000).toFixed(2)} L`;
  return `₹${n.toLocaleString("en-IN")}`;
}

const STATUS_PILL: Record<NESLStatus, string> = {
  Accepted:          "bg-risk-clear-bg text-risk-clear border-risk-clear/25",
  Pending:           "bg-risk-medium-bg text-risk-medium border-risk-medium/25",
  Rejected:          "bg-risk-high-bg text-risk-high border-risk-high/25",
  "Awaiting Consent":"bg-risk-low-bg text-risk-low border-risk-low/25",
};

const STATUS_ICON: Record<NESLStatus, React.ElementType> = {
  Accepted:          CheckCircle2,
  Pending:           Clock,
  Rejected:          X,
  "Awaiting Consent": AlertTriangle,
};

/* ── Submission Form ── */
function SubmissionForm({ onClose }: { onClose: () => void }) {
  const [form, setForm] = useState({
    borrowerName: "",
    borrowerPAN: "",
    cin: "",
    debtType: "Term Loan" as DebtType,
    debtAmount: "",
    sanctionDate: "",
    maturityDate: "",
    lenderRef: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(onClose, 2000);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-4 py-8 px-5">
        <div className="w-16 h-16 rounded-full bg-risk-clear-bg flex items-center justify-center">
          <CheckCircle2 size={32} className="text-risk-clear" />
        </div>
        <div className="text-center">
          <p className="text-base font-black text-foreground">Submitted to NESL</p>
          <p className="text-xs text-muted-foreground mt-1">Reference: NESL/2025/TL/{Math.floor(Math.random() * 9000 + 1000)}</p>
          <p className="text-xs text-muted-foreground">Awaiting borrower consent confirmation</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-5 space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Borrower Name *</label>
          <input value={form.borrowerName} onChange={e => setForm(f => ({ ...f, borrowerName: e.target.value }))}
            placeholder="Company / Individual name" className="input-base h-9 text-xs" />
        </div>
        <div>
          <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Borrower PAN *</label>
          <input value={form.borrowerPAN} onChange={e => setForm(f => ({ ...f, borrowerPAN: e.target.value.toUpperCase() }))}
            placeholder="AAACX1234X" className="input-base h-9 text-xs font-mono" maxLength={10} />
        </div>
        <div>
          <label className="text-xs font-semibold text-muted-foreground block mb-1.5">CIN (if company)</label>
          <input value={form.cin} onChange={e => setForm(f => ({ ...f, cin: e.target.value }))}
            placeholder="U27100MH2015PTC261234" className="input-base h-9 text-xs font-mono" />
        </div>
        <div>
          <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Debt Type *</label>
          <select value={form.debtType} onChange={e => setForm(f => ({ ...f, debtType: e.target.value as DebtType }))}
            className="input-base h-9 text-xs">
            {DEBT_TYPES.map(d => <option key={d}>{d}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Debt Amount (₹) *</label>
          <input value={form.debtAmount} onChange={e => setForm(f => ({ ...f, debtAmount: e.target.value }))}
            placeholder="e.g. 4,50,00,000" className="input-base h-9 text-xs" type="number" />
        </div>
        <div>
          <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Sanction Date *</label>
          <input value={form.sanctionDate} onChange={e => setForm(f => ({ ...f, sanctionDate: e.target.value }))}
            className="input-base h-9 text-xs" type="date" />
        </div>
        <div>
          <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Maturity / Due Date</label>
          <input value={form.maturityDate} onChange={e => setForm(f => ({ ...f, maturityDate: e.target.value }))}
            className="input-base h-9 text-xs" type="date" />
        </div>
        <div>
          <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Internal Lender Reference</label>
          <input value={form.lenderRef} onChange={e => setForm(f => ({ ...f, lenderRef: e.target.value }))}
            placeholder="LN-2025-0xxxx" className="input-base h-9 text-xs font-mono" />
        </div>
      </div>

      {/* Document Upload */}
      <div>
        <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Supporting Documents</label>
        <div className="border-2 border-dashed border-border rounded-xl p-4 text-center hover:border-primary/50 hover:bg-muted/20 transition-colors cursor-pointer">
          <Upload size={18} className="text-muted-foreground mx-auto mb-1" />
          <p className="text-xs text-muted-foreground">Sanction letter, loan agreement, security documents</p>
          <p className="text-xs text-muted-foreground/60 mt-0.5">PDF · Max 20MB each</p>
        </div>
      </div>

      <div className="flex items-center gap-2 pt-2">
        <button onClick={onClose} className="flex-1 h-9 rounded-lg border border-border text-xs font-semibold text-foreground hover:bg-muted transition-colors">
          Cancel
        </button>
        <button
          onClick={handleSubmit}
          className="flex-1 h-9 rounded-lg bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-primary-light transition-colors"
        >
          <Send size={13} /> Submit to NESL
        </button>
      </div>
    </div>
  );
}

/* ── Main Tab ── */
export function NESLTab() {
  const [panel, setPanel] = useState<"submit" | "retrieve" | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searched, setSearched] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const ibcAlerts = NESL_SUBMISSIONS.filter(s => s.ibcAlerted).length;
  const pending = NESL_SUBMISSIONS.filter(s => s.status === "Pending" || s.status === "Awaiting Consent").length;

  return (
    <div className="space-y-5">

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Records Filed (YTD)", value: NESL_SUBMISSIONS.length.toString(), color: "text-foreground" },
          { label: "Pending / Awaiting", value: pending.toString(), color: "text-risk-medium" },
          { label: "IBC Alerts", value: ibcAlerts.toString(), color: "text-risk-high" },
          { label: "Last Sync", value: "2h ago", color: "text-risk-clear" },
        ].map(s => (
          <div key={s.label} className="bg-card border border-border rounded-xl p-3">
            <p className="text-xs text-muted-foreground">{s.label}</p>
            <p className={cn("text-2xl font-black mt-1", s.color)}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* IBC Alert Banner */}
      {ibcAlerts > 0 && (
        <div className="flex items-center gap-3 p-4 rounded-xl border border-risk-high/30 bg-risk-high-bg">
          <AlertTriangle size={16} className="text-risk-high shrink-0" />
          <div className="flex-1">
            <p className="text-sm font-bold text-risk-high">IBC Alert — {ibcAlerts} Borrower Under Insolvency Proceedings</p>
            <p className="text-xs text-risk-high/80 mt-0.5">Horizon Infrastructure Pvt Ltd — CIRP may have been admitted. Verify at IBBI portal immediately.</p>
          </div>
          <button className="h-8 px-3 rounded-lg border border-risk-high/40 text-risk-high text-xs font-bold hover:bg-risk-high/10 transition-colors whitespace-nowrap shrink-0">
            View Details
          </button>
        </div>
      )}

      {/* Panel Toggles */}
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => setPanel(panel === "submit" ? null : "submit")}
          className={cn(
            "flex items-center gap-3 p-4 rounded-xl border text-left transition-colors",
            panel === "submit" ? "border-primary bg-primary-muted" : "border-border bg-card hover:border-primary/50"
          )}
        >
          <div className={cn("w-9 h-9 rounded-lg flex items-center justify-center shrink-0",
            panel === "submit" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
          )}>
            <Upload size={16} />
          </div>
          <div>
            <p className="text-sm font-bold text-foreground">Submit Financial Info</p>
            <p className="text-xs text-muted-foreground">File debt records with NESL</p>
          </div>
        </button>

        <button
          onClick={() => setPanel(panel === "retrieve" ? null : "retrieve")}
          className={cn(
            "flex items-center gap-3 p-4 rounded-xl border text-left transition-colors",
            panel === "retrieve" ? "border-primary bg-primary-muted" : "border-border bg-card hover:border-primary/50"
          )}
        >
          <div className={cn("w-9 h-9 rounded-lg flex items-center justify-center shrink-0",
            panel === "retrieve" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
          )}>
            <Search size={16} />
          </div>
          <div>
            <p className="text-sm font-bold text-foreground">Retrieve from NESL</p>
            <p className="text-xs text-muted-foreground">Search borrower NESL records</p>
          </div>
        </button>
      </div>

      {/* ── Submission Panel ── */}
      {panel === "submit" && (
        <div className="bg-card border border-border rounded-xl overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-border">
            <div className="flex items-center gap-2">
              <Database size={15} className="text-primary" />
              <h3 className="text-sm font-bold text-foreground">New NESL Submission</h3>
            </div>
            <button
              onClick={() => setShowForm(!showForm)}
              className="h-8 px-3 rounded-lg bg-primary text-primary-foreground text-xs font-bold flex items-center gap-1.5 hover:bg-primary-light transition-colors"
            >
              <Plus size={12} /> New Submission
            </button>
          </div>
          {showForm
            ? <SubmissionForm onClose={() => setShowForm(false)} />
            : <div className="p-8 text-center text-sm text-muted-foreground">
                Click "New Submission" to file a debt record with NESL
              </div>
          }
        </div>
      )}

      {/* ── Retrieval Panel ── */}
      {panel === "retrieve" && (
        <div className="bg-card border border-border rounded-xl overflow-hidden">
          <div className="px-4 py-3 border-b border-border">
            <div className="flex items-center gap-2 mb-3">
              <Search size={15} className="text-primary" />
              <h3 className="text-sm font-bold text-foreground">Search NESL Records</h3>
            </div>
            <div className="flex gap-2">
              <input
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Enter PAN or Company Name (try: AADCS7823P)"
                className="input-base h-9 text-xs flex-1"
              />
              <button
                onClick={() => setSearched(true)}
                className="h-9 px-4 rounded-lg bg-primary text-primary-foreground text-xs font-bold flex items-center gap-1.5 hover:bg-primary-light transition-colors shrink-0"
              >
                <Search size={13} /> Search NESL
              </button>
            </div>
          </div>

          {searched && (
            <div className="p-5">
              <div className="flex items-start gap-4 p-4 rounded-xl border border-border bg-muted/20 mb-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Building2 size={18} className="text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-black text-foreground">{DEMO_BORROWER_RESULT.companyName}</p>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-3">
                    {[
                      ["PAN", DEMO_BORROWER_RESULT.pan],
                      ["CIN", DEMO_BORROWER_RESULT.cin],
                      ["Credit Facilities", DEMO_BORROWER_RESULT.creditFacilities.toString()],
                      ["Total Debt", fmtINR(DEMO_BORROWER_RESULT.totalDebt)],
                      ["IBC Status", DEMO_BORROWER_RESULT.ibcStatus],
                      ["Last Updated", DEMO_BORROWER_RESULT.lastUpdated],
                    ].map(([l, v]) => (
                      <div key={l}>
                        <p className="text-xs text-muted-foreground">{l}</p>
                        <p className={cn("text-xs font-bold mt-0.5",
                          l === "IBC Status" && DEMO_BORROWER_RESULT.ibcStatus === "No Filing" ? "text-risk-clear" : "text-foreground"
                        )}>{v}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <span className="text-xs font-bold px-2 py-0.5 rounded-full border bg-risk-clear-bg text-risk-clear border-risk-clear/25 shrink-0">
                  {DEMO_BORROWER_RESULT.ibcStatus}
                </span>
              </div>
              <button className="w-full h-9 rounded-lg border border-border text-xs font-semibold text-foreground hover:bg-muted transition-colors flex items-center justify-center gap-1.5">
                <Download size={13} /> Download NESL Financial Summary
              </button>
            </div>
          )}
        </div>
      )}

      {/* ── Submission History Table ── */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="px-4 py-3 border-b border-border">
          <h3 className="text-sm font-bold text-foreground">Submission History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                {["NESL Ref ID", "Borrower Name", "Debt Type", "Debt Amount", "Submission Date", "Status", "IBC"].map(h => (
                  <th key={h} className="text-left px-3 py-3 font-bold text-muted-foreground uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {NESL_SUBMISSIONS.map(s => {
                const Icon = STATUS_ICON[s.status];
                return (
                  <tr key={s.id} className={cn("hover:bg-muted/20 transition-colors",
                    s.ibcAlerted && "bg-risk-high-bg/15"
                  )}>
                    <td className="px-3 py-3 font-mono font-semibold text-foreground whitespace-nowrap">{s.neslRefId}</td>
                    <td className="px-3 py-3 font-semibold text-foreground whitespace-nowrap">{s.borrowerName}</td>
                    <td className="px-3 py-3 text-muted-foreground whitespace-nowrap">{s.debtType}</td>
                    <td className="px-3 py-3 font-bold text-foreground whitespace-nowrap">{fmtINR(s.debtAmount)}</td>
                    <td className="px-3 py-3 text-muted-foreground whitespace-nowrap">{s.submissionDate}</td>
                    <td className="px-3 py-3 whitespace-nowrap">
                      <span className={cn("flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full border w-fit", STATUS_PILL[s.status])}>
                        <Icon size={10} /> {s.status}
                      </span>
                    </td>
                    <td className="px-3 py-3 whitespace-nowrap">
                      {s.ibcAlerted
                        ? <span className="flex items-center gap-1 text-xs font-bold text-risk-high"><AlertTriangle size={12} /> Alert</span>
                        : <span className="text-xs text-muted-foreground">—</span>
                      }
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
