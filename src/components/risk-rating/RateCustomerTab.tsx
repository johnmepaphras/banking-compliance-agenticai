/* ─────────────────────────────────────────────
   Risk Rating — Tab 2: Rate a Customer
───────────────────────────────────────────── */
import { useState, useMemo } from "react";
import { Search, ChevronDown, ChevronRight, CheckCircle2, Save, Send, Award } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  CUSTOMER_POOL, type CustomerSearchResult,
  scoreColor, scoreTier, tierColor,
} from "./risk-data";

/* ── Parameter score config ── */
interface Param {
  label: string;
  weight: number;
  options: { label: string; score: number }[];
  value: string;
}

const initialParams = (): Param[] => [
  {
    label: "Customer Type",
    weight: 10,
    options: [
      { label: "Individual – Low Risk", score: 10 },
      { label: "Individual – PEP", score: 90 },
      { label: "Sole Proprietor / MSME", score: 35 },
      { label: "Private Limited Company", score: 45 },
      { label: "Trust / NGO / Foundation", score: 70 },
      { label: "Public Listed Company", score: 30 },
      { label: "Foreign Entity / NRI", score: 65 },
    ],
    value: "",
  },
  {
    label: "Nationality / Residency",
    weight: 8,
    options: [
      { label: "Indian Resident", score: 10 },
      { label: "NRI – Low Risk Country", score: 30 },
      { label: "NRI – High Risk Country (FATF Greylist)", score: 75 },
      { label: "Foreign National – Non-Resident", score: 60 },
      { label: "Stateless / Refugee", score: 85 },
    ],
    value: "",
  },
  {
    label: "Product / Account Type",
    weight: 8,
    options: [
      { label: "Basic Savings Account", score: 10 },
      { label: "Salary / Jan Dhan Account", score: 5 },
      { label: "Current Account with OD facility", score: 40 },
      { label: "NRE / NRO Account", score: 55 },
      { label: "Private Banking / HNI Account", score: 65 },
      { label: "Forex / Trade Finance Account", score: 70 },
    ],
    value: "",
  },
  {
    label: "Transaction Instruments",
    weight: 7,
    options: [
      { label: "UPI / IMPS – Retail Only", score: 10 },
      { label: "RTGS / NEFT – Business", score: 25 },
      { label: "Cash transactions > ₹10 Lakh / month", score: 75 },
      { label: "International Wire Transfers", score: 65 },
      { label: "Trade Finance (LC / BG)", score: 55 },
      { label: "Crypto / Virtual Assets linked", score: 90 },
    ],
    value: "",
  },
  {
    label: "Jurisdiction of Operations",
    weight: 10,
    options: [
      { label: "Indian Metro / Urban (Standard)", score: 10 },
      { label: "Indian Tier-3 / Rural", score: 20 },
      { label: "Border State (J&K / NE States)", score: 50 },
      { label: "FATF-compliant country", score: 30 },
      { label: "FATF Greylist country", score: 70 },
      { label: "FATF Blacklist / Sanctioned country", score: 95 },
    ],
    value: "",
  },
  {
    label: "Average Monthly Transaction Volume",
    weight: 10,
    options: [
      { label: "< ₹1 Lakh", score: 5 },
      { label: "₹1 – 10 Lakh", score: 15 },
      { label: "₹10 – 50 Lakh", score: 35 },
      { label: "₹50 Lakh – 1 Crore", score: 55 },
      { label: "> ₹1 Crore", score: 75 },
    ],
    value: "",
  },
  {
    label: "Cash Transaction Ratio",
    weight: 8,
    options: [
      { label: "< 10% of total volume", score: 10 },
      { label: "10% – 30%", score: 30 },
      { label: "30% – 60%", score: 60 },
      { label: "> 60% cash-dominant", score: 85 },
    ],
    value: "",
  },
  {
    label: "International Transfers Frequency",
    weight: 7,
    options: [
      { label: "None", score: 5 },
      { label: "Occasional (< 2 per quarter)", score: 20 },
      { label: "Regular (monthly)", score: 50 },
      { label: "Frequent (> 5 per month)", score: 75 },
    ],
    value: "",
  },
  {
    label: "Adverse Intelligence",
    weight: 10,
    options: [
      { label: "No adverse findings", score: 5 },
      { label: "Minor negative news (unverified)", score: 30 },
      { label: "Confirmed negative news / litigation", score: 65 },
      { label: "Sanctions / Watchlist match", score: 95 },
      { label: "Law enforcement inquiry active", score: 90 },
    ],
    value: "",
  },
  {
    label: "Screening Match Status",
    weight: 7,
    options: [
      { label: "Clear – No match", score: 5 },
      { label: "Potential match – Under review", score: 45 },
      { label: "Confirmed false positive (whitelisted)", score: 10 },
      { label: "Confirmed hit – Active watchlist", score: 95 },
    ],
    value: "",
  },
  {
    label: "Previous STR / SAR Filed",
    weight: 5,
    options: [
      { label: "No prior filings", score: 5 },
      { label: "1 filing > 24 months ago", score: 30 },
      { label: "1-2 filings in last 12 months", score: 65 },
      { label: "3+ filings or active case", score: 90 },
    ],
    value: "",
  },
  {
    label: "Source of Funds",
    weight: 10,
    options: [
      { label: "Salary / Documented employment", score: 5 },
      { label: "Business income – Audited", score: 15 },
      { label: "Business income – Unaudited", score: 40 },
      { label: "Inheritance / Gift", score: 35 },
      { label: "Investment returns", score: 20 },
      { label: "Unknown / Undisclosed", score: 85 },
    ],
    value: "",
  },
];

