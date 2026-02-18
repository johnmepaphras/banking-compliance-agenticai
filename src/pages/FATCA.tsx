import { ModulePage } from "@/components/ModulePage";
import { Globe } from "lucide-react";

export default function FATCA() {
  return (
    <ModulePage
      icon={Globe}
      title="FATCA / CRS Reporting"
      subtitle="Automated CBDT FATCA and OECD CRS compliance reporting"
      phase="Phase 11"
      description="End-to-end FATCA (US) and CRS (OECD) compliance reporting integrated with CBDT's reporting portal. Automates identification of reportable accounts, self-certification management, XML schema generation, and submission tracking for Indian financial institutions."
      features={[
        "FATCA/CRS account classification — Reportable, Non-Reportable, Undocumented",
        "Self-certification form management and tracking (W-8, W-9, CRS Form)",
        "Due diligence workflow — pre-existing and new account procedures",
        "CBDT FATCA portal integration for direct submission",
        "CRS XML schema v2.0 generation with digital signature",
        "Reportable jurisdiction management (100+ CRS partner countries)",
        "Audit trail for all classification changes and submissions",
        "Annual compliance calendar with CBDT deadline tracking",
      ]}
      stats={[
        { label: "Reportable Accounts", value: "842" },
        { label: "Pending Self-Cert", value: "124" },
        { label: "CRS Countries", value: "100+" },
        { label: "Next Filing", value: "31 May" },
      ]}
    />
  );
}
