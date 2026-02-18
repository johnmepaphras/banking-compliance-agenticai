import { ModulePage } from "@/components/ModulePage";
import { Shield } from "lucide-react";

export default function AMLMonitoring() {
  return (
    <ModulePage
      icon={Shield}
      title="AML & Transaction Monitoring"
      subtitle="AI-powered suspicious transaction detection and STR management"
      phase="Phase 4"
      description="Real-time transaction monitoring across all payment channels with 120+ pre-built typologies. The investigation workbench enables analysts to review transaction timelines, customer KYC profiles, geographic heatmaps, and build evidence packages for STR filing — all within a single screen."
      features={[
        "Real-time alert triage with AI-assigned risk scores (0–100)",
        "Transaction Timeline with structuring, velocity & geo-anomaly flags",
        "Investigation Workbench — KYC panel, network graph, evidence notes",
        "AI-recommended next steps (Escalate to SAR / Close as False Positive)",
        "Pipeline Bottleneck Visualiser with Red Zone identification",
        "Auto-Balance Load across analyst team using AI workload distribution",
        "120+ detection rules covering PMLA, FATF & RBI typologies",
        "CTR generation for transactions > ₹10 lakh in cash",
      ]}
      stats={[
        { label: "Open Alerts", value: "124" },
        { label: "Under Review", value: "38" },
        { label: "STRs Filed", value: "48" },
        { label: "False Positive %", value: "14.2%" },
      ]}
    />
  );
}
