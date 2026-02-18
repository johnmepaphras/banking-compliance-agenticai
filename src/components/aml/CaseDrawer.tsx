/* ─────────────────────────────────────────────
   AML Case Detail Drawer
   src/components/aml/CaseDrawer.tsx
───────────────────────────────────────────── */
import { useState } from "react";
import {
  X, User, Hash, Calendar, AlertTriangle, Clock, FileText,
  ChevronRight, Plus, Shield, Search, BarChart2, History,
  ArrowUpRight, CheckCircle2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { AMLAlert } from "./aml-data";

/* ─── helpers ─── */
const STATUS_PILL: Record<string, string> = {
  Open:           "bg-risk-high-bg text-risk-high border-risk-high/25",
  "Under Review": "bg-risk-medium-bg text-risk-medium border-risk-medium/25",
  Escalated:      "bg-accent-muted text-accent border-accent/25",
  Closed:         "bg-risk-clear-bg text-risk-clear border-risk-clear/25",
};

function riskColor(s: number) {
  if (s >= 75) return "text-risk-high";
  if (s >= 40) return "text-risk-medium";
  return "text-risk-clear";
}
function riskBorder(s: number) {
  if (s >= 75) return "border-risk-high/30 bg-risk-high-bg";
  if (s >= 40) return "border-risk-medium/30 bg-risk-medium-bg";
  return "border-risk-clear/30 bg-risk-clear-bg";
}

/* ─── Section wrapper ─── */
function DrawerSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-2xs font-bold text-muted-foreground uppercase tracking-wider mb-2 px-1">{title}</p>
      {children}
    </div>
  );
}

/* ─── Detail row ─── */
function DRow({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex items-start justify-between gap-3 py-2.5 px-3 border-b border-border last:border-0">
      <span className="text-xs text-muted-foreground shrink-0 w-36">{label}</span>
      <span className={cn("text-xs font-semibold text-foreground text-right break-all", mono && "font-mono")}>{value}</span>
    </div>
  );
}

/* ─── Tabs ─── */
const TABS = [
  { id: "case",    label: "Case Details", icon: FileText },
  { id: "oneview", label: "One View",     icon: Shield },
];

/* ─────────────────────────────────────────────
   Main Drawer
───────────────────────────────────────────── */
export function CaseDrawer({ alert, onClose }: { alert: AMLAlert; onClose: () => void }) {
  const [tab, setTab] = useState<"case" | "oneview">("case");
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState<string[]>([]);

  const addNote = () => {
    if (!note.trim()) return;
    setNotes((p) => [`${new Date().toLocaleTimeString("en-IN")} — ${note.trim()}`, ...p]);
    setNote("");
  };

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm" onClick={onClose} />

      {/* Drawer */}
      <aside className="fixed top-0 right-0 h-full w-full max-w-[480px] z-50 bg-card border-l border-border shadow-modal flex flex-col animate-slide-in-right overflow-hidden">

        {/* ── Drawer Header ── */}
        <div className="flex items-start justify-between px-5 py-4 border-b border-border shrink-0 bg-card">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-mono text-sm font-black text-foreground">{alert.id}</span>
              <span className={cn("text-2xs font-bold px-2 py-0.5 rounded-full border", STATUS_PILL[alert.status])}>
                {alert.status}
              </span>
              <span className={cn("text-2xs font-black px-2 py-0.5 rounded-full border", riskBorder(alert.riskScore), riskColor(alert.riskScore))}>
                Risk {alert.riskScore}
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">{alert.alertType}</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors ml-2 shrink-0"
          >
            <X size={16} />
          </button>
        </div>

        {/* ── Tabs ── */}
        <div className="flex border-b border-border shrink-0 bg-card">
          {TABS.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id as "case" | "oneview")}
                className={cn(
                  "flex items-center gap-1.5 px-5 py-3 text-xs font-semibold border-b-2 transition-colors",
                  tab === t.id
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                )}
              >
                <Icon size={13} />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* ── Scrollable Body ── */}
        <div className="flex-1 overflow-y-auto scrollbar-thin">
          {tab === "case" ? (
            <CaseTab alert={alert} note={note} setNote={setNote} notes={notes} addNote={addNote} />
          ) : (
            <OneViewTab alert={alert} />
          )}
        </div>

        {/* ── Action Footer ── */}
        <div className="px-4 py-3.5 border-t border-border bg-card shrink-0">
          <div className="grid grid-cols-2 gap-2 mb-2">
            <button className="h-9 rounded-lg bg-primary text-primary-foreground text-xs font-bold hover:bg-primary-light transition-colors">
              Mark Under Review
            </button>
            <button className="h-9 rounded-lg border border-accent text-accent text-xs font-bold hover:bg-accent-muted transition-colors">
              Escalate to STR
            </button>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <button className="h-8 rounded-lg border border-border text-foreground text-xs font-semibold hover:bg-muted transition-colors">
              Raise STR
            </button>
            <button className="h-8 rounded-lg border border-border text-muted-foreground text-xs font-semibold hover:bg-muted transition-colors">
              Assign
            </button>
            <button className="h-8 rounded-lg border border-border text-risk-clear text-xs font-semibold hover:bg-risk-clear-bg transition-colors">
              Close — No Action
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}

