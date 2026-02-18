/* ─────────────────────────────────────────────
   Bulk Screening Tab
───────────────────────────────────────────── */
import { useState, useRef } from "react";
import {
  Upload, FileSpreadsheet, Download, Loader2,
  CheckCircle2, AlertTriangle, Eye, X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { BULK_RESULTS, type BulkRecord, type MatchStatus } from "./screening-data";

const STATUS_PILL: Record<MatchStatus, string> = {
  Matched: "bg-risk-high-bg text-risk-high border-risk-high/25",
  Review:  "bg-risk-medium-bg text-risk-medium border-risk-medium/25",
  Clear:   "bg-risk-clear-bg text-risk-clear border-risk-clear/25",
};

function StatusIcon({ status }: { status: MatchStatus }) {
  if (status === "Matched") return <AlertTriangle size={13} className="text-risk-high" />;
  if (status === "Review")  return <AlertTriangle size={13} className="text-risk-medium" />;
  return <CheckCircle2 size={13} className="text-status-active" />;
}

export function BulkScreeningTab() {
  const [file, setFile]           = useState<File | null>(null);
  const [stage, setStage]         = useState<"idle" | "uploading" | "processing" | "done">("idle");
  const [progress, setProgress]   = useState(0);
  const [results, setResults]     = useState<BulkRecord[]>([]);
  const [dragover, setDragover]   = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (f: File) => {
    setFile(f);
    setStage("uploading");
    setProgress(0);
    setResults([]);
    simulate(f);
  };

  const simulate = async (_f: File) => {
    // Uploading
    for (let i = 0; i <= 100; i += 10) {
      await new Promise((r) => setTimeout(r, 80));
      setProgress(i);
    }
    setStage("processing");
    for (let i = 0; i <= 100; i += 5) {
      await new Promise((r) => setTimeout(r, 100));
      setProgress(i);
    }
    setResults(BULK_RESULTS);
    setStage("done");
  };

  const summary = {
    total:   results.length,
    matched: results.filter((r) => r.status === "Matched").length,
    review:  results.filter((r) => r.status === "Review").length,
    clear:   results.filter((r) => r.status === "Clear").length,
  };

  const downloadCSV = () => {
    const header = "Customer ID,Name,Match Status,Highest Score,Watchlist Hit\n";
    const rows = results.map((r) =>
      `${r.customerId},"${r.name}",${r.status},${r.highestScore},"${r.watchlistHit}"`
    ).join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "screening-results.csv"; a.click();
    URL.revokeObjectURL(url);
  };

  const reset = () => { setFile(null); setStage("idle"); setProgress(0); setResults([]); };

  return (
    <div className="space-y-5">
      {/* Upload zone */}
      {stage === "idle" && (
        <div
          className={cn(
            "relative rounded-xl border-2 border-dashed p-10 text-center transition-all cursor-pointer",
            dragover ? "border-primary bg-primary-muted" : "border-border hover:border-primary/50 hover:bg-muted/30"
          )}
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setDragover(true); }}
          onDragLeave={() => setDragover(false)}
          onDrop={(e) => {
            e.preventDefault(); setDragover(false);
            const f = e.dataTransfer.files[0];
            if (f) handleFile(f);
          }}
        >
          <input
            ref={inputRef} type="file"
            accept=".csv,.xlsx,.xls"
            className="hidden"
            onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }}
          />
          <FileSpreadsheet size={40} className={cn("mx-auto mb-3", dragover ? "text-primary" : "text-muted-foreground")} />
          <p className="text-sm font-bold text-foreground mb-1">
            Drop your customer list here or <span className="text-primary underline">browse</span>
          </p>
          <p className="text-xs text-muted-foreground">
            Supports CSV or Excel (.xlsx). Include columns: Customer ID, Name
          </p>
          <div className="mt-5 flex items-center justify-center gap-3 flex-wrap">
            {["CSV Template", "Excel Template"].map((t) => (
              <button
                key={t}
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-1.5 h-8 px-3 rounded-lg border border-border text-xs text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
              >
                <Download size={12} /> {t}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Progress */}
      {(stage === "uploading" || stage === "processing") && (
        <div className="bg-card border border-border rounded-xl p-6 space-y-4 animate-fade-in">
          <div className="flex items-center gap-3">
            <Loader2 size={20} className="text-primary animate-spin shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-bold text-foreground">
                {stage === "uploading" ? `Uploading "${file?.name}"…` : "Screening customers across 11 watchlists…"}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {stage === "uploading"
                  ? `${(file?.size ?? 0 / 1024).toFixed(1)} KB`
                  : `Processing record ${Math.floor((progress / 100) * BULK_RESULTS.length)} of ${BULK_RESULTS.length}…`}
              </p>
            </div>
            <span className="text-sm font-black text-primary tabular-nums">{progress}%</span>
          </div>

          {/* Progress bar */}
          <div className="h-3 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary to-primary-light rounded-full transition-all duration-200"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Watchlist progress pills */}
          <div className="flex flex-wrap gap-1.5">
            {["UAPA", "UNSC", "OFAC", "RBI", "SEBI", "IRDAI", "NHB", "PEP-IN", "PEP-GL", "EOW", "Interpol"].map((wl, i) => (
              <span
                key={wl}
                className={cn(
                  "text-2xs px-2 py-0.5 rounded-full font-semibold border transition-colors",
                  (i / 11 * 100) <= progress
                    ? "bg-risk-clear-bg text-risk-clear border-risk-clear/30"
                    : "bg-muted text-muted-foreground border-border"
                )}
              >
                {(i / 11 * 100) <= progress ? "✓ " : ""}{wl}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Results */}
      {stage === "done" && (
        <div className="space-y-4 animate-fade-in">
          {/* Summary row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: "Total Screened", val: summary.total, cls: "text-foreground", bg: "bg-muted/40 border-border" },
              { label: "Matched",        val: summary.matched, cls: "text-risk-high",    bg: "bg-risk-high-bg border-risk-high/25" },
              { label: "Needs Review",   val: summary.review,  cls: "text-risk-medium",  bg: "bg-risk-medium-bg border-risk-medium/25" },
              { label: "Clear",          val: summary.clear,   cls: "text-status-active", bg: "bg-risk-clear-bg border-risk-clear/25" },
            ].map((s) => (
              <div key={s.label} className={cn("rounded-xl border px-4 py-3 text-center", s.bg)}>
                <p className={cn("text-2xl font-black", s.cls)}>{s.val}</p>
                <p className="text-2xs text-muted-foreground mt-0.5 font-medium">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Table header */}
          <div className="bg-card border border-border rounded-xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3 border-b border-border">
              <p className="text-xs text-muted-foreground">
                <span className="font-bold text-foreground">{results.length}</span> records · {file?.name}
              </p>
              <div className="flex items-center gap-2">
                <button
                  onClick={downloadCSV}
                  className="flex items-center gap-1.5 h-8 px-3 rounded-lg border border-border text-xs font-semibold text-foreground hover:bg-muted transition-colors"
                >
                  <Download size={13} /> Download CSV
                </button>
                <button
                  onClick={reset}
                  className="flex items-center gap-1.5 h-8 px-3 rounded-lg border border-border text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                >
                  <X size={13} /> New Batch
                </button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left min-w-[640px]">
                <thead>
                  <tr className="bg-muted/50 border-b border-border">
                    {["Customer ID", "Name", "Match Status", "Highest Score", "Watchlist Hit", "Actions"].map((h) => (
                      <th key={h} className="px-4 py-3 text-2xs font-bold text-muted-foreground uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {results.map((r) => (
                    <tr key={r.customerId} className="hover:bg-muted/20 transition-colors">
                      <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{r.customerId}</td>
                      <td className="px-4 py-3 text-xs font-semibold text-foreground">{r.name}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5">
                          <StatusIcon status={r.status} />
                          <span className={cn("text-2xs font-bold px-2 py-0.5 rounded-full border", STATUS_PILL[r.status])}>
                            {r.status}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={cn(
                          "text-xs font-black tabular-nums",
                          r.highestScore >= 85 ? "text-risk-high" : r.highestScore >= 60 ? "text-risk-medium" : "text-status-active"
                        )}>
                          {r.highestScore}%
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs text-muted-foreground max-w-[180px] truncate">{r.watchlistHit}</td>
                      <td className="px-4 py-3">
                        <button className="w-7 h-7 rounded flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary-muted transition-colors">
                          <Eye size={13} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
