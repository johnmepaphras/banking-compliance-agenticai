import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Upload, CheckCircle2, XCircle, Download, FolderArchive } from "lucide-react";

interface BulkRecord {
  name: string;
  status: "Masked" | "Failed" | "Processing" | "Queued";
  timeMs: number;
}

const MOCK_FILES: BulkRecord[] = [
  { name: "aadhaar_001_rajiv_sharma.jpg", status: "Masked", timeMs: 1041 },
  { name: "aadhaar_002_priya_menon.jpg", status: "Masked", timeMs: 978 },
  { name: "aadhaar_003_sunita_iyer.pdf", status: "Masked", timeMs: 1189 },
  { name: "aadhaar_004_mehta_corp.png", status: "Failed", timeMs: 0 },
  { name: "aadhaar_005_vikram_nair.jpg", status: "Masked", timeMs: 892 },
  { name: "aadhaar_006_deepa_narayanan.jpg", status: "Masked", timeMs: 1104 },
  { name: "aadhaar_007_krishnamurthy.pdf", status: "Masked", timeMs: 1231 },
  { name: "aadhaar_008_padma_textiles.jpg", status: "Failed", timeMs: 0 },
  { name: "aadhaar_009_rajiv_babu.jpg", status: "Masked", timeMs: 1021 },
  { name: "aadhaar_010_ananya_gupta.png", status: "Masked", timeMs: 867 },
];

