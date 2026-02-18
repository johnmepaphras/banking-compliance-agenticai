import { ModulePage } from "@/components/ModulePage";
import { UserCheck } from "lucide-react";

export default function KYC() {
  return (
    <ModulePage
      icon={UserCheck}
      title="KYC & CKYC"
      subtitle="CERSAI CKYC integration with real-time de-duplication and record management"
      phase="Phase 8"
      description="Comprehensive KYC management with CERSAI CKYC registry integration. Enables automated CKYC record upload, download, de-duplication, and update workflows. Full CDD and EDD support with document management, periodic review scheduler, and regulator-ready audit output."
      features={[
        "CERSAI CKYC API integration — upload, download, search, update",
        "Real-time de-duplication against CKYC registry (14-digit KYC number)",
        "Document vault: PAN, Aadhaar (masked), address proof, photo",
        "CDD workflow for standard-risk customers with checklist tracking",
        "EDD workflow for High/Very High risk with Senior Officer approval",
        "Periodic KYC review scheduler with automated customer notifications",
        "Bulk CKYC upload for onboarded customers (CSV / XML)",
        "CKYC compliance dashboard — pending, completed, exceptions",
      ]}
      stats={[
        { label: "CKYC Linked", value: "18,420" },
        { label: "Pending Upload", value: "142" },
        { label: "Exceptions", value: "28" },
        { label: "EDD Active", value: "67" },
      ]}
    />
  );
}
