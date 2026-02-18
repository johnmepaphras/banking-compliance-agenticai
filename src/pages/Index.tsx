import { 
  LayoutDashboard, Shield, AlertTriangle, FileCheck, 
  TrendingUp, Users, Activity, ArrowUpRight, ArrowDownRight,
  Clock, CheckCircle2, XCircle, Zap
} from "lucide-react";

const kpis = [
  { label: "Open Alerts", value: "124", delta: "+12", up: true, icon: AlertTriangle, color: "text-risk-high", bg: "bg-risk-high-bg" },
  { label: "STRs Filed (MTD)", value: "48", delta: "+6", up: true, icon: FileCheck, color: "text-status-active", bg: "bg-risk-clear-bg" },
  { label: "Avg. Resolution", value: "3.8d", delta: "-0.4d", up: false, icon: Clock, color: "text-status-info", bg: "bg-risk-low-bg" },
  { label: "Auto-Cleared FPs", value: "14.2%", delta: "-2.1%", up: false, icon: Zap, color: "text-accent", bg: "bg-accent-muted" },
];

const recentAlerts = [
  { id: "ALT-9841", account: "Ramesh Exports Pvt Ltd", amount: "₹18,42,000", rule: "Structuring Pattern", risk: "High", time: "2m ago" },
  { id: "ALT-9839", account: "Priya Ventures", amount: "₹3,20,000", rule: "Velocity Breach", risk: "Medium", time: "18m ago" },
  { id: "ALT-9835", account: "Sunita Iyer", amount: "₹45,00,000", rule: "Geographic Anomaly", risk: "Low", time: "1h ago" },
  { id: "ALT-9822", account: "Unknown Remitter", amount: "₹2,50,000", rule: "Sanctions Hit", risk: "High", time: "2h ago" },
];

const modules = [
  { label: "AML Monitoring",     path: "/aml",             icon: Shield,        status: "Active",  alerts: 12 },
  { label: "Name Screening",     path: "/name-screening",  icon: Users,         status: "Active",  alerts: 3 },
  { label: "STR / CTR Filing",   path: "/str-ctr",         icon: FileCheck,     status: "Active",  alerts: 0 },
  { label: "Insider Trading",    path: "/insider-trading", icon: TrendingUp,    status: "Active",  alerts: 1 },
];

function RiskBadge({ risk }: { risk: string }) {
  const cls = risk === "High" ? "badge-risk-high" : risk === "Medium" ? "badge-risk-medium" : "badge-risk-low";
  return <span className={`inline-flex items-center px-2 py-0.5 rounded text-2xs font-semibold ${cls}`}>{risk}</span>;
}

