import { ModulePage } from "@/components/ModulePage";
import { FileText } from "lucide-react";

export default function STRFiling() {
  return (
    <ModulePage
      icon={FileText}
      title="STR / CTR Filing"
      subtitle="Regulatory reporting to FIU-IND with team performance analytics"
      phase="Phase 7"
      description="End-to-end Suspicious Transaction Report (STR) and Cash Transaction Report (CTR) workflow from alert investigation to FIU-IND submission. Includes the AI STR Analytics Dashboard, Team Performance Leaderboard, Investigation Pipeline Bottleneck Visualiser, and Auto-Balance Load feature."
      features={[
        "STR drafting wizard with pre-populated KYC and transaction data",
        "CTR auto-generation for cash transactions > ₹10 lakh",
        "FIU-IND XML schema validation and digital signature",
        "STR Analytics Dashboard — filing trends, rule efficacy, analyst workload",
        "Team Performance Leaderboard with seniority tags and audit scores",
        "Investigation Pipeline Bottleneck Visualiser with Red Zone alerts",
        "AI-driven workload distribution with Auto-Balance Load",
        "Regulatory XML, PDF, and CSV export with compliance timestamping",
      ]}
      stats={[
        { label: "STRs Filed (MTD)", value: "48" },
        { label: "Avg Filing Time", value: "3.8d" },
        { label: "Regulatory Backlog", value: "124" },
        { label: "Rejection Rate", value: "0.0%" },
      ]}
    />
  );
}
