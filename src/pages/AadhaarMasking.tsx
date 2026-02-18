import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Fingerprint, Image, Layers, Code2, BarChart3, Lock } from "lucide-react";
import { SingleImageTab } from "@/components/aadhaar/SingleImageTab";
import { BulkProcessingTab } from "@/components/aadhaar/BulkProcessingTab";
import { APIDocumentationTab } from "@/components/aadhaar/APIDocumentationTab";
import { UsageBillingTab } from "@/components/aadhaar/UsageBillingTab";

export default function AadhaarMasking() {
  return (
    <div className="p-6 space-y-5 animate-fade-in">
      {/* Page Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <Fingerprint className="w-4 h-4 text-white" />
            </div>
            <h1 className="text-xl font-black text-foreground tracking-tight">Aadhaar Image Masking</h1>
          </div>
          <p className="text-xs text-muted-foreground">
            UIDAI Compliant · 100% Accuracy · Zero Footprint · &lt;1.3s Response ·{" "}
            <span className="font-medium text-foreground">Phase 9</span>
          </p>
        </div>
        {/* Live metric strip */}
        <div className="flex items-center gap-3">
          {[
            { label: "Processed Today", value: "1,240", color: "text-foreground" },
            { label: "Avg. Latency", value: "0.9s", color: "text-[hsl(var(--risk-clear))]" },
            { label: "Success Rate", value: "99.8%", color: "text-[hsl(var(--risk-clear))]" },
            { label: "Batch Queue", value: "0", color: "text-foreground" },
          ].map(m => (
            <div key={m.label} className="text-center px-3 py-2 rounded-lg bg-card border border-border">
              <p className={`text-base font-black ${m.color}`}>{m.value}</p>
              <p className="text-[9px] uppercase tracking-wider text-muted-foreground font-medium">{m.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Security Banner */}
      <div className="flex items-start gap-3 p-4 rounded-xl border border-[hsl(var(--risk-clear)/0.35)] bg-[hsl(var(--risk-clear-bg))]">
        <div className="w-8 h-8 rounded-lg bg-[hsl(var(--risk-clear)/0.15)] border border-[hsl(var(--risk-clear)/0.3)] flex items-center justify-center shrink-0 mt-0.5">
          <Lock className="w-4 h-4 text-[hsl(var(--risk-clear))]" />
        </div>
        <div>
          <p className="text-xs font-bold text-[hsl(var(--risk-clear))]">
            🔒 Zero Footprint: Aadhaar images are processed in memory and never stored on NiyamIQ infrastructure.
          </p>
          <p className="text-[10px] text-[hsl(var(--risk-clear))] mt-0.5 opacity-80">
            All communication is end-to-end encrypted via TLS 1.3. Processing is stateless — no image data is persisted at any layer.
            Fully compliant with <strong>UIDAI Circular dated 13 Sept 2021</strong> on use of Aadhaar authentication and data.
            Each transaction is assigned a unique ID for audit purposes without retaining image content.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="single">
        <TabsList className="h-9 bg-muted/60 gap-0.5">
          <TabsTrigger value="single" className="text-xs gap-1.5 data-[state=active]:bg-background data-[state=active]:shadow-sm">
            <Image className="w-3.5 h-3.5" /> Single Image
          </TabsTrigger>
          <TabsTrigger value="bulk" className="text-xs gap-1.5 data-[state=active]:bg-background data-[state=active]:shadow-sm">
            <Layers className="w-3.5 h-3.5" /> Bulk Processing
          </TabsTrigger>
          <TabsTrigger value="api" className="text-xs gap-1.5 data-[state=active]:bg-background data-[state=active]:shadow-sm">
            <Code2 className="w-3.5 h-3.5" /> API Documentation
          </TabsTrigger>
          <TabsTrigger value="billing" className="text-xs gap-1.5 data-[state=active]:bg-background data-[state=active]:shadow-sm">
            <BarChart3 className="w-3.5 h-3.5" /> Usage & Billing
          </TabsTrigger>
        </TabsList>

        <TabsContent value="single" className="mt-5">
          <SingleImageTab />
        </TabsContent>

        <TabsContent value="bulk" className="mt-5">
          <BulkProcessingTab />
        </TabsContent>

        <TabsContent value="api" className="mt-5">
          <APIDocumentationTab />
        </TabsContent>

        <TabsContent value="billing" className="mt-5">
          <UsageBillingTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
