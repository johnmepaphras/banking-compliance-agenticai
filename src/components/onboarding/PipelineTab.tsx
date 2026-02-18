/* ─────────────────────────────────────────────
   Pipeline Tab — Onboarding Applications Board
───────────────────────────────────────────── */
import { useState } from "react";
import { Clock, AlertTriangle, CheckCircle2, X, Pause, Filter } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  PIPELINE_APPLICATIONS, STATUS_COLORS, RISK_COLORS, CUSTOMER_TYPE_LABEL,
  type OnboardingStatus, type PipelineApplication,
} from "./onboarding-data";

const COLUMNS: OnboardingStatus[] = [
  "Initiated", "KYC Pending", "Screening", "Risk Review", "Approved", "Rejected", "On Hold",
];

const STATUS_ICONS: Record<OnboardingStatus, React.ElementType> = {
  Initiated:    Clock,
  "KYC Pending":Clock,
  Screening:    AlertTriangle,
  "Risk Review":AlertTriangle,
  Approved:     CheckCircle2,
  Rejected:     X,
  "On Hold":    Pause,
};

function PipelineCard({ app }: { app: PipelineApplication }) {
  const Icon = STATUS_ICONS[app.status];
  return (
    <div className={cn(
      "bg-card border border-border rounded-xl p-3 space-y-2.5 hover:shadow-md transition-shadow cursor-pointer",
      app.status === "Rejected" && "opacity-60",
    )}>
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs font-bold text-foreground leading-tight truncate">{app.customerName}</p>
          <p className="text-2xs text-muted-foreground mt-0.5">{app.id}</p>
        </div>
        {app.riskTier && (
          <span className={cn("text-2xs font-black px-1.5 py-0.5 rounded-full border shrink-0", RISK_COLORS[app.riskTier])}>
            {app.riskTier}
          </span>
        )}
      </div>

      <div className="flex items-center gap-1.5">
        <div className="w-5 h-5 rounded bg-muted flex items-center justify-center shrink-0">
          <Icon size={11} className="text-muted-foreground" />
        </div>
        <span className="text-2xs text-muted-foreground">{CUSTOMER_TYPE_LABEL[app.customerType].split(" (")[0]}</span>
        {app.daysInStage > 0 && (
          <span className={cn(
            "ml-auto text-2xs font-bold px-1.5 py-0.5 rounded-full",
            app.daysInStage >= 5 ? "bg-risk-high-bg text-risk-high" :
            app.daysInStage >= 2 ? "bg-risk-medium-bg text-risk-medium" :
            "bg-muted text-muted-foreground"
          )}>
            {app.daysInStage}d
          </span>
        )}
      </div>

      <div className="p-2 rounded-lg bg-muted/40">
        <p className="text-2xs text-muted-foreground leading-tight">{app.nextAction}</p>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-2xs text-muted-foreground">RM: {app.assignedTo.split(" ")[0]}</span>
        <span className="text-2xs text-muted-foreground">{app.submittedDate.split(" ").slice(0, 2).join(" ")}</span>
      </div>
    </div>
  );
}

export function PipelineTab() {
  const [view, setView] = useState<"kanban" | "table">("kanban");

  const grouped = COLUMNS.reduce((acc, col) => {
    acc[col] = PIPELINE_APPLICATIONS.filter(a => a.status === col);
    return acc;
  }, {} as Record<OnboardingStatus, PipelineApplication[]>);

  return (
    <div className="space-y-4">
      {/* Summary strip */}
      <div className="grid grid-cols-4 md:grid-cols-7 gap-2">
        {COLUMNS.map(col => (
          <div key={col} className="bg-card border border-border rounded-xl p-2.5 text-center">
            <p className="text-lg font-black text-foreground">{grouped[col].length}</p>
            <p className="text-2xs text-muted-foreground leading-tight mt-0.5">{col}</p>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1 bg-muted/40 border border-border rounded-lg p-0.5">
          {(["kanban", "table"] as const).map(v => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={cn(
                "h-7 px-3 rounded-md text-xs font-bold capitalize transition-colors",
                view === v ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
              )}
            >{v}</button>
          ))}
        </div>
        <button className="h-8 px-3 rounded-lg border border-border text-xs font-semibold text-foreground hover:bg-muted transition-colors flex items-center gap-1.5 ml-auto">
          <Filter size={12} /> Filter
        </button>
      </div>

      {/* Kanban Board */}
      {view === "kanban" && (
        <div className="overflow-x-auto pb-2">
          <div className="flex gap-3 min-w-max">
            {COLUMNS.map(col => (
              <div key={col} className="w-52 shrink-0">
                <div className="flex items-center gap-2 mb-2 px-1">
                  <span className={cn("text-xs font-black px-2 py-0.5 rounded-full border", STATUS_COLORS[col])}>
                    {col}
                  </span>
                  <span className="text-xs font-bold text-muted-foreground ml-auto">{grouped[col].length}</span>
                </div>
                <div className="space-y-2.5">
                  {grouped[col].length === 0
                    ? <div className="border-2 border-dashed border-border rounded-xl p-4 text-center text-xs text-muted-foreground">Empty</div>
                    : grouped[col].map(app => <PipelineCard key={app.id} app={app} />)
                  }
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Table View */}
      {view === "table" && (
        <div className="bg-card border border-border rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  {["Application ID", "Customer Name", "Type", "Status", "Assigned To", "Days in Stage", "Next Action", "Risk"].map(h => (
                    <th key={h} className="text-left px-3 py-3 font-bold text-muted-foreground uppercase tracking-wider whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {PIPELINE_APPLICATIONS.map(app => (
                  <tr key={app.id} className="hover:bg-muted/20 transition-colors cursor-pointer">
                    <td className="px-3 py-3 font-mono font-semibold text-foreground whitespace-nowrap">{app.id}</td>
                    <td className="px-3 py-3 font-semibold text-foreground whitespace-nowrap">{app.customerName}</td>
                    <td className="px-3 py-3 text-muted-foreground whitespace-nowrap">{CUSTOMER_TYPE_LABEL[app.customerType].split(" (")[0]}</td>
                    <td className="px-3 py-3 whitespace-nowrap">
                      <span className={cn("text-xs font-bold px-2 py-0.5 rounded-full border", STATUS_COLORS[app.status])}>
                        {app.status}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-muted-foreground whitespace-nowrap">{app.assignedTo}</td>
                    <td className="px-3 py-3 whitespace-nowrap">
                      <span className={cn(
                        "text-xs font-bold",
                        app.daysInStage >= 5 ? "text-risk-high" :
                        app.daysInStage >= 2 ? "text-risk-medium" :
                        "text-muted-foreground"
                      )}>
                        {app.daysInStage}d
                      </span>
                    </td>
                    <td className="px-3 py-3 text-muted-foreground max-w-[200px]">{app.nextAction}</td>
                    <td className="px-3 py-3 whitespace-nowrap">
                      {app.riskTier
                        ? <span className={cn("text-xs font-bold px-2 py-0.5 rounded-full border", RISK_COLORS[app.riskTier])}>{app.riskTier}</span>
                        : <span className="text-muted-foreground">—</span>
                      }
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
