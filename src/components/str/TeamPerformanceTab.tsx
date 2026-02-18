import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, LabelList,
} from "recharts";
import {
  Download, TrendingUp, TrendingDown, Zap, AlertTriangle, ChevronDown,
  Users, Cpu,
} from "lucide-react";
import { TEAM_ANALYSTS } from "./str-data";

const PIPELINE_STAGES = [
  { name: "Ingest", time: 0.2, unit: "hrs", zone: "green", tip: "Auto-ingestion from AML engine" },
  { name: "Research", time: 1.4, unit: "hrs", zone: "green", tip: "Customer profile + transaction review" },
  { name: "Evidence", time: 6.8, unit: "hrs", zone: "red", tip: "3× historical average — bottleneck!" },
  { name: "Review", time: 2.1, unit: "hrs", zone: "green", tip: "Senior analyst sign-off" },
  { name: "Filing", time: 4.5, unit: "hrs", zone: "amber", tip: "FIU-IND portal submission queue" },
];

const zoneColor: Record<string, string> = {
  green: "hsl(var(--risk-clear))",
  amber: "hsl(var(--risk-medium))",
  red: "hsl(var(--risk-high))",
};
const zoneBg: Record<string, string> = {
  green: "hsl(var(--risk-clear-bg))",
  amber: "hsl(var(--risk-medium-bg))",
  red: "hsl(var(--risk-high-bg))",
};

