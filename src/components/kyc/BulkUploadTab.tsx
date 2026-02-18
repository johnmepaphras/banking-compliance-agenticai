import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Upload, FileSpreadsheet, FolderArchive, CheckCircle2, XCircle,
  AlertTriangle, Download, ArrowRight, ChevronRight, RotateCcw,
} from "lucide-react";

interface StepProps { step: number }

function ProgressBar({ value, color = "hsl(var(--primary))" }: { value: number; color?: string }) {
  return (
    <div className="w-full h-2.5 bg-muted rounded-full overflow-hidden">
      <div
        className="h-full rounded-full transition-all duration-500"
        style={{ width: `${value}%`, background: color }}
      />
    </div>
  );
}

function UploadZone({ label, icon: Icon, accept }: { label: string; icon: any; accept: string }) {
  const [dragging, setDragging] = useState(false);
  const [file, setFile] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div
      onDragOver={e => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={e => {
        e.preventDefault();
        setDragging(false);
        const f = e.dataTransfer.files[0];
        if (f) setFile(f.name);
      }}
      onClick={() => inputRef.current?.click()}
      className={`relative border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${dragging ? "border-primary bg-primary/5" : file ? "border-[hsl(var(--risk-clear))] bg-[hsl(var(--risk-clear-bg))]" : "border-border bg-muted/20 hover:border-primary/50 hover:bg-muted/40"}`}
    >
      <input ref={inputRef} type="file" accept={accept} className="hidden"
        onChange={e => { const f = e.target.files?.[0]; if (f) setFile(f.name); }} />
      {file ? (
        <div className="flex items-center justify-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-[hsl(var(--risk-clear))]" />
          <span className="text-sm font-semibold text-[hsl(var(--risk-clear))]">{file}</span>
        </div>
      ) : (
        <>
          <Icon className={`w-8 h-8 mx-auto mb-2 ${dragging ? "text-primary" : "text-muted-foreground/50"}`} />
          <p className="text-sm font-semibold text-foreground">{label}</p>
          <p className="text-xs text-muted-foreground mt-1">Drag & drop or click to browse</p>
          <p className="text-[10px] text-muted-foreground/60 mt-1">{accept}</p>
        </>
      )}
    </div>
  );
}