export function BulkProcessingTab() {
  const [file, setFile] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const [progress, setProgress] = useState(0);
  const [current, setCurrent] = useState(0);
  const [processing, setProcessing] = useState(false);
  const [done, setDone] = useState(false);
  const [visibleRows, setVisibleRows] = useState<BulkRecord[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const total = MOCK_FILES.length;

  const handleFile = (name: string) => {
    setFile(name);
    setProgress(0);
    setCurrent(0);
    setDone(false);
    setVisibleRows([]);
  };

  const startProcessing = () => {
    setProcessing(true);
    let idx = 0;
    const iv = setInterval(() => {
      idx++;
      const pct = Math.round((idx / total) * 100);
      setProgress(pct);
      setCurrent(idx);
      setVisibleRows(MOCK_FILES.slice(0, idx));
      if (idx >= total) {
        clearInterval(iv);
        setProcessing(false);
        setDone(true);
      }
    }, 280);
  };

  const successCount = visibleRows.filter(r => r.status === "Masked").length;
  const failCount = visibleRows.filter(r => r.status === "Failed").length;
  const avgTime = visibleRows.filter(r => r.timeMs > 0).reduce((s, r) => s + r.timeMs, 0) /
    (visibleRows.filter(r => r.timeMs > 0).length || 1);

  return (
    <div className="space-y-5 max-w-3xl">
      {/* Upload zone */}
      {!file ? (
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
          className={`border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all ${dragging ? "border-primary bg-primary/5" : "border-border hover:border-primary/50 hover:bg-muted/20"}`}
        >
          <input ref={inputRef} type="file" accept=".zip" className="hidden"
            onChange={e => { const f = e.target.files?.[0]; if (f) handleFile(f.name); }} />
          <FolderArchive className="w-12 h-12 mx-auto mb-3 text-muted-foreground/40" />
          <p className="text-base font-bold text-foreground">Drop ZIP file containing Aadhaar images</p>
          <p className="text-sm text-muted-foreground mt-1">Supports JPG, PNG, PDF inside ZIP · Max 500 files per batch</p>
          <button
            onClick={e => { e.stopPropagation(); handleFile("aadhaar_batch_feb2025.zip"); }}
            className="mt-3 text-xs text-primary hover:underline"
          >
            Use demo batch (10 files) →
          </button>
        </div>
      ) : (
        <div className="flex items-center justify-between p-3 rounded-lg bg-muted/40 border border-border">
          <div className="flex items-center gap-2">
            <FolderArchive className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold text-foreground">{file}</span>
            <span className="text-xs text-muted-foreground">— {total} images detected</span>
          </div>
          <button onClick={() => { setFile(null); setDone(false); setVisibleRows([]); }} className="text-xs text-muted-foreground hover:text-foreground">✕</button>
        </div>
      )}

      {/* Start button */}
      {file && !processing && !done && (
        <Button onClick={startProcessing} className="gradient-primary text-white border-0 text-sm">
          Start Bulk Masking →
        </Button>
      )}

      {/* Progress */}
      {(processing || done) && (
        <Card>
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-foreground">
                {done ? "Batch Complete" : `Processing ${current} of ${total} images…`}
              </p>
              {done && (
                <span className="text-xs font-bold text-[hsl(var(--risk-clear))]">
                  <CheckCircle2 className="inline w-3.5 h-3.5 mr-1" />Done
                </span>
              )}
            </div>
            <div className="w-full h-2.5 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{ width: `${progress}%`, background: done ? "hsl(var(--risk-clear))" : "hsl(var(--primary))" }}
              />
            </div>
            <p className="text-xs text-muted-foreground">{progress}%{processing ? ` — estimated ${Math.max(0, Math.round((total - current) * 0.28))}s remaining` : ""}</p>
          </CardContent>
        </Card>
      )}

      {/* Summary cards when done */}
      {done && (
        <div className="grid grid-cols-4 gap-3">
          {[
            { label: "Total Processed", value: total },
            { label: "Successfully Masked", value: successCount, green: true },
            { label: "Failed", value: failCount, red: failCount > 0 },
            { label: "Avg. Processing Time", value: `${(avgTime / 1000).toFixed(2)}s` },
          ].map(c => (
            <Card key={c.label}>
              <CardContent className="p-3">
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">{c.label}</p>
                <p className={`text-xl font-black mt-1 ${c.green ? "text-[hsl(var(--risk-clear))]" : c.red ? "text-[hsl(var(--risk-high))]" : "text-foreground"}`}>{c.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Results table */}
      {visibleRows.length > 0 && (
        <Card>
          <CardHeader className="pb-2 pt-4 px-4">
            <CardTitle className="text-sm flex items-center justify-between">
              Processing Results
              {done && (
                <Button size="sm" className="gradient-primary text-white border-0 text-xs">
                  <Download className="w-3.5 h-3.5 mr-1" /> Download All (ZIP)
                </Button>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="text-xs font-semibold">#</TableHead>
                  <TableHead className="text-xs font-semibold">File Name</TableHead>
                  <TableHead className="text-xs font-semibold">Status</TableHead>
                  <TableHead className="text-xs font-semibold">Processing Time</TableHead>
                  <TableHead className="text-xs font-semibold">Download</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {visibleRows.map((r, i) => (
                  <TableRow key={i} className="hover:bg-muted/20 transition-colors">
                    <TableCell className="text-xs text-muted-foreground">{i + 1}</TableCell>
                    <TableCell className="text-xs font-mono text-foreground">{r.name}</TableCell>
                    <TableCell>
                      {r.status === "Masked" ? (
                        <span className="flex items-center gap-1 text-[10px] font-bold text-[hsl(var(--risk-clear))]">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Masked
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-[10px] font-bold text-[hsl(var(--risk-high))]">
                          <XCircle className="w-3.5 h-3.5" /> Failed
                        </span>
                      )}
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {r.timeMs > 0 ? `${(r.timeMs / 1000).toFixed(2)}s` : "—"}
                    </TableCell>
                    <TableCell>
                      {r.status === "Masked" ? (
                        <button className="text-[10px] text-primary hover:underline flex items-center gap-0.5">
                          <Download className="w-3 h-3" /> masked_{r.name}
                        </button>
                      ) : (
                        <span className="text-[10px] text-muted-foreground">—</span>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
