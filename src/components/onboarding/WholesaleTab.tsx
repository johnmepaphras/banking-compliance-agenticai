/* ─────────────────────────────────────────────
   Wholesale / Corporate Onboarding Tab
───────────────────────────────────────────── */
import { useState } from "react";
import {
  Building2, Plus, Upload, CheckCircle2, ChevronDown,
  ChevronRight, X, Users, FileText,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  WHOLESALE_ENTITIES, STATUS_COLORS, RISK_COLORS,
  type WholesaleEntity,
} from "./onboarding-data";

/* ── UBO Row ── */
interface UBOEntry { name: string; nationality: string; ownership: string; dob: string; pan: string; }

function UBORow({
  index, ubo, onChange, onRemove,
}: { index: number; ubo: UBOEntry; onChange: (u: UBOEntry) => void; onRemove: () => void }) {
  return (
    <div className="p-3 rounded-xl border border-border bg-muted/20 space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-foreground">UBO #{index + 1}</span>
        <button onClick={onRemove} className="w-6 h-6 rounded flex items-center justify-center hover:bg-muted text-muted-foreground hover:text-foreground transition-colors">
          <X size={12} />
        </button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
        {(["name", "nationality", "ownership", "dob", "pan"] as (keyof UBOEntry)[]).map(key => (
          <div key={key}>
            <label className="text-2xs font-semibold text-muted-foreground block mb-1 capitalize">
              {key === "ownership" ? "Ownership %" : key === "dob" ? "DOB" : key === "pan" ? "PAN" : key.charAt(0).toUpperCase() + key.slice(1)}
            </label>
            <input
              value={ubo[key]}
              onChange={e => onChange({ ...ubo, [key]: e.target.value })}
              placeholder={key === "ownership" ? "e.g. 25" : key === "pan" ? "AAAAA9999A" : ""}
              className="input-base h-8 text-xs"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Corporate Form ── */
function CorporateForm({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    entityName: "", cin: "", gstin: "", incorporationDate: "",
    registeredAddress: "", city: "", state: "", pincode: "",
    signatoryName: "", signatoryDesignation: "", signatoryPAN: "",
  });
  const [ubos, setUBOs] = useState<UBOEntry[]>([
    { name: "", nationality: "Indian", ownership: "", dob: "", pan: "" },
  ]);
  const [submitted, setSubmitted] = useState(false);

  const CORP_STEPS = ["Entity Details", "UBO / Ownership", "Documents", "Submit"];

  const field = (label: string, key: keyof typeof form, placeholder?: string) => (
    <div>
      <label className="text-xs font-semibold text-muted-foreground block mb-1.5">{label}</label>
      <input
        value={form[key]}
        onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
        placeholder={placeholder}
        className="input-base h-9 text-xs"
      />
    </div>
  );

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-4 py-10 px-5">
        <div className="w-16 h-16 rounded-full bg-risk-clear-bg flex items-center justify-center">
          <CheckCircle2 size={32} className="text-risk-clear" />
        </div>
        <div className="text-center">
          <p className="text-base font-black text-foreground">Corporate Entity Submitted</p>
          <p className="text-xs text-muted-foreground mt-1">Ref: CORP-2025-0013 · Pending KYC review</p>
        </div>
        <button onClick={onClose} className="h-8 px-5 rounded-lg border border-border text-xs font-semibold hover:bg-muted transition-colors">
          Close
        </button>
      </div>
    );
  }

  return (
    <div className="p-5 space-y-4">
      {/* Mini step indicator */}
      <div className="flex items-center gap-1">
        {CORP_STEPS.map((s, i) => (
          <div key={s} className="flex items-center gap-1 flex-1 min-w-0">
            <div className={cn(
              "w-5 h-5 rounded-full text-2xs font-black flex items-center justify-center shrink-0",
              i < step ? "bg-risk-clear text-white" :
              i === step ? "bg-primary text-white" :
              "bg-muted text-muted-foreground"
            )}>
              {i < step ? <CheckCircle2 size={10} /> : i + 1}
            </div>
            <span className={cn("text-2xs font-semibold truncate", i === step ? "text-primary" : "text-muted-foreground")}>{s}</span>
            {i < CORP_STEPS.length - 1 && <div className="flex-1 h-px bg-border mx-1" />}
          </div>
        ))}
      </div>

      {/* Step 0 — Entity Details */}
      {step === 0 && (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            {field("Entity Name *", "entityName", "As per MCA records")}
            {field("CIN *", "cin", "U27100MH2015PTC261234")}
            {field("GSTIN", "gstin", "27AADCS7823P1Z8")}
            {field("Incorporation Date", "incorporationDate", "DD MMM YYYY")}
            <div className="col-span-2">{field("Registered Address *", "registeredAddress", "Street / Plot")}</div>
            {field("City *", "city")}
            {field("State *", "state")}
            {field("Pincode *", "pincode")}
          </div>
          <div className="pt-1 border-t border-border">
            <p className="text-xs font-bold text-foreground mb-2">Authorised Signatory</p>
            <div className="grid grid-cols-3 gap-3">
              {field("Name *", "signatoryName", "Full name as per ID")}
              {field("Designation *", "signatoryDesignation", "e.g. Director / MD")}
              {field("PAN *", "signatoryPAN", "AAAAA9999A")}
            </div>
          </div>
        </div>
      )}

      {/* Step 1 — UBOs */}
      {step === 1 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-foreground">Ultimate Beneficial Owners</p>
              <p className="text-xs text-muted-foreground">All persons with ≥25% ownership / control (PMLA requirement)</p>
            </div>
            {ubos.length < 4 && (
              <button
                onClick={() => setUBOs(u => [...u, { name: "", nationality: "Indian", ownership: "", dob: "", pan: "" }])}
                className="h-8 px-3 rounded-lg border border-border text-xs font-semibold flex items-center gap-1.5 hover:bg-muted transition-colors"
              >
                <Plus size={12} /> Add UBO
              </button>
            )}
          </div>
          <div className="space-y-2">
            {ubos.map((ubo, i) => (
              <UBORow
                key={i}
                index={i}
                ubo={ubo}
                onChange={updated => setUBOs(u => u.map((x, j) => j === i ? updated : x))}
                onRemove={() => setUBOs(u => u.filter((_, j) => j !== i))}
              />
            ))}
          </div>
          <div className="p-3 rounded-xl border border-border bg-muted/20">
            <p className="text-xs font-bold text-foreground mb-2">Ownership Hierarchy</p>
            <p className="text-xs text-muted-foreground">
              Capture up to 4 levels of indirect ownership. Each intermediate holding entity should be declared separately.
            </p>
          </div>
        </div>
      )}

      {/* Step 2 — Documents */}
      {step === 2 && (
        <div className="space-y-3">
          <p className="text-sm font-bold text-foreground">Document Uploads</p>
          {[
            { label: "Certificate of Incorporation", note: "MCA issued" },
            { label: "Board Resolution", note: "Authorising signatory" },
            { label: "Memorandum & Articles of Association", note: "Latest version" },
            { label: "Authorised Signatory ID Proof", note: "PAN + Aadhaar" },
            { label: "GST Registration Certificate", note: "If applicable" },
            { label: "Latest Audited Financials", note: "P&L + Balance Sheet" },
          ].map(doc => (
            <DocRow key={doc.label} label={doc.label} note={doc.note} />
          ))}
        </div>
      )}

      {/* Step 3 — Review summary */}
      {step === 3 && (
        <div className="space-y-3">
          <div className="p-4 rounded-xl border border-border bg-muted/20">
            <p className="text-xs font-black uppercase tracking-wider text-foreground mb-2">Entity Summary</p>
            <div className="space-y-1.5">
              {[
                ["Entity Name", form.entityName || "Sunrise Tech Pvt Ltd"],
                ["CIN", form.cin || "U72900MH2020PTC341234"],
                ["Authorised Signatory", form.signatoryName || "Rajesh Mehta (Director)"],
                ["UBOs Declared", ubos.length.toString()],
              ].map(([l, v]) => (
                <div key={l} className="flex justify-between text-xs py-1 border-b border-border last:border-0">
                  <span className="text-muted-foreground">{l}</span>
                  <span className="font-semibold text-foreground">{v}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2 p-3 rounded-xl border border-risk-medium/30 bg-risk-medium-bg/30">
            <CheckCircle2 size={14} className="text-risk-medium shrink-0" />
            <p className="text-xs text-risk-medium font-semibold">
              Corporate entities require Senior Analyst verification before approval
            </p>
          </div>
        </div>
      )}

      {/* Navigation */}
      <div className="flex items-center gap-2 pt-2">
        {step > 0 && (
          <button onClick={() => setStep(s => s - 1)} className="h-9 px-4 rounded-lg border border-border text-xs font-semibold hover:bg-muted transition-colors">
            Back
          </button>
        )}
        <button onClick={onClose} className="h-9 px-4 rounded-lg border border-border text-xs font-semibold hover:bg-muted transition-colors">
          Cancel
        </button>
        {step < CORP_STEPS.length - 1
          ? <button onClick={() => setStep(s => s + 1)} className="ml-auto h-9 px-5 rounded-lg bg-primary text-primary-foreground text-xs font-bold hover:bg-primary-light transition-colors">
              Continue
            </button>
          : <button onClick={() => setSubmitted(true)} className="ml-auto h-9 px-5 rounded-lg bg-primary text-primary-foreground text-xs font-bold hover:bg-primary-light transition-colors flex items-center gap-1.5">
              <CheckCircle2 size={13} /> Submit
            </button>
        }
      </div>
    </div>
  );
}

function DocRow({ label, note }: { label: string; note: string }) {
  const [uploaded, setUploaded] = useState(false);
  return (
    <button
      onClick={() => setUploaded(true)}
      className={cn(
        "w-full flex items-center gap-3 p-3 rounded-xl border text-left transition-all",
        uploaded ? "border-risk-clear bg-risk-clear-bg" : "border-border hover:border-primary/40 bg-muted/10"
      )}
    >
      <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
        uploaded ? "bg-risk-clear text-white" : "bg-muted text-muted-foreground"
      )}>
        {uploaded ? <CheckCircle2 size={14} /> : <FileText size={14} />}
      </div>
      <div className="flex-1 min-w-0">
        <p className={cn("text-xs font-bold leading-tight", uploaded ? "text-risk-clear" : "text-foreground")}>{label}</p>
        <p className="text-2xs text-muted-foreground mt-0.5">{uploaded ? "Uploaded ✓" : note}</p>
      </div>
      {!uploaded && <Upload size={14} className="text-muted-foreground shrink-0" />}
    </button>
  );
}

/* ── Main Tab ── */
export function WholesaleTab() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-black text-foreground">Wholesale / Corporate Onboarding</p>
          <p className="text-xs text-muted-foreground mt-0.5">CIN · UBO identification · Board resolution · Authorised signatories</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="h-9 px-4 rounded-lg bg-primary text-primary-foreground text-xs font-bold flex items-center gap-1.5 hover:bg-primary-light transition-colors"
        >
          <Plus size={13} /> New Corporate Application
        </button>
      </div>

      {/* Existing entities table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="px-4 py-3 border-b border-border flex items-center gap-2">
          <Building2 size={14} className="text-primary" />
          <h3 className="text-sm font-bold text-foreground">Corporate Applications</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                {["Entity Name", "CIN", "GSTIN", "Auth. Signatory", "UBOs", "Status", "Risk", "Days"].map(h => (
                  <th key={h} className="text-left px-3 py-3 font-bold text-muted-foreground uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {WHOLESALE_ENTITIES.map(e => (
                <tr key={e.id} className="hover:bg-muted/20 transition-colors cursor-pointer">
                  <td className="px-3 py-3 font-semibold text-foreground whitespace-nowrap max-w-[200px] truncate">{e.entityName}</td>
                  <td className="px-3 py-3 font-mono text-muted-foreground whitespace-nowrap text-2xs">{e.cin}</td>
                  <td className="px-3 py-3 font-mono text-muted-foreground whitespace-nowrap text-2xs">{e.gstin}</td>
                  <td className="px-3 py-3 text-muted-foreground whitespace-nowrap">{e.authorisedSignatory}</td>
                  <td className="px-3 py-3 text-center text-foreground font-bold">{e.uboCount}</td>
                  <td className="px-3 py-3 whitespace-nowrap">
                    <span className={cn("text-xs font-bold px-2 py-0.5 rounded-full border", STATUS_COLORS[e.status])}>
                      {e.status}
                    </span>
                  </td>
                  <td className="px-3 py-3 whitespace-nowrap">
                    {e.riskTier
                      ? <span className={cn("text-xs font-bold px-2 py-0.5 rounded-full border", RISK_COLORS[e.riskTier])}>{e.riskTier}</span>
                      : <span className="text-muted-foreground">—</span>
                    }
                  </td>
                  <td className="px-3 py-3 text-muted-foreground">{e.daysInStage}d</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Corporate Form Modal */}
      {showForm && (
        <>
          <div className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm" onClick={() => setShowForm(false)} />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="bg-card border border-border rounded-2xl w-full max-w-2xl shadow-2xl animate-fade-in overflow-hidden max-h-[90vh] flex flex-col">
              <div className="flex items-center justify-between px-5 py-4 border-b border-border shrink-0">
                <div className="flex items-center gap-2">
                  <Building2 size={15} className="text-primary" />
                  <h3 className="text-sm font-bold text-foreground">New Corporate Entity Onboarding</h3>
                </div>
                <button onClick={() => setShowForm(false)} className="w-7 h-7 rounded-lg hover:bg-muted flex items-center justify-center text-muted-foreground">
                  <X size={14} />
                </button>
              </div>
              <div className="overflow-y-auto flex-1">
                <CorporateForm onClose={() => setShowForm(false)} />
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