function AuditScoreBadge({ score }: { score: number }) {
  const color = score >= 97 ? "text-[hsl(var(--risk-clear))]" : score >= 92 ? "text-[hsl(var(--risk-medium))]" : "text-[hsl(var(--risk-high))]";
  const bg = score >= 97 ? "bg-[hsl(var(--risk-clear-bg))]" : score >= 92 ? "bg-[hsl(var(--risk-medium-bg))]" : "bg-[hsl(var(--risk-high-bg))]";
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold border ${color} ${bg} border-current/20`}>
      {score.toFixed(1)}%
    </span>
  );
}

function MiniClosureBar({ rate }: { rate: number }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all"
          style={{ width: `${rate}%`, background: rate >= 85 ? "hsl(var(--risk-clear))" : rate >= 70 ? "hsl(var(--risk-medium))" : "hsl(var(--risk-high))" }}
        />
      </div>
      <span className="text-[10px] font-medium text-foreground w-8 shrink-0">{rate}%</span>
    </div>
  );
}

export function TeamPerformanceTab() {
  const [levelFilter, setLevelFilter] = useState("All");
  const [regionFilter, setRegionFilter] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const [autoBalanced, setAutoBalanced] = useState(false);

  const filtered = TEAM_ANALYSTS.filter(a =>
    (levelFilter === "All" || a.level === levelFilter) &&
    (regionFilter === "All" || a.region === regionFilter)
  );

  const displayed = showAll ? filtered : filtered.slice(0, 4);

  const workloadData = TEAM_ANALYSTS.map(a => ({
    name: a.name.split(" ")[0],
    Pending: a.pending,
    "Under Review": a.underReview,
    Escalated: a.escalated,
  }));

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-base font-bold text-foreground">Team Performance Overview</h2>
          <p className="text-xs text-muted-foreground mt-0.5">Real-time operational efficiency and quality metrics for the STR unit</p>
        </div>
        <div className="flex items-center gap-2">
          <select className="input-base h-8 text-xs w-36">
            <option>Last 30 Days</option>
            <option>Last 7 Days</option>
            <option>Last Quarter</option>
            <option>YTD</option>
          </select>
          <Button variant="outline" size="sm" className="text-xs h-8">
            <Download className="w-3.5 h-3.5 mr-1" /> Full CSV Report
          </Button>
        </div>
      </div>

      {/* Summary Metric Cards */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="border-border">
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">Total Cases Resolved</p>
                <p className="text-3xl font-black text-foreground mt-1">1,240</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">Last 30 days — all analysts</p>
              </div>
              <span className="flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-bold bg-[hsl(var(--risk-clear-bg))] text-[hsl(var(--risk-clear))]">
                <TrendingUp className="w-3 h-3" /> +12% vs LY
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">Avg. Closure Time</p>
                <p className="text-3xl font-black text-foreground mt-1">4.2 <span className="text-lg font-semibold text-muted-foreground">Days</span></p>
                <p className="text-[10px] text-muted-foreground mt-0.5">End-to-end: Alert → Filed</p>
              </div>
              <span className="flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-bold bg-[hsl(var(--risk-high-bg))] text-[hsl(var(--risk-high))]">
                <TrendingDown className="w-3 h-3" /> -0.5 Days
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">Team Quality Score</p>
                <p className="text-3xl font-black text-foreground mt-1">98.4<span className="text-lg font-semibold text-muted-foreground">%</span></p>
                <p className="text-[10px] text-muted-foreground mt-0.5">Composite audit + accuracy</p>
              </div>
              <span className="flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-bold bg-[hsl(var(--risk-clear-bg))] text-[hsl(var(--risk-clear))]">
                <TrendingUp className="w-3 h-3" /> +1.2%
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Shift Quality Sidebar Widget */}
      <div className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[hsl(var(--risk-clear)/0.3)] bg-[hsl(var(--risk-clear-bg))]">
        <div className="w-2 h-2 rounded-full bg-[hsl(var(--risk-clear))] animate-pulse" />
        <span className="text-xs font-semibold text-[hsl(var(--risk-clear))]">Current Shift Quality: 98.4%</span>
        <span className="text-[10px] font-medium text-[hsl(var(--risk-clear))] opacity-70">↑ 1.2% vs last shift</span>
        <span className="ml-auto text-[10px] text-muted-foreground">Live · Updated 5 min ago</span>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4 py-2 border-b border-border">
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">Seniority:</span>
          {["All", "Senior Analysts", "Intermediate Analysts", "Junior Associates"].map(l => (
            <button key={l}
              onClick={() => setLevelFilter(l)}
              className={`px-2.5 py-1 rounded-full text-xs transition-colors border ${levelFilter === l ? "gradient-primary text-white border-transparent" : "bg-background text-muted-foreground border-border hover:bg-muted"}`}>
              {l}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">Region:</span>
          {["All", "North", "South", "East", "West", "Central"].map(r => (
            <button key={r}
              onClick={() => setRegionFilter(r)}
              className={`px-2.5 py-1 rounded-full text-xs transition-colors border ${regionFilter === r ? "gradient-primary text-white border-transparent" : "bg-background text-muted-foreground border-border hover:bg-muted"}`}>
              {r}
            </button>
          ))}
        </div>
        <button onClick={() => { setLevelFilter("All"); setRegionFilter("All"); }}
          className="ml-auto text-xs text-primary hover:underline">Clear all filters</button>
      </div>

      {/* Leaderboard Table */}
      <Card>
        <CardHeader className="pb-2 pt-4 px-4">
          <CardTitle className="text-sm flex items-center gap-2">
            <Users className="w-4 h-4 text-primary" />
            Performance Leaderboard
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="text-left p-3 font-semibold text-muted-foreground">#</th>
                <th className="text-left p-3 font-semibold text-muted-foreground">Analyst · Role</th>
                <th className="text-left p-3 font-semibold text-muted-foreground">Region</th>
                <th className="text-left p-3 font-semibold text-muted-foreground">STRs Filed</th>
                <th className="text-left p-3 font-semibold text-muted-foreground min-w-[140px]">Closure Rate</th>
                <th className="text-left p-3 font-semibold text-muted-foreground">Avg. Time (hrs)</th>
                <th className="text-left p-3 font-semibold text-muted-foreground">Audit Score</th>
              </tr>
            </thead>
            <tbody>
              {displayed.map((a, i) => (
                <tr key={a.name} className="border-b border-border hover:bg-muted/20 transition-colors">
                  <td className="p-3">
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black ${i === 0 ? "bg-yellow-100 text-yellow-700" : i === 1 ? "bg-gray-100 text-gray-600" : i === 2 ? "bg-orange-100 text-orange-700" : "bg-muted text-muted-foreground"}`}>
                      {i + 1}
                    </span>
                  </td>
                  <td className="p-3">
                    <p className="font-semibold text-foreground">{a.name}</p>
                    <p className="text-[10px] text-muted-foreground">{a.role}</p>
                  </td>
                  <td className="p-3 text-muted-foreground">{a.region}</td>
                  <td className="p-3 font-bold text-foreground">{a.strs}</td>
                  <td className="p-3"><MiniClosureBar rate={a.closureRate} /></td>
                  <td className="p-3 font-medium text-foreground">{a.avgTime}</td>
                  <td className="p-3"><AuditScoreBadge score={a.auditScore} /></td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="p-3 border-t border-border">
            <button onClick={() => setShowAll(!showAll)}
              className="text-xs text-primary hover:underline flex items-center gap-1">
              {showAll ? "Show less" : `View all ${filtered.length} Analysts`}
              <ChevronDown className={`w-3 h-3 transition-transform ${showAll ? "rotate-180" : ""}`} />
            </button>
          </div>
        </CardContent>
      </Card>

      {/* Pipeline Bottleneck Visualiser */}
      <Card>
        <CardHeader className="pb-2 pt-4 px-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm flex items-center gap-2">
              <Zap className="w-4 h-4 text-primary" />
              Investigation Pipeline Bottleneck Visualiser
            </CardTitle>
            <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-[hsl(var(--risk-high-bg))] text-[hsl(var(--risk-high))] border border-[hsl(var(--risk-high)/0.3)]">
              <AlertTriangle className="w-3 h-3" /> 2 Red Zones
            </span>
          </div>
        </CardHeader>
        <CardContent className="p-4">
          {/* Flow diagram */}
          <div className="flex items-center gap-0 mb-6 overflow-x-auto pb-2">
            {PIPELINE_STAGES.map((stage, i) => (
              <div key={stage.name} className="flex items-center">
                <div className="relative group flex flex-col items-center">
                  <div
                    className={`relative w-24 p-3 rounded-xl border-2 text-center transition-all ${stage.zone === "red" ? "high-risk-pulse" : ""}`}
                    style={{
                      borderColor: zoneColor[stage.zone],
                      backgroundColor: zoneBg[stage.zone],
                    }}
                  >
                    {stage.zone === "red" && (
                      <div className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[hsl(var(--risk-high))] flex items-center justify-center">
                        <AlertTriangle className="w-2.5 h-2.5 text-white" />
                      </div>
                    )}
                    {stage.zone === "amber" && (
                      <div className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[hsl(var(--risk-medium))] flex items-center justify-center">
                        <AlertTriangle className="w-2.5 h-2.5 text-white" />
                      </div>
                    )}
                    <p className="text-[10px] font-bold" style={{ color: zoneColor[stage.zone] }}>{stage.name}</p>
                    <p className="text-sm font-black mt-0.5" style={{ color: zoneColor[stage.zone] }}>{stage.time}h</p>
                  </div>
                  {/* Tooltip */}
                  <div className="absolute bottom-full mb-2 w-40 bg-popover border border-border rounded-lg p-2 text-[10px] text-foreground shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                    {stage.tip}
                  </div>
                </div>
                {i < PIPELINE_STAGES.length - 1 && (
                  <div className="flex items-center mx-1">
                    <div className="w-8 h-0.5 bg-border" />
                    <div className="w-0 h-0 border-y-[4px] border-y-transparent border-l-[6px] border-l-border" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* AI Insight */}
          <div className="p-3 rounded-lg border border-[hsl(var(--status-info)/0.3)] bg-[hsl(var(--risk-low-bg))] flex items-start gap-2">
            <Cpu className="w-4 h-4 text-[hsl(var(--status-info))] mt-0.5 shrink-0" />
            <div>
              <p className="text-[10px] font-bold text-[hsl(var(--status-info))] uppercase tracking-wide mb-0.5">AI Insight</p>
              <p className="text-xs text-foreground">
                The <strong>Evidence Gathering</strong> stage is currently taking <strong>3× longer</strong> than historical averages.
                Recommend assigning additional resources or simplifying the evidence checklist for low-risk cases.
                <span className="text-[hsl(var(--status-info))]"> Filing</span> is also flagged at 4.5h — the FIU-IND portal has a known queue delay today.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Workload Distribution + AI Alert (side by side) */}
      <div className="grid grid-cols-5 gap-4">
        <Card className="col-span-3">
          <CardHeader className="pb-2 pt-4 px-4">
            <CardTitle className="text-sm">Workload Distribution</CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <div className="flex gap-3 mb-3">
              {[
                { label: "Pending", color: "hsl(var(--primary))" },
                { label: "Under Review", color: "hsl(var(--primary-light))" },
                { label: "Escalated", color: "hsl(var(--muted-foreground))" },
              ].map(l => (
                <div key={l.label} className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: l.color }} />
                  <span className="text-[10px] text-muted-foreground">{l.label}</span>
                </div>
              ))}
            </div>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={workloadData} layout="vertical" barGap={2}>
                  <XAxis type="number" tick={{ fontSize: 10 }} tickLine={false} axisLine={false} />
                  <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fontWeight: 600 }} tickLine={false} axisLine={false} width={52} />
                  <Tooltip
                    contentStyle={{ fontSize: 11, borderRadius: 8, border: "1px solid hsl(var(--border))", background: "hsl(var(--card))" }}
                  />
                  <Bar dataKey="Pending" stackId="a" fill="hsl(var(--primary))" radius={[0, 0, 0, 0]}>
                    <LabelList dataKey="Pending" position="insideLeft" style={{ fontSize: 10, fill: "#fff", fontWeight: 700 }} />
                  </Bar>
                  <Bar dataKey="Under Review" stackId="a" fill="hsl(var(--primary-light))" />
                  <Bar dataKey="Escalated" stackId="a" fill="hsl(var(--muted-foreground))" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-2 flex flex-col">
          <CardHeader className="pb-2 pt-4 px-4">
            <CardTitle className="text-sm">Total Cases per Analyst</CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0 flex-1 flex flex-col gap-2">
            {TEAM_ANALYSTS.map(a => {
              const total = a.pending + a.underReview + a.escalated;
              const avgTotal = TEAM_ANALYSTS.reduce((s, x) => s + x.pending + x.underReview + x.escalated, 0) / TEAM_ANALYSTS.length;
              const isOverloaded = total > avgTotal * 1.2;
              return (
                <div key={a.name} className="flex items-center gap-2">
                  <span className="text-[10px] font-semibold text-foreground w-20 shrink-0 truncate">{a.name.split(" ")[0]}</span>
                  <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full rounded-full transition-all" style={{
                      width: `${Math.min(100, (total / 80) * 100)}%`,
                      background: isOverloaded ? "hsl(var(--risk-high))" : "hsl(var(--primary))"
                    }} />
                  </div>
                  <span className={`text-[10px] font-bold w-6 shrink-0 ${isOverloaded ? "text-[hsl(var(--risk-high))]" : "text-foreground"}`}>{total}</span>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>

      {/* AI Resource Alert Card */}
      <div
        className="rounded-xl p-4 flex items-start justify-between gap-4"
        style={{ background: "linear-gradient(135deg, hsl(22 83% 49%) 0%, hsl(30 90% 55%) 100%)" }}
      >
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-white mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-bold text-white">⚠ Unbalanced Load Detected</p>
            <p className="text-xs text-white/90 mt-0.5">
              <strong>Ananya Singh</strong> currently has <strong>35% more active cases</strong> than the team average (56 vs avg 36).
              Recommend redistributing <strong>5–10 low-priority STRs</strong> to Kiran Patel (21 active cases).
            </p>
          </div>
        </div>
        <Button
          size="sm"
          className="shrink-0 bg-white text-[hsl(22_83%_49%)] hover:bg-white/90 border-0 font-bold text-xs"
          onClick={() => setAutoBalanced(true)}
        >
          {autoBalanced ? "✓ Balanced!" : "Auto-Balance Load"}
        </Button>
      </div>
    </div>
  );
}
