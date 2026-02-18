/* ─────────────────────────────────────────────
   FATCA / CRS Reporting Tab
   CBDT | Foreign Account Tax Compliance Act | CRS
───────────────────────────────────────────── */
import { useState } from "react";
import {
  Upload, Download, FileText, Globe, CheckCircle2,
  AlertTriangle, Clock, ChevronDown, X, Play,
  Shield, RefreshCw,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  FATCA_ACCOUNTS, CRS_ACCOUNTS, FILING_HISTORY, CRS_JURISDICTIONS,
  type FATCAAccount, type ReportableFlag, type FilingStatus,
} from "./fatca-data";

/* ── helpers ── */
function fmtINR(n: number) {
  if (n >= 1_00_00_000) return `₹${(n / 1_00_00_000).toFixed(2)} Cr`;
  if (n >= 1_00_000) return `₹${(n / 1_00_000).toFixed(2)} L`;
  return `₹${n.toLocaleString("en-IN")}`;
}

const REPORTABLE_PILL: Record<ReportableFlag, string> = {
  Yes:          "bg-risk-high-bg text-risk-high border-risk-high/25",
  No:           "bg-risk-clear-bg text-risk-clear border-risk-clear/25",
  Undocumented: "bg-risk-medium-bg text-risk-medium border-risk-medium/25",
};

const FILING_PILL: Record<FilingStatus, string> = {
  Filed:    "bg-risk-clear-bg text-risk-clear border-risk-clear/25",
  Pending:  "bg-risk-medium-bg text-risk-medium border-risk-medium/25",
  Rejected: "bg-risk-high-bg text-risk-high border-risk-high/25",
};

const SELF_CERT_PILL: Record<string, string> = {
  Received:      "bg-risk-clear-bg text-risk-clear border-risk-clear/25",
  Pending:       "bg-risk-medium-bg text-risk-medium border-risk-medium/25",
  Expired:       "bg-risk-high-bg text-risk-high border-risk-high/25",
  "Not Required": "bg-muted text-muted-foreground border-border",
};

