import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, CartesianGrid,
} from "recharts";
import {
  Users, Clock, AlertTriangle, Calendar, RefreshCw, CheckCircle2,
} from "lucide-react";
import { UPLOAD_TREND_DATA } from "./kyc-data";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload) return null;
  return (
    <div className="bg-card border border-border rounded-lg p-2.5 shadow-lg text-xs">
      <p className="font-semibold text-foreground mb-1">{label}</p>
      {payload.map((p: any) => (
        <p key={p.name} style={{ color: p.fill }}>
          {p.name}: <span className="font-bold">{p.value}</span>
        </p>
      ))}
    </div>
  );
};

export function StatusDashboardTab() {
  const lastSync = "Today, 06:00 AM";
  const nextSync = "Tomorrow, 06:00 AM";

  return (
    <div className="space-y-5">
      {/* CERSAI sync banner */}
      <div className="flex items-center justify-between p-3 rounded-lg border border-[hsl(var(--risk-clear)/0.3)] bg-[hsl(var(--risk-clear-bg))]">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[hsl(var(--risk-clear))] animate-pulse" />
          <p className="text-xs font-semibold text-[hsl(var(--risk-clear))]">CERSAI Registry — Connected</p>
          <span className="text-[10px] text-[hsl(var(--risk-clear))]">Last synced: {lastSync}</span>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
          <RefreshCw className="w-3 h-3" />
          Next auto-sync: {nextSync}
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-4 gap-3">
        {[
          {
            label: "Total Customers in CKYC",
            value: "18,420",
            sub: "CERSAI registered",
            icon: Users,
            color: "text-foreground",
            iconColor: "text-primary",
          },
          {
            label: "Pending Registrations",
            value: "142",
            sub: "Awaiting CERSAI upload",
            icon: Clock,
            color: "text-[hsl(var(--risk-medium))]",
            iconColor: "text-[hsl(var(--risk-medium))]",
            highlight: true,
          },
          {
            label: "Failed Uploads (30d)",
            value: "38",
            sub: "Require resubmission",
            icon: AlertTriangle,
            color: "text-[hsl(var(--risk-high))]",
            iconColor: "text-[hsl(var(--risk-high))]",
            highlight: true,
          },
          {
            label: "KYC Expiry Due (90d)",
            value: "284",
            sub: "Customers to remediate",
            icon: Calendar,
            color: "text-[hsl(var(--status-info))]",
            iconColor: "text-[hsl(var(--status-info))]",
          },
        ].map(c => (
          <Card key={c.label} className={c.highlight ? "border-[hsl(var(--risk-medium)/0.4)]" : ""}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">{c.label}</p>
                <c.icon className={`w-4 h-4 ${c.iconColor}`} />
              </div>
              <p className={`text-3xl font-black ${c.color}`}>{c.value}</p>
              <p className="text-[10px] text-muted-foreground mt-0.5">{c.sub}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Upload trend chart */}
      <Card>
        <CardHeader className="pb-2 pt-4 px-4">
          <CardTitle className="text-sm">CKYC Upload Success vs. Failure — Last 6 Months</CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-0">
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={UPLOAD_TREND_DATA} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 10 }} tickLine={false} axisLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="success" name="Successful" fill="hsl(var(--risk-clear))" radius={[4, 4, 0, 0]} />
                <Bar dataKey="failure" name="Failed" fill="hsl(var(--risk-high))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Quick stats grid */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">Success Rate (MTD)</p>
            <p className="text-3xl font-black text-[hsl(var(--risk-clear))] mt-1">96.1%</p>
            <div className="w-full h-1.5 bg-muted rounded-full mt-2 overflow-hidden">
              <div className="h-full rounded-full" style={{ width: "96.1%", background: "hsl(var(--risk-clear))" }} />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">Avg. Processing Time</p>
            <p className="text-3xl font-black text-foreground mt-1">1.8 <span className="text-lg font-semibold text-muted-foreground">min</span></p>
            <p className="text-[10px] text-muted-foreground mt-1">Per record — 20% faster than last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">Deduplication Hits</p>
            <p className="text-3xl font-black text-foreground mt-1">312</p>
            <p className="text-[10px] text-muted-foreground mt-1">Duplicate records merged this month</p>
          </CardContent>
        </Card>
      </div>

      {/* Expiry breakdown */}
      <Card>
        <CardHeader className="pb-2 pt-4 px-4">
          <CardTitle className="text-sm">KYC Expiry Breakdown — Next 90 Days</CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-0">
          <div className="space-y-3">
            {[
              { label: "Expiring in 0–30 Days", count: 58, color: "hsl(var(--risk-high))", urgent: true },
              { label: "Expiring in 31–60 Days", count: 94, color: "hsl(var(--risk-medium))" },
              { label: "Expiring in 61–90 Days", count: 132, color: "hsl(var(--status-info))" },
            ].map(e => (
              <div key={e.label} className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full shrink-0 ${e.urgent ? "animate-pulse" : ""}`} style={{ background: e.color }} />
                <span className="text-xs text-foreground w-48 shrink-0">{e.label}</span>
                <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${(e.count / 284) * 100}%`, background: e.color }} />
                </div>
                <span className="text-xs font-bold text-foreground w-8 text-right">{e.count}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
