import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Upload, Download, RefreshCw, CheckCircle2, Zap, Shield,
  Eye, EyeOff,
} from "lucide-react";

/* ── Aadhaar card SVG mock — "original" version ── */
function AadhaarCardOriginal() {
  return (
    <div className="relative w-full aspect-[1.586] rounded-xl overflow-hidden border border-border bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 shadow-md select-none">
      {/* Card background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="w-full h-full" style={{ backgroundImage: "repeating-linear-gradient(45deg, hsl(var(--primary)) 0, hsl(var(--primary)) 1px, transparent 0, transparent 50%)", backgroundSize: "8px 8px" }} />
      </div>
      {/* Top bar */}
      <div className="absolute top-0 left-0 right-0 h-9 gradient-primary flex items-center px-4 gap-2">
        <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
          <span className="text-white text-[8px] font-black">आ</span>
        </div>
        <span className="text-white text-[10px] font-bold tracking-wide">UNIQUE IDENTIFICATION AUTHORITY OF INDIA</span>
      </div>
      {/* Photo */}
      <div className="absolute top-12 left-4 w-14 h-16 rounded bg-muted border-2 border-border flex items-center justify-center">
        <div className="w-10 h-12 rounded-sm bg-primary/20 flex items-center justify-center">
          <span className="text-[8px] text-primary font-medium">Photo</span>
        </div>
      </div>
      {/* Info */}
      <div className="absolute top-11 left-22 right-4 pl-20 space-y-1">
        <p className="text-[11px] font-bold text-foreground">RAJIV KUMAR SHARMA</p>
        <p className="text-[9px] text-muted-foreground">DOB: 12/08/1978</p>
        <p className="text-[9px] text-muted-foreground">Male</p>
        <p className="text-[9px] text-muted-foreground leading-tight">Flat 4B, Anand Vihar,<br />New Delhi — 110092</p>
      </div>
      {/* Aadhaar number — visible */}
      <div className="absolute bottom-8 left-4 right-4">
        <p className="text-[9px] text-muted-foreground mb-0.5">Aadhaar Number</p>
        <div className="flex items-center gap-2">
          <span className="font-mono text-base font-black text-foreground tracking-widest">4821 6734 9012</span>
        </div>
      </div>
      {/* Bottom bar */}
      <div className="absolute bottom-0 left-0 right-0 h-6 bg-muted/60 flex items-center px-4">
        <span className="text-[7px] text-muted-foreground">maadhaar.uidai.gov.in  |  1947</span>
        <div className="ml-auto w-8 h-4 bg-muted rounded-sm border border-border flex items-center justify-center">
          <span className="text-[6px] text-muted-foreground">QR</span>
        </div>
      </div>
    </div>
  );
}

