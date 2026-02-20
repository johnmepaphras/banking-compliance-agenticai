import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Globe, Database, Shield, Search, CreditCard, Server, CheckCircle2, XCircle, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

interface Integration {
  name: string;
  description: string;
  icon: React.ElementType;
  connected: boolean;
  lastSync?: string;
  detail: string;
}

const INTEGRATIONS: Integration[] = [
  { name: "CERSAI / CKYC Registry", description: "Central Registry — KYC record fetch & submission", icon: Database, connected: true, lastSync: "19 Feb 2025, 08:00 AM", detail: "AUA/KUA license configured" },
  { name: "FIU-IND Reporting Portal", description: "Financial Intelligence Unit — STR & CTR filing", icon: Shield, connected: true, lastSync: "19 Feb 2025, 10:42 AM", detail: "Reporting ID: FIU-IN-NBF-2024-0091" },
  { name: "NESL (Information Utility)", description: "Insolvency & Bankruptcy Board of India", icon: Globe, connected: true, lastSync: "18 Feb 2025, 04:15 PM", detail: "IBC 2016 compliant integration" },
  { name: "Refinitiv World-Check", description: "PEP, sanctions, and adverse media screening", icon: Search, connected: true, lastSync: "19 Feb 2025, 09:00 AM", detail: "API Key: ****-****-WC2025" },
  { name: "Core Banking System", description: "Real-time transaction feed via webhook", icon: Server, connected: true, lastSync: "Real-time", detail: "Webhook: https://api.niyamiq.in/webhook/cbs" },
  { name: "CBDT e-Filing Portal", description: "Income Tax compliance and FATCA reporting", icon: CreditCard, connected: false, detail: "Not configured — setup required" },
];

export function IntegrationsTab() {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-base font-bold text-foreground">Integrations</h3>
        <p className="text-xs text-muted-foreground">Connected services, API configurations, and sync status.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {INTEGRATIONS.map((intg) => {
          const Icon = intg.icon;
          return (
            <Card key={intg.name} className={cn(!intg.connected && "opacity-70")}>
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center shrink-0",
                    intg.connected ? "bg-primary/10" : "bg-muted"
                  )}>
                    <Icon size={18} className={intg.connected ? "text-primary" : "text-muted-foreground"} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-foreground">{intg.name}</h4>
                      {intg.connected ? (
                        <span className="flex items-center gap-1 text-[10px] font-bold text-[hsl(var(--risk-clear))] bg-[hsl(var(--risk-clear-bg))] px-2 py-0.5 rounded-full">
                          <CheckCircle2 size={10} /> Connected
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-[10px] font-bold text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                          <XCircle size={10} /> Not Connected
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">{intg.description}</p>
                    <p className="text-[10px] text-muted-foreground mt-1 font-mono">{intg.detail}</p>
                    {intg.lastSync && (
                      <p className="text-[10px] text-muted-foreground mt-0.5">Last sync: <span className="font-medium text-foreground">{intg.lastSync}</span></p>
                    )}
                  </div>
                </div>
                <div className="flex gap-2 mt-3 ml-13">
                  {intg.connected ? (
                    <>
                      <Button variant="outline" size="sm" className="text-[10px] h-7"><Settings size={11} className="mr-1" /> Configure</Button>
                      <Button variant="outline" size="sm" className="text-[10px] h-7">Test Connection</Button>
                    </>
                  ) : (
                    <Button size="sm" className="text-[10px] h-7">Setup Integration</Button>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
