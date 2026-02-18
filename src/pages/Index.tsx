import { useState } from "react";
import {
  Shield,
  FileText,
  UserCheck,
  Search,
  ArrowUpRight,
  ArrowDownRight,
  Download,
  Calendar,
  ChevronRight,
  X,
  Clock,
  Activity,
  AlertTriangle,
  CheckCircle2,
  User,
  Hash,
  Zap,
  TrendingUp,
  Database,
  Globe,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/use-auth";

/* ─────────────────────────────────────────────
   Types
───────────────────────────────────────────── */
interface Alert {
  id: string;
  customer: string;
  accountNo: string;
  alertType: string;
  riskScore: number;
  assignedTo: string;
  status: "Open" | "Under Review" | "Escalated" | "Closed";
  raisedAt: string;
  amount: string;
  branch: string;
  rule: string;
}

/* ─────────────────────────────────────────────
   Mock Data
───────────────────────────────────────────── */
const ALERTS: Alert[] = [
  {
    id: "ALT-9841",
    customer: "Ramesh Exports Pvt. Ltd.",
    accountNo: "SB-4421-00892",
    alertType: "Cash Deposit Pattern",
    riskScore: 91,
    assignedTo: "Priya Sharma",
    status: "Escalated",
    raisedAt: "Today, 09:14 AM",
    amount: "₹18,42,000",
    branch: "Mumbai — BKC",
    rule: "RULE-ST-0042 · Structuring Detection",
  },
  {
    id: "ALT-9839",
    customer: "Sunita Kumari Iyer",
    accountNo: "CA-3312-07761",
    alertType: "Sanctions Match",
    riskScore: 96,
    assignedTo: "Rahul Agarwal",
    status: "Open",
    raisedAt: "Today, 08:52 AM",
    amount: "₹3,20,000",
    branch: "Chennai — T. Nagar",
    rule: "RULE-SC-0011 · OFAC / UN Sanctions",
  },
  {
    id: "ALT-9836",
    customer: "Mehta Agro Industries",
    accountNo: "CC-8801-23410",
    alertType: "PEP Detected",
    riskScore: 84,
    assignedTo: "Arjun Mehta",
    status: "Under Review",
    raisedAt: "Today, 07:30 AM",
    amount: "₹45,00,000",
    branch: "Ahmedabad — SG Road",
    rule: "RULE-PEP-0003 · PEP Relationship Detected",
  },
  {
    id: "ALT-9831",
    customer: "Vikram Nair",
    accountNo: "SB-9920-55102",
    alertType: "Velocity Breach",
    riskScore: 73,
    assignedTo: "Arjun Mehta",
    status: "Under Review",
    raisedAt: "Today, 06:15 AM",
    amount: "₹8,75,000",
    branch: "Bengaluru — Indiranagar",
    rule: "RULE-VL-0017 · 30-Day Velocity Threshold",
  },
  {
    id: "ALT-9828",
    customer: "Padma Textiles Ltd.",
    accountNo: "CA-6610-88234",
    alertType: "Geographic Anomaly",
    riskScore: 68,
    assignedTo: "Priya Sharma",
    status: "Open",
    raisedAt: "Yesterday, 11:40 PM",
    amount: "₹12,00,000",
    branch: "Surat — Ring Road",
    rule: "RULE-GEO-0029 · High-Risk Jurisdiction Txn",
  },
  {
    id: "ALT-9820",
    customer: "Rajiv Kumar Sharma",
    accountNo: "SB-2231-67890",
    alertType: "Round-Tripping",
    riskScore: 79,
    assignedTo: "Sunita Patel",
    status: "Open",
    raisedAt: "Yesterday, 08:10 PM",
    amount: "₹22,50,000",
    branch: "Delhi — Connaught Place",
    rule: "RULE-RT-0006 · Layering / Round-Trip",
  },
  {
    id: "ALT-9814",
    customer: "Anjali Devi Enterprises",
    accountNo: "OD-5540-11230",
    alertType: "Dormant Account Activity",
    riskScore: 61,
    assignedTo: "Arjun Mehta",
    status: "Closed",
    raisedAt: "Yesterday, 03:45 PM",
    amount: "₹1,95,000",
    branch: "Kolkata — Park Street",
    rule: "RULE-DA-0022 · Dormant >2yr Reactivated",
  },
  {
    id: "ALT-9809",
    customer: "Suresh Babu & Sons",
    accountNo: "SB-7712-44100",
    alertType: "Third-Party Funding",
    riskScore: 55,
    assignedTo: "Sunita Patel",
    status: "Closed",
    raisedAt: "Yesterday, 01:20 PM",
    amount: "₹6,40,000",
    branch: "Hyderabad — Banjara Hills",
    rule: "RULE-TPF-0014 · Unrelated Party Funding",
  },
];

const DEADLINES = [
  {
    label: "FIU-IND STR Submission",
    date: new Date("2026-02-20"),
    detail: "Monthly STR filing to Financial Intelligence Unit",
  },
  {
    label: "CKYC Bulk Upload",
    date: new Date("2026-02-22"),
    detail: "CERSAI — 847 records pending upload",
  },
  {
    label: "FATCA / CRS Filing",
    date: new Date("2026-02-28"),
    detail: "CBDT e-Filing portal — US/CRS reportable accounts",
  },
  {
    label: "SEBI PIT Review",
    date: new Date("2026-03-07"),
    detail: "Insider Trading — Trading Window closure review",
  },
  {
    label: "NESL Data Submission",
    date: new Date("2026-03-15"),
    detail: "Insolvency & Bankruptcy — NeSL IU quarterly data",
  },
];

const MODULES = [
  {
    label: "AML Transaction Monitoring",
    icon: Shield,
    status: "Needs Attention" as const,
    lastRun: "2 min ago",
    progress: 78,
    alerts: 248,
    path: "/aml",
  },
  {
    label: "Name Screening",
    icon: Search,
    status: "Active" as const,
    lastRun: "15 min ago",
    progress: 94,
    alerts: 34,
    path: "/name-screening",
  },
  {
    label: "Risk Rating & Review",
    icon: TrendingUp,
    status: "Active" as const,
    lastRun: "1 hr ago",
    progress: 100,
    alerts: 0,
    path: "/risk-rating",
  },
  {
    label: "CKYC Operations",
    icon: Database,
    status: "Critical" as const,
    lastRun: "3 hr ago",
    progress: 41,
    alerts: 12,
    path: "/kyc",
  },
  {
    label: "FATCA / CRS Reporting",
    icon: Globe,
    status: "Active" as const,
    lastRun: "6 hr ago",
    progress: 88,
    alerts: 0,
    path: "/operations/fatca",
  },
  {
    label: "Insider Trading Surveillance",
    icon: Activity,
    status: "Active" as const,
    lastRun: "30 min ago",
    progress: 100,
    alerts: 3,
    path: "/insider-trading",
  },
];

/* ─────────────────────────────────────────────
   Helpers
───────────────────────────────────────────── */
function getDaysUntil(date: Date): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.ceil((date.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

function formatDate(date: Date): string {
  return date.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

function todayStr(): string {
  return new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

const STATUS_STYLES = {
  Open:          "bg-risk-high-bg text-risk-high border-risk-high/20",
  "Under Review":"bg-risk-medium-bg text-risk-medium border-risk-medium/20",
  Escalated:     "bg-accent-muted text-accent border-accent/20",
  Closed:        "bg-risk-clear-bg text-risk-clear border-risk-clear/20",
};

const MODULE_STATUS_STYLES = {
  Active:           { dot: "bg-status-active", text: "text-status-active", bar: "bg-status-active" },
  "Needs Attention":{ dot: "bg-status-warning", text: "text-status-warning", bar: "bg-status-warning" },
  Critical:         { dot: "bg-status-error", text: "text-status-error", bar: "bg-status-error" },
};

function riskScoreColor(score: number): string {
  if (score >= 85) return "text-risk-high";
  if (score >= 65) return "text-risk-medium";
  return "text-risk-low";
}

function riskScoreBg(score: number): string {
  if (score >= 85) return "bg-risk-high";
  if (score >= 65) return "bg-risk-medium";
  return "bg-risk-low";
}

/* ─────────────────────────────────────────────
   Alert Detail Drawer
───────────────────────────────────────────── */
function AlertDrawer({ alert, onClose }: { alert: Alert | null; onClose: () => void }) {
  if (!alert) return null;

  const scoreColor = riskScoreColor(alert.riskScore);
  const scoreBg = riskScoreBg(alert.riskScore);
  const statusCls = STATUS_STYLES[alert.status];

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed top-0 right-0 h-full w-full max-w-md z-50 bg-card border-l border-border shadow-modal flex flex-col animate-slide-in-right overflow-hidden">
        {/* Header */}
        <div className="flex items-start justify-between px-5 py-4 border-b border-border shrink-0">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-sm font-bold text-foreground">{alert.id}</span>
              <span className={cn("text-2xs font-bold px-2 py-0.5 rounded-full border", statusCls)}>
                {alert.status}
              </span>
            </div>
            <p className="text-muted-foreground text-xs mt-0.5">{alert.alertType}</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto scrollbar-thin p-5 space-y-5">
          {/* Risk Score */}
          <div className="flex items-center gap-4 p-4 rounded-xl bg-muted/40 border border-border">
            <div className="relative w-16 h-16 shrink-0">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="15.5" fill="none" stroke="hsl(var(--border))" strokeWidth="2.5" />
                <circle
                  cx="18" cy="18" r="15.5" fill="none"
                  stroke={alert.riskScore >= 85 ? "hsl(var(--risk-high))" : alert.riskScore >= 65 ? "hsl(var(--risk-medium))" : "hsl(var(--risk-low))"}
                  strokeWidth="2.5"
                  strokeDasharray={`${(alert.riskScore / 100) * 97.4} 97.4`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className={cn("text-sm font-black", scoreColor)}>{alert.riskScore}</span>
              </div>
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">Risk Score</p>
              <p className={cn("text-lg font-black leading-tight", scoreColor)}>
                {alert.riskScore >= 85 ? "Critical Risk" : alert.riskScore >= 65 ? "High Risk" : "Medium Risk"}
              </p>
              <p className="text-2xs text-muted-foreground mt-0.5">{alert.rule}</p>
            </div>
          </div>

          {/* Customer Details */}
          <Section title="Customer Details">
            <DetailRow icon={User} label="Name" value={alert.customer} />
            <DetailRow icon={Hash} label="Account No." value={alert.accountNo} mono />
            <DetailRow icon={Activity} label="Branch" value={alert.branch} />
            <DetailRow icon={AlertTriangle} label="Transaction Amount" value={alert.amount} />
          </Section>

          {/* Alert Details */}
          <Section title="Alert Details">
            <DetailRow icon={Shield} label="Alert Type" value={alert.alertType} />
            <DetailRow icon={Hash} label="Detection Rule" value={alert.rule} />
            <DetailRow icon={Clock} label="Raised At" value={alert.raisedAt} />
            <DetailRow icon={UserCheck} label="Assigned To" value={alert.assignedTo} />
          </Section>

          {/* Timeline */}
          <Section title="Activity Timeline">
            <div className="space-y-3 pt-1">
              {[
                { time: alert.raisedAt, event: "Alert auto-generated by AML engine", who: "System" },
                { time: "Auto", event: "Assigned to " + alert.assignedTo, who: "AI Auto-Assign" },
                ...(alert.status !== "Open" ? [{ time: "Manual", event: "Status updated to " + alert.status, who: alert.assignedTo }] : []),
              ].map((t, i) => (
                <div key={i} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className="w-2 h-2 rounded-full bg-primary mt-1 shrink-0" />
                    {i < 2 && <div className="w-px flex-1 bg-border mt-1" />}
                  </div>
                  <div className="pb-3">
                    <p className="text-xs font-semibold text-foreground">{t.event}</p>
                    <p className="text-2xs text-muted-foreground mt-0.5">{t.time} · {t.who}</p>
                  </div>
                </div>
              ))}
            </div>
          </Section>
        </div>

        {/* Footer Actions */}
        <div className="px-5 py-4 border-t border-border shrink-0 flex gap-2.5">
          <button className="flex-1 h-9 rounded-lg bg-primary text-primary-foreground text-xs font-bold hover:bg-primary-light transition-colors">
            Investigate
          </button>
          <button className="flex-1 h-9 rounded-lg border border-accent text-accent text-xs font-bold hover:bg-accent-muted transition-colors">
            Escalate to STR
          </button>
          <button className="h-9 w-9 rounded-lg border border-border text-muted-foreground hover:bg-muted transition-colors flex items-center justify-center">
            <X size={15} />
          </button>
        </div>
      </div>
    </>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-2xs font-bold text-muted-foreground uppercase tracking-wider mb-2">{title}</p>
      <div className="bg-muted/30 rounded-lg border border-border divide-y divide-border overflow-hidden">
        {children}
      </div>
    </div>
  );
}

function DetailRow({
  icon: Icon,
  label,
  value,
  mono = false,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="flex items-center gap-3 px-3 py-2.5">
      <Icon size={13} className="text-muted-foreground shrink-0" />
      <span className="text-xs text-muted-foreground w-28 shrink-0">{label}</span>
      <span className={cn("text-xs font-semibold text-foreground truncate", mono && "font-mono")}>
        {value}
      </span>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Sparkline (SVG mini chart)
───────────────────────────────────────────── */
function Sparkline({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const w = 64;
  const h = 24;
  const step = w / (data.length - 1);
  const points = data
    .map((v, i) => `${i * step},${h - ((v - min) / range) * (h - 2) - 1}`)
    .join(" ");

  return (
    <svg width={w} height={h} className="overflow-visible">
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   Main Dashboard
───────────────────────────────────────────── */
export default function Index() {
  const { user } = useAuth();
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  const [dateFilter] = useState("Last 30 Days");

  const greeting = (() => {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 17) return "Good afternoon";
    return "Good evening";
  })();

  return (
    <div className="space-y-6 animate-fade-in">

      {/* ── PAGE HEADER ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-foreground tracking-tight">
            Compliance Operations Dashboard
          </h1>
          <p className="text-muted-foreground text-sm mt-0.5">
            {greeting}, {user?.name?.split(" ")[0]} · {todayStr()}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0 flex-wrap">
          <button className="flex items-center gap-2 h-9 px-3.5 rounded-lg border border-border bg-card text-foreground text-xs font-semibold hover:bg-muted transition-colors">
            <Calendar size={14} />
            <span>{dateFilter}</span>
            <ChevronRight size={13} className="text-muted-foreground rotate-90" />
          </button>
          <button className="flex items-center gap-2 h-9 px-3.5 rounded-lg bg-primary text-primary-foreground text-xs font-bold hover:bg-primary-light transition-colors">
            <Download size={14} />
            Download Report
          </button>
        </div>
      </div>

      {/* ── KPI METRIC CARDS ── */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          {
            label: "Open AML Alerts",
            value: "248",
            delta: "+14",
            deltaLabel: "vs yesterday",
            up: true,
            icon: Shield,
            iconBg: "bg-risk-high-bg",
            iconColor: "text-risk-high",
            badge: "Above Threshold",
            badgeClass: "bg-risk-high-bg text-risk-high border-risk-high/25",
            spark: [80, 95, 110, 132, 145, 160, 175, 190, 210, 248],
          },
          {
            label: "STRs Pending Filing",
            value: "12",
            delta: "+3",
            deltaLabel: "since this morning",
            up: true,
            icon: FileText,
            iconBg: "bg-accent-muted",
            iconColor: "text-accent",
            badge: "Due in 2 days",
            badgeClass: "bg-accent-muted text-accent border-accent/25",
            spark: [4, 5, 6, 7, 9, 8, 10, 9, 11, 12],
          },
          {
            label: "KYC Reviews Due",
            value: "87",
            delta: "-5",
            deltaLabel: "completed today",
            up: false,
            icon: UserCheck,
            iconBg: "bg-risk-low-bg",
            iconColor: "text-risk-low",
            badge: "On Track",
            badgeClass: "bg-risk-clear-bg text-risk-clear border-risk-clear/25",
            spark: [100, 98, 96, 94, 92, 91, 90, 89, 88, 87],
          },
          {
            label: "Screening Matches",
            value: "34",
            delta: "+7",
            deltaLabel: "vs yesterday",
            up: true,
            icon: Search,
            iconBg: "bg-risk-medium-bg",
            iconColor: "text-risk-medium",
            badge: "Review Needed",
            badgeClass: "bg-risk-medium-bg text-risk-medium border-risk-medium/25",
            spark: [12, 15, 18, 20, 22, 25, 27, 30, 31, 34],
          },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="bg-card border border-border rounded-xl p-4 sm:p-5 hover:shadow-card-hover transition-shadow group"
            >
              <div className="flex items-start justify-between mb-3">
                <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center shrink-0", kpi.iconBg)}>
                  <Icon size={18} className={kpi.iconColor} />
                </div>
                <span className={cn("text-2xs font-bold px-2 py-0.5 rounded-full border hidden sm:block", kpi.badgeClass)}>
                  {kpi.badge}
                </span>
              </div>

              <p className="text-3xl sm:text-4xl font-black text-foreground leading-none tracking-tight">
                {kpi.value}
              </p>
              <p className="text-muted-foreground text-xs font-medium mt-1 leading-tight">{kpi.label}</p>

              <div className="flex items-end justify-between mt-3 pt-3 border-t border-border">
                <div className={cn("flex items-center gap-1 text-xs font-bold", kpi.up ? "text-risk-high" : "text-status-active")}>
                  {kpi.up ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
                  <span>{kpi.delta}</span>
                  <span className="text-muted-foreground font-normal hidden sm:inline">{kpi.deltaLabel}</span>
                </div>
                <Sparkline
                  data={kpi.spark}
                  color={kpi.up ? "hsl(var(--risk-high))" : "hsl(var(--status-active))"}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* ── MAIN CONTENT GRID ── */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* ── ALERTS TABLE (2/3 width) ── */}
        <div className="xl:col-span-2 bg-card border border-border rounded-xl overflow-hidden flex flex-col">
          {/* Table header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-border shrink-0">
            <div>
              <h2 className="text-sm font-bold text-foreground">Recent Alerts</h2>
              <p className="text-2xs text-muted-foreground mt-0.5">
                Live feed · Click a row to inspect
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 text-2xs font-bold text-status-active uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-status-active animate-pulse-soft" />
                Live
              </span>
              <a
                href="/aml"
                className="hidden sm:flex items-center gap-1 text-xs text-primary font-semibold hover:underline"
              >
                View all <ArrowUpRight size={12} />
              </a>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left min-w-[640px]">
              <thead>
                <tr className="bg-muted/50">
                  <th className="px-5 py-3 text-2xs font-bold text-muted-foreground uppercase tracking-wider">Alert ID</th>
                  <th className="px-4 py-3 text-2xs font-bold text-muted-foreground uppercase tracking-wider">Customer</th>
                  <th className="px-4 py-3 text-2xs font-bold text-muted-foreground uppercase tracking-wider">Alert Type</th>
                  <th className="px-4 py-3 text-2xs font-bold text-muted-foreground uppercase tracking-wider">Risk</th>
                  <th className="px-4 py-3 text-2xs font-bold text-muted-foreground uppercase tracking-wider">Assigned To</th>
                  <th className="px-4 py-3 text-2xs font-bold text-muted-foreground uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 text-2xs font-bold text-muted-foreground uppercase tracking-wider">Raised</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {ALERTS.map((alert) => (
                  <tr
                    key={alert.id}
                    onClick={() => setSelectedAlert(alert)}
                    className="hover:bg-primary/4 transition-colors cursor-pointer group"
                  >
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <span
                          className={cn(
                            "w-1.5 h-1.5 rounded-full shrink-0",
                            alert.riskScore >= 85
                              ? "bg-risk-high high-risk-pulse"
                              : alert.riskScore >= 65
                              ? "bg-risk-medium"
                              : "bg-risk-low"
                          )}
                        />
                        <span className="font-mono text-xs font-semibold text-foreground">
                          {alert.id}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-xs font-semibold text-foreground max-w-[140px] truncate">
                        {alert.customer}
                      </p>
                      <p className="text-2xs text-muted-foreground font-mono">{alert.accountNo}</p>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs text-foreground font-medium">{alert.alertType}</span>
                    </td>
                    <td className="px-4 py-3">
                      {/* Risk score gauge */}
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 relative shrink-0">
                          <svg className="w-full h-full -rotate-90" viewBox="0 0 24 24">
                            <circle cx="12" cy="12" r="9" fill="none" stroke="hsl(var(--border))" strokeWidth="2" />
                            <circle
                              cx="12" cy="12" r="9" fill="none"
                              stroke={
                                alert.riskScore >= 85
                                  ? "hsl(var(--risk-high))"
                                  : alert.riskScore >= 65
                                  ? "hsl(var(--risk-medium))"
                                  : "hsl(var(--risk-low))"
                              }
                              strokeWidth="2"
                              strokeDasharray={`${(alert.riskScore / 100) * 56.5} 56.5`}
                              strokeLinecap="round"
                            />
                          </svg>
                          <span className="absolute inset-0 flex items-center justify-center text-[8px] font-black text-foreground">
                            {alert.riskScore}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        <div className="w-5 h-5 rounded-full bg-primary-muted flex items-center justify-center shrink-0">
                          <span className="text-[8px] font-black text-primary">
                            {alert.assignedTo.split(" ").map((n) => n[0]).join("")}
                          </span>
                        </div>
                        <span className="text-xs text-foreground font-medium truncate max-w-[80px]">
                          {alert.assignedTo.split(" ")[0]}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={cn(
                          "text-2xs font-bold px-2 py-0.5 rounded-full border inline-block",
                          STATUS_STYLES[alert.status]
                        )}
                      >
                        {alert.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-2xs text-muted-foreground whitespace-nowrap">
                        {alert.raisedAt}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="px-5 py-3 border-t border-border bg-muted/20 flex items-center justify-between">
            <span className="text-2xs text-muted-foreground">Showing 8 of 248 alerts · Sorted by risk score</span>
            <a href="/aml" className="text-xs text-primary font-semibold hover:underline flex items-center gap-1">
              Open full workbench <ArrowUpRight size={12} />
            </a>
          </div>
        </div>

        {/* ── RIGHT COLUMN ── */}
        <div className="flex flex-col gap-6">

          {/* Regulatory Calendar */}
          <div className="bg-card border border-border rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-border">
              <h2 className="text-sm font-bold text-foreground">Regulatory Deadlines</h2>
              <p className="text-2xs text-muted-foreground mt-0.5">Upcoming compliance submissions</p>
            </div>
            <div className="divide-y divide-border">
              {DEADLINES.map((d) => {
                const days = getDaysUntil(d.date);
                const urgency =
                  days <= 3 ? "text-risk-high" :
                  days <= 7 ? "text-status-warning" :
                  "text-status-active";
                const urgencyBg =
                  days <= 3 ? "bg-risk-high-bg border-risk-high/20" :
                  days <= 7 ? "bg-risk-medium-bg border-risk-medium/20" :
                  "bg-risk-clear-bg border-risk-clear/20";

                return (
                  <div key={d.label} className="flex items-start gap-3 px-5 py-3.5">
                    <div className={cn("flex-col items-center justify-center w-10 h-10 rounded-lg border text-center shrink-0 flex", urgencyBg)}>
                      <span className={cn("text-xs font-black leading-none", urgency)}>{days}</span>
                      <span className={cn("text-2xs leading-none mt-0.5 font-medium", urgency)}>days</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-foreground leading-tight">{d.label}</p>
                      <p className="text-2xs text-muted-foreground mt-0.5 leading-tight">{d.detail}</p>
                      <p className="text-2xs font-semibold text-muted-foreground mt-1">{formatDate(d.date)}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Module Status Grid */}
          <div className="bg-card border border-border rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-border">
              <h2 className="text-sm font-bold text-foreground">Module Health</h2>
              <p className="text-2xs text-muted-foreground mt-0.5">Real-time compliance engine status</p>
            </div>
            <div className="divide-y divide-border">
              {MODULES.map((mod) => {
                const Icon = mod.icon;
                const st = MODULE_STATUS_STYLES[mod.status];
                return (
                  <a
                    key={mod.label}
                    href={mod.path}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-muted/30 transition-colors group"
                  >
                    <div className="w-7 h-7 rounded-lg bg-primary-muted flex items-center justify-center shrink-0">
                      <Icon size={13} className="text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-semibold text-foreground truncate leading-none">
                          {mod.label}
                        </p>
                        {mod.alerts > 0 && (
                          <span className="text-2xs font-bold text-accent bg-accent-muted px-1.5 py-0.5 rounded shrink-0">
                            {mod.alerts}
                          </span>
                        )}
                      </div>
                      {/* Progress bar */}
                      <div className="flex items-center gap-2 mt-1.5">
                        <div className="flex-1 h-1 bg-border rounded-full overflow-hidden">
                          <div
                            className={cn("h-full rounded-full transition-all", st.bar)}
                            style={{ width: `${mod.progress}%` }}
                          />
                        </div>
                        <span className={cn("text-2xs font-bold shrink-0", st.text)}>
                          {mod.status === "Active" ? "●" : mod.status === "Needs Attention" ? "▲" : "✕"} {mod.status}
                        </span>
                      </div>
                      <p className="text-2xs text-muted-foreground mt-0.5">Last run: {mod.lastRun}</p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* AI Intelligence strip */}
          <div className="bg-primary-muted border border-primary/20 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Zap size={14} className="text-primary" />
              <p className="text-xs font-bold text-primary">AI Intelligence Layer</p>
              <span className="ml-auto text-2xs font-bold text-status-active bg-status-active/10 px-1.5 py-0.5 rounded animate-pulse-soft">
                3 Agents Active
              </span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              AI auto-triage processed <strong className="text-foreground">1,842 transactions</strong> today.
              Analyst workload reduced by <strong className="text-foreground">34%</strong>. 
              Next model sync in <strong className="text-foreground">6 min</strong>.
            </p>
          </div>
        </div>
      </div>

      {/* ── Alert Detail Drawer ── */}
      {selectedAlert && (
        <AlertDrawer alert={selectedAlert} onClose={() => setSelectedAlert(null)} />
      )}
    </div>
  );
}
