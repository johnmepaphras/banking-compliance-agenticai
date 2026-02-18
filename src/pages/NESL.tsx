import { ModulePage } from "@/components/ModulePage";
import { Database } from "lucide-react";

export default function NESL() {
  return (
    <ModulePage
      icon={Database}
      title="NESL — Information Utility"
      subtitle="National E-Governance Services Ltd. insolvency record management"
      phase="Phase 11"
      description="Manages debt record filings and verification with National E-Governance Services Ltd. (NESL) — India's designated Information Utility under the Insolvency and Bankruptcy Code (IBC). Enables lenders to file, update, and verify financial information of borrowers for insolvency proceedings."
      features={[
        "Debt record upload to NESL in prescribed XML format",
        "Borrower verification and consent management workflow",
        "Financial creditor claim filing for insolvency proceedings (IBC Sec. 7)",
        "Real-time status tracking of filed records at NESL portal",
        "NeSL API integration for automated record push and pull",
        "Periodic debt position reporting and reconciliation",
        "Alert on borrower insolvency filing — early warning system",
        "Audit trail for all IU submissions with timestamped acknowledgements",
      ]}
      stats={[
        { label: "Records Filed", value: "2,840" },
        { label: "Pending Consent", value: "18" },
        { label: "IBC Alerts", value: "4" },
        { label: "Last Sync", value: "2h ago" },
      ]}
    />
  );
}
