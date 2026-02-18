/* ─────────────────────────────────────────────
   Insider Trading & Employee Trade Surveillance
   SEBI PIT Regulations 2015
───────────────────────────────────────────── */
import { useState } from "react";
import {
  TrendingUp, ShieldAlert, Calendar, Building2, Bell,
  AlertTriangle, CheckCircle2, Eye,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { AppLayout } from "@/components/layout/AppLayout";
import { TradeMonitoringTab } from "@/components/insider/TradeMonitoringTab";
import { DesignatedPersonsTab } from "@/components/insider/DesignatedPersonsTab";
import { UPSICalendarTab } from "@/components/insider/UPSICalendarTab";
import { DepositoryRFITab } from "@/components/insider/DepositoryRFITab";
import { PITAlertsTab } from "@/components/insider/PITAlertsTab";

/* ── Tabs config ── */
const TABS = [
  { id: "trades",     label: "Trade Monitoring",    icon: TrendingUp,  badge: "3" },
  { id: "persons",    label: "Designated Persons",  icon: ShieldAlert, badge: null },
  { id: "upsi",       label: "UPSI Calendar",       icon: Calendar,    badge: null },
  { id: "rfi",        label: "Depository RFI",      icon: Building2,   badge: "1" },
  { id: "alerts",     label: "PIT Alerts",          icon: Bell,        badge: "3" },
] as const;

type TabId = typeof TABS[number]["id"];

export default function InsiderTrading() {
  const [tab, setTab] = useState<TabId>("trades");

  return (
    <AppLayout>
      {/* ── Page Header ── */}
      <div className="mb-6">
        <div className="flex items-start justify-between flex-wrap gap-3">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <div className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center shrink-0">
                <TrendingUp size={18} className="text-white" />
              </div>
              <div>
                <h1 className="text-xl font-black text-foreground tracking-tight">
                  Insider Trading Surveillance
                </h1>
                <p className="text-xs text-muted-foreground mt-0.5">
                  SEBI PIT Regulations 2015 · Employee Trade Tracking · Depository RFI
                </p>
              </div>
            </div>
          </div>

          {/* Trading Window Status */}
          <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-risk-high/30 bg-risk-high-bg">
            <div className="w-2 h-2 rounded-full bg-risk-high animate-pulse" />
            <span className="text-sm font-black text-risk-high">Window: CLOSED</span>
            <span className="text-xs text-risk-high/70 hidden sm:inline">· Q3 Results Blackout</span>
          </div>
        </div>

        {/* Regulatory Metrics Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
          {[
            { icon: AlertTriangle, label: "Open Violations",       value: "3",  sub: "This quarter",   color: "text-risk-high" },
            { icon: Eye,           label: "Persons under Watch",   value: "7",  sub: "Active monitoring", color: "text-risk-medium" },
            { icon: Building2,     label: "Pending RFIs",          value: "2",  sub: "NSDL + CDSL",    color: "text-risk-medium" },
            { icon: CheckCircle2,  label: "Cleared Pre-clearances", value: "12", sub: "Last 30 days",   color: "text-risk-clear" },
          ].map(({ icon: Icon, label, value, sub, color }) => (
            <div key={label} className="bg-card border border-border rounded-xl p-3 flex items-center gap-3">
              <div className={cn("w-9 h-9 rounded-lg bg-muted flex items-center justify-center shrink-0", color)}>
                <Icon size={16} />
              </div>
              <div className="min-w-0">
                <p className={cn("text-xl font-black leading-none", color)}>{value}</p>
                <p className="text-xs font-semibold text-foreground mt-0.5 truncate">{label}</p>
                <p className="text-xs text-muted-foreground truncate">{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Tab Bar ── */}
      <div className="flex items-center gap-1 border-b border-border mb-5 overflow-x-auto scrollbar-thin pb-px">
        {TABS.map(t => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={cn(
                "flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap relative shrink-0",
                tab === t.id
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon size={13} />
              {t.label}
              {t.badge && (
                <span className={cn(
                  "ml-0.5 px-1.5 py-0.5 rounded-full text-[10px] font-black leading-none",
                  t.id === "alerts" || t.id === "trades" || t.id === "rfi"
                    ? "bg-risk-high text-white"
                    : "bg-muted text-muted-foreground"
                )}>
                  {t.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* ── Tab Content ── */}
      <div className="animate-fade-in">
        {tab === "trades"   && <TradeMonitoringTab />}
        {tab === "persons"  && <DesignatedPersonsTab />}
        {tab === "upsi"     && <UPSICalendarTab />}
        {tab === "rfi"      && <DepositoryRFITab />}
        {tab === "alerts"   && <PITAlertsTab />}
      </div>
    </AppLayout>
  );
}