/* ── Aadhaar card SVG mock — "masked" version ── */
function AadhaarCardMasked() {
  return (
    <div className="relative w-full aspect-[1.586] rounded-xl overflow-hidden border-2 border-[hsl(var(--risk-clear)/0.4)] bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 shadow-md select-none">
      <div className="absolute inset-0 opacity-5">
        <div className="w-full h-full" style={{ backgroundImage: "repeating-linear-gradient(45deg, hsl(var(--primary)) 0, hsl(var(--primary)) 1px, transparent 0, transparent 50%)", backgroundSize: "8px 8px" }} />
      </div>
      <div className="absolute top-0 left-0 right-0 h-9 gradient-primary flex items-center px-4 gap-2">
        <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
          <span className="text-white text-[8px] font-black">आ</span>
        </div>
        <span className="text-white text-[10px] font-bold tracking-wide">UNIQUE IDENTIFICATION AUTHORITY OF INDIA</span>
      </div>
      <div className="absolute top-12 left-4 w-14 h-16 rounded bg-muted border-2 border-border flex items-center justify-center">
        <div className="w-10 h-12 rounded-sm bg-primary/20 flex items-center justify-center">
          <span className="text-[8px] text-primary font-medium">Photo</span>
        </div>
      </div>
      <div className="absolute top-11 left-22 right-4 pl-20 space-y-1">
        <p className="text-[11px] font-bold text-foreground">RAJIV KUMAR SHARMA</p>
        <p className="text-[9px] text-muted-foreground">DOB: 12/08/1978</p>
        <p className="text-[9px] text-muted-foreground">Male</p>
        <p className="text-[9px] text-muted-foreground leading-tight">Flat 4B, Anand Vihar,<br />New Delhi — 110092</p>
      </div>
      {/* Aadhaar number — MASKED */}
      <div className="absolute bottom-8 left-4 right-4">
        <p className="text-[9px] text-muted-foreground mb-0.5">Aadhaar Number</p>
        <div className="flex items-center gap-2">
          {/* Black redaction bars over first 8 digits */}
          <div className="flex items-center gap-1.5">
            <span className="inline-flex items-center justify-center font-mono text-base font-black tracking-widest bg-foreground text-foreground rounded px-1 select-none">XXXX</span>
            <span className="inline-flex items-center justify-center font-mono text-base font-black tracking-widest bg-foreground text-foreground rounded px-1 select-none">XXXX</span>
            <span className="font-mono text-base font-black text-foreground tracking-widest">9012</span>
          </div>
          <span className="ml-1 flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-[hsl(var(--risk-clear-bg))] border border-[hsl(var(--risk-clear)/0.3)] text-[8px] font-bold text-[hsl(var(--risk-clear))]">
            <Shield className="w-2.5 h-2.5" /> MASKED
          </span>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-6 bg-muted/60 flex items-center px-4">
        <span className="text-[7px] text-muted-foreground">maadhaar.uidai.gov.in  |  1947</span>
        <div className="ml-auto w-8 h-4 bg-muted rounded-sm border border-border flex items-center justify-center">
          <span className="text-[6px] text-muted-foreground">QR</span>
        </div>
      </div>
    </div>
  );
}

type MaskState = "idle" | "uploaded" | "processing" | "done";