/* ── XML Generation Modal ── */
function XMLGeneratingModal({ type, onClose }: { type: "FATCA" | "CRS"; onClose: () => void }) {
  const [step, setStep] = useState(0);
  const steps = [
    "Validating account data…",
    "Applying FATCA schema v2.0…",
    "Generating XML payload…",
    "Digitally signing report…",
    "Report ready for submission",
  ];

  useState(() => {
    const timers = steps.map((_, i) => setTimeout(() => setStep(i + 1), (i + 1) * 700));
    return () => timers.forEach(clearTimeout);
  });

  const done = step >= steps.length;

  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm" onClick={done ? onClose : undefined} />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-card border border-border rounded-2xl w-full max-w-sm shadow-2xl animate-fade-in p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", done ? "bg-risk-clear-bg" : "gradient-primary")}>
              {done ? <CheckCircle2 size={20} className="text-risk-clear" /> : <RefreshCw size={18} className="text-white animate-spin" />}
            </div>
            <div>
              <h3 className="text-sm font-bold text-foreground">
                {done ? `${type} Report Ready` : `Generating ${type} XML Report`}
              </h3>
              <p className="text-xs text-muted-foreground">FY 2024-25</p>
            </div>
          </div>

          <div className="space-y-2">
            {steps.map((s, i) => (
              <div key={i} className="flex items-center gap-2.5">
                <div className={cn("w-5 h-5 rounded-full flex items-center justify-center shrink-0",
                  i < step ? "bg-risk-clear text-white" : i === step ? "bg-primary text-white animate-pulse" : "bg-muted text-muted-foreground"
                )}>
                  {i < step
                    ? <CheckCircle2 size={12} />
                    : <span className="text-[10px] font-bold">{i + 1}</span>
                  }
                </div>
                <span className={cn("text-xs", i < step ? "text-foreground font-semibold" : i === step ? "text-primary font-semibold animate-pulse" : "text-muted-foreground")}>
                  {s}
                </span>
              </div>
            ))}
          </div>

          {done && (
            <div className="mt-5 space-y-2">
              <button className="w-full h-9 rounded-lg bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-primary-light transition-colors">
                <Download size={13} /> Download {type} XML Report
              </button>
              <button onClick={onClose} className="w-full h-8 rounded-lg border border-border text-xs font-semibold text-foreground hover:bg-muted transition-colors">
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

/* ── File Upload Zone ── */
function UploadZone({ label, onUploaded }: { label: string; onUploaded: () => void }) {
  const [uploaded, setUploaded] = useState(false);

  const handleClick = () => {
    setUploaded(true);
    setTimeout(onUploaded, 300);
  };

  return (
    <button
      onClick={handleClick}
      className={cn(
        "w-full border-2 border-dashed rounded-xl p-6 text-center transition-colors",
        uploaded
          ? "border-risk-clear bg-risk-clear-bg"
          : "border-border hover:border-primary/50 hover:bg-muted/30"
      )}
    >
      {uploaded ? (
        <div className="flex flex-col items-center gap-2">
          <CheckCircle2 size={24} className="text-risk-clear" />
          <p className="text-sm font-semibold text-risk-clear">customer_accounts_FY2425.csv uploaded</p>
          <p className="text-xs text-risk-clear/70">842 accounts loaded · Ready for analysis</p>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-2">
          <Upload size={24} className="text-muted-foreground" />
          <p className="text-sm font-semibold text-foreground">{label}</p>
          <p className="text-xs text-muted-foreground">Click to upload CSV · Max 50MB</p>
        </div>
      )}
    </button>
  );
}

/* ── Main Component ── */
export function FATCACRSTab() {
  const [uploaded, setUploaded] = useState(false);
  const [section, setSection] = useState<"FATCA" | "CRS">("FATCA");
  const [selectedJurisdiction, setSelectedJurisdiction] = useState("United Kingdom");
  const [generating, setGenerating] = useState<"FATCA" | "CRS" | null>(null);
  const [fyFilter, setFyFilter] = useState("FY 2024-25");

  const reportableCount = FATCA_ACCOUNTS.filter(a => a.reportable === "Yes").length;
  const undocumentedCount = FATCA_ACCOUNTS.filter(a => a.reportable === "Undocumented").length;
  const crsReportable = CRS_ACCOUNTS.filter(a => a.reportable === "Yes").length;

  return (
    <div className="space-y-5">

      {/* Status Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { label: "Total Reportable Accounts", value: (reportableCount + crsReportable).toString(), color: "text-foreground" },
          { label: "US Accounts (FATCA)", value: reportableCount.toString(), color: "text-risk-high" },
          { label: "CRS Jurisdictions", value: "12", color: "text-primary" },
          { label: "Reports Filed", value: "4", color: "text-risk-clear" },
          { label: "Reports Pending", value: "2", color: "text-risk-medium" },
        ].map(s => (
          <div key={s.label} className="bg-card border border-border rounded-xl p-3">
            <p className="text-xs text-muted-foreground leading-tight">{s.label}</p>
            <p className={cn("text-2xl font-black mt-1", s.color)}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Period + Section Selector */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2">
          <label className="text-xs font-semibold text-muted-foreground">Reporting Period:</label>
          <select
            value={fyFilter}
            onChange={e => setFyFilter(e.target.value)}
            className="input-base h-8 text-xs w-auto px-2"
          >
            {["FY 2024-25", "FY 2023-24", "FY 2022-23"].map(y => <option key={y}>{y}</option>)}
          </select>
        </div>
        <div className="flex items-center gap-1 bg-muted/40 border border-border rounded-lg p-0.5 ml-auto">
          {(["FATCA", "CRS"] as const).map(s => (
            <button
              key={s}
              onClick={() => setSection(s)}
              className={cn(
                "h-7 px-4 rounded-md text-xs font-bold transition-colors",
                section === s ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
              )}
            >{s}</button>
          ))}
        </div>
      </div>

      {/* ── FATCA Section ── */}
      {section === "FATCA" && (
        <div className="space-y-4">
          <div className="bg-card border border-border rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <Shield size={15} className="text-primary" />
              <h3 className="text-sm font-bold text-foreground">FATCA — US Person Identification</h3>
              {undocumentedCount > 0 && (
                <span className="ml-auto flex items-center gap-1 text-xs font-bold text-risk-medium bg-risk-medium-bg px-2 py-0.5 rounded-full border border-risk-medium/25">
                  <AlertTriangle size={10} /> {undocumentedCount} Undocumented
                </span>
              )}
            </div>
            <UploadZone label="Upload customer account data CSV" onUploaded={() => setUploaded(true)} />
          </div>

          {uploaded && (
            <>
              {/* Review Table */}
              <div className="bg-card border border-border rounded-xl overflow-hidden">
                <div className="flex items-center justify-between px-4 py-3 border-b border-border">
                  <h4 className="text-sm font-bold text-foreground">Reportable Account Review — {FATCA_ACCOUNTS.length} Accounts</h4>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-b border-border bg-muted/40">
                        {["Customer Name", "Account No.", "Account Type", "Balance", "US Indicia", "Reportable", "Self-Cert"].map(h => (
                          <th key={h} className="text-left px-3 py-3 font-bold text-muted-foreground uppercase tracking-wider whitespace-nowrap">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {FATCA_ACCOUNTS.map(acc => (
                        <tr key={acc.id} className={cn("hover:bg-muted/20 transition-colors",
                          acc.reportable === "Yes" && "bg-risk-high-bg/10",
                          acc.reportable === "Undocumented" && "bg-risk-medium-bg/10",
                        )}>
                          <td className="px-3 py-3 font-semibold text-foreground whitespace-nowrap">{acc.customerName}</td>
                          <td className="px-3 py-3 font-mono text-muted-foreground whitespace-nowrap">{acc.accountNumber}</td>
                          <td className="px-3 py-3 text-muted-foreground whitespace-nowrap">{acc.accountType}</td>
                          <td className="px-3 py-3 font-bold text-foreground whitespace-nowrap">{fmtINR(acc.balance)}</td>
                          <td className="px-3 py-3 max-w-[200px]">
                            {acc.indicia.length === 0
                              ? <span className="text-muted-foreground">None</span>
                              : <div className="flex flex-wrap gap-1">
                                {acc.indicia.map(i => (
                                  <span key={i} className="text-xs bg-risk-high-bg text-risk-high border border-risk-high/25 px-1.5 py-0.5 rounded-full font-semibold whitespace-nowrap">{i}</span>
                                ))}
                              </div>
                            }
                          </td>
                          <td className="px-3 py-3 whitespace-nowrap">
                            <span className={cn("text-xs font-bold px-2 py-0.5 rounded-full border", REPORTABLE_PILL[acc.reportable])}>
                              {acc.reportable}
                            </span>
                          </td>
                          <td className="px-3 py-3 whitespace-nowrap">
                            <span className={cn("text-xs font-bold px-2 py-0.5 rounded-full border", SELF_CERT_PILL[acc.selfCertStatus])}>
                              {acc.selfCertStatus}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Generate FATCA XML */}
              <div className="flex items-center justify-between p-4 bg-primary-muted border border-primary/20 rounded-xl">
                <div>
                  <p className="text-sm font-bold text-foreground">Generate FATCA XML Report</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{reportableCount} reportable US accounts · CBDT FATCA schema v2.0</p>
                </div>
                <button
                  onClick={() => setGenerating("FATCA")}
                  className="h-9 px-4 rounded-lg bg-primary text-primary-foreground text-xs font-bold flex items-center gap-2 hover:bg-primary-light transition-colors"
                >
                  <Play size={13} /> Generate FATCA XML
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* ── CRS Section ── */}
      {section === "CRS" && (
        <div className="space-y-4">
          <div className="bg-card border border-border rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <Globe size={15} className="text-primary" />
              <h3 className="text-sm font-bold text-foreground">CRS — Multi-Jurisdiction Reporting</h3>
            </div>
            <div className="mb-4">
              <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Select Reporting Jurisdiction</label>
              <select
                value={selectedJurisdiction}
                onChange={e => setSelectedJurisdiction(e.target.value)}
                className="input-base h-9 text-xs"
              >
                {CRS_JURISDICTIONS.map(j => <option key={j}>{j}</option>)}
              </select>
            </div>
            <UploadZone label="Upload customer account data CSV" onUploaded={() => setUploaded(true)} />
          </div>

          {uploaded && (
            <>
              <div className="bg-card border border-border rounded-xl overflow-hidden">
                <div className="flex items-center justify-between px-4 py-3 border-b border-border">
                  <h4 className="text-sm font-bold text-foreground">CRS Accounts — {selectedJurisdiction}</h4>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-b border-border bg-muted/40">
                        {["Customer Name", "Account No.", "Account Type", "Balance", "Country", "TIN (Masked)", "Reportable"].map(h => (
                          <th key={h} className="text-left px-3 py-3 font-bold text-muted-foreground uppercase tracking-wider whitespace-nowrap">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {CRS_ACCOUNTS.map(acc => (
                        <tr key={acc.id} className="hover:bg-muted/20 transition-colors">
                          <td className="px-3 py-3 font-semibold text-foreground whitespace-nowrap">{acc.customerName}</td>
                          <td className="px-3 py-3 font-mono text-muted-foreground whitespace-nowrap">{acc.accountNumber}</td>
                          <td className="px-3 py-3 text-muted-foreground whitespace-nowrap">{acc.accountType}</td>
                          <td className="px-3 py-3 font-bold text-foreground whitespace-nowrap">{fmtINR(acc.balance)}</td>
                          <td className="px-3 py-3 text-foreground whitespace-nowrap">{acc.country}</td>
                          <td className="px-3 py-3 font-mono text-muted-foreground whitespace-nowrap">{acc.tin}</td>
                          <td className="px-3 py-3 whitespace-nowrap">
                            <span className={cn("text-xs font-bold px-2 py-0.5 rounded-full border", REPORTABLE_PILL[acc.reportable])}>
                              {acc.reportable}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-primary-muted border border-primary/20 rounded-xl">
                <div>
                  <p className="text-sm font-bold text-foreground">Generate CRS XML Report — {selectedJurisdiction}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{crsReportable} reportable accounts · OECD CRS XML schema v2.0</p>
                </div>
                <button
                  onClick={() => setGenerating("CRS")}
                  className="h-9 px-4 rounded-lg bg-primary text-primary-foreground text-xs font-bold flex items-center gap-2 hover:bg-primary-light transition-colors"
                >
                  <Play size={13} /> Generate CRS XML
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* ── Filing History ── */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="px-4 py-3 border-b border-border">
          <h3 className="text-sm font-bold text-foreground">Filing History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                {["Report Type", "Period", "Filed Date", "Reference No.", "Accounts", "Status", ""].map(h => (
                  <th key={h} className="text-left px-3 py-3 font-bold text-muted-foreground uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {FILING_HISTORY.map(r => (
                <tr key={r.id} className="hover:bg-muted/20 transition-colors">
                  <td className="px-3 py-3 whitespace-nowrap">
                    <span className={cn("font-bold text-xs px-2 py-0.5 rounded-full border",
                      r.reportType === "FATCA"
                        ? "bg-risk-high-bg text-risk-high border-risk-high/25"
                        : "bg-primary-muted text-primary border-primary/25"
                    )}>
                      {r.reportType}
                    </span>
                  </td>
                  <td className="px-3 py-3 font-semibold text-foreground whitespace-nowrap">{r.period}</td>
                  <td className="px-3 py-3 text-muted-foreground whitespace-nowrap">{r.filedDate}</td>
                  <td className="px-3 py-3 font-mono text-muted-foreground whitespace-nowrap">{r.referenceNo}</td>
                  <td className="px-3 py-3 text-muted-foreground whitespace-nowrap">
                    {r.accountCount > 0 ? r.accountCount.toLocaleString("en-IN") : "—"}
                  </td>
                  <td className="px-3 py-3 whitespace-nowrap">
                    <span className={cn("text-xs font-bold px-2 py-0.5 rounded-full border", FILING_PILL[r.status])}>
                      {r.status}
                    </span>
                  </td>
                  <td className="px-3 py-3 whitespace-nowrap">
                    {r.status === "Filed" && (
                      <button className="flex items-center gap-1 text-xs text-primary hover:underline font-semibold">
                        <Download size={11} /> Download
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {generating && <XMLGeneratingModal type={generating} onClose={() => setGenerating(null)} />}
    </div>
  );
}
