/* ─────────────────────────────────────────────
   Risk Rating & Periodic Review — Main Page
───────────────────────────────────────────── */
import { useState } from "react";
import { BarChart2, Download } from "lucide-react";
import { cn } from "@/lib/utils";
import { OverviewTab }       from "@/components/risk-rating/OverviewTab";
import { RateCustomerTab }   from "@/components/risk-rating/RateCustomerTab";
import { PeriodicReviewTab } from "@/components/risk-rating/PeriodicReviewTab";
import { MethodologyTab }    from "@/components/risk-rating/MethodologyTab";

const TABS = [
  { id: "overview",  label: "Overview" },
  { id: "rate",      label: "Rate a Customer" },
  { id: "queue",     label: "Periodic Review Queue" },
  { id: "methodology", label: "Methodology" },
] as const;

type TabId = typeof TABS[number]["id"];

export default function RiskRating() {
  const [tab, setTab] = useState<TabId>("overview");

  return (
    <div className="space-y-5 animate-fade-in">

      {/* ── PAGE HEADER ── */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center shrink-0">
              <BarChart2 size={15} className="text-white" />
            </div>
            <h1 className="text-xl font-black text-foreground tracking-tight">
              Risk Rating &amp; Periodic Review
            </h1>
          </div>
          <p className="text-xs text-muted-foreground ml-10">
            PMLA 2002 &nbsp;|&nbsp; Risk-Based Approach &nbsp;|&nbsp; ML/TF Risk Assessment
          </p>
        </div>
        <button className="flex items-center gap-2 h-9 px-3.5 rounded-lg border border-border bg-card text-foreground text-xs font-semibold hover:bg-muted transition-colors shrink-0 self-start">
          <Download size={14} />
          Export Report
        </button>
      </div>

      {/* ── PAGE TABS ── */}
      <div className="flex items-center gap-1 border-b border-border overflow-x-auto scrollbar-thin pb-px">
        {TABS.map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={cn(
              "px-4 py-2.5 text-xs font-semibold border-b-2 -mb-px transition-colors whitespace-nowrap shrink-0",
              tab === t.id
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            )}
          >
            {t.label}
            {t.id === "queue" && (
              <span className="ml-1.5 px-1.5 py-0.5 rounded-full text-2xs font-black bg-risk-high text-white">
                67
              </span>
            )}
          </button>
        ))}
      </div>

      {/* ── TAB CONTENT ── */}
      {tab === "overview"     && <OverviewTab />}
      {tab === "rate"         && <RateCustomerTab />}
      {tab === "queue"        && <PeriodicReviewTab />}
      {tab === "methodology"  && <MethodologyTab />}
    </div>
  );
}
