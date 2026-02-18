import { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { FileText, Banknote, Users, Shield } from "lucide-react";
import { STRReportsTab } from "@/components/str/STRReportsTab";
import { CTRReportsTab } from "@/components/str/CTRReportsTab";
import { TeamPerformanceTab } from "@/components/str/TeamPerformanceTab";
import { AuditLogsTab } from "@/components/str/AuditLogsTab";

export default function STRFiling() {
  return (
    <div className="p-6 space-y-5 animate-fade-in">
      {/* Page Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <FileText className="w-4 h-4 text-white" />
            </div>
            <h1 className="text-xl font-black text-foreground tracking-tight">STR / CTR Filing</h1>
          </div>
          <p className="text-xs text-muted-foreground">
            PMLA 2002 · FIU-IND · RBI Circular on CTR ·{" "}
            <span className="font-medium text-foreground">Phase 7</span>
          </p>
        </div>
        {/* Live Metrics Strip */}
        <div className="flex items-center gap-3">
          {[
            { label: "STRs Filed (MTD)", value: "48", color: "text-[hsl(var(--risk-clear))]" },
            { label: "Avg Filing Time", value: "3.8d", color: "text-foreground" },
            { label: "Regulatory Backlog", value: "12", color: "text-[hsl(var(--risk-medium))]" },
            { label: "Rejection Rate", value: "0.0%", color: "text-[hsl(var(--risk-clear))]" },
          ].map(m => (
            <div key={m.label} className="text-center px-3 py-2 rounded-lg bg-card border border-border">
              <p className={`text-base font-black ${m.color}`}>{m.value}</p>
              <p className="text-[9px] uppercase tracking-wider text-muted-foreground font-medium">{m.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Subtitle badge */}
      <p className="text-[10px] text-muted-foreground font-medium tracking-wide uppercase">
        End-to-end STR &amp; CTR workflow · FIU-IND XML schema · Digital signature · Team analytics
      </p>

      {/* Tabs */}
      <Tabs defaultValue="str">
        <TabsList className="h-9 bg-muted/60 gap-0.5">
          <TabsTrigger value="str" className="text-xs gap-1.5 data-[state=active]:bg-background data-[state=active]:shadow-sm">
            <FileText className="w-3.5 h-3.5" /> STR Reports
          </TabsTrigger>
          <TabsTrigger value="ctr" className="text-xs gap-1.5 data-[state=active]:bg-background data-[state=active]:shadow-sm">
            <Banknote className="w-3.5 h-3.5" /> CTR Reports
          </TabsTrigger>
          <TabsTrigger value="team" className="text-xs gap-1.5 data-[state=active]:bg-background data-[state=active]:shadow-sm">
            <Users className="w-3.5 h-3.5" /> Team Performance
          </TabsTrigger>
          <TabsTrigger value="audit" className="text-xs gap-1.5 data-[state=active]:bg-background data-[state=active]:shadow-sm">
            <Shield className="w-3.5 h-3.5" /> Audit Logs
          </TabsTrigger>
        </TabsList>

        <TabsContent value="str" className="mt-4">
          <STRReportsTab />
        </TabsContent>

        <TabsContent value="ctr" className="mt-4">
          <CTRReportsTab />
        </TabsContent>

        <TabsContent value="team" className="mt-4">
          <TeamPerformanceTab />
        </TabsContent>

        <TabsContent value="audit" className="mt-4">
          <AuditLogsTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
