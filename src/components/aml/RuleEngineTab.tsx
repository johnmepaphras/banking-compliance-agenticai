/* ─────────────────────────────────────────────
   AML Rule Engine Sub-Tab
   src/components/aml/RuleEngineTab.tsx
───────────────────────────────────────────── */
import { useState } from "react";
import {
  Plus, X, Shield, CheckCircle2, AlertTriangle, ToggleLeft, ToggleRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Rule {
  id: string;
  name: string;
  description: string;
  riskLevel: "High" | "Medium" | "Low";
  status: "Active" | "Inactive";
  lastTriggered: string;
  triggerCount: number;
  segment: string;
}

const INITIAL_RULES: Rule[] = [
  { id: "RULE-ST-0042", name: "Structuring / Smurfing Detection", description: "Multiple cash deposits just below ₹10L reporting threshold within a 5-day window from same account.", riskLevel: "High", status: "Active", lastTriggered: "Today, 09:04 AM", triggerCount: 241, segment: "All Retail & Corporate" },
  { id: "RULE-SC-0011", name: "Sanctions List Match", description: "Transaction involving entity whose name matches ≥80% on OFAC, UN, EU, or RBI Caution List.", riskLevel: "High", status: "Active", lastTriggered: "Today, 08:50 AM", triggerCount: 18, segment: "All Segments" },
  { id: "RULE-PEP-0003", name: "PEP Relationship Detected", description: "Funds flow to/from entity linked to a Politically Exposed Person within 2 degrees of relationship.", riskLevel: "High", status: "Active", lastTriggered: "Today, 07:30 AM", triggerCount: 57, segment: "HNI & Corporate" },
  { id: "RULE-VL-0017", name: "30-Day Velocity Breach", description: "Total outbound transfers in rolling 30-day window exceed pre-set threshold for account segment.", riskLevel: "Medium", status: "Active", lastTriggered: "Today, 06:15 AM", triggerCount: 389, segment: "Retail Savings" },
  { id: "RULE-GEO-0029", name: "High-Risk Jurisdiction Transfer", description: "Inward or outward remittance involving a jurisdiction on FATF Non-Cooperative Countries list.", riskLevel: "High", status: "Active", lastTriggered: "Yesterday, 11:38 PM", triggerCount: 32, segment: "All Trade & FOREX" },
  { id: "RULE-RT-0006", name: "Round-Tripping / Layering", description: "Funds sent to an external entity return to originating account within 48 hours, indicative of layering.", riskLevel: "High", status: "Active", lastTriggered: "Yesterday, 08:00 PM", triggerCount: 14, segment: "Corporate Accounts" },
  { id: "RULE-DA-0022", name: "Dormant Account Reactivation", description: "Account inactive for >2 years suddenly shows transaction activity exceeding ₹1L within 7 days.", riskLevel: "Medium", status: "Active", lastTriggered: "13 Feb, 03:40 PM", triggerCount: 78, segment: "All Retail" },
  { id: "RULE-TPF-0014", name: "Third-Party Unrelated Funding", description: "Large RTGS/NEFT inward from an entity with no established business relationship or KYC linkage.", riskLevel: "Medium", status: "Active", lastTriggered: "12 Feb, 01:00 PM", triggerCount: 122, segment: "All Segments" },
  { id: "RULE-CD-0008", name: "Cash Deposit >₹10L Single Day", description: "Single-day aggregated cash deposit exceeding ₹10,00,000 triggering mandatory CTR filing.", riskLevel: "Medium", status: "Active", lastTriggered: "18 Feb, 09:25 AM", triggerCount: 556, segment: "Retail Savings & Current" },
  { id: "RULE-ML-0031", name: "Shell Company Indicator", description: "Entity registered <6 months with high transaction volumes and no apparent business activity.", riskLevel: "High", status: "Active", lastTriggered: "10 Feb, 04:11 PM", triggerCount: 9, segment: "Corporate Accounts" },
  { id: "RULE-FX-0019", name: "FOREX Mismatch — Trade vs. Payment", description: "FOREX payment amount does not reconcile with trade invoice amount (>15% variance).", riskLevel: "Medium", status: "Active", lastTriggered: "08 Feb, 02:30 PM", triggerCount: 27, segment: "Trade Finance" },
  { id: "RULE-NR-0007", name: "NRI — Unusual Inward Remittances", description: "NRI account receives multiple inward remittances from different countries in same week.", riskLevel: "Low", status: "Inactive", lastTriggered: "02 Feb, 09:00 AM", triggerCount: 44, segment: "NRI / FCNR Accounts" },
];

const RISK_LEVEL_STYLES: Record<string, string> = {
  High:   "bg-risk-high-bg text-risk-high border-risk-high/25",
  Medium: "bg-risk-medium-bg text-risk-medium border-risk-medium/25",
  Low:    "bg-risk-low-bg text-risk-low border-risk-low/25",
};

const SEGMENTS = [
  "All Segments", "All Retail", "Retail Savings", "Retail Savings & Current",
  "HNI & Corporate", "Corporate Accounts", "All Trade & FOREX", "Trade Finance",
  "NRI / FCNR Accounts",
];

/* ─── Add Rule Modal ─── */
function AddRuleModal({ onClose, onAdd }: { onClose: () => void; onAdd: (r: Rule) => void }) {
  const [form, setForm] = useState({
    name: "", description: "", riskLevel: "High" as Rule["riskLevel"], segment: "All Segments",
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.description.trim()) return;
    const id = `RULE-CUSTOM-${String(Date.now()).slice(-4)}`;
    onAdd({
      id,
      ...form,
      status: "Active",
      lastTriggered: "Never",
      triggerCount: 0,
    });
    onClose();
  };

  return (
    <>
      <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="w-full max-w-lg bg-card border border-border rounded-xl shadow-modal animate-fade-in">
          {/* Modal header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary-muted flex items-center justify-center">
                <Shield size={15} className="text-primary" />
              </div>
              <h3 className="text-sm font-bold text-foreground">Add Detection Rule</h3>
            </div>
            <button onClick={onClose} className="w-7 h-7 rounded flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
              <X size={15} />
            </button>
          </div>

          <form onSubmit={submit} className="p-5 space-y-4">
            <Field label="Rule Name" required>
              <input
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                placeholder="e.g., Structuring Detection"
                className="input-base"
              />
            </Field>

            <Field label="Condition Logic / Description" required>
              <textarea
                value={form.description}
                onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                placeholder="Describe the rule condition, thresholds, and detection logic…"
                rows={3}
                className="input-base resize-none"
              />
            </Field>

            <div className="grid grid-cols-2 gap-4">
              <Field label="Risk Level" required>
                <select
                  value={form.riskLevel}
                  onChange={(e) => setForm((p) => ({ ...p, riskLevel: e.target.value as Rule["riskLevel"] }))}
                  className="input-base"
                >
                  <option>High</option>
                  <option>Medium</option>
                  <option>Low</option>
                </select>
              </Field>

              <Field label="Apply to Segment" required>
                <select
                  value={form.segment}
                  onChange={(e) => setForm((p) => ({ ...p, segment: e.target.value }))}
                  className="input-base"
                >
                  {SEGMENTS.map((s) => <option key={s}>{s}</option>)}
                </select>
              </Field>
            </div>

            <div className="flex gap-2.5 pt-1">
              <button
                type="submit"
                className="flex-1 h-9 rounded-lg bg-primary text-primary-foreground text-xs font-bold hover:bg-primary-light transition-colors"
              >
                Add Rule
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 h-9 rounded-lg border border-border text-foreground text-xs font-semibold hover:bg-muted transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

function Field({ label, children, required }: { label: string; children: React.ReactNode; required?: boolean }) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-semibold text-foreground flex items-center gap-1">
        {label}
        {required && <span className="text-risk-high">*</span>}
      </label>
      {children}
    </div>
  );
}

/* ─────────────────────────────────────────────
   Rule Engine Tab
───────────────────────────────────────────── */
export function RuleEngineTab() {
  const [rules, setRules] = useState<Rule[]>(INITIAL_RULES);
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState<"All" | "Active" | "Inactive">("All");

  const toggle = (id: string) => {
    setRules((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, status: r.status === "Active" ? "Inactive" : "Active" } : r
      )
    );
  };

  const addRule = (r: Rule) => setRules((p) => [r, ...p]);

  const visible = rules.filter((r) => filter === "All" || r.status === filter);

  const active   = rules.filter((r) => r.status === "Active").length;
  const inactive = rules.length - active;

  return (
    <div className="space-y-5">
      {/* Header row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-foreground">Detection Rule Engine</h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            <span className="text-status-active font-semibold">{active} active</span>
            {" "}· {inactive} inactive · {rules.length} total rules
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 h-9 px-4 rounded-lg bg-primary text-primary-foreground text-xs font-bold hover:bg-primary-light transition-colors shrink-0"
        >
          <Plus size={14} /> Add New Rule
        </button>
      </div>

      {/* Filter tabs */}
      <div className="flex items-center gap-1 bg-muted/50 border border-border rounded-lg p-1 w-fit">
        {(["All", "Active", "Inactive"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "px-3 py-1.5 rounded-md text-xs font-semibold transition-colors",
              filter === f
                ? "bg-card border border-border text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {f}
            <span className="ml-1.5 text-muted-foreground">
              ({f === "All" ? rules.length : f === "Active" ? active : inactive})
            </span>
          </button>
        ))}
      </div>

      {/* Rules Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[900px]">
            <thead>
              <tr className="bg-muted/50 border-b border-border">
                {["Rule ID", "Rule Name & Description", "Risk Level", "Segment", "Last Triggered", "Triggers", "Status", "Toggle"].map((h) => (
                  <th key={h} className="px-4 py-3 text-2xs font-bold text-muted-foreground uppercase tracking-wider whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {visible.map((rule) => (
                <tr key={rule.id} className="hover:bg-muted/20 transition-colors group">
                  <td className="px-4 py-3">
                    <span className="font-mono text-xs text-muted-foreground">{rule.id}</span>
                  </td>
                  <td className="px-4 py-3 max-w-xs">
                    <p className="text-xs font-semibold text-foreground leading-tight">{rule.name}</p>
                    <p className="text-2xs text-muted-foreground mt-0.5 leading-relaxed line-clamp-2">{rule.description}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span className={cn("text-2xs font-bold px-2 py-0.5 rounded-full border", RISK_LEVEL_STYLES[rule.riskLevel])}>
                      {rule.riskLevel}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-xs text-muted-foreground">{rule.segment}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-xs text-muted-foreground whitespace-nowrap">{rule.lastTriggered}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-xs font-bold text-foreground tabular-nums">{rule.triggerCount.toLocaleString("en-IN")}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      {rule.status === "Active"
                        ? <CheckCircle2 size={13} className="text-status-active shrink-0" />
                        : <AlertTriangle size={13} className="text-muted-foreground shrink-0" />}
                      <span className={cn("text-xs font-semibold", rule.status === "Active" ? "text-status-active" : "text-muted-foreground")}>
                        {rule.status}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => toggle(rule.id)}
                      title={`${rule.status === "Active" ? "Disable" : "Enable"} rule`}
                      className="transition-colors"
                    >
                      {rule.status === "Active"
                        ? <ToggleRight size={24} className="text-status-active hover:text-muted-foreground transition-colors" />
                        : <ToggleLeft size={24} className="text-muted-foreground hover:text-status-active transition-colors" />}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 border-t border-border bg-muted/20">
          <span className="text-2xs text-muted-foreground">
            Showing {visible.length} of {rules.length} rules · PMLA 2002 compliant typology library
          </span>
        </div>
      </div>

      {showModal && <AddRuleModal onClose={() => setShowModal(false)} onAdd={addRule} />}
    </div>
  );
}