export function SingleImageTab() {
  const [state, setState] = useState<MaskState>("idle");
  const [fileName, setFileName] = useState("");
  const [dragging, setDragging] = useState(false);
  const [processTime] = useState("1.1s");
  const [downloaded, setDownloaded] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (name: string) => {
    setFileName(name);
    setState("uploaded");
    setDownloaded(false);
  };

  const handleMask = () => {
    setState("processing");
    setTimeout(() => setState("done"), 1400);
  };

  const reset = () => {
    setState("idle");
    setFileName("");
    setDownloaded(false);
  };

  return (
    <div className="space-y-5 max-w-4xl">
      {/* Upload zone */}
      {state === "idle" && (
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
          className={`border-2 border-dashed rounded-2xl p-16 text-center cursor-pointer transition-all animate-fade-in ${dragging ? "border-primary bg-primary/5 scale-[1.01]" : "border-border hover:border-primary/50 hover:bg-muted/20"}`}
        >
          <input ref={inputRef} type="file" accept="image/jpeg,image/png,application/pdf" className="hidden"
            onChange={e => { const f = e.target.files?.[0]; if (f) handleFile(f.name); }} />
          <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-4">
            <Upload className="w-8 h-8 text-white" />
          </div>
          <p className="text-lg font-bold text-foreground">Drop Aadhaar image here or click to upload</p>
          <p className="text-sm text-muted-foreground mt-2">Accepted formats: JPG · PNG · PDF (e-Aadhaar)</p>
          <div className="flex items-center justify-center gap-4 mt-4">
            {["< 1.3s processing", "100% accurate", "Zero-footprint"].map(f => (
              <span key={f} className="flex items-center gap-1 text-xs text-muted-foreground">
                <CheckCircle2 className="w-3.5 h-3.5 text-[hsl(var(--risk-clear))]" /> {f}
              </span>
            ))}
          </div>
          {/* Demo shortcut */}
          <button
            onClick={e => { e.stopPropagation(); handleFile("aadhaar_rajiv_sharma.jpg"); }}
            className="mt-4 text-xs text-primary hover:underline"
          >
            Use demo Aadhaar →
          </button>
        </div>
      )}

      {/* Uploaded preview + Mask Now */}
      {state === "uploaded" && (
        <div className="space-y-4 animate-fade-in">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[hsl(var(--risk-clear))]" />
              <span className="text-sm font-semibold text-foreground">{fileName}</span>
              <span className="text-xs text-muted-foreground">uploaded</span>
            </div>
            <button onClick={reset} className="text-xs text-muted-foreground hover:text-foreground">✕ Remove</button>
          </div>

          <Card>
            <CardContent className="p-5">
              <div className="flex items-center gap-2 mb-3">
                <Eye className="w-4 h-4 text-muted-foreground" />
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Original Preview</p>
              </div>
              <div className="max-w-sm mx-auto">
                <AadhaarCardOriginal />
              </div>
            </CardContent>
          </Card>

          <Button
            className="gradient-primary text-white border-0 text-sm px-8 py-2 h-10"
            onClick={handleMask}
          >
            <Zap className="w-4 h-4 mr-2" /> Mask Now
          </Button>
        </div>
      )}

      {/* Processing */}
      {state === "processing" && (
        <div className="flex flex-col items-center justify-center py-20 space-y-4 animate-fade-in">
          <div className="relative">
            <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <div className="absolute -inset-2 border-4 border-primary/30 rounded-2xl animate-spin border-t-primary" />
          </div>
          <p className="text-sm font-semibold text-foreground">Detecting Aadhaar number…</p>
          <p className="text-xs text-muted-foreground">AI/CV masking engine running</p>
          <div className="w-48 h-1.5 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full animate-pulse" style={{ width: "70%" }} />
          </div>
        </div>
      )}

      {/* Done — side by side */}
      {state === "done" && (
        <div className="space-y-4 animate-fade-in">
          {/* Badges */}
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-[hsl(var(--risk-clear-bg))] text-[hsl(var(--risk-clear))] border border-[hsl(var(--risk-clear)/0.3)]">
              <CheckCircle2 className="w-3.5 h-3.5" /> 100% Accurate
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-[hsl(var(--risk-low-bg))] text-[hsl(var(--status-info))] border border-[hsl(var(--status-info)/0.3)]">
              <Zap className="w-3.5 h-3.5" /> Processed in {processTime}
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-[hsl(var(--risk-clear-bg))] text-[hsl(var(--risk-clear))] border border-[hsl(var(--risk-clear)/0.3)]">
              <Shield className="w-3.5 h-3.5" /> UIDAI Compliant
            </span>
          </div>

          {/* Side-by-side */}
          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Eye className="w-3.5 h-3.5 text-muted-foreground" />
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Original</p>
                </div>
                {/* Blurred original */}
                <div className="relative">
                  <div className="blur-sm pointer-events-none">
                    <AadhaarCardOriginal />
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-foreground/80 text-background text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5">
                      <EyeOff className="w-3 h-3" /> Cleared from memory
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-[hsl(var(--risk-clear)/0.4)]">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Shield className="w-3.5 h-3.5 text-[hsl(var(--risk-clear))]" />
                  <p className="text-xs font-semibold text-[hsl(var(--risk-clear))] uppercase tracking-wide">Masked Output</p>
                </div>
                <AadhaarCardMasked />
              </CardContent>
            </Card>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-3">
            <Button
              className="gradient-primary text-white border-0 text-sm"
              onClick={() => setDownloaded(true)}
            >
              <Download className="w-4 h-4 mr-1.5" />
              {downloaded ? "Downloaded ✓" : "Download Masked Image"}
            </Button>
            <Button variant="outline" className="text-sm" onClick={reset}>
              <RefreshCw className="w-4 h-4 mr-1.5" /> Process Another
            </Button>
          </div>

          {/* Security note */}
          <div className="flex items-start gap-2 p-3 rounded-lg bg-muted/40 border border-border">
            <Shield className="w-3.5 h-3.5 text-muted-foreground mt-0.5 shrink-0" />
            <p className="text-[10px] text-muted-foreground">
              Original image cleared from memory. Only the masked image is available for download. No Aadhaar data is retained on NiyamIQ infrastructure.
              Transaction ID: <span className="font-mono">TXN-{Date.now().toString(36).toUpperCase()}</span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
