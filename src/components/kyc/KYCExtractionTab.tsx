import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Upload, FileSearch, CheckCircle2, Edit3, AlertCircle, Cpu,
} from "lucide-react";
import { EXTRACTED_FIELDS_PAN, EXTRACTED_FIELDS_AADHAAR } from "./kyc-data";

function ConfidenceBar({ score }: { score: number }) {
  const color = score >= 95 ? "hsl(var(--risk-clear))" : score >= 85 ? "hsl(var(--risk-medium))" : "hsl(var(--risk-high))";
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
        <div className="h-full rounded-full" style={{ width: `${score}%`, background: color }} />
      </div>
      <span className="text-[10px] font-bold w-10 shrink-0" style={{ color }}>{score}%</span>
    </div>
  );
}

export function KYCExtractionTab() {
  const [dragging, setDragging] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);
  const [processProgress, setProcessProgress] = useState(0);
  const [extracted, setExtracted] = useState<typeof EXTRACTED_FIELDS_PAN | null>(null);
  const [docTypeDetected, setDocTypeDetected] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [editing, setEditing] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (name: string) => {
    setFileName(name);
    setExtracted(null);
    setAccepted(false);
    setEditing(false);
    setProcessing(true);
    setProcessProgress(0);

    const iv = setInterval(() => {
      setProcessProgress(p => {
        if (p >= 100) {
          clearInterval(iv);
          setProcessing(false);
          // Simulate detection based on filename keyword
          const isPAN = name.toLowerCase().includes("pan") || Math.random() > 0.5;
          setExtracted(isPAN ? EXTRACTED_FIELDS_PAN : EXTRACTED_FIELDS_AADHAAR);
          setDocTypeDetected(isPAN ? "PAN Card" : "Aadhaar Card");
          return 100;
        }
        return p + 5;
      });
    }, 80);
  };

  return (
    <div className="space-y-5 max-w-2xl">
      {/* Info banner */}
      <div className="flex items-start gap-2 p-3 rounded-lg bg-[hsl(var(--primary-muted))] border border-primary/20">
        <Cpu className="w-4 h-4 text-primary mt-0.5 shrink-0" />
        <p className="text-xs text-foreground">
          <span className="font-semibold text-primary">AI-Powered OCR Extraction — </span>
          Upload Aadhaar, PAN, Passport, or Voter ID (image or PDF). The engine automatically detects document type and extracts fields with per-field confidence scoring.
        </p>
      </div>

      {/* Upload zone */}
      <Card>
        <CardContent className="p-5">
          <div
            onDragOver={e => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={e => {
              e.preventDefault();
              setDragging(false);
              const f = e.dataTransfer.files[0];
              if (f) handleFile(f.name);
            }}
            onClick={() => inputRef.current?.click()}
            className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-all ${dragging ? "border-primary bg-primary/5" : "border-border hover:border-primary/50 hover:bg-muted/30"}`}
          >
            <input ref={inputRef} type="file" accept="image/*,.pdf" className="hidden"
              onChange={e => { const f = e.target.files?.[0]; if (f) handleFile(f.name); }} />
            <Upload className={`w-10 h-10 mx-auto mb-3 ${dragging ? "text-primary" : "text-muted-foreground/30"}`} />
            <p className="text-sm font-semibold text-foreground">Drop KYC document here</p>
            <p className="text-xs text-muted-foreground mt-1">Aadhaar · PAN · Passport · Voter ID — JPEG, PNG, PDF up to 10 MB</p>
          </div>

          {/* Demo buttons */}
          <div className="flex items-center gap-2 mt-3">
            <span className="text-[10px] text-muted-foreground">Quick demo:</span>
            <button onClick={() => handleFile("pan_card_sample.jpg")} className="text-[10px] px-2 py-1 rounded border border-border text-primary hover:bg-muted">PAN Card</button>
            <button onClick={() => handleFile("aadhaar_card_sample.jpg")} className="text-[10px] px-2 py-1 rounded border border-border text-primary hover:bg-muted">Aadhaar Card</button>
          </div>
        </CardContent>
      </Card>

      {/* Processing */}
      {processing && (
        <Card className="animate-fade-in">
          <CardContent className="p-5 space-y-3">
            <div className="flex items-center gap-2">
              <FileSearch className="w-4 h-4 text-primary animate-pulse" />
              <p className="text-xs font-semibold text-foreground">Extracting data from <span className="text-primary">{fileName}</span>…</p>
            </div>
            <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
              <div className="h-full rounded-full transition-all duration-200" style={{ width: `${processProgress}%`, background: "linear-gradient(90deg, hsl(var(--primary)), hsl(var(--primary-light)))" }} />
            </div>
            <div className="flex justify-between text-[10px] text-muted-foreground">
              <span>{processProgress < 40 ? "Preprocessing image…" : processProgress < 70 ? "Running OCR engine…" : processProgress < 90 ? "Classifying fields…" : "Scoring confidence…"}</span>
              <span>{processProgress}%</span>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Extracted fields */}
      {extracted && !processing && (
        <Card className="animate-fade-in">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center justify-between">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[hsl(var(--risk-clear))]" />
                Extraction Complete
              </span>
              <span className="text-[10px] font-normal px-2 py-1 rounded-full bg-[hsl(var(--risk-clear-bg))] text-[hsl(var(--risk-clear))] border border-[hsl(var(--risk-clear)/0.3)]">
                Auto-detected: {docTypeDetected}
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2.5">
              {extracted.map((f, i) => (
                <div key={i} className={`p-3 rounded-lg border ${f.confidence < 90 ? "bg-[hsl(var(--risk-medium-bg))] border-[hsl(var(--risk-medium)/0.3)]" : "bg-muted/30 border-border"}`}>
                  <div className="flex items-center justify-between mb-1.5">
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">{f.field}</p>
                    {f.confidence < 90 && (
                      <span className="flex items-center gap-0.5 text-[9px] text-[hsl(var(--risk-medium))]">
                        <AlertCircle className="w-2.5 h-2.5" /> Review recommended
                      </span>
                    )}
                  </div>
                  {editing ? (
                    <input
                      defaultValue={f.value}
                      className="w-full text-xs font-medium bg-background border border-border rounded px-2 py-1 text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  ) : (
                    <p className="text-sm font-semibold text-foreground">{f.value}</p>
                  )}
                  <div className="mt-2">
                    <ConfidenceBar score={f.confidence} />
                  </div>
                </div>
              ))}
            </div>

            {/* Overall confidence */}
            <div className="p-3 rounded-lg bg-primary/5 border border-primary/20">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-foreground">Overall Extraction Confidence</p>
                <p className="text-sm font-black text-primary">
                  {(extracted.reduce((s, f) => s + f.confidence, 0) / extracted.length).toFixed(1)}%
                </p>
              </div>
            </div>

            {accepted ? (
              <div className="flex items-center gap-2 p-3 rounded-lg bg-[hsl(var(--risk-clear-bg))] border border-[hsl(var(--risk-clear)/0.3)]">
                <CheckCircle2 className="w-4 h-4 text-[hsl(var(--risk-clear))]" />
                <p className="text-xs font-semibold text-[hsl(var(--risk-clear))]">KYC data saved to customer profile successfully.</p>
              </div>
            ) : (
              <div className="flex gap-2">
                <Button
                  size="sm"
                  className="text-xs gradient-primary text-white border-0"
                  onClick={() => { setAccepted(true); setEditing(false); }}
                >
                  <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Accept & Save
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="text-xs"
                  onClick={() => setEditing(!editing)}
                >
                  <Edit3 className="w-3.5 h-3.5 mr-1" /> {editing ? "Save Edits" : "Edit & Save"}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
