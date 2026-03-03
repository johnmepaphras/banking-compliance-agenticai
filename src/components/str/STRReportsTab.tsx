import React, { useState, useEffect, useRef } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  FileText, Plus, Search, Eye, ChevronDown, ChevronUp, X,
  CheckCircle2, Clock, AlertTriangle, Send, Activity,
  Zap, Shield, Globe, Users, Database, 
  Cpu, Loader2, ArrowRight,
  ExternalLink,
} from "lucide-react";
import { STR_REPORTS, STR_CUSTOMERS, STRReport, STRStatus } from "./str-data";
import { DataTableWrapper } from "@/components/ui/data-table-wrapper";

interface LiveSTRReport {
  transaction_id: string;
  customer_name: string;
  customer_cif: string;
  alert_type: string;
  amount: number;
  currency: string;
  risk_score: number;
  risk_level: string;
  status: string;
  last_updated: string;
  investigation_summary: string;
  str_report: string;
  alert_id: string;
  assigned_to: { name: string; initials: string };
}

function AgentSwarmLoader({ activeStep }: { activeStep: number }) {
  const agents = [
    { id: "kyc", name: "KYC Agent", icon: Users },
    { id: "txn", name: "TXN Agent", icon: Database },
    { id: "san", name: "Sanctions", icon: Shield },
    { id: "net", name: "Network", icon: Globe },
    { id: "risk", name: "Risk Fusion", icon: Zap },
    { id: "beh", name: "Behavioral", icon: Search },
    { id: "gen", name: "STR Generator", icon: Cpu },
  ];

  return (
    <div className="flex flex-wrap items-center justify-center gap-3 p-4 bg-muted/20 rounded-xl border border-dashed border-border mb-6">
      {agents.map((agent, i) => {
        const isActive = activeStep >= i;
        const isCurrent = activeStep === i;
        const Icon = agent.icon;
        
        return (
          <div key={agent.id} className="relative group">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-500 border-2 ${
              isCurrent 
                ? "border-primary bg-primary/10 shadow-[0_0_15px_rgba(var(--primary),0.3)] animate-pulse" 
                : isActive 
                  ? "border-[hsl(var(--risk-clear))] bg-[hsl(var(--risk-clear-bg))] shadow-sm"
                  : "border-border bg-card text-muted-foreground opacity-50"
            }`}>
              <Icon className={`w-6 h-6 ${isActive ? "text-primary" : "text-muted-foreground"}`} />
              {isCurrent && (
                <div className="absolute -top-1 -right-1">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
                  </span>
                </div>
              )}
            </div>
            <p className={`text-[10px] mt-1.5 font-bold text-center transition-opacity duration-300 ${isActive ? "opacity-100" : "opacity-40"}`}>
              {agent.name}
            </p>
          </div>
        );
      })}
    </div>
  );
}

function LiveReportCard({ report }: { report: LiveSTRReport }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <Card className="overflow-hidden border-border bg-card hover:border-primary/30 transition-all group animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className={`h-1 w-full ${
        report.risk_level === "High" || report.risk_level === "Critical" ? "bg-destructive" : report.risk_level === "Med" ? "bg-[hsl(var(--risk-medium))]" : "bg-[hsl(var(--risk-clear))]"
      }`} />
      <CardHeader className="p-4 flex flex-row items-center justify-between space-y-0 pb-2">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-[10px] uppercase font-black tracking-widest border-primary/20 bg-primary/5 text-primary">
              {report.alert_id}
            </Badge>
            <Badge className={`${
              report.risk_level === "High" || report.risk_level === "Critical" ? "bg-destructive/10 text-destructive border-destructive/20" : 
              report.risk_level === "Med" ? "bg-[hsl(var(--risk-medium-bg))] text-[hsl(var(--risk-medium))] border-[hsl(var(--risk-medium)/0.2)]" : 
              "bg-[hsl(var(--risk-clear-bg))] text-[hsl(var(--risk-clear))] border-[hsl(var(--risk-clear)/0.2)]"
            } text-[10px] uppercase font-black px-1.5 py-0`}>
              {report.risk_level} Risk ({report.risk_score})
            </Badge>
          </div>
          <CardTitle className="text-sm font-black flex items-center gap-2">
            {report.customer_name}
            <span className="text-[10px] font-medium text-muted-foreground px-1.5 py-0.5 rounded bg-muted">
              {report.customer_cif}
            </span>
          </CardTitle>
        </div>
        <div className="flex flex-col items-end gap-1">
          <p className="text-sm font-black text-foreground">
            {report.currency} {report.amount.toLocaleString()}
          </p>
          <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-tighter">
            {report.alert_type}
          </p>
        </div>
      </CardHeader>
      <CardContent className="p-4 pt-0 space-y-3">
        <div className="p-3 rounded-lg bg-muted/40 border border-border/50 text-xs text-muted-foreground leading-relaxed italic line-clamp-2">
          "{report.investigation_summary}"
        </div>
        
        {isExpanded && (
          <div className="p-3 rounded-lg bg-black/5 dark:bg-black/40 border border-border font-mono text-[10px] whitespace-pre-wrap animate-in zoom-in-95 duration-300 max-h-48 overflow-y-auto">
            {report.str_report}
          </div>
        )}

        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full gradient-primary flex items-center justify-center text-[10px] font-bold text-white shadow-sm">
              {report.assigned_to.initials}
            </div>
            <div className="flex flex-col">
              <p className="text-[10px] font-medium text-muted-foreground leading-none">
                Assigned to
              </p>
              <p className="text-[10px] text-foreground font-bold">{report.assigned_to.name}</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setIsExpanded(!isExpanded)}
              className="h-7 text-[10px] font-bold uppercase tracking-tight gap-1 hover:text-primary transition-colors"
            >
              {isExpanded ? <ChevronUp className="w-3 h-3" /> : <Eye className="w-3 h-3" />} 
              {isExpanded ? "Hide" : "Review"}
            </Button>
            <Button size="sm" className="h-7 text-[10px] font-bold uppercase tracking-tight gap-1 gradient-primary text-white border-0 shadow-sm">
              <Send className="w-3 h-3" /> File STR
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}


const statusStyle: Record<STRStatus, string> = {
  Draft: "bg-muted text-muted-foreground border-border",
  "Under Review": "bg-[hsl(var(--risk-medium-bg))] text-[hsl(var(--risk-medium))] border-[hsl(var(--risk-medium)/0.3)]",
  Approved: "bg-[hsl(var(--risk-low-bg))] text-[hsl(var(--status-info))] border-[hsl(var(--status-info)/0.3)]",
  Filed: "bg-[hsl(var(--risk-clear-bg))] text-[hsl(var(--risk-clear))] border-[hsl(var(--risk-clear)/0.3)]",
};

const GROUNDS = [
  "Structuring / Smurfing", "Round-Tripping", "Layering", "PEP Link",
  "Sanctions Match", "Geographic Anomaly", "Third-Party Funding",
  "Unusual Cash Transactions", "Velocity Breach", "Dormant Reactivation",
];

interface STRFormState {
  customerId: string;
  grounds: string[];
  narrative: string;
  transactions: { date: string; amount: string; type: string; description: string }[];
  step: number;
}

function CreateSTRForm({ onClose }: { onClose: () => void }) {
  const [form, setForm] = useState<STRFormState>({
    customerId: "",
    grounds: [],
    narrative: "",
    transactions: [{ date: "", amount: "", type: "", description: "" }],
    step: 1,
  });
  const [saved, setSaved] = useState(false);

  const selectedCustomer = STR_CUSTOMERS.find(c => c.id === form.customerId);

  const toggleGround = (g: string) =>
    setForm(f => ({
      ...f,
      grounds: f.grounds.includes(g) ? f.grounds.filter(x => x !== g) : [...f.grounds, g],
    }));

  const addTxRow = () =>
    setForm(f => ({
      ...f,
      transactions: [...f.transactions, { date: "", amount: "", type: "", description: "" }],
    }));

  const STEPS = ["Customer", "Transactions", "Grounds & Narrative", "Review & Submit"];

  return (
    <div className="fixed inset-0 z-50 bg-background overflow-y-auto">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-card border-b border-border px-6 py-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
            <FileText className="w-4 h-4 text-white" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-foreground">Create New STR</h2>
            <p className="text-xs text-muted-foreground">Suspicious Transaction Report — FIU-IND Format</p>
          </div>
        </div>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="w-4 h-4" />
        </Button>
      </div>

      {/* Step Indicator */}
      <div className="px-6 py-4 border-b border-border bg-muted/30">
        <div className="flex items-center gap-2 max-w-3xl">
          {STEPS.map((s, i) => (
            <React.Fragment key={s}>
              <button
                onClick={() => setForm(f => ({ ...f, step: i + 1 }))}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  form.step === i + 1
                    ? "gradient-primary text-white"
                    : form.step > i + 1
                    ? "bg-[hsl(var(--risk-clear-bg))] text-[hsl(var(--risk-clear))]"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                <span className="w-4 h-4 rounded-full border border-current flex items-center justify-center text-[10px] font-bold">
                  {form.step > i + 1 ? "✓" : i + 1}
                </span>
                {s}
              </button>
              {i < STEPS.length - 1 && <div className="flex-1 h-px bg-border" />}
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="p-6 max-w-4xl space-y-6">
        {/* Step 1 — Customer */}
        {form.step === 1 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Customer Selection</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <select
                value={form.customerId}
                onChange={e => setForm(f => ({ ...f, customerId: e.target.value }))}
                className="input-base"
              >
                <option value="">— Select Customer ID / Name —</option>
                {STR_CUSTOMERS.map(c => (
                  <option key={c.id} value={c.id}>{c.id} — {c.name}</option>
                ))}
              </select>
              {selectedCustomer && (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 p-4 rounded-lg bg-muted/40 border border-border animate-fade-in">
                  {[
                    ["Customer Name", selectedCustomer.name],
                    ["Customer ID", selectedCustomer.id],
                    ["Account Type", selectedCustomer.accountType],
                    ["Branch", selectedCustomer.branch],
                    ["Segment", selectedCustomer.segment],
                    ["Onboarding Date", selectedCustomer.onboardingDate],
                    ["Risk Rating", selectedCustomer.riskRating],
                  ].map(([label, val]) => (
                    <div key={label}>
                      <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">{label}</p>
                      <p className={`text-xs font-semibold mt-0.5 ${label === "Risk Rating" && val === "High" ? "text-[hsl(var(--risk-high))]" : label === "Risk Rating" && val === "Critical" ? "text-destructive" : "text-foreground"}`}>{val}</p>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Step 2 — Transactions */}
        {form.step === 2 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Suspicious Transaction Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {form.transactions.map((tx, i) => (
                <div key={i} className="grid grid-cols-4 gap-2 p-3 bg-muted/30 rounded-lg border border-border">
                  <div>
                    <label className="text-[10px] uppercase tracking-wider text-muted-foreground">Date</label>
                    <Input type="date" className="h-8 text-xs mt-1" value={tx.date}
                      onChange={e => setForm(f => ({ ...f, transactions: f.transactions.map((t, j) => j === i ? { ...t, date: e.target.value } : t) }))} />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase tracking-wider text-muted-foreground">Amount (₹)</label>
                    <Input placeholder="e.g. 4,90,000" className="h-8 text-xs mt-1" value={tx.amount}
                      onChange={e => setForm(f => ({ ...f, transactions: f.transactions.map((t, j) => j === i ? { ...t, amount: e.target.value } : t) }))} />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase tracking-wider text-muted-foreground">Type</label>
                    <select className="input-base h-8 text-xs mt-1" value={tx.type}
                      onChange={e => setForm(f => ({ ...f, transactions: f.transactions.map((t, j) => j === i ? { ...t, type: e.target.value } : t) }))}>
                      <option value="">Select</option>
                      <option>Cash Deposit</option>
                      <option>Cash Withdrawal</option>
                      <option>NEFT Transfer</option>
                      <option>RTGS Transfer</option>
                      <option>IMPS</option>
                      <option>SWIFT Outward</option>
                      <option>Cheque Deposit</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] uppercase tracking-wider text-muted-foreground">Description</label>
                    <Input placeholder="Counterparty / notes" className="h-8 text-xs mt-1" value={tx.description}
                      onChange={e => setForm(f => ({ ...f, transactions: f.transactions.map((t, j) => j === i ? { ...t, description: e.target.value } : t) }))} />
                  </div>
                </div>
              ))}
              <Button variant="outline" size="sm" onClick={addTxRow} className="text-xs">
                <Plus className="w-3 h-3 mr-1" /> Add Transaction Row
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Step 3 — Grounds & Narrative */}
        {form.step === 3 && (
          <div className="space-y-4">
            <Card>
              <CardHeader><CardTitle className="text-sm">Grounds of Suspicion</CardTitle></CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2">
                  {GROUNDS.map(g => (
                    <label key={g} className={`flex items-center gap-2 p-2.5 rounded-lg border cursor-pointer text-xs transition-colors ${form.grounds.includes(g) ? "border-primary bg-primary/5 text-primary" : "border-border bg-muted/20 text-foreground"}`}>
                      <input type="checkbox" checked={form.grounds.includes(g)} onChange={() => toggleGround(g)} className="accent-primary" />
                      {g}
                    </label>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle className="text-sm">Investigation Narrative</CardTitle></CardHeader>
              <CardContent>
                <textarea
                  rows={8}
                  placeholder="Describe the grounds of suspicion in detail. Include relevant transaction patterns, customer behaviour, and links to typologies. This narrative will be included in the FIU-IND STR submission."
                  value={form.narrative}
                  onChange={e => setForm(f => ({ ...f, narrative: e.target.value }))}
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
                />
                <p className="text-[10px] text-muted-foreground mt-1">{form.narrative.length} characters</p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Step 4 — Review & Submit */}
        {form.step === 4 && (
          <div className="space-y-4">
            <Card>
              <CardHeader><CardTitle className="text-sm">Review & Confirm</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 rounded-lg bg-muted/40 border border-border text-xs space-y-1">
                  <p><span className="text-muted-foreground">Customer:</span> <span className="font-medium">{selectedCustomer?.name || "—"}</span></p>
                  <p><span className="text-muted-foreground">Grounds:</span> <span className="font-medium">{form.grounds.join(", ") || "—"}</span></p>
                  <p><span className="text-muted-foreground">Transactions:</span> <span className="font-medium">{form.transactions.length} row(s)</span></p>
                  <p><span className="text-muted-foreground">Narrative:</span> <span className="font-medium">{form.narrative.length} chars</span></p>
                </div>
                {saved && (
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-[hsl(var(--risk-clear-bg))] border border-[hsl(var(--risk-clear)/0.3)] text-[hsl(var(--risk-clear))] text-xs animate-fade-in">
                    <CheckCircle2 className="w-4 h-4" />
                    Draft saved! STR ID will be assigned on submission.
                  </div>
                )}
              </CardContent>
            </Card>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" onClick={() => setSaved(true)} className="text-xs">
                <Clock className="w-3 h-3 mr-1" /> Save Draft
              </Button>
              <Button variant="outline" size="sm" className="text-xs border-[hsl(var(--risk-medium)/0.4)] text-[hsl(var(--risk-medium))] hover:bg-[hsl(var(--risk-medium-bg))]">
                <AlertTriangle className="w-3 h-3 mr-1" /> Submit for Review
              </Button>
              <Button size="sm" className="text-xs gradient-primary text-white border-0">
                <Send className="w-3 h-3 mr-1" /> File to FIU-IND
                <span className="ml-1 text-[10px] opacity-70">(Principal Officer)</span>
              </Button>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between pt-2 border-t border-border">
          <Button variant="outline" size="sm" onClick={() => form.step > 1 ? setForm(f => ({ ...f, step: f.step - 1 })) : onClose()} className="text-xs">
            {form.step === 1 ? "Cancel" : "← Back"}
          </Button>
          {form.step < 4 && (
            <Button size="sm" onClick={() => setForm(f => ({ ...f, step: f.step + 1 }))} className="text-xs gradient-primary text-white border-0">
              Next →
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

export function STRReportsTab() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [showForm, setShowForm] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  
  // Streaming states
  const [isStreaming, setIsStreaming] = useState(false);
  const [liveReports, setLiveReports] = useState<LiveSTRReport[]>([]);
  const [activeStep, setActiveStep] = useState(-1);
  const scrollRef = useRef<HTMLDivElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const stopStreaming = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    setIsStreaming(false);
    setActiveStep(-1);
  };

  const startStreaming = async () => {
    if (isStreaming) {
      stopStreaming();
      return;
    }
    
    setIsStreaming(true);
    // setLiveReports([]); // Keep existing reports when resuming/restarting? 
    // User probably wants to keep them, but if they want to clear they have the clear button.
    setActiveStep(0);
    
    abortControllerRef.current = new AbortController();
    
    try {
      const response = await fetch("https://str-api.nomospro.in/api/stream", {
        signal: abortControllerRef.current.signal
      });
      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) return;

      let buffer = "";
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        
        // Handle chunks
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
          if (line.startsWith("data: ")) {
            try {
              const data = JSON.parse(line.replace("data: ", ""));
              
              // Simulate agent processing steps before adding report
              for (let step = 0; step < 7; step++) {
                if (abortControllerRef.current?.signal.aborted) return;
                setActiveStep(step);
                await new Promise(resolve => setTimeout(resolve, 300));
              }
              
              if (abortControllerRef.current?.signal.aborted) return;
              setLiveReports(prev => [data, ...prev]);
              setActiveStep(-1);
            } catch (e) {
              if (abortControllerRef.current?.signal.aborted) return;
              console.error("Error parsing stream chunk", e);
            }
          }
        }
      }
    } catch (error: any) {
      if (error.name === "AbortError") {
        console.log("Stream monitoring stopped by user");
        return;
      }
      console.error("Streaming error", error);
    } finally {
      setIsStreaming(false);
      setActiveStep(-1);
      abortControllerRef.current = null;
    }
  };

  const filtered = STR_REPORTS.filter(r => {
    const q = search.toLowerCase();
    return (
      (statusFilter === "All" || r.status === statusFilter) &&
      (r.id.toLowerCase().includes(q) || r.customerName.toLowerCase().includes(q) || r.triggeredFrom.toLowerCase().includes(q))
    );
  });

  const paginated = React.useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, currentPage, pageSize]);

  if (showForm) return <CreateSTRForm onClose={() => setShowForm(false)} />;

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-2 justify-between">
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-2 w-3.5 h-3.5 text-muted-foreground" />
            <Input
              placeholder="Search STR ID, customer, alert..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-8 h-8 text-xs w-64"
            />
          </div>
          {(["All", "Draft", "Under Review", "Approved", "Filed"] as const).map(s => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors border ${
                statusFilter === s ? "gradient-primary text-white border-transparent" : "bg-background text-muted-foreground border-border hover:bg-muted"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Button 
            size="sm" 
            variant={isStreaming ? "destructive" : "outline"}
            onClick={startStreaming} 
            className={`text-xs gap-1.5 font-bold ${!isStreaming ? "border-primary/30 hover:bg-primary/5 hover:text-primary" : "animate-pulse"}`}
          >
            {isStreaming ? (
              <X className="w-3.5 h-3.5" />
            ) : (
              <Activity className="w-3.5 h-3.5 text-primary" />
            )}
            {isStreaming ? "Stop Monitoring" : "Live Stream Monitoring"}
          </Button>
          <Button size="sm" onClick={() => setShowForm(true)} className="text-xs gradient-primary text-white border-0">
            <Plus className="w-3.5 h-3.5 mr-1" /> Create New STR
          </Button>
        </div>
      </div>

      {/* Live Stream Section */}
      {(isStreaming || liveReports.length > 0) && (
        <div className="space-y-4 animate-in fade-in slide-in-from-top-4 duration-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_rgba(var(--primary),0.5)]" />
              <h3 className="text-sm font-black uppercase tracking-tight text-foreground">Live Monitoring Stream</h3>
              <Badge variant="secondary" className="text-[10px] font-bold">
                {liveReports.length} Reports Detected
              </Badge>
            </div>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setLiveReports([])} 
              className="text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-destructive"
              disabled={isStreaming}
            >
              Clear Stream
            </Button>
          </div>
          
          {activeStep !== -1 && (
            <AgentSwarmLoader activeStep={activeStep} />
          )}
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {liveReports.map((report, idx) => (
              <LiveReportCard key={`${report.alert_id}-${idx}`} report={report} />
            ))}
          </div>
          
          <div className="flex items-center gap-4 py-2">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-border to-transparent" />
            <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/50 italic">
              End of Live Stream
            </span>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-border to-transparent" />
          </div>
        </div>
      )}

      {/* Historical Table */}
      <div className="flex items-center gap-2 mb-2">
        <FileText className="w-4 h-4 text-muted-foreground" />
        <h3 className="text-sm font-black uppercase tracking-tight text-muted-foreground">STR Repository / Filing History</h3>
      </div>


      {/* Table */}
      <Card>
        <CardContent className="p-0">
          <DataTableWrapper
            isEmpty={filtered.length === 0}
            totalItems={filtered.length}
            currentPage={currentPage}
            pageSize={pageSize}
            totalPages={Math.ceil(filtered.length / pageSize)}
            onPageChange={setCurrentPage}
            onPageSizeChange={setPageSize}
            showExport={true}
            showPrint={true}
            emptyTitle="No STR reports found"
            emptyDescription="Try adjusting your filters or search terms."
            onExportCsv={() => alert("Exporting STR Reports CSV")}
            onExportPdf={() => alert("Exporting STR Reports PDF")}
          >
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="text-xs font-semibold">STR ID</TableHead>
                <TableHead className="text-xs font-semibold">Customer</TableHead>
                <TableHead className="text-xs font-semibold">Alert ID</TableHead>
                <TableHead className="text-xs font-semibold">Alert Type</TableHead>
                <TableHead className="text-xs font-semibold">Amount</TableHead>
                <TableHead className="text-xs font-semibold">Prepared By</TableHead>
                <TableHead className="text-xs font-semibold">Reviewed By</TableHead>
                <TableHead className="text-xs font-semibold">Status</TableHead>
                <TableHead className="text-xs font-semibold">Filed</TableHead>
                <TableHead className="text-xs font-semibold">FIU Ref No.</TableHead>
                <TableHead className="text-xs font-semibold">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginated.map(r => (
                <TableRow key={r.id} className="hover:bg-muted/30 transition-colors">
                  <TableCell className="text-xs font-mono font-semibold text-primary">{r.id}</TableCell>
                  <TableCell>
                    <p className="text-xs font-medium text-foreground">{r.customerName}</p>
                    <p className="text-[10px] text-muted-foreground">{r.customerId}</p>
                  </TableCell>
                  <TableCell className="text-xs font-mono text-muted-foreground">{r.triggeredFrom}</TableCell>
                  <TableCell className="text-xs text-foreground max-w-[140px]">{r.alertType}</TableCell>
                  <TableCell className="text-xs font-semibold text-foreground">{r.amount}</TableCell>
                  <TableCell className="text-xs text-foreground">{r.preparedBy}</TableCell>
                  <TableCell className="text-xs text-muted-foreground">{r.reviewedBy}</TableCell>
                  <TableCell>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border ${statusStyle[r.status]}`}>
                      {r.status}
                    </span>
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">{r.filingDate}</TableCell>
                  <TableCell className="text-xs font-mono text-muted-foreground">{r.fiuRefNo}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon" className="h-7 w-7">
                      <Eye className="w-3.5 h-3.5 text-muted-foreground" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          </DataTableWrapper>
        </CardContent>
      </Card>
    </div>
  );
}
