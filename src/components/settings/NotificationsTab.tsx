import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Bell, Mail, Save } from "lucide-react";

interface NotifConfig {
  label: string;
  description: string;
  email: boolean;
  inApp: boolean;
}

const INITIAL: NotifConfig[] = [
  { label: "New high-risk AML alert", description: "Alert triggered with risk score ≥ 85", email: true, inApp: true },
  { label: "STR filing deadline approaching", description: "7 days before FIU-IND submission deadline", email: true, inApp: true },
  { label: "Screening match found", description: "New watchlist match during daily screening", email: false, inApp: true },
  { label: "KYC review overdue", description: "Customer KYC past periodic review date", email: true, inApp: false },
  { label: "Regulatory deadline (7 days)", description: "FATCA/CRS, CTR, or compliance filing due", email: true, inApp: true },
  { label: "User role changed", description: "RBAC role modification audit notification", email: true, inApp: true },
  { label: "System maintenance", description: "Scheduled downtime or system updates", email: false, inApp: true },
];

export function NotificationsTab() {
  const [configs, setConfigs] = useState(INITIAL);
  const [recipients, setRecipients] = useState("rahul.agarwal@bajajfinance.in, priya.sharma@bajajfinance.in");

  const toggle = (idx: number, channel: "email" | "inApp") => {
    setConfigs((prev) => prev.map((c, i) => i === idx ? { ...c, [channel]: !c[channel] } : c));
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-bold text-foreground">Notification Preferences</h3>
          <p className="text-xs text-muted-foreground">Configure email and in-app notification routing by event type.</p>
        </div>
        <Button size="sm" className="text-xs h-8"><Save size={14} className="mr-1" /> Save</Button>
      </div>

      <Card>
        <CardContent className="p-0 divide-y divide-border">
          {configs.map((c, i) => (
            <div key={c.label} className="flex items-center justify-between px-5 py-3.5 gap-4">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-foreground">{c.label}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{c.description}</p>
              </div>
              <div className="flex items-center gap-5 shrink-0">
                <div className="flex items-center gap-2">
                  <Mail size={13} className="text-muted-foreground" />
                  <span className="text-[10px] text-muted-foreground w-10">Email</span>
                  <Switch checked={c.email} onCheckedChange={() => toggle(i, "email")} />
                </div>
                <div className="flex items-center gap-2">
                  <Bell size={13} className="text-muted-foreground" />
                  <span className="text-[10px] text-muted-foreground w-10">In-app</span>
                  <Switch checked={c.inApp} onCheckedChange={() => toggle(i, "inApp")} />
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-4">
          <h4 className="text-sm font-bold text-foreground mb-2">Email Recipients</h4>
          <p className="text-xs text-muted-foreground mb-3">Comma-separated email addresses for notification delivery.</p>
          <Input value={recipients} onChange={(e) => setRecipients(e.target.value)} className="h-9 text-xs" />
        </CardContent>
      </Card>
    </div>
  );
}