/* ─────────────────────────────────────────────
   Case Details Tab
───────────────────────────────────────────── */
function CaseTab({
  alert, note, setNote, notes, addNote,
}: {
  alert: AMLAlert;
  note: string;
  setNote: (v: string) => void;
  notes: string[];
  addNote: () => void;
}) {
  return (
    <div className="p-5 space-y-6">

      {/* Risk Score Visual */}
      <div className="flex items-center gap-5 p-4 rounded-xl bg-muted/40 border border-border">
        <div className="relative w-20 h-20 shrink-0">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 40 40">
            <circle cx="20" cy="20" r="16" fill="none" stroke="hsl(var(--border))" strokeWidth="3" />
            <circle
              cx="20" cy="20" r="16" fill="none"
              stroke={alert.riskScore >= 75 ? "hsl(var(--risk-high))" : alert.riskScore >= 40 ? "hsl(var(--risk-medium))" : "hsl(var(--risk-clear))"}
              strokeWidth="3"
              strokeDasharray={`${(alert.riskScore / 100) * 100.5} 100.5`}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center flex-col">
            <span className={cn("text-lg font-black leading-none", riskColor(alert.riskScore))}>{alert.riskScore}</span>
            <span className="text-2xs text-muted-foreground font-medium">/100</span>
          </div>
        </div>
        <div className="flex-1">
          <p className={cn("text-base font-black leading-tight", riskColor(alert.riskScore))}>
            {alert.riskScore >= 75 ? "Critical Risk" : alert.riskScore >= 40 ? "High Risk" : "Low Risk"}
          </p>
          <p className="text-xs text-muted-foreground mt-1">{alert.rule}</p>
          <p className="text-2xs text-muted-foreground mt-2">
            Detection engine: <span className="font-semibold text-foreground">PMLA Typology Engine v3.1</span>
          </p>
        </div>
      </div>

      {/* Customer Profile */}
      <DrawerSection title="Customer Profile">
        <div className="bg-muted/30 rounded-lg border border-border overflow-hidden">
          <DRow label="Customer Name" value={alert.customer} />
          <DRow label="Customer ID" value={alert.customerId} mono />
          <DRow label="Account Number" value={alert.accountNo} mono />
          <DRow label="Account Type" value={alert.accountType} />
          <DRow label="Onboarding Date" value={alert.onboardingDate} />
          <DRow label="Current Risk Rating" value={alert.customerRisk} />
          <DRow label="Branch" value={alert.branch} />
        </div>
      </DrawerSection>

      {/* Transaction Details */}
      <DrawerSection title="Suspicious Transactions">
        <div className="rounded-lg border border-border overflow-hidden">
          <div className="bg-muted/50 grid grid-cols-4 text-2xs font-bold text-muted-foreground uppercase tracking-wider px-3 py-2">
            <span>Date</span>
            <span>Amount</span>
            <span>Type</span>
            <span>Counterparty</span>
          </div>
          <div className="divide-y divide-border">
            {alert.transactions.map((txn, i) => (
              <div key={i} className="grid grid-cols-4 px-3 py-2.5 text-xs hover:bg-muted/20">
                <span className="text-muted-foreground font-mono">{txn.date}</span>
                <span className="font-bold text-foreground">{txn.amount}</span>
                <span className="text-muted-foreground truncate">{txn.type}</span>
                <span className="text-muted-foreground truncate">{txn.counterparty}</span>
              </div>
            ))}
          </div>
        </div>
      </DrawerSection>

      {/* Investigation Timeline */}
      <DrawerSection title="Investigation Timeline">
        <div className="space-y-0">
          {alert.timeline.map((ev, i) => (
            <div key={i} className="flex gap-3">
              <div className="flex flex-col items-center pt-1">
                <div className={cn("w-6 h-6 rounded-full flex items-center justify-center shrink-0 border-2",
                  ev.done ? "bg-primary border-primary" : "bg-card border-border"
                )}>
                  {ev.done ? <CheckCircle2 size={12} className="text-white" /> : <Clock size={11} className="text-muted-foreground" />}
                </div>
                {i < alert.timeline.length - 1 && (
                  <div className={cn("w-px flex-1 my-1 min-h-[20px]", ev.done ? "bg-primary/30" : "bg-border")} />
                )}
              </div>
              <div className="pb-4 flex-1">
                <p className={cn("text-xs font-semibold leading-none", ev.done ? "text-foreground" : "text-muted-foreground")}>
                  {ev.event}
                </p>
                {ev.detail && <p className="text-2xs text-muted-foreground mt-1">{ev.detail}</p>}
                <p className="text-2xs text-muted-foreground mt-0.5 font-mono">{ev.time}</p>
              </div>
            </div>
          ))}
        </div>
      </DrawerSection>

      {/* Analyst Notes */}
      <DrawerSection title="Analyst Notes">
        <div className="space-y-2">
          {notes.map((n, i) => (
            <div key={i} className="p-3 bg-primary-muted rounded-lg border border-primary/15 text-xs text-foreground leading-relaxed">
              {n}
            </div>
          ))}
          <div className="flex gap-2">
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Add investigation note…"
              rows={2}
              className="flex-1 px-3 py-2 rounded-lg border border-border bg-background text-xs text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none scrollbar-thin"
            />
            <button
              onClick={addNote}
              disabled={!note.trim()}
              className="w-9 h-9 self-end rounded-lg bg-primary text-white flex items-center justify-center disabled:opacity-40 hover:bg-primary-light transition-colors"
            >
              <Plus size={15} />
            </button>
          </div>
        </div>
      </DrawerSection>
    </div>
  );
}

