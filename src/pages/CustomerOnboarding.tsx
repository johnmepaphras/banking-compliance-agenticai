import { ModulePage } from "@/components/ModulePage";
import { Users } from "lucide-react";

export default function CustomerOnboarding() {
  return (
    <ModulePage
      icon={Users}
      title="Customer Onboarding"
      subtitle="Digital KYC-compliant onboarding workflow for BFSI institutions"
      phase="Phase 12"
      description="End-to-end digital customer onboarding journey with integrated KYC, CKYC, AML, and sanctions screening at the point of origination. Ensures zero regulatory gaps from Day 1 with straight-through processing for low-risk customers and enhanced due diligence triggers for high-risk cases."
      features={[
        "Configurable onboarding journey by customer segment (Retail, Corporate, MSME)",
        "Integrated Aadhaar eKYC, PAN verification, and V-CIP (video KYC)",
        "Real-time sanctions and PEP screening during onboarding",
        "CKYC check — link existing record or create new with CERSAI",
        "Dynamic risk rating at onboarding with automatic CDD/EDD trigger",
        "Straight-through processing for Low risk — zero manual intervention",
        "Senior Officer approval workflow for High risk onboarding",
        "Digital consent management — FATCA, CRS, PMLA declarations",
      ]}
      stats={[
        { label: "Onboarded (MTD)", value: "1,842" },
        { label: "STP Rate", value: "78%" },
        { label: "EDD Triggered", value: "42" },
        { label: "Avg. TAT", value: "4.2min" },
      ]}
    />
  );
}
