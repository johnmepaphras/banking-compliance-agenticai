import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from "recharts";
import { Download, TrendingUp, Receipt } from "lucide-react";

// Generate 30 days of mock daily volume
const DAILY_VOLUME = Array.from({ length: 30 }, (_, i) => {
  const d = new Date(2025, 1, 19 - (29 - i));
  return {
    day: `${d.getDate()}/${d.getMonth() + 1}`,
    images: Math.floor(800 + Math.random() * 600),
  };
});

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-card border border-border rounded-lg p-2.5 shadow-lg text-xs">
      <p className="font-semibold text-foreground mb-0.5">{label}</p>
      <p className="text-primary font-bold">{payload[0].value.toLocaleString()} images</p>
    </div>
  );
};

const INVOICES = [
  { month: "January 2025", images: 29841, amount: "₹35,809", status: "Paid" },
  { month: "December 2024", images: 31204, amount: "₹37,445", status: "Paid" },
  { month: "November 2024", images: 27688, amount: "₹33,226", status: "Paid" },
];

export function UsageBillingTab() {
  const totalThisMonth = DAILY_VOLUME.slice(18).reduce((s, d) => s + d.images, 0);
  const apiCalls = Math.round(totalThisMonth * 1.04); // some retries
  const estBill = (totalThisMonth * 1.2) / 1000; // ₹1.20 per image (Business plan)

  return (
    <div className="space-y-5">
      {/* This Month Summary */}
      <div className="grid grid-cols-3 gap-4">
        {[
          {
            label: "Images Processed (MTD)",
            value: totalThisMonth.toLocaleString("en-IN"),
            sub: "Feb 2025 — Business Plan",
            icon: TrendingUp,
            color: "text-foreground",
          },
          {
            label: "API Calls (MTD)",
            value: apiCalls.toLocaleString("en-IN"),
            sub: `${(totalThisMonth * 100 / apiCalls).toFixed(1)}% success rate`,
            icon: TrendingUp,
            color: "text-foreground",
          },
          {
            label: "Estimated Bill (MTD)",
            value: `₹${estBill.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`,
            sub: "₹1.20 per image · Business tier",
            icon: Receipt,
            color: "text-[hsl(var(--risk-clear))]",
          },
        ].map(c => (
          <Card key={c.label}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">{c.label}</p>
                <c.icon className="w-4 h-4 text-muted-foreground/40" />
              </div>
              <p className={`text-3xl font-black ${c.color}`}>{c.value}</p>
              <p className="text-[10px] text-muted-foreground mt-0.5">{c.sub}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Daily volume chart */}
      <Card>
        <CardHeader className="pb-2 pt-4 px-4">
          <CardTitle className="text-sm">Daily Image Volume — Last 30 Days</CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-0">
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DAILY_VOLUME} barGap={2}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis
                  dataKey="day"
                  tick={{ fontSize: 9 }}
                  tickLine={false}
                  axisLine={false}
                  interval={4}
                />
                <YAxis
                  tick={{ fontSize: 10 }}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={v => `${(v / 1000).toFixed(0)}k`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar
                  dataKey="images"
                  fill="hsl(var(--primary))"
                  radius={[3, 3, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Plan + Pricing */}
      <div className="grid grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-2 pt-4 px-4">
            <CardTitle className="text-sm">Current Plan — Business</CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0 space-y-2">
            {[
              ["Rate per image", "₹1.20"],
              ["Rate limit", "50 req/sec"],
              ["Batch size", "Up to 500 files"],
              ["SLA", "99.9% uptime"],
              ["Support", "Priority (4-hour response)"],
            ].map(([k, v]) => (
              <div key={k} className="flex items-center justify-between py-1 border-b border-border last:border-0">
                <span className="text-xs text-muted-foreground">{k}</span>
                <span className="text-xs font-semibold text-foreground">{v}</span>
              </div>
            ))}
            <Button variant="outline" size="sm" className="w-full text-xs mt-2">Upgrade to Enterprise</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2 pt-4 px-4">
            <CardTitle className="text-sm flex items-center justify-between">
              Invoice History
              <Button variant="ghost" size="sm" className="text-xs h-7 text-primary">View All</Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0 space-y-2">
            {INVOICES.map(inv => (
              <div key={inv.month} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                <div>
                  <p className="text-xs font-semibold text-foreground">{inv.month}</p>
                  <p className="text-[10px] text-muted-foreground">{inv.images.toLocaleString("en-IN")} images</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-foreground">{inv.amount}</span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-[hsl(var(--risk-clear-bg))] text-[hsl(var(--risk-clear))] font-semibold border border-[hsl(var(--risk-clear)/0.3)]">
                    {inv.status}
                  </span>
                  <button className="text-muted-foreground hover:text-primary">
                    <Download className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