/* ── Section grouping ── */
const SECTIONS = [
  { label: "Customer Risk", paramIndices: [0, 1], weight: 25, icon: "👤" },
  { label: "Product / Service Risk", paramIndices: [2, 3], weight: 20, icon: "📦" },
  { label: "Geography Risk", paramIndices: [4], weight: 20, icon: "🌏" },
  { label: "Transaction Risk", paramIndices: [5, 6, 7], weight: 25, icon: "💸" },
  { label: "Adverse Intelligence", paramIndices: [8, 9, 10, 11], weight: 10, icon: "⚠️" },
];

export function RateCustomerTab() {
  const [query, setQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerSearchResult | null>(null);
  const [params, setParams] = useState<Param[]>(initialParams());
  const [openSections, setOpenSections] = useState<Record<number, boolean>>({ 0: true, 1: false, 2: false, 3: false, 4: false });
  const [rationale, setRationale] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const matches = useMemo(() =>
    query.trim().length > 1
      ? CUSTOMER_POOL.filter(c =>
          c.name.toLowerCase().includes(query.toLowerCase()) ||
          c.customerId.toLowerCase().includes(query.toLowerCase())
        ).slice(0, 6)
      : [],
    [query]
  );

  /* Composite risk score calculation */
  const compositeScore = useMemo(() => {
    let total = 0;
    let totalWeight = 0;
    params.forEach(p => {
      const selected = p.options.find(o => o.label === p.value);
      if (selected) {
        total += (selected.score * p.weight);
        totalWeight += p.weight;
      }
    });
    if (totalWeight === 0) return null;
    return Math.round(total / totalWeight);
  }, [params]);

  const answeredCount = params.filter(p => p.value !== "").length;
  const progress = Math.round((answeredCount / params.length) * 100);

  const updateParam = (idx: number, value: string) => {
    setParams(prev => prev.map((p, i) => i === idx ? { ...p, value } : p));
  };

  const selectCustomer = (c: CustomerSearchResult) => {
    setSelectedCustomer(c);
    setQuery(c.name);
    setShowDropdown(false);
    setParams(initialParams());
    setRationale("");
    setSubmitted(false);
  };

  const handleSubmit = () => setSubmitted(true);
  const handleReset = () => {
    setSelectedCustomer(null);
    setQuery("");
    setParams(initialParams());
    setRationale("");
    setSubmitted(false);
  };

  if (submitted && compositeScore !== null) {
    const tier = scoreTier(compositeScore);
    return (
      <div className="bg-card border border-border rounded-xl p-8 text-center animate-fade-in max-w-lg mx-auto">
        <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" style={{
          background: compositeScore >= 75 ? "hsl(var(--risk-high-bg))" : compositeScore >= 40 ? "hsl(var(--risk-medium-bg))" : "hsl(var(--risk-clear-bg))"
        }}>
          <Award size={28} className={scoreColor(compositeScore).split(" ")[0]} />
        </div>
        <h2 className="text-lg font-black text-foreground mb-1">Rating Submitted for Review</h2>
        <p className="text-sm text-muted-foreground mb-5">{selectedCustomer?.name} · {selectedCustomer?.customerId}</p>
        <div className="flex items-center justify-center gap-4 mb-6">
          <div>
            <p className="text-2xs text-muted-foreground font-medium uppercase">Risk Score</p>
            <p className={cn("text-4xl font-black", compositeScore >= 75 ? "text-risk-high" : compositeScore >= 40 ? "text-risk-medium" : "text-risk-clear")}>{compositeScore}</p>
          </div>
          <div className="w-px h-12 bg-border" />
          <div>
            <p className="text-2xs text-muted-foreground font-medium uppercase">Risk Tier</p>
            <span className={cn("px-3 py-1 rounded-full text-sm font-bold border", tierColor(tier))}>{tier}</span>
          </div>
        </div>
        <p className="text-xs text-muted-foreground mb-5">
          Submitted for approval by Principal Officer. Review frequency:{" "}
          <strong>{tier === "High" ? "6 months" : tier === "Medium" ? "12 months" : "24 months"}</strong>.
        </p>
        <button onClick={handleReset} className="px-5 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-bold hover:opacity-90 transition-opacity">
          Rate Another Customer
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5 max-w-3xl">

      {/* Customer search */}
      <div className="bg-card border border-border rounded-xl p-5">
        <h3 className="text-sm font-bold text-foreground mb-3">Search Customer</h3>
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search by customer name or ID…"
            value={query}
            onChange={e => { setQuery(e.target.value); setShowDropdown(true); setSelectedCustomer(null); }}
            onFocus={() => query.length > 1 && setShowDropdown(true)}
            className="input-base pl-9 h-10 text-sm"
          />
          {showDropdown && matches.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-popover border border-border rounded-lg shadow-modal z-50 overflow-hidden">
              {matches.map(c => (
                <button
                  key={c.customerId}
                  onClick={() => selectCustomer(c)}
                  className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-muted/60 transition-colors text-left"
                >
                  <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center text-white text-xs font-black shrink-0">
                    {c.name.charAt(0)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-foreground truncate">{c.name}</p>
                    <p className="text-2xs text-muted-foreground font-mono">{c.customerId} · {c.segment} · {c.branch}</p>
                  </div>
                  {c.currentTier && (
                    <span className={cn("px-2 py-0.5 rounded-full text-2xs font-bold border shrink-0", tierColor(c.currentTier))}>
                      {c.currentTier}
                    </span>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Customer info + rating form */}
      {selectedCustomer && (
        <>
          {/* Customer info banner */}
          <div className="bg-primary-muted border border-primary/20 rounded-xl p-4">
            <div className="flex flex-wrap items-start gap-4">
              <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center text-white font-black text-sm shrink-0">
                {selectedCustomer.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0 grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-1">
                {[
                  ["Name", selectedCustomer.name],
                  ["Customer ID", selectedCustomer.customerId],
                  ["Account Type", selectedCustomer.accountType],
                  ["Onboarding Date", selectedCustomer.onboardingDate],
                  ["Segment", selectedCustomer.segment],
                  ["Constitution", selectedCustomer.constitution],
                ].map(([l, v]) => (
                  <div key={l}>
                    <p className="text-2xs text-muted-foreground font-medium">{l}</p>
                    <p className="text-xs font-semibold text-foreground">{v}</p>
                  </div>
                ))}
              </div>
              {selectedCustomer.currentTier && (
                <div className="text-right shrink-0">
                  <p className="text-2xs text-muted-foreground mb-1">Current Rating</p>
                  <span className={cn("px-2.5 py-1 rounded-full text-xs font-bold border", tierColor(selectedCustomer.currentTier))}>
                    {selectedCustomer.currentTier} — {selectedCustomer.currentScore}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Progress bar */}
          <div className="bg-card border border-border rounded-xl px-5 py-3 flex items-center gap-4">
            <p className="text-xs font-semibold text-foreground shrink-0">{answeredCount}/{params.length} parameters answered</p>
            <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${progress}%`, background: "hsl(var(--primary))" }}
              />
            </div>
            {compositeScore !== null && (
              <div className="flex items-center gap-2 shrink-0">
                <p className="text-2xs text-muted-foreground font-medium">Live Score:</p>
                <span className={cn("px-2.5 py-1 rounded-full text-xs font-bold border", scoreColor(compositeScore))}>
                  {compositeScore} — {scoreTier(compositeScore)}
                </span>
              </div>
            )}
          </div>

          {/* Parameter sections */}
          {SECTIONS.map((section, si) => {
            const sectionParams = section.paramIndices.map(i => ({ param: params[i], idx: i }));
            const answered = sectionParams.filter(({ param }) => param.value !== "").length;
            const isOpen = openSections[si];
            return (
              <div key={section.label} className="bg-card border border-border rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenSections(prev => ({ ...prev, [si]: !prev[si] }))}
                  className="w-full flex items-center gap-3 px-5 py-3.5 hover:bg-muted/30 transition-colors text-left"
                >
                  <span className="text-base">{section.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-foreground">{section.label}</p>
                    <p className="text-2xs text-muted-foreground">{section.weight}% weight · {answered}/{sectionParams.length} answered</p>
                  </div>
                  {answered === sectionParams.length && (
                    <CheckCircle2 size={16} className="text-risk-clear shrink-0" />
                  )}
                  {isOpen ? <ChevronDown size={16} className="text-muted-foreground shrink-0" /> : <ChevronRight size={16} className="text-muted-foreground shrink-0" />}
                </button>

                {isOpen && (
                  <div className="border-t border-border divide-y divide-border animate-fade-in">
                    {sectionParams.map(({ param, idx }) => {
                      const selected = param.options.find(o => o.label === param.value);
                      return (
                        <div key={param.label} className="px-5 py-4">
                          <div className="flex items-start justify-between gap-4 mb-2">
                            <div>
                              <p className="text-xs font-semibold text-foreground">{param.label}</p>
                              <p className="text-2xs text-muted-foreground">Weight: {param.weight}%</p>
                            </div>
                            {selected && (
                              <span className={cn("px-2 py-0.5 rounded-full text-2xs font-bold border shrink-0", scoreColor(selected.score))}>
                                Sub-score: {selected.score}
                              </span>
                            )}
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {param.options.map(opt => (
                              <button
                                key={opt.label}
                                onClick={() => updateParam(idx, param.value === opt.label ? "" : opt.label)}
                                className={cn(
                                  "flex items-center gap-2.5 px-3 py-2 rounded-lg border text-left text-xs transition-all",
                                  param.value === opt.label
                                    ? "border-primary bg-primary-muted text-primary font-semibold"
                                    : "border-border text-foreground hover:border-muted-foreground/50 hover:bg-muted/30"
                                )}
                              >
                                <div className={cn(
                                  "w-3 h-3 rounded-full border-2 shrink-0 flex items-center justify-center",
                                  param.value === opt.label ? "border-primary" : "border-muted-foreground/40"
                                )}>
                                  {param.value === opt.label && (
                                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                                  )}
                                </div>
                                <span className="flex-1">{opt.label}</span>
                                <span className="text-2xs text-muted-foreground tabular-nums shrink-0">{opt.score}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}

          {/* Rationale + final score */}
          <div className="bg-card border border-border rounded-xl p-5 space-y-4">
            <div>
              <label className="text-xs font-bold text-foreground block mb-2">Analyst Rationale / Commentary</label>
              <textarea
                value={rationale}
                onChange={e => setRationale(e.target.value)}
                rows={3}
                placeholder="Describe the key risk factors considered and any overrides applied…"
                className="input-base h-auto p-3 text-xs resize-none"
              />
            </div>

            {compositeScore !== null && (
              <div className="flex items-center gap-4 p-3 rounded-xl border" style={{
                borderColor: compositeScore >= 75 ? "hsl(var(--risk-high) / 0.3)" : compositeScore >= 40 ? "hsl(var(--risk-medium) / 0.3)" : "hsl(var(--risk-clear) / 0.3)",
                background: compositeScore >= 75 ? "hsl(var(--risk-high-bg))" : compositeScore >= 40 ? "hsl(var(--risk-medium-bg))" : "hsl(var(--risk-clear-bg))"
              }}>
                <div className="text-center shrink-0">
                  <p className="text-2xs font-medium text-muted-foreground uppercase">Final Score</p>
                  <p className={cn("text-3xl font-black leading-none", compositeScore >= 75 ? "text-risk-high" : compositeScore >= 40 ? "text-risk-medium" : "text-risk-clear")}>
                    {compositeScore}
                  </p>
                </div>
                <div className="w-px h-10 bg-border" />
                <div className="text-center shrink-0">
                  <p className="text-2xs font-medium text-muted-foreground uppercase">Risk Tier</p>
                  <span className={cn("px-3 py-1 rounded-full text-sm font-bold border", tierColor(scoreTier(compositeScore)))}>
                    {scoreTier(compositeScore)}
                  </span>
                </div>
                <div className="flex-1 text-xs text-muted-foreground">
                  Review frequency: <strong className="text-foreground">
                    {scoreTier(compositeScore) === "High" ? "Every 6 months" : scoreTier(compositeScore) === "Medium" ? "Every 12 months" : "Every 24 months"}
                  </strong>
                  {scoreTier(compositeScore) === "High" && (
                    <span className="block text-risk-high font-medium mt-0.5">Enhanced Due Diligence (EDD) required</span>
                  )}
                </div>
              </div>
            )}

            <div className="flex items-center gap-3 flex-wrap">
              <button
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-xs font-semibold text-foreground hover:bg-muted transition-colors"
              >
                <Save size={13} />
                Save Draft
              </button>
              <button
                disabled={compositeScore === null}
                onClick={() => {}}
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-primary/30 bg-primary-muted text-primary text-xs font-semibold hover:bg-primary/20 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Send size={13} />
                Submit for Review
              </button>
              <button
                disabled={compositeScore === null}
                onClick={handleSubmit}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-bold hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Award size={13} />
                Approve Rating
                <span className="text-2xs opacity-70">(PO only)</span>
              </button>
            </div>
          </div>
        </>
      )}

      {!selectedCustomer && query.length < 2 && (
        <div className="bg-card border border-border rounded-xl p-12 text-center">
          <Search size={36} className="text-muted-foreground/40 mx-auto mb-3" />
          <p className="text-sm font-semibold text-muted-foreground">Search for a customer to begin risk rating</p>
          <p className="text-xs text-muted-foreground mt-1">Type a customer name or ID above</p>
        </div>
      )}
    </div>
  );
}
