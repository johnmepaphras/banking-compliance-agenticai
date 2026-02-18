import { ModulePage } from "@/components/ModulePage";
import { BarChart2 } from "lucide-react";

export default function RiskRating() {
  return (
    <ModulePage
      icon={BarChart2}
      title="Risk Rating"
      subtitle="Dynamic customer risk scoring with CDD / EDD triggers"
      phase="Phase 6"
      description="ML-driven customer risk rating engine that dynamically scores each customer based on transaction behaviour, geographic exposure, product type, customer category, and PEP/sanctions status. Automatic CDD/EDD escalation triggers and periodic review scheduling ensure ongoing compliance."
      features={[
        "Dynamic risk score (Low / Medium / High / Very High) with explainability",
        "Multi-factor scoring: geography, transactions, PEP, customer type, product",
        "Automatic CDD trigger at onboarding and on risk re-rating event",
        "EDD workflow for High and Very High risk customers",
        "Periodic review scheduler (annual/semi-annual based on risk tier)",
        "Risk migration reports — customers moving between risk tiers",
        "BFSI segment-specific models: Retail, Corporate, NBFC, Stockbroker",
        "Audit trail for every score change with model version tracking",
      ]}
      stats={[
        { label: "High Risk", value: "842" },
        { label: "Medium Risk", value: "4,210" },
        { label: "Low Risk", value: "12,840" },
        { label: "EDD Pending", value: "67" },
      ]}
    />
  );
}
