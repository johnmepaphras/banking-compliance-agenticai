import React, { useState } from "react";
import { Download, Eye, FileText, CheckCircle2, AlertTriangle, ShieldAlert, X, FileUp, Flag, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { REVIEW_QUEUE, ReportQueueItem, getScoreColor, getScoreProgressColor } from "./screening-data";
import { toast } from "sonner";

const STATUS_STYLE: Record<string, string> = {
  "Pending Review": "bg-gray-100 text-gray-700 border-gray-200 dark:bg-gray-900/40 dark:text-gray-400",
  "Under Review":   "bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-900/40 dark:text-amber-400",
  "Escalated":      "bg-purple-100 text-purple-700 border-purple-200 dark:bg-purple-900/40 dark:text-purple-400",
  "Cleared":        "bg-green-100 text-green-700 border-green-200 dark:bg-green-900/40 dark:text-green-400",
  "Alert Raised":   "bg-red-100 text-red-700 border-red-200 dark:bg-red-900/40 dark:text-red-400",
};

export function ScreeningReportsTab() {
  const [selectedReport, setSelectedReport] = useState<ReportQueueItem | null>(null);
  const [analystNotes, setAnalystNotes] = useState("");
  const [rationale, setRationale] = useState("");

  const handleDisposition = (action: 'clear' | 'escalate' | 'alert' | 'edd') => {
    if (!rationale) {
      toast.error("Please select a disposition rationale.");
      return;
    }
    if (!analystNotes.trim()) {
      toast.error("Analyst notes are mandatory before disposition.");
      return;
    }

    if (action === 'alert') {
      toast.success(`Formal Screening Alert raised for ${selectedReport?.customerName}. AML case created.`);
    } else if (action === 'clear') {
      toast.success(`${selectedReport?.customerName} marked as False Positive / Cleared.`);
    } else {
      toast.success(`Action applied. Audit logged under ${selectedReport?.reportId}.`);
    }
    
    setSelectedReport(null);
    setAnalystNotes("");
    setRationale("");
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="md:col-span-3 bg-muted/30 border-dashed border-2 flex items-center justify-center p-6 text-center">
          <div className="space-y-2">
            <h3 className="text-lg font-bold">Reporting & Compliance Export</h3>
            <p className="text-sm text-muted-foreground">Download the full Screening Register for RBI / FIU-IND audits.</p>
            <div className="pt-2 flex justify-center gap-3">
              <Button variant="outline"><FileText className="w-4 h-4 mr-2"/> Export Register (PDF)</Button>
              <Button variant="outline"><Download className="w-4 h-4 mr-2"/> Export Register (CSV)</Button>
            </div>
          </div>
        </Card>
        <Card className="bg-primary text-primary-foreground border-none">
          <CardContent className="p-6">
            <p className="text-[10px] uppercase font-bold text-primary-foreground/80 tracking-wider mb-2">Screening Activity Summary</p>
            <div className="space-y-3 mt-4 text-sm font-medium">
              <div className="flex justify-between border-b border-primary-foreground/20 pb-1">
                <span className="opacity-80">Total Screened (MTD)</span>
                <span>142,890</span>
              </div>
              <div className="flex justify-between border-b border-primary-foreground/20 pb-1">
                <span className="opacity-80">False Positive Rate</span>
                <span>99.98%</span>
              </div>
              <div className="flex justify-between border-b border-primary-foreground/20 pb-1">
                <span className="opacity-80">Alerts Raised</span>
                <span className="text-red-300 font-bold">3</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-80">EDD Initiated</span>
                <span>12</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <div className="p-5 border-b border-border flex justify-between items-center bg-muted/20">
          <div>
            <h3 className="text-lg font-bold">Review Queue</h3>
            <p className="text-sm text-muted-foreground">Matches flagged from Single, Bulk, and Ongoing screening requiring analyst disposition.</p>
          </div>
        </div>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="text-xs font-semibold">Report ID</TableHead>
                <TableHead className="text-xs font-semibold">Customer</TableHead>
                <TableHead className="text-xs font-semibold">Screened Date</TableHead>
                <TableHead className="text-xs font-semibold">Watchlist Hit</TableHead>
                <TableHead className="text-xs font-semibold">Score</TableHead>
                <TableHead className="text-xs font-semibold">Assigned To</TableHead>
                <TableHead className="text-xs font-semibold">Status</TableHead>
                <TableHead className="text-xs font-semibold text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {REVIEW_QUEUE.map((item) => (
                <TableRow key={item.reportId} className="hover:bg-muted/30 cursor-pointer" onClick={() => setSelectedReport(item)}>
                  <TableCell className="font-mono text-xs font-bold text-primary">{item.reportId}</TableCell>
                  <TableCell>
                    <p className="text-xs font-semibold text-foreground">{item.customerName}</p>
                    <p className="text-[10px] text-muted-foreground font-mono">{item.customerId}</p>
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">{item.screenedDate}</TableCell>
                  <TableCell className="text-xs font-medium text-foreground">{item.watchlistHit}</TableCell>
                  <TableCell>
                     <span className={`text-xs font-black ${getScoreColor(item.matchScore).split(' ')[0]}`}>{item.matchScore}%</span>
                  </TableCell>
                  <TableCell className="text-xs">{item.assignedTo}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`text-[10px] ${STATUS_STYLE[item.status]}`}>
                      {item.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground" onClick={(e) => { e.stopPropagation(); setSelectedReport(item); }}>
                      <Eye className="w-4 h-4"/>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Disposition Drawer */}
      <Sheet open={!!selectedReport} onOpenChange={(open) => !open && setSelectedReport(null)}>
        <SheetContent className="w-full sm:max-w-xl md:max-w-2xl overflow-y-auto p-0 flex flex-col">
          <SheetHeader className="p-6 border-b border-border bg-muted/20 shrink-0">
            <div className="flex justify-between items-start">
              <div>
                <SheetTitle className="text-xl flex items-center gap-2">
                  Disposition Panel
                  <Badge variant="outline" className="font-mono text-xs ml-2">{selectedReport?.reportId}</Badge>
                </SheetTitle>
                <p className="text-sm text-muted-foreground mt-1">Formal review and disposition of screening match.</p>
              </div>
            </div>
          </SheetHeader>

          {selectedReport && (
            <div className="p-6 space-y-6 flex-1">
              {/* Profile Context */}
              <div className="grid grid-cols-2 gap-4 p-4 rounded-xl border border-border bg-card">
                <div>
                  <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider mb-1">Customer Profile</p>
                  <p className="text-base font-bold">{selectedReport.customerName}</p>
                  <p className="text-xs text-muted-foreground font-mono">{selectedReport.customerId}</p>
                </div>
                <div className="text-right">
                   <div className="inline-flex flex-col items-center justify-center relative w-16 h-16">
                      <svg className="w-16 h-16 transform -rotate-90">
                        <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="6" fill="transparent" className="text-muted" />
                        <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="6" fill="transparent" strokeDasharray="175.9" strokeDashoffset={175.9 - (175.9 * selectedReport.matchScore) / 100} className={getScoreProgressColor(selectedReport.matchScore)} />
                      </svg>
                      <span className="absolute text-sm font-bold">{selectedReport.matchScore}%</span>
                    </div>
                </div>
              </div>

              {/* Match Details (Simulated from Hit) */}
              <div className="space-y-3">
                <h4 className="text-sm font-bold flex items-center gap-2 border-b pb-2"><ShieldAlert className="w-4 h-4 text-primary"/> Watchlist Hit Details</h4>
                <div className="grid grid-cols-2 gap-y-4 text-sm">
                  <div><span className="text-muted-foreground text-xs block mb-0.5">Watchlist</span> <span className="font-semibold">{selectedReport.watchlistHit}</span></div>
                  <div><span className="text-muted-foreground text-xs block mb-0.5">Listed Reason</span> <span className="font-medium text-red-600 dark:text-red-400">Designated Terrorist / Financing</span></div>
                  <div className="col-span-2"><span className="text-muted-foreground text-xs block mb-0.5">Entry Details</span> <span className="text-xs">Linked to domestic terror funding cells. AKAs: Rajesh K. Sharma, R.K. Sharma. DOB: 14 Aug 1975. Nationality: Indian.</span></div>
                </div>
              </div>

              {/* Analyst Input */}
              <div className="space-y-4 pt-4 border-t border-border">
                 <h4 className="text-sm font-bold">Analyst Disposition</h4>
                 
                 <div className="space-y-2">
                    <label className="text-xs font-semibold">Disposition Rationale <span className="text-destructive">*</span></label>
                    <Select value={rationale} onValueChange={setRationale}>
                        <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select formal rationale..." />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="true_match">True Match — Raising Alert</SelectItem>
                            <SelectItem value="fp_similarity">False Positive — Name Similarity Only</SelectItem>
                            <SelectItem value="fp_different">False Positive — Different Individual Verified</SelectItem>
                            <SelectItem value="req_edd">Requires Enhanced Due Diligence (EDD)</SelectItem>
                            <SelectItem value="escalate">Referred to Senior Analyst</SelectItem>
                        </SelectContent>
                    </Select>
                 </div>

                 <div className="space-y-2">
                    <label className="text-xs font-semibold">Analyst Notes <span className="text-destructive">*</span></label>
                    <Textarea 
                      placeholder="Document your investigation steps, evidence reviewed, and justification for the disposition. This will be permanently attached to the audit log." 
                      rows={5}
                      value={analystNotes}
                      onChange={(e) => setAnalystNotes(e.target.value)}
                      className="resize-none text-xs"
                    />
                 </div>

                 <div className="pt-2">
                    <Button variant="outline" className="w-full border-dashed"><FileUp className="w-4 h-4 mr-2"/> Attach Evidence (Optional)</Button>
                 </div>
              </div>
            </div>
          )}

          <div className="p-6 border-t border-border bg-muted/20 shrink-0 grid grid-cols-2 gap-3">
             <Button variant="outline" className="w-full border-green-200 text-green-700 hover:bg-green-50" onClick={() => handleDisposition('clear')}>
               <CheckCircle2 className="w-4 h-4 mr-2"/> Clear (False Positive)
             </Button>
             <Button variant="outline" className="w-full border-amber-200 text-amber-700 hover:bg-amber-50" onClick={() => handleDisposition('escalate')}>
               <AlertTriangle className="w-4 h-4 mr-2"/> Escalate to Senior
             </Button>
             <Button className="w-full bg-red-600 hover:bg-red-700 text-white" onClick={() => handleDisposition('alert')}>
               <Flag className="w-4 h-4 mr-2"/> Raise Formal Alert
             </Button>
             <Button className="w-full bg-[#1A1A6E] hover:bg-[#1A1A6E]/90 text-white" onClick={() => handleDisposition('edd')}>
               <Shield className="w-4 h-4 mr-2"/> Initiate EDD Workflow
             </Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