/* ─────────────────────────────────────────────
   One View Tab
───────────────────────────────────────────── */
function OneViewTab({ alert }: { alert: AMLAlert }) {
  return (
    <div className="p-5 space-y-6">
      {/* Linked Screening Alerts */}
      <DrawerSection title="Linked Screening Alerts">
        <div className="space-y-2">
          {alert.linkedScreening.length === 0 ? (
            <p className="text-xs text-muted-foreground text-center py-4">No linked screening matches</p>
          ) : alert.linkedScreening.map((ls, i) => (
            <div key={i} className="flex items-center gap-3 p-3 rounded-lg border border-border bg-muted/20 hover:bg-muted/40 transition-colors cursor-pointer">
              <Search size={14} className="text-muted-foreground shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-foreground">{ls.list}</p>
                <p className="text-2xs text-muted-foreground">{ls.matchType} · Score {ls.score}%</p>
              </div>
              <ChevronRight size={13} className="text-muted-foreground shrink-0" />
            </div>
          ))}
        </div>
      </DrawerSection>

      {/* Risk Rating */}
      <DrawerSection title="Risk Rating History">
        <div className="bg-muted/30 rounded-lg border border-border overflow-hidden">
          <DRow label="Initial Rating (KYC)" value={alert.ratingHistory.initial} />
          <DRow label="Last Periodic Review" value={alert.ratingHistory.lastReview} />
          <DRow label="Rating Change" value={alert.ratingHistory.change} />
          <DRow label="Next Review Due" value={alert.ratingHistory.nextDue} />
        </div>
      </DrawerSection>

      {/* Previous Case History */}
      <DrawerSection title="Previous Case History">
        {alert.previousCases.length === 0 ? (
          <p className="text-xs text-muted-foreground text-center py-4 bg-muted/20 rounded-lg border border-border">
            No prior cases for this customer
          </p>
        ) : (
          <div className="space-y-2">
            {alert.previousCases.map((pc, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-lg border border-border bg-muted/20">
                <History size={13} className="text-muted-foreground mt-0.5 shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-foreground font-mono">{pc.id}</p>
                    <span className={cn("text-2xs font-bold px-1.5 py-0.5 rounded border", STATUS_PILL[pc.outcome] ?? "bg-muted text-muted-foreground border-border")}>
                      {pc.outcome}
                    </span>
                  </div>
                  <p className="text-2xs text-muted-foreground mt-0.5">{pc.type} · {pc.date}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </DrawerSection>

      {/* Quick Links */}
      <DrawerSection title="Quick Actions">
        <div className="grid grid-cols-2 gap-2">
          {[
            { icon: BarChart2, label: "View Risk Profile" },
            { icon: Search, label: "Run Name Screening" },
            { icon: FileText, label: "Initiate STR Draft" },
            { icon: ArrowUpRight, label: "Open Full Profile" },
          ].map(({ icon: Icon, label }) => (
            <button
              key={label}
              className="flex items-center gap-2 p-2.5 rounded-lg border border-border bg-muted/20 hover:bg-muted/40 transition-colors text-xs font-medium text-foreground"
            >
              <Icon size={13} className="text-primary shrink-0" />
              {label}
            </button>
          ))}
        </div>
      </DrawerSection>
    </div>
  );
}
