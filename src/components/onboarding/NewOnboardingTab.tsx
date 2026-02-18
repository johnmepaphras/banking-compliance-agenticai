/* ─────────────────────────────────────────────
   New Onboarding Wizard Tab
   5-step wizard: Type → KYC → Risk → Account → Review
───────────────────────────────────────────── */
import { useState, useEffect } from "react";
import {
  User, Building2, Shield, Users, CheckCircle2, Search,
  AlertTriangle, ChevronRight, ChevronLeft, Loader2,
  Fingerprint, CreditCard, UserCheck, X, RefreshCw,
  Briefcase, BadgeCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  DEMO_CKYC_RECORD, RM_LIST, OCCUPATIONS, INCOME_RANGES,
  ACCOUNT_TYPES, PRODUCTS, SEGMENTS,
  type CustomerType, type RiskTier, type ScreeningResult,
} from "./onboarding-data";

/* ────────────────────────────
   Step indicator
──────────────────────────── */
const STEPS = ["Customer Type", "Identity & KYC", "Risk Assessment", "Account Setup", "Review & Submit"];

function StepIndicator({ current }: { current: number }) {
  return (
    <div className="flex items-center gap-0 w-full mb-8">
      {STEPS.map((label, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <div key={label} className="flex items-center flex-1 min-w-0">
            <div className="flex flex-col items-center shrink-0">
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center text-xs font-black transition-all",
                done   ? "bg-risk-clear text-white"   :
                active ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30" :
                         "bg-muted text-muted-foreground"
              )}>
                {done ? <CheckCircle2 size={14} /> : <span>{i + 1}</span>}
              </div>
              <span className={cn(
                "text-2xs font-semibold mt-1.5 text-center leading-tight max-w-[60px] hidden sm:block",
                active ? "text-primary" : done ? "text-risk-clear" : "text-muted-foreground"
              )}>
                {label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={cn(
                "flex-1 h-px mx-1 transition-colors",
                done ? "bg-risk-clear" : "bg-border"
              )} />
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ────────────────────────────
   Step 1 — Customer Type
──────────────────────────── */
const CUSTOMER_TYPE_OPTIONS: { key: CustomerType; label: string; sub: string; icon: React.ElementType }[] = [
  { key: "individual_retail", label: "Individual (Retail)",     sub: "Standard KYC · CDD",         icon: User       },
  { key: "individual_hni",   label: "Individual (HNI / Premium)", sub: "Enhanced DD · Wealth Segment", icon: Briefcase  },
  { key: "corporate",        label: "Corporate Entity",         sub: "CIN · UBO · Board Resolution", icon: Building2  },
  { key: "trust",            label: "Trust / Foundation",       sub: "Trust deed · Beneficiaries",  icon: Shield     },
];

function Step1({ value, onChange }: { value: CustomerType | null; onChange: (v: CustomerType) => void }) {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-base font-black text-foreground">Select Customer Type</h2>
        <p className="text-xs text-muted-foreground mt-0.5">Choose the segment — this determines the onboarding flow and KYC requirements</p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {CUSTOMER_TYPE_OPTIONS.map(opt => {
          const Icon = opt.icon;
          const selected = value === opt.key;
          return (
            <button
              key={opt.key}
              onClick={() => onChange(opt.key)}
              className={cn(
                "flex flex-col items-start gap-3 p-4 rounded-xl border-2 text-left transition-all",
                selected
                  ? "border-primary bg-primary-muted shadow-md shadow-primary/10"
                  : "border-border bg-card hover:border-primary/40 hover:bg-muted/20"
              )}
            >
              <div className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors",
                selected ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
              )}>
                <Icon size={20} />
              </div>
              <div>
                <p className={cn("text-sm font-bold", selected ? "text-primary" : "text-foreground")}>{opt.label}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{opt.sub}</p>
              </div>
              {selected && (
                <div className="absolute top-3 right-3">
                  <CheckCircle2 size={16} className="text-primary" />
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ────────────────────────────
   Step 2 — Identity & KYC
──────────────────────────── */
function Step2({
  ckycFetched, setCkycFetched, form, setForm,
}: {
  ckycFetched: boolean;
  setCkycFetched: (v: boolean) => void;
  form: Record<string, string>;
  setForm: React.Dispatch<React.SetStateAction<Record<string, string>>>;
}) {
  const [panQuery, setPanQuery] = useState("");
  const [fetching, setFetching] = useState(false);
  const [panVerified, setPanVerified] = useState(false);
  const [verifyingPAN, setVerifyingPAN] = useState(false);

  const fetchCKYC = () => {
    if (!panQuery.trim()) return;
    setFetching(true);
    setTimeout(() => {
      setFetching(false);
      setCkycFetched(true);
      setForm({
        name: DEMO_CKYC_RECORD.name,
        dob: DEMO_CKYC_RECORD.dob,
        pan: DEMO_CKYC_RECORD.pan,
        address: DEMO_CKYC_RECORD.address,
        city: DEMO_CKYC_RECORD.city,
        state: DEMO_CKYC_RECORD.state,
        pincode: DEMO_CKYC_RECORD.pincode,
        nationality: DEMO_CKYC_RECORD.nationality,
        occupation: DEMO_CKYC_RECORD.occupation,
        incomeRange: DEMO_CKYC_RECORD.incomeRange,
      });
    }, 1800);
  };

  const verifyPAN = () => {
    setVerifyingPAN(true);
    setTimeout(() => { setVerifyingPAN(false); setPanVerified(true); }, 1400);
  };

  const field = (label: string, key: string, placeholder: string, readOnly?: boolean, mono?: boolean) => (
    <div>
      <label className="text-xs font-semibold text-muted-foreground block mb-1.5">{label}</label>
      <input
        value={form[key] ?? ""}
        onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
        placeholder={placeholder}
        readOnly={readOnly}
        className={cn("input-base h-9 text-xs", mono && "font-mono", readOnly && "bg-muted/40 cursor-default")}
      />
    </div>
  );

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-base font-black text-foreground">Identity & KYC</h2>
        <p className="text-xs text-muted-foreground mt-0.5">Search CKYC registry first — auto-populates details if record exists</p>
      </div>

      {/* CKYC Search */}
      <div className="p-4 rounded-xl border border-border bg-card">
        <div className="flex items-center gap-2 mb-3">
          <Search size={14} className="text-primary" />
          <span className="text-sm font-bold text-foreground">CKYC Registry Search</span>
        </div>
        <div className="flex gap-2">
          <input
            value={panQuery}
            onChange={e => setPanQuery(e.target.value.toUpperCase())}
            placeholder="Enter PAN or Aadhaar (try: ABCPD1234F)"
            className="input-base h-9 text-xs flex-1 font-mono"
            maxLength={12}
          />
          <button
            onClick={fetchCKYC}
            disabled={!panQuery.trim() || fetching}
            className="h-9 px-4 rounded-lg bg-primary text-primary-foreground text-xs font-bold flex items-center gap-1.5 hover:bg-primary-light transition-colors disabled:opacity-40 shrink-0"
          >
            {fetching ? <Loader2 size={13} className="animate-spin" /> : <Search size={13} />}
            {fetching ? "Searching…" : "Fetch from CKYC"}
          </button>
        </div>
        {ckycFetched && (
          <div className="mt-3 flex items-center gap-2 p-2.5 rounded-lg bg-risk-clear-bg border border-risk-clear/25">
            <CheckCircle2 size={14} className="text-risk-clear shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-risk-clear">CKYC Record Found — {DEMO_CKYC_RECORD.ckycNo}</p>
              <p className="text-xs text-risk-clear/70 mt-0.5">Fetched at {DEMO_CKYC_RECORD.fetchedAt} · Form auto-populated</p>
            </div>
            <span className="text-xs font-black px-2 py-0.5 rounded-full bg-risk-clear text-white shrink-0">Fetched from CKYC</span>
          </div>
        )}
      </div>

      {/* KYC Form */}
      <div className={cn("p-4 rounded-xl border bg-card space-y-4 transition-opacity", ckycFetched ? "border-risk-clear/30" : "border-border")}>
        <div className="flex items-center justify-between">
          <span className="text-sm font-bold text-foreground">Customer Details</span>
          {ckycFetched && <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">Pre-filled from CKYC · Verify before proceeding</span>}
        </div>

        <div className="grid grid-cols-2 gap-3">
          {field("Full Name *", "name", "As per PAN / Aadhaar")}
          {field("Date of Birth *", "dob", "DD MMM YYYY")}

          {/* PAN row with verify */}
          <div>
            <label className="text-xs font-semibold text-muted-foreground block mb-1.5">PAN *</label>
            <div className="flex gap-2">
              <input
                value={form.pan ?? ""}
                onChange={e => setForm(f => ({ ...f, pan: e.target.value.toUpperCase() }))}
                placeholder="AAAAA9999A"
                className="input-base h-9 text-xs flex-1 font-mono"
                maxLength={10}
              />
              <button
                onClick={verifyPAN}
                disabled={!form.pan || verifyingPAN || panVerified}
                className={cn(
                  "h-9 px-2.5 rounded-lg text-xs font-bold flex items-center gap-1 transition-colors shrink-0",
                  panVerified
                    ? "bg-risk-clear-bg text-risk-clear border border-risk-clear/25"
                    : "border border-border text-foreground hover:bg-muted disabled:opacity-40"
                )}
              >
                {verifyingPAN ? <Loader2 size={12} className="animate-spin" /> : panVerified ? <BadgeCheck size={12} /> : <CheckCircle2 size={12} />}
                {verifyingPAN ? "…" : panVerified ? "Verified" : "Verify"}
              </button>
            </div>
          </div>

          {field("Nationality *", "nationality", "e.g. Indian")}
          {field("Address *", "address", "Street / Flat / Building")}
          {field("City *", "city", "City")}
          {field("State *", "state", "State")}
          {field("Pincode *", "pincode", "6-digit pincode")}

          <div>
            <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Occupation *</label>
            <select
              value={form.occupation ?? ""}
              onChange={e => setForm(f => ({ ...f, occupation: e.target.value }))}
              className="input-base h-9 text-xs"
            >
              <option value="">Select occupation</option>
              {OCCUPATIONS.map(o => <option key={o}>{o}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Annual Income Range *</label>
            <select
              value={form.incomeRange ?? ""}
              onChange={e => setForm(f => ({ ...f, incomeRange: e.target.value }))}
              className="input-base h-9 text-xs"
            >
              <option value="">Select range</option>
              {INCOME_RANGES.map(r => <option key={r}>{r}</option>)}
            </select>
          </div>
        </div>

        {/* Document Uploads */}
        <div className="pt-1 space-y-2">
          <p className="text-xs font-bold text-foreground">Document Uploads</p>
          <div className="grid grid-cols-2 gap-3">
            <DocUploadRow label="Aadhaar Card" note="Auto-masked before saving" icon={Fingerprint} />
            <DocUploadRow label="PAN Card" note="Colour copy required" icon={CreditCard} />
            <DocUploadRow label="Address Proof" note="Utility bill / Passport" icon={UserCheck} />
            <DocUploadRow label="Photograph" note="Recent passport size" icon={User} />
          </div>
        </div>
      </div>
    </div>
  );
}

function DocUploadRow({ label, note, icon: Icon }: { label: string; note: string; icon: React.ElementType }) {
  const [uploaded, setUploaded] = useState(false);
  return (
    <button
      onClick={() => setUploaded(true)}
      className={cn(
        "flex items-center gap-3 p-3 rounded-xl border text-left transition-all",
        uploaded ? "border-risk-clear bg-risk-clear-bg" : "border-border bg-muted/20 hover:border-primary/40"
      )}
    >
      <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
        uploaded ? "bg-risk-clear text-white" : "bg-muted text-muted-foreground"
      )}>
        {uploaded ? <CheckCircle2 size={15} /> : <Icon size={15} />}
      </div>
      <div className="min-w-0">
        <p className={cn("text-xs font-bold leading-none", uploaded ? "text-risk-clear" : "text-foreground")}>{label}</p>
        <p className={cn("text-2xs mt-1 leading-none", uploaded ? "text-risk-clear/70" : "text-muted-foreground")}>
          {uploaded ? "Uploaded ✓" : note}
        </p>
      </div>
    </button>
  );
}

/* ────────────────────────────
   Step 3 — Risk Assessment
──────────────────────────── */
function Step3({ riskTier, setRiskTier, screening, setScreening }: {
  riskTier: RiskTier | null;
  setRiskTier: (v: RiskTier) => void;
  screening: ScreeningResult;
  setScreening: (v: ScreeningResult) => void;
}) {
  const [running, setRunning] = useState(false);
  const [screeningDone, setScreeningDone] = useState(screening !== "Pending");
  const [ratingDone, setRatingDone] = useState(!!riskTier);
  const [screeningStep, setScreeningStep] = useState(0);

  const SCREENING_STEPS = [
    "Connecting to World-Check database…",
    "Screening against OFAC SDN list…",
    "Checking UN Consolidated list…",
    "Verifying PEP status (120+ jurisdictions)…",
    "Cross-referencing INTERPOL notices…",
    "Screening complete — No matches found",
  ];

  const runScreening = () => {
    if (running || screeningDone) return;
    setRunning(true);
    setScreeningStep(0);
    SCREENING_STEPS.forEach((_, i) => {
      setTimeout(() => {
        setScreeningStep(i + 1);
        if (i === SCREENING_STEPS.length - 1) {
          setRunning(false);
          setScreeningDone(true);
          setScreening("Clear");
          setTimeout(() => {
            setRiskTier("Low");
            setRatingDone(true);
          }, 600);
        }
      }, (i + 1) * 700);
    });
  };

  useEffect(() => {
    if (!screeningDone) runScreening();
  }, []);

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-base font-black text-foreground">Risk Assessment</h2>
        <p className="text-xs text-muted-foreground mt-0.5">Automated screening against 120+ watchlists + initial risk rating</p>
      </div>

      {/* Screening card */}
      <div className={cn(
        "rounded-xl border p-4 transition-all",
        screeningDone && screening === "Clear" ? "border-risk-clear/30 bg-risk-clear-bg/30" :
        screening === "Match Found" ? "border-risk-high/30 bg-risk-high-bg/30" :
        "border-border bg-card"
      )}>
        <div className="flex items-center gap-3 mb-4">
          <div className={cn(
            "w-9 h-9 rounded-xl flex items-center justify-center",
            screeningDone && screening === "Clear" ? "bg-risk-clear text-white" :
            screening === "Match Found" ? "bg-risk-high text-white" : "bg-primary text-primary-foreground"
          )}>
            {running ? <Loader2 size={16} className="animate-spin" /> :
              screeningDone ? (screening === "Clear" ? <CheckCircle2 size={16} /> : <AlertTriangle size={16} />) :
              <Shield size={16} />}
          </div>
          <div>
            <p className="text-sm font-bold text-foreground">Watchlist & PEP Screening</p>
            <p className="text-xs text-muted-foreground">Powered by World-Check + FIU-IND database</p>
          </div>
          {screeningDone && (
            <span className={cn(
              "ml-auto text-xs font-black px-3 py-1 rounded-full border",
              screening === "Clear"
                ? "bg-risk-clear-bg text-risk-clear border-risk-clear/25"
                : "bg-risk-high-bg text-risk-high border-risk-high/25"
            )}>
              {screening}
            </span>
          )}
        </div>

        <div className="space-y-2">
          {SCREENING_STEPS.map((step, i) => {
            const done = i < screeningStep;
            const active = i === screeningStep - 1 && running;
            return (
              <div key={i} className="flex items-center gap-2.5">
                <div className={cn(
                  "w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-[10px] font-black",
                  done ? "bg-risk-clear text-white" :
                  active ? "bg-primary text-white animate-pulse" :
                  "bg-muted text-muted-foreground"
                )}>
                  {done ? <CheckCircle2 size={11} /> : i + 1}
                </div>
                <span className={cn(
                  "text-xs",
                  done ? "text-foreground font-semibold" :
                  active ? "text-primary font-semibold animate-pulse" :
                  "text-muted-foreground"
                )}>{step}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Risk Rating */}
      {ratingDone && riskTier && (
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-xl bg-primary text-primary-foreground flex items-center justify-center">
              <BarChart size={16} />
            </div>
            <div>
              <p className="text-sm font-bold text-foreground">Initial Risk Rating</p>
              <p className="text-xs text-muted-foreground">Based on profile, geography, PEP status, occupation</p>
            </div>
            <span className={cn(
              "ml-auto text-sm font-black px-4 py-1.5 rounded-full border",
              riskTier === "Low"    ? "bg-risk-clear-bg text-risk-clear border-risk-clear/25" :
              riskTier === "Medium" ? "bg-risk-medium-bg text-risk-medium border-risk-medium/25" :
              "bg-risk-high-bg text-risk-high border-risk-high/25"
            )}>
              {riskTier} Risk
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { label: "Geography Risk",      score: 8,  max: 25 },
              { label: "Customer Type Risk",  score: 10, max: 25 },
              { label: "Occupation Risk",     score: 5,  max: 25 },
              { label: "Transaction Profile", score: 7,  max: 25 },
            ].map(f => (
              <div key={f.label} className="p-3 rounded-lg bg-muted/30 border border-border">
                <p className="text-2xs text-muted-foreground font-semibold">{f.label}</p>
                <p className="text-lg font-black text-foreground mt-1">{f.score}<span className="text-xs font-normal text-muted-foreground">/{f.max}</span></p>
                <div className="mt-1.5 w-full bg-muted rounded-full h-1.5">
                  <div
                    className="bg-primary rounded-full h-1.5 transition-all"
                    style={{ width: `${(f.score / f.max) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-3 flex items-center gap-1">
            <CheckCircle2 size={12} className="text-risk-clear" />
            CDD applicable · Standard monitoring · 24-month review cycle
          </p>
        </div>
      )}
    </div>
  );
}

// Minimal icon to avoid missing import
function BarChart({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/>
    </svg>
  );
}

/* ────────────────────────────
   Step 4 — Account Setup
──────────────────────────── */
function Step4({ form, setForm }: { form: Record<string, string>; setForm: React.Dispatch<React.SetStateAction<Record<string, string>>> }) {
  const sel = (label: string, key: string, options: string[]) => (
    <div>
      <label className="text-xs font-semibold text-muted-foreground block mb-1.5">{label}</label>
      <select
        value={form[key] ?? ""}
        onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
        className="input-base h-9 text-xs"
      >
        <option value="">Select {label.toLowerCase()}</option>
        {options.map(o => <option key={o}>{o}</option>)}
      </select>
    </div>
  );

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-base font-black text-foreground">Account Setup</h2>
        <p className="text-xs text-muted-foreground mt-0.5">Configure account type, product, and relationship manager</p>
      </div>
      <div className="p-4 rounded-xl border border-border bg-card space-y-4">
        <div className="grid grid-cols-2 gap-3">
          {sel("Account Type *", "accountType", ACCOUNT_TYPES)}
          {sel("Product *", "product", PRODUCTS)}
          {sel("Segment *", "segment", SEGMENTS)}
          {sel("Relationship Manager *", "rm", RM_LIST)}
        </div>
        <div>
          <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Internal Notes</label>
          <textarea
            value={form.notes ?? ""}
            onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
            rows={2}
            placeholder="Any special instructions or notes for the RM…"
            className="input-base text-xs resize-none py-2"
          />
        </div>
      </div>
    </div>
  );
}

/* ────────────────────────────
   Step 5 — Review & Submit
──────────────────────────── */
function Step5({
  customerType, form, riskTier, screening, onSubmit, submitted,
}: {
  customerType: CustomerType | null;
  form: Record<string, string>;
  riskTier: RiskTier | null;
  screening: ScreeningResult;
  onSubmit: () => void;
  submitted: boolean;
}) {
  const Row = ({ label, value }: { label: string; value?: string }) => (
    <div className="flex justify-between items-start py-1.5 border-b border-border last:border-0">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="text-xs font-semibold text-foreground text-right max-w-[55%]">{value || "—"}</span>
    </div>
  );

  const DOCS = ["Aadhaar Card (Masked)", "PAN Card", "Address Proof", "Photograph"];

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-5 py-8">
        <div className="w-20 h-20 rounded-full bg-risk-clear-bg flex items-center justify-center">
          <CheckCircle2 size={40} className="text-risk-clear" />
        </div>
        <div className="text-center">
          <h2 className="text-lg font-black text-foreground">Application Submitted</h2>
          <p className="text-sm text-muted-foreground mt-1">Reference: ONB-2025-0042</p>
          <p className="text-xs text-muted-foreground mt-0.5">Sent for {riskTier === "High" ? "Senior Officer approval" : "Principal Officer approval"}</p>
        </div>
        <div className="grid grid-cols-3 gap-3 w-full max-w-sm mt-2">
          {[
            { label: "Application ID", value: "ONB-2025-0042" },
            { label: "Risk Tier",      value: riskTier ?? "—" },
            { label: "Screening",      value: screening },
          ].map(s => (
            <div key={s.label} className="p-3 rounded-xl border border-border bg-muted/20 text-center">
              <p className="text-2xs text-muted-foreground">{s.label}</p>
              <p className="text-xs font-black text-foreground mt-1">{s.value}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-base font-black text-foreground">Review & Submit</h2>
        <p className="text-xs text-muted-foreground mt-0.5">Verify all details before submitting for approval</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* KYC Details */}
        <div className="p-4 rounded-xl border border-border bg-card">
          <p className="text-xs font-black text-foreground mb-2 uppercase tracking-wider">Customer Details</p>
          <Row label="Name" value={form.name} />
          <Row label="Date of Birth" value={form.dob} />
          <Row label="PAN" value={form.pan} />
          <Row label="Nationality" value={form.nationality} />
          <Row label="Occupation" value={form.occupation} />
          <Row label="Income Range" value={form.incomeRange} />
          <Row label="Address" value={`${form.address}, ${form.city}`} />
        </div>

        {/* Account Setup */}
        <div className="space-y-4">
          <div className="p-4 rounded-xl border border-border bg-card">
            <p className="text-xs font-black text-foreground mb-2 uppercase tracking-wider">Account Setup</p>
            <Row label="Account Type" value={form.accountType} />
            <Row label="Product" value={form.product} />
            <Row label="Segment" value={form.segment} />
            <Row label="Relationship Manager" value={form.rm} />
          </div>

          {/* Risk & Screening */}
          <div className="p-4 rounded-xl border border-border bg-card">
            <p className="text-xs font-black text-foreground mb-2 uppercase tracking-wider">Compliance</p>
            <Row label="Screening Result" value={screening} />
            <Row label="Risk Tier" value={riskTier ?? "—"} />
            <Row label="Review Cycle" value={riskTier === "Low" ? "24 months" : riskTier === "Medium" ? "12 months" : "6 months"} />
          </div>

          {/* KYC Checklist */}
          <div className="p-4 rounded-xl border border-border bg-card">
            <p className="text-xs font-black text-foreground mb-2 uppercase tracking-wider">KYC Documents</p>
            <div className="space-y-1.5">
              {DOCS.map(d => (
                <div key={d} className="flex items-center gap-2">
                  <CheckCircle2 size={13} className="text-risk-clear shrink-0" />
                  <span className="text-xs text-foreground">{d}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-3 pt-2">
        <button
          onClick={onSubmit}
          className="flex-1 h-10 rounded-xl bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center gap-2 hover:bg-primary-light transition-colors"
        >
          <CheckCircle2 size={16} /> Approve & Onboard
        </button>
        <button className="h-10 px-5 rounded-xl border border-border text-sm font-semibold text-foreground hover:bg-muted transition-colors">
          Submit for Approval
        </button>
      </div>
    </div>
  );
}

/* ────────────────────────────
   Main Wizard Export
──────────────────────────── */
export function NewOnboardingTab() {
  const [step, setStep] = useState(0);
  const [customerType, setCustomerType] = useState<CustomerType | null>(null);
  const [ckycFetched, setCkycFetched] = useState(false);
  const [kycForm, setKycForm] = useState<Record<string, string>>({});
  const [accountForm, setAccountForm] = useState<Record<string, string>>({});
  const [riskTier, setRiskTier] = useState<RiskTier | null>(null);
  const [screening, setScreening] = useState<ScreeningResult>("Pending");
  const [submitted, setSubmitted] = useState(false);

  const canNext = () => {
    if (step === 0) return !!customerType;
    if (step === 1) return !!kycForm.name;
    if (step === 2) return !!riskTier && screening !== "Pending";
    if (step === 3) return !!accountForm.accountType && !!accountForm.rm;
    return true;
  };

  return (
    <div className="max-w-3xl mx-auto">
      <StepIndicator current={step} />

      <div className="bg-card border border-border rounded-2xl p-6 min-h-[400px] relative">
        {step === 0 && <Step1 value={customerType} onChange={setCustomerType} />}
        {step === 1 && (
          <Step2
            ckycFetched={ckycFetched}
            setCkycFetched={setCkycFetched}
            form={kycForm}
            setForm={setKycForm}
          />
        )}
        {step === 2 && (
          <Step3
            riskTier={riskTier}
            setRiskTier={setRiskTier}
            screening={screening}
            setScreening={setScreening}
          />
        )}
        {step === 3 && <Step4 form={accountForm} setForm={setAccountForm} />}
        {step === 4 && (
          <Step5
            customerType={customerType}
            form={{ ...kycForm, ...accountForm }}
            riskTier={riskTier}
            screening={screening}
            onSubmit={() => setSubmitted(true)}
            submitted={submitted}
          />
        )}
      </div>

      {/* Nav buttons */}
      {!submitted && (
        <div className="flex items-center justify-between mt-4">
          <button
            onClick={() => setStep(s => s - 1)}
            disabled={step === 0}
            className="h-9 px-4 rounded-lg border border-border text-sm font-semibold text-foreground hover:bg-muted transition-colors flex items-center gap-1.5 disabled:opacity-40"
          >
            <ChevronLeft size={15} /> Back
          </button>
          {step < 4 && (
            <button
              onClick={() => setStep(s => s + 1)}
              disabled={!canNext()}
              className="h-9 px-5 rounded-lg bg-primary text-primary-foreground text-sm font-bold hover:bg-primary-light transition-colors flex items-center gap-1.5 disabled:opacity-40"
            >
              Continue <ChevronRight size={15} />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
