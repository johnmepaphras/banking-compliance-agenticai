/* ─────────────────────────────────────────────
   Risk Rating — Tab 4: Methodology
───────────────────────────────────────────── */
import { useState } from "react";
import { Edit2, X, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";
import { METHODOLOGY_WEIGHTS } from "./risk-data";
import { useAuth } from "@/hooks/use-auth";

const SCORING_BANDS = [
  { tier: "High Risk",      range: "75 – 100", review: "Every 6 months (semi-annual)",  trigger: "EDD required; Senior Analyst assignment; STR evaluation", color: "text-risk-high bg-risk-high-bg border-risk-high/30" },
  { tier: "Medium Risk",    range: "40 – 74",  review: "Every 12 months (annual)",      trigger: "Standard CDD; relationship review; transaction monitoring", color: "text-risk-medium bg-risk-medium-bg border-risk-medium/30" },
  { tier: "Low Risk",       range: "0 – 39",   review: "Every 24 months (biennial)",    trigger: "Simplified CDD acceptable; periodic data refresh", color: "text-risk-clear bg-risk-clear-bg border-risk-clear/30" },
];

const REGULATORY_BASIS = [
  { ref: "PMLA 2002 §12", desc: "Maintenance of records and client risk classification" },
  { ref: "RBI ML/TF Risk Framework 2019", desc: "Risk-based approach to customer due diligence" },
  { ref: "FATF Recommendation 10", desc: "Customer due diligence and risk categorisation" },
  { ref: "FIU-IND Circular 2023-04", desc: "STR trigger thresholds and review cycles" },
  { ref: "RBI KYC Master Circular 2023", desc: "Periodic review frequency by risk tier" },
];

export function MethodologyTab() {
  const { user } = useAuth();
  const isAdmin = user?.role === "administrator" || user?.role === "principal_officer";
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="space-y-5 max-w-3xl">

      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-primary-muted flex items-center justify-center">
            <BookOpen size={16} className="text-primary" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-foreground">Risk Rating Methodology v3.2</h3>
            <p className="text-2xs text-muted-foreground">Approved by Principal Officer · Last updated 12 Jan 2025</p>
          </div>
        </div>
        {isAdmin && (
          <button
            onClick={() => setModalOpen(true)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border text-xs font-semibold text-foreground hover:bg-muted transition-colors"
          >
            <Edit2 size={13} />
            Edit Methodology
          </button>
        )}
      </div>

      {/* Weight table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="px-5 py-3 border-b border-border">
          <h4 className="text-xs font-bold text-foreground uppercase tracking-wider">Risk Parameter Weights</h4>
        </div>
        <table className="w-full text-left">
          <thead>
            <tr className="bg-muted/50 border-b border-border">
              <th className="px-5 py-3 text-2xs font-bold text-muted-foreground uppercase tracking-wider">Risk Category</th>
              <th className="px-4 py-3 text-2xs font-bold text-muted-foreground uppercase tracking-wider w-24 text-center">Weight</th>
              <th className="px-4 py-3 text-2xs font-bold text-muted-foreground uppercase tracking-wider">Sub-factors Considered</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {METHODOLOGY_WEIGHTS.map((w, i) => (
              <tr key={w.category} className="hover:bg-muted/20 transition-colors">
                <td className="px-5 py-3">
                  <p className="text-xs font-semibold text-foreground">{w.category}</p>
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-sm font-black text-primary">{w.weight}%</span>
                    <div className="w-16 h-1.5 rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${w.weight * 4}%`, background: "hsl(var(--primary))" }}
                      />
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-xs text-muted-foreground">{w.description}</td>
              </tr>
            ))}
            <tr className="bg-muted/50">
              <td className="px-5 py-3 text-xs font-bold text-foreground">Total</td>
              <td className="px-4 py-3 text-center text-sm font-black text-primary">100%</td>
              <td className="px-4 py-3 text-2xs text-muted-foreground">Composite weighted average score (1–100)</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Scoring bands */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="px-5 py-3 border-b border-border">
          <h4 className="text-xs font-bold text-foreground uppercase tracking-wider">Scoring Bands & Review Frequency</h4>
        </div>
        <div className="divide-y divide-border">
          {SCORING_BANDS.map(band => (
            <div key={band.tier} className="flex items-start gap-4 px-5 py-4">
              <span className={cn("px-3 py-1 rounded-full text-xs font-bold border shrink-0", band.color)}>
                {band.tier}
              </span>
              <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-2">
                <div>
                  <p className="text-2xs text-muted-foreground font-medium">Score Range</p>
                  <p className="text-xs font-semibold text-foreground font-mono">{band.range}</p>
                </div>
                <div>
                  <p className="text-2xs text-muted-foreground font-medium">Review Cycle</p>
                  <p className="text-xs font-semibold text-foreground">{band.review}</p>
                </div>
                <div>
                  <p className="text-2xs text-muted-foreground font-medium">CDD / EDD Trigger</p>
                  <p className="text-xs text-muted-foreground">{band.trigger}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Regulatory basis */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="px-5 py-3 border-b border-border">
          <h4 className="text-xs font-bold text-foreground uppercase tracking-wider">Regulatory Basis</h4>
        </div>
        <div className="divide-y divide-border">
          {REGULATORY_BASIS.map(r => (
            <div key={r.ref} className="flex items-start gap-3 px-5 py-3">
              <span className="px-2 py-0.5 rounded text-2xs font-bold bg-primary-muted text-primary shrink-0 mt-0.5">{r.ref}</span>
              <p className="text-xs text-muted-foreground">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scoring formula note */}
      <div className="bg-muted/40 border border-border rounded-xl px-5 py-4">
        <p className="text-2xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Score Calculation Formula</p>
        <code className="text-xs text-foreground bg-background border border-border rounded px-3 py-2 block font-mono">
          Composite Score = Σ (Parameter Sub-score × Category Weight%) / Total Weight
        </code>
        <p className="text-2xs text-muted-foreground mt-2">
          All sub-scores range from 0–100. Category weights sum to 100%. Final score is rounded to the nearest integer.
          ML model override is permitted by Principal Officer with documented rationale.
        </p>
      </div>

      {/* Edit Methodology Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-card border border-border rounded-2xl shadow-modal w-full max-w-lg p-6 mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-foreground">Edit Risk Methodology</h3>
              <button onClick={() => setModalOpen(false)} className="text-muted-foreground hover:text-foreground">
                <X size={16} />
              </button>
            </div>
            <p className="text-xs text-muted-foreground mb-4">
              Changes to the risk methodology require Principal Officer approval and are automatically logged in the Audit Trail.
            </p>
            <div className="space-y-3">
              {METHODOLOGY_WEIGHTS.map(w => (
                <div key={w.category} className="flex items-center gap-3">
                  <p className="text-xs font-medium text-foreground flex-1">{w.category}</p>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      defaultValue={w.weight}
                      min={0}
                      max={100}
                      className="input-base h-8 w-16 text-center text-xs"
                    />
                    <span className="text-xs text-muted-foreground">%</span>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-2xs text-risk-medium mt-3">Note: Weights must sum to 100%.</p>
            <div className="flex items-center justify-end gap-3 mt-5 pt-4 border-t border-border">
              <button onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-lg border border-border text-xs font-semibold text-foreground hover:bg-muted transition-colors">
                Cancel
              </button>
              <button
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-bold hover:opacity-90 transition-opacity"
              >
                Save & Submit for Approval
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
