import React, { useState, useRef } from "react";
import { Upload, FileSpreadsheet, Download, Loader2, CheckCircle2, AlertTriangle, Eye, X, Flag, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DataTableWrapper } from "@/components/ui/data-table-wrapper";
import { BULK_RESULTS, getScoreColor } from "./screening-data";

export function BulkScreeningTab() {
  const [file, setFile] = useState<File | null>(null);
  const [stage, setStage] = useState<"idle" | "uploading" | "processing" | "done">("idle");
  const [progress, setProgress] = useState(0);
  const [results, setResults] = useState(BULK_RESULTS);
  const [dragover, setDragover] = useState(false);
  
  // Advanced options
  const [fuzzyThreshold, setFuzzyThreshold] = useState([80]);
  const [categories, setCategories] = useState({
    domestic: true, international: true, regulatory: true, pepIndia: true, pepGlobal: true, enforcement: true, reputational: true, edd: true
  });

  // Table options
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());
  
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (f: File) => {
    setFile(f);
    setStage("uploading");
    setResults([]);
  };

  const startScreening = async () => {
    setStage("processing");
    setProgress(0);
    for (let i = 0; i <= 100; i += 5) {
      await new Promise((r) => setTimeout(r, 200));
      setProgress(i);
    }
    setResults(BULK_RESULTS);
    setStage("done");
  };

  const toggleRow = (id: string) => {
    const newSet = new Set(selectedRows);
    if (newSet.has(id)) newSet.delete(id);
    else newSet.add(id);
    setSelectedRows(newSet);
  };

  const toggleAll = () => {
    if (selectedRows.size === results.length) setSelectedRows(new Set());
    else setSelectedRows(new Set(results.map(r => r.customerId)));
  };

  const paginatedResults = React.useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return results.slice(start, start + pageSize);
  }, [results, currentPage, pageSize]);

  return (
    <div className="space-y-6">
      {/* Upload Zone */}
      {stage === "idle" && (
        <Card className="border-border shadow-sm">
          <CardContent className="p-8">
            <div
              className={`relative rounded-xl border-2 border-dashed p-12 text-center transition-all cursor-pointer ${
                dragover ? "border-primary bg-primary/5" : "border-border hover:border-primary/50 hover:bg-muted/30"
              }`}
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
              <FileSpreadsheet size={48} className={`mx-auto mb-4 ${dragover ? "text-primary" : "text-muted-foreground"}`} />
              <h3 className="text-xl font-bold text-foreground mb-2">Upload customer list for bulk screening</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Accepted formats: CSV, XLSX
              </p>
              <p className="text-xs font-mono bg-muted inline-block px-3 py-1.5 rounded-lg text-muted-foreground mb-6">
                Required columns: Customer ID | Full Name | Date of Birth | Entity Type
              </p>
              <div>
                <Button variant="outline" onClick={(e) => { e.stopPropagation(); alert("Downloading template..."); }}>
                  <Download className="w-4 h-4 mr-2" /> Download Sample Template
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Uploaded state ready to screen */}
      {stage === "uploading" && (
        <Card className="border-border shadow-sm animate-fade-in">
          <CardContent className="p-6 space-y-6">
            <div className="flex items-center justify-between p-4 bg-muted/40 rounded-lg border border-border">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                  <FileSpreadsheet size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-base">{file?.name}</h4>
                  <p className="text-sm text-muted-foreground flex items-center gap-2">
                    <span>1,240 rows detected</span>
                    <span className="text-green-600 font-medium flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5"/> Validation Passed</span>
                  </p>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={() => { setFile(null); setStage("idle"); }}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-semibold">Fuzzy Match Threshold</label>
                  <span className="text-sm font-bold text-primary">{fuzzyThreshold}%</span>
                </div>
                <Slider value={fuzzyThreshold} onValueChange={setFuzzyThreshold} max={100} min={60} step={1} />
                <div className="flex justify-between text-[10px] text-muted-foreground uppercase tracking-wider font-medium">
                  <span>Broader</span><span>Precise</span>
                </div>
              </div>
              
              <div className="space-y-3">
                <label className="text-sm font-semibold">Watchlist Categories</label>
                <div className="grid grid-cols-2 gap-3 bg-muted/30 p-4 rounded-lg border border-border">
                  {[
                    { id: 'domestic', label: 'Domestic Sanctions' },
                    { id: 'international', label: 'International Sanctions' },
                    { id: 'regulatory', label: 'Indian Regulatory' },
                    { id: 'pepIndia', label: 'PEP — India' },
                    { id: 'pepGlobal', label: 'PEP — Global' },
                    { id: 'enforcement', label: 'Enforcement Lists' },
                    { id: 'reputational', label: 'Reputational News' },
                    { id: 'edd', label: 'EDD Feeds' },
                  ].map(cat => (
                    <div key={cat.id} className="flex items-center space-x-2">
                      <Checkbox 
                        id={`blk-cat-${cat.id}`} 
                        checked={categories[cat.id as keyof typeof categories]}
                        onCheckedChange={(c) => setCategories(prev => ({...prev, [cat.id]: !!c}))}
                      />
                      <label htmlFor={`blk-cat-${cat.id}`} className="text-xs cursor-pointer leading-tight">{cat.label}</label>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <Button className="w-full h-12 text-base font-bold bg-[#1A1A6E] hover:bg-[#1A1A6E]/90 text-white" onClick={startScreening}>
              Start Bulk Screening
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Processing */}
      {stage === "processing" && (
        <Card className="border-border shadow-sm animate-fade-in">
          <CardContent className="p-10 flex flex-col items-center justify-center text-center space-y-6">
            <Loader2 size={48} className="text-primary animate-spin" />
            <div>
              <h3 className="text-xl font-bold">Screening {Math.floor(1240 * (progress/100))} of 1,240 records...</h3>
              <p className="text-sm text-muted-foreground mt-2">Estimated time: 4 minutes</p>
            </div>
            
            <div className="w-full max-w-xl h-4 bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-primary transition-all duration-300 ease-linear" style={{ width: `${progress}%` }} />
            </div>
            
            <div className="flex gap-8 mt-4">
              <div className="text-center">
                <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">Screened</p>
                <p className="text-2xl font-black">{Math.floor(1240 * (progress/100))}</p>
              </div>
              <div className="text-center">
                <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">Matched</p>
                <p className="text-2xl font-black text-red-600">{Math.floor(34 * (progress/100))}</p>
              </div>
              <div className="text-center">
                <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">Clear</p>
                <p className="text-2xl font-black text-green-600">{Math.floor(1198 * (progress/100))}</p>
              </div>
              <div className="text-center">
                <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">Errors</p>
                <p className="text-2xl font-black text-muted-foreground">{Math.floor(8 * (progress/100))}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Results */}
      {stage === "done" && (
        <div className="space-y-4 animate-fade-in">
          <div className="flex items-center justify-between p-4 bg-muted/40 rounded-xl border border-border">
            <div className="flex items-center gap-6">
              <div>
                <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">Total Screened</p>
                <p className="text-xl font-black">1,240</p>
              </div>
              <div className="h-8 w-px bg-border"></div>
              <div>
                <p className="text-[10px] uppercase font-bold text-green-700 tracking-wider">Clear</p>
                <p className="text-xl font-black text-green-600">1,198</p>
              </div>
              <div className="h-8 w-px bg-border"></div>
              <div>
                <p className="text-[10px] uppercase font-bold text-red-700 tracking-wider">Matches Found</p>
                <p className="text-xl font-black text-red-600">34</p>
              </div>
              <div className="h-8 w-px bg-border"></div>
              <div>
                <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">Errors / Skipped</p>
                <p className="text-xl font-black text-muted-foreground">8</p>
              </div>
            </div>
            
            <div className="flex gap-2">
              <Button variant="outline" size="sm"><Download className="w-4 h-4 mr-2"/> Full Results CSV</Button>
              <Button size="sm" className="bg-[#1A1A6E] hover:bg-[#1A1A6E]/90"><Download className="w-4 h-4 mr-2"/> Matched Records Only CSV</Button>
            </div>
          </div>
          
          <div className="flex justify-between items-center text-sm">
            <span className="text-xs text-muted-foreground flex items-center">
              <CheckCircle2 className="w-3.5 h-3.5 mr-1 text-green-500" />
              This bulk screening session has been logged: <span className="font-mono font-semibold ml-1 text-foreground">Batch ID BLK-2024-00091</span>
            </span>
            {selectedRows.size > 0 && (
              <div className="flex items-center gap-2 animate-in fade-in">
                <span className="font-semibold">{selectedRows.size} selected</span>
                <Button variant="outline" size="sm" className="h-8 border-red-200 text-red-600 hover:bg-red-50">Raise Alerts for Selected</Button>
                <Button variant="outline" size="sm" className="h-8 border-green-200 text-green-600 hover:bg-green-50">Clear Selected</Button>
              </div>
            )}
          </div>

          <Card>
            <CardContent className="p-0">
              <DataTableWrapper
                isEmpty={results.length === 0}
                totalItems={results.length}
                currentPage={currentPage}
                pageSize={pageSize}
                totalPages={Math.ceil(results.length / pageSize)}
                onPageChange={setCurrentPage}
                onPageSizeChange={setPageSize}
              >
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/50">
                      <TableHead className="w-[40px] text-center">
                        <Checkbox checked={selectedRows.size === results.length && results.length > 0} onCheckedChange={toggleAll} />
                      </TableHead>
                      <TableHead className="text-xs font-semibold">Customer ID</TableHead>
                      <TableHead className="text-xs font-semibold">Full Name</TableHead>
                      <TableHead className="text-xs font-semibold">Entity Type</TableHead>
                      <TableHead className="text-xs font-semibold">Match Status</TableHead>
                      <TableHead className="text-xs font-semibold">Highest Score</TableHead>
                      <TableHead className="text-xs font-semibold">Watchlist Hit</TableHead>
                      <TableHead className="text-xs font-semibold">Match Type</TableHead>
                      <TableHead className="text-xs font-semibold text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paginatedResults.map((r) => (
                      <TableRow key={r.customerId} className="hover:bg-muted/30 transition-colors">
                        <TableCell className="text-center">
                          <Checkbox checked={selectedRows.has(r.customerId)} onCheckedChange={() => toggleRow(r.customerId)} />
                        </TableCell>
                        <TableCell className="font-mono text-xs text-muted-foreground">{r.customerId}</TableCell>
                        <TableCell className="font-semibold text-sm">{r.name}</TableCell>
                        <TableCell className="text-xs">{r.entityType}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className={
                            r.status === "Clear" ? "bg-green-50 text-green-700 border-green-200" :
                            r.status === "Matched" ? "bg-red-50 text-red-700 border-red-200" :
                            r.status === "Review" ? "bg-amber-50 text-amber-700 border-amber-200" :
                            "bg-gray-50 text-gray-700 border-gray-200"
                          }>
                            {r.status === "Review" ? "Review Required" : r.status === "Matched" ? "High Risk Match" : r.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {r.highestScore > 0 ? (
                            <span className={`text-sm font-bold ${getScoreColor(r.highestScore).split(' ')[0]}`}>{r.highestScore}%</span>
                          ) : <span className="text-muted-foreground text-xs">—</span>}
                        </TableCell>
                        <TableCell className="text-xs font-medium text-muted-foreground">{r.watchlistHit}</TableCell>
                        <TableCell>
                          {r.matchType && r.highestScore > 0 ? <Badge variant="secondary" className="text-[10px]">{r.matchType}</Badge> : <span className="text-muted-foreground text-xs">—</span>}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-1">
                            <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground" title="View Details"><Eye className="w-4 h-4"/></Button>
                            <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground" title="Flag for Review"><Flag className="w-4 h-4"/></Button>
                            <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground" title="Download Record"><Download className="w-4 h-4"/></Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </DataTableWrapper>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