export default function Index() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* ── KPI Cards ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="niyam-card rounded-lg p-5 hover:shadow-card-hover transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-10 h-10 rounded-lg ${kpi.bg} flex items-center justify-center`}>
                  <Icon size={18} className={kpi.color} />
                </div>
                <div className={`flex items-center gap-1 text-xs font-bold ${kpi.up ? "text-risk-high" : "text-status-active"}`}>
                  {kpi.up ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
                  {kpi.delta}
                </div>
              </div>
              <p className="text-muted-foreground text-xs font-medium uppercase tracking-wider leading-none">{kpi.label}</p>
              <p className="text-2xl font-black text-foreground mt-1.5 leading-none">{kpi.value}</p>
            </div>
          );
        })}
      </div>

      {/* ── Main grid ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Alerts Table */}
        <div className="lg:col-span-2 niyam-card rounded-lg overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <div>
              <h3 className="text-sm font-bold text-foreground">Recent High-Priority Alerts</h3>
              <p className="text-2xs text-muted-foreground mt-0.5">Live feed from transaction monitoring engine</p>
            </div>
            <span className="flex items-center gap-1.5 text-2xs font-bold text-accent uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse-soft" />
              Live
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-muted/50 text-muted-foreground text-2xs font-bold uppercase tracking-wider">
                  <th className="px-5 py-3">Alert ID</th>
                  <th className="px-4 py-3">Account</th>
                  <th className="px-4 py-3">Amount</th>
                  <th className="px-4 py-3">Rule</th>
                  <th className="px-4 py-3">Risk</th>
                  <th className="px-4 py-3">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {recentAlerts.map((a) => (
                  <tr key={a.id} className="hover:bg-muted/30 transition-colors group">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${a.risk === "High" ? "bg-risk-high high-risk-pulse" : a.risk === "Medium" ? "bg-risk-medium" : "bg-risk-low"}`} />
                        <span className="font-mono text-xs font-semibold text-foreground">{a.id}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs font-medium text-foreground max-w-[140px] truncate">{a.account}</td>
                    <td className="px-4 py-3 text-xs font-bold text-foreground">{a.amount}</td>
                    <td className="px-4 py-3">
                      <span className="text-2xs font-medium text-muted-foreground">{a.rule}</span>
                    </td>
                    <td className="px-4 py-3"><RiskBadge risk={a.risk} /></td>
                    <td className="px-4 py-3 text-2xs text-muted-foreground">{a.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-5 py-3 border-t border-border bg-muted/20 flex items-center justify-between">
            <span className="text-2xs text-muted-foreground">Showing 4 of 124 alerts</span>
            <a href="/aml" className="text-xs text-primary font-semibold hover:underline flex items-center gap-1">
              View all <ArrowUpRight size={12} />
            </a>
          </div>
        </div>

        {/* Module Status Panel */}
        <div className="niyam-card rounded-lg overflow-hidden">
          <div className="px-5 py-4 border-b border-border">
            <h3 className="text-sm font-bold text-foreground">Module Health</h3>
            <p className="text-2xs text-muted-foreground mt-0.5">Real-time compliance engine status</p>
          </div>
          <div className="p-4 space-y-2">
            {modules.map((mod) => {
              const Icon = mod.icon;
              return (
                <div key={mod.label} className="flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-muted/30 transition-colors">
                  <div className="w-8 h-8 rounded-lg bg-primary-muted flex items-center justify-center shrink-0">
                    <Icon size={15} className="text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-foreground leading-none truncate">{mod.label}</p>
                    <p className="text-2xs text-status-active mt-1 leading-none font-medium">● {mod.status}</p>
                  </div>
                  {mod.alerts > 0 && (
                    <span className="px-1.5 py-0.5 bg-accent/10 text-accent text-2xs font-bold rounded">
                      {mod.alerts}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* AI Agent status */}
          <div className="mx-4 mb-4 p-3 rounded-lg bg-primary-muted border border-primary/15">
            <div className="flex items-center gap-2 mb-1.5">
              <Zap size={13} className="text-primary" />
              <p className="text-xs font-bold text-primary">AI Intelligence Layer</p>
            </div>
            <p className="text-2xs text-muted-foreground leading-relaxed">
              3 AI agents actively processing transactions. Auto-triage reduced analyst workload by <strong className="text-foreground">34%</strong> this week.
            </p>
          </div>
        </div>
      </div>

      {/* ── Compliance Calendar Strip ── */}
      <div className="niyam-card rounded-lg p-5">
        <h3 className="text-sm font-bold text-foreground mb-4">Upcoming Regulatory Deadlines</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { label: "Monthly STR Filing", due: "31 Jan 2026", status: "On Track", icon: CheckCircle2, color: "text-status-active" },
            { label: "FATCA Reporting", due: "15 Feb 2026", status: "In Progress", icon: Activity, color: "text-status-warning" },
            { label: "CKYC De-dupe Run", due: "28 Feb 2026", status: "Pending", icon: Clock, color: "text-muted-foreground" },
            { label: "NESL Submission", due: "07 Mar 2026", status: "Pending", icon: XCircle, color: "text-muted-foreground" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="flex items-start gap-3 p-3 rounded-lg bg-muted/30 border border-border">
                <Icon size={16} className={`${item.color} shrink-0 mt-0.5`} />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-foreground leading-tight">{item.label}</p>
                  <p className="text-2xs text-muted-foreground mt-1">Due: {item.due}</p>
                  <p className={`text-2xs font-semibold mt-0.5 ${item.color}`}>{item.status}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
