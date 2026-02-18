import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { UserCheck, Search, Upload, ScanLine, FileWarning, BarChart3 } from "lucide-react";
import { CKYCSearchTab } from "@/components/kyc/CKYCSearchTab";
import { BulkUploadTab } from "@/components/kyc/BulkUploadTab";
import { KYCExtractionTab } from "@/components/kyc/KYCExtractionTab";
import { KYCRemediationTab } from "@/components/kyc/KYCRemediationTab";
import { StatusDashboardTab } from "@/components/kyc/StatusDashboardTab";

export default function KYC() {
  return (
    <div className="p-6 space-y-5 animate-fade-in">
      {/* Page Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <UserCheck className="w-4 h-4 text-white" />
            </div>
            <h1 className="text-xl font-black text-foreground tracking-tight">KYC & CKYC</h1>
          </div>
          <p className="text-xs text-muted-foreground">
            PMLA 2002 · CERSAI / CKYCR Regulations · Digital Onboarding ·{" "}
            <span className="font-medium text-foreground">Phase 8</span>
          </p>
        </div>
        {/* Live metric strip */}
        <div className="flex items-center gap-3">
          {[
            { label: "CKYC Linked", value: "18,420", color: "text-foreground" },
            { label: "Pending Upload", value: "142", color: "text-[hsl(var(--risk-medium))]" },
            { label: "Exceptions", value: "28", color: "text-[hsl(var(--risk-high))]" },
            { label: "Expiry Due (90d)", value: "284", color: "text-[hsl(var(--status-info))]" },
          ].map(m => (
            <div key={m.label} className="text-center px-3 py-2 rounded-lg bg-card border border-border">
              <p className={`text-base font-black ${m.color}`}>{m.value}</p>
              <p className="text-[9px] uppercase tracking-wider text-muted-foreground font-medium">{m.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="search">
        <TabsList className="h-9 bg-muted/60 gap-0.5">
          <TabsTrigger value="search" className="text-xs gap-1.5 data-[state=active]:bg-background data-[state=active]:shadow-sm">
            <Search className="w-3.5 h-3.5" /> CKYC Search & Download
          </TabsTrigger>
          <TabsTrigger value="bulk" className="text-xs gap-1.5 data-[state=active]:bg-background data-[state=active]:shadow-sm">
            <Upload className="w-3.5 h-3.5" /> Bulk Upload
          </TabsTrigger>
          <TabsTrigger value="extraction" className="text-xs gap-1.5 data-[state=active]:bg-background data-[state=active]:shadow-sm">
            <ScanLine className="w-3.5 h-3.5" /> KYC Extraction
          </TabsTrigger>
          <TabsTrigger value="remediation" className="text-xs gap-1.5 data-[state=active]:bg-background data-[state=active]:shadow-sm">
            <FileWarning className="w-3.5 h-3.5" /> KYC Remediation
          </TabsTrigger>
          <TabsTrigger value="dashboard" className="text-xs gap-1.5 data-[state=active]:bg-background data-[state=active]:shadow-sm">
            <BarChart3 className="w-3.5 h-3.5" /> Status Dashboard
          </TabsTrigger>
        </TabsList>

        <TabsContent value="search" className="mt-4">
          <CKYCSearchTab />
        </TabsContent>
        <TabsContent value="bulk" className="mt-4">
          <BulkUploadTab />
        </TabsContent>
        <TabsContent value="extraction" className="mt-4">
          <KYCExtractionTab />
        </TabsContent>
        <TabsContent value="remediation" className="mt-4">
          <KYCRemediationTab />
        </TabsContent>
        <TabsContent value="dashboard" className="mt-4">
          <StatusDashboardTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