export function BulkUploadTab() {
  const [step, setStep] = useState(1);
  const [validating, setValidating] = useState(false);
  const [validProgress, setValidProgress] = useState(0);
  const [submitProgress, setSubmitProgress] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  const startValidation = () => {
    setValidating(true);
    setValidProgress(0);
    const iv = setInterval(() => {
      setValidProgress(p => {
        if (p >= 100) { clearInterval(iv); setValidating(false); setStep(2); return 100; }
        return p + 4;
      });
    }, 80);
  };

  const startSubmission = () => {
    setSubmitting(true);
    setSubmitProgress(0);
    const iv = setInterval(() => {
      setSubmitProgress(p => {
        if (p >= 100) { clearInterval(iv); setSubmitting(false); setStep(4); return 100; }
        return p + 3;
      });
    }, 90);
    setStep(3);
  };

  const STEP_LABELS = ["Upload Files", "Validation", "Submission", "Results"];

  return (
    <div className="space-y-5 max-w-2xl">
      {/* Step indicator */}
      <div className="flex items-center">
        {STEP_LABELS.map((label, i) => (
          <div key={label} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-colors ${step > i + 1 ? "border-[hsl(var(--risk-clear))] bg-[hsl(var(--risk-clear-bg))] text-[hsl(var(--risk-clear))]" : step === i + 1 ? "border-primary bg-primary text-white" : "border-border bg-muted text-muted-foreground"}`}>
                {step > i + 1 ? "✓" : i + 1}
              </div>
              <p className={`text-[10px] mt-1 font-medium whitespace-nowrap ${step === i + 1 ? "text-primary" : "text-muted-foreground"}`}>{label}</p>
            </div>
            {i < STEP_LABELS.length - 1 && <div className={`flex-1 h-0.5 mx-2 -mt-4 ${step > i + 1 ? "bg-[hsl(var(--risk-clear))]" : "bg-border"}`} />}
          </div>
        ))}
      </div>

      {/* Step 1 — Upload */}
      {step === 1 && (
        <Card>
          <CardHeader><CardTitle className="text-sm">Step 1 — Upload Files</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <UploadZone label="Customer CSV / Excel File" icon={FileSpreadsheet} accept=".csv,.xlsx,.xls" />
            <UploadZone label="KYC Image Folder (ZIP)" icon={FolderArchive} accept=".zip" />
            <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1">
              <Download className="w-3 h-3" /> Download CKYC upload format guide (PDF)
            </a>
            {validating ? (
              <div className="space-y-2">
                <p className="text-xs text-muted-foreground">Running validation engine…</p>
                <ProgressBar value={validProgress} />
                <p className="text-xs font-semibold text-foreground">{validProgress}%</p>
              </div>
            ) : (
              <Button className="gradient-primary text-white border-0 text-xs" onClick={startValidation}>
                Validate & Continue <ChevronRight className="w-3.5 h-3.5 ml-1" />
              </Button>
            )}
          </CardContent>
        </Card>
      )}

      {/* Step 2 — Validation Results */}
      {step === 2 && (
        <Card>
          <CardHeader><CardTitle className="text-sm">Step 2 — Validation Results</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Total Records", value: "1,248", icon: null, color: "text-foreground" },
                { label: "Valid Records", value: "1,221", icon: CheckCircle2, color: "text-[hsl(var(--risk-clear))]" },
                { label: "Errors Found", value: "27", icon: XCircle, color: "text-[hsl(var(--risk-high))]" },
                { label: "Images Compressed", value: "1,198", icon: CheckCircle2, color: "text-[hsl(var(--status-info))]" },
              ].map(c => (
                <div key={c.label} className="p-3 rounded-lg bg-muted/30 border border-border">
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{c.label}</p>
                  <p className={`text-2xl font-black mt-1 ${c.color}`}>{c.value}</p>
                </div>
              ))}
            </div>

            {/* Error preview */}
            <div className="p-3 rounded-lg bg-[hsl(var(--risk-high-bg))] border border-[hsl(var(--risk-high)/0.3)]">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-semibold text-[hsl(var(--risk-high))] flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5" /> 27 Validation Errors
                </p>
                <button className="text-[10px] text-primary hover:underline flex items-center gap-0.5">
                  <Download className="w-3 h-3" /> Download Error Report
                </button>
              </div>
              <div className="space-y-1 max-h-24 overflow-y-auto scrollbar-thin">
                {[
                  "Row 42: DOB format invalid — expected DD/MM/YYYY",
                  "Row 89: PAN number checksum mismatch",
                  "Row 134: Image file not found in ZIP — IMG_134.jpg",
                  "Row 201: Pincode missing for address",
                  "Row 318: Aadhaar number failed Verhoeff check",
                ].map((e, i) => (
                  <p key={i} className="text-[10px] text-[hsl(var(--risk-high))] font-mono">• {e}</p>
                ))}
              </div>
            </div>

            <div className="flex gap-2">
              <Button
                size="sm"
                className="text-xs gradient-primary text-white border-0"
                onClick={startSubmission}
              >
                Proceed with Valid Records (1,221) <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Button>
              <Button size="sm" variant="outline" className="text-xs" onClick={() => setStep(1)}>
                <RotateCcw className="w-3 h-3 mr-1" /> Fix Errors & Re-upload
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 3 — Submission */}
      {step === 3 && (
        <Card>
          <CardHeader><CardTitle className="text-sm">Step 3 — Submitting to CKYC Registry</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="p-3 rounded-lg bg-[hsl(var(--risk-low-bg))] border border-[hsl(var(--status-info)/0.3)]">
              <p className="text-xs font-semibold text-[hsl(var(--status-info))]">Transmitting to CERSAI CKYC Portal…</p>
              <p className="text-[10px] text-[hsl(var(--status-info))] mt-0.5">Do not close this window during submission.</p>
            </div>
            <ProgressBar value={submitProgress} color="hsl(var(--primary))" />
            <p className="text-xs font-semibold text-foreground">{submitProgress}% — {Math.round(submitProgress * 12.21)} / 1,221 records submitted</p>
            <p className="text-[10px] text-muted-foreground">Estimated time remaining: {Math.max(0, Math.round((100 - submitProgress) * 0.3))}s</p>
          </CardContent>
        </Card>
      )}

      {/* Step 4 — Results */}
      {step === 4 && (
        <Card>
          <CardHeader><CardTitle className="text-sm flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[hsl(var(--risk-clear))]" />
            Step 4 — Submission Complete
          </CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Successfully Registered", value: "1,209", color: "text-[hsl(var(--risk-clear))]" },
                { label: "Failed / Rejected", value: "12", color: "text-[hsl(var(--risk-high))]" },
                { label: "CKYC Numbers Assigned", value: "1,209", color: "text-[hsl(var(--status-info))]" },
                { label: "Duplicate Records Merged", value: "8", color: "text-foreground" },
              ].map(c => (
                <div key={c.label} className="p-3 rounded-lg bg-muted/30 border border-border">
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{c.label}</p>
                  <p className={`text-2xl font-black mt-1 ${c.color}`}>{c.value}</p>
                </div>
              ))}
            </div>

            {/* Sample CKYC numbers */}
            <div className="p-3 rounded-lg bg-[hsl(var(--risk-clear-bg))] border border-[hsl(var(--risk-clear)/0.3)]">
              <p className="text-[10px] font-bold text-[hsl(var(--risk-clear))] uppercase tracking-wider mb-2">Sample CKYC Numbers Assigned</p>
              <div className="grid grid-cols-2 gap-1 font-mono text-[10px] text-foreground">
                {["53291048772614", "48820194857301", "71920384857102", "62841029384756", "39201847562938"].map(n => (
                  <span key={n}>✓ {n}</span>
                ))}
                <span className="text-muted-foreground">+ 1,204 more…</span>
              </div>
            </div>

            <div className="flex gap-2">
              <Button size="sm" className="text-xs gradient-primary text-white border-0">
                <Download className="w-3.5 h-3.5 mr-1" /> Download Acknowledgement
              </Button>
              <Button size="sm" variant="outline" className="text-xs" onClick={() => setStep(1)}>
                <Upload className="w-3 h-3 mr-1" /> New Upload Batch
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
