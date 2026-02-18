/* ─────────────────────────────────────────────
   Daily Screening Status Tab
───────────────────────────────────────────── */
import { RefreshCw, CheckCircle2, AlertTriangle, Clock, Shield } from "lucide-react";
import { cn } from "@/lib/utils";
import { WATCHLISTS, DAILY_MATCHES, CATEGORY_STYLES } from "./screening-data";

const BATCH_STATS = [
  { label: "Last Batch Run",        value: "Today, 02:30 AM",   sub: "Scheduled — daily 02:00 AM IST" },
  { label: "Total Customers Screened", value: "1,12,480",      sub: "Active customer base" },
  { label: "New Matches Found",     value: "4",                 sub: "Requires immediate review" },
  { label: "Cleared Since Last Run",value: "12",                sub: "No longer on watchlists" },
];

export function DailyScreeningTab() {
  return (
    <div className="space-y-6">
      {/* Batch overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {BATCH_STATS.map((s) => (
          <div key={s.label} className="bg-card border border-border rounded-xl p-4">
            <p className="text-2xs text-muted-foreground font-medium uppercase tracking-wider">{s.label}</p>
            <p className="text-xl font-black text-foreground mt-1 leading-tight">{s.value}</p>
            <p className="text-2xs text-muted-foreground mt-0.5">{s.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* New matches */}
        <div className="lg:col-span-1 bg-card border border-border rounded-xl overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <div>
              <h3 className="text-sm font-bold text-foreground">New Matches Today</h3>
              <p className="text-2xs text-muted-foreground mt-0.5">Detected during 02:00 AM batch</p>
            </div>
            <span className="w-6 h-6 rounded-full bg-risk-high text-white text-2xs font-black flex items-center justify-center">
              {DAILY_MATCHES.length}
            </span>
          </div>
          <div className="divide-y divide-border">
            {DAILY_MATCHES.map((m, i) => (
              <div key={i} className="px-5 py-3.5 hover:bg-muted/20 transition-colors">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <p className="text-xs font-semibold text-foreground truncate">{m.name}</p>
                  <span className={cn(
                    "text-2xs font-black px-1.5 py-0.5 rounded shrink-0",
                    m.score >= 90 ? "bg-risk-high text-white" : "bg-risk-medium text-white"
                  )}>
                    {m.score}%
                  </span>
                </div>
                <p className="text-2xs text-muted-foreground font-mono">{m.customerId}</p>
                <div className="flex items-center justify-between mt-1.5">
                  <span className="text-2xs text-muted-foreground">{m.watchlist}</span>
                  <span className="text-2xs font-semibold text-muted-foreground">{m.matchType}</span>
                </div>
                <p className="text-2xs text-muted-foreground font-mono mt-0.5">{m.detectedAt}</p>
              </div>
            ))}
          </div>
          <div className="px-5 py-3 border-t border-border">
            <button className="text-xs text-primary font-semibold hover:underline">
              Review all new matches →
            </button>
          </div>
        </div>

        {/* Watchlist status cards */}
        <div className="lg:col-span-2 bg-card border border-border rounded-xl overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <div>
              <h3 className="text-sm font-bold text-foreground">Watchlist Feed Status</h3>
              <p className="text-2xs text-muted-foreground mt-0.5">Last sync timestamps per watchlist</p>
            </div>
            <button className="flex items-center gap-1.5 h-8 px-3 rounded-lg border border-border text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
              <RefreshCw size={12} /> Refresh All
            </button>
          </div>
          <div className="divide-y divide-border">
            {WATCHLISTS.map((wl) => {
              const isRecent = wl.lastUpdated.startsWith("18 Feb") || wl.lastUpdated.startsWith("Today");
              return (
                <div key={wl.id} className="flex items-center gap-3 px-5 py-3 hover:bg-muted/20 transition-colors">
                  <div className="shrink-0">
                    {isRecent
                      ? <CheckCircle2 size={15} className="text-status-active" />
                      : <Clock size={15} className="text-muted-foreground" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-xs font-semibold text-foreground truncate">{wl.name}</p>
                      <span className={cn("text-2xs font-bold px-1.5 py-0.5 rounded-full border shrink-0", CATEGORY_STYLES[wl.category])}>
                        {wl.category}
                      </span>
                    </div>
                    <p className="text-2xs text-muted-foreground mt-0.5">
                      {wl.totalRecords.toLocaleString("en-IN")} records · {wl.updateFrequency}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-2xs font-semibold text-foreground">{isRecent ? "✓ Current" : "⚠ Stale"}</p>
                    <p className="text-2xs text-muted-foreground font-mono">{wl.lastUpdated.split(",")[0]}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Next run */}
      <div className="flex items-center gap-4 p-4 bg-primary-muted border border-primary/20 rounded-xl">
        <Shield size={18} className="text-primary shrink-0" />
        <div className="flex-1">
          <p className="text-xs font-bold text-primary">Next Scheduled Batch Run</p>
          <p className="text-xs text-muted-foreground mt-0.5">
            Tomorrow, 02:00 AM IST · 1,12,480 customers · 11 watchlists · Estimated duration: ~28 minutes
          </p>
        </div>
        <button className="flex items-center gap-1.5 h-8 px-3 rounded-lg bg-primary text-primary-foreground text-xs font-bold hover:bg-primary-light transition-colors shrink-0">
          Run Now
        </button>
      </div>
    </div>
  );
}
