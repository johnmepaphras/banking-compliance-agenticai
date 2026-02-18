import { ModulePage } from "@/components/ModulePage";
import { CreditCard } from "lucide-react";

export default function SpendManagement() {
  return (
    <ModulePage
      icon={CreditCard}
      title="Spend Management"
      subtitle="Compliance operations expenditure tracking and budget control"
      phase="Phase 11"
      description="Tracks and manages all expenditure related to compliance operations including regulatory filing fees, external legal counsel, audit costs, technology subscriptions, and training spend. Provides budget vs. actuals reporting and cost centre allocation for compliance team heads."
      features={[
        "Compliance spend budget vs. actuals dashboard by quarter",
        "Regulatory fee tracking — FIU-IND, SEBI, RBI, IRDAI, CBDT",
        "External counsel and vendor invoice management",
        "Cost centre allocation across AML, KYC, Audit, and Ops teams",
        "Automated spend alerts when budget threshold exceeded",
        "Annual compliance cost report for Board and Audit Committee",
        "Integration with ERP/SAP for seamless GL posting",
        "ROI analysis on technology vs. manual compliance cost savings",
      ]}
      stats={[
        { label: "YTD Spend", value: "₹84L" },
        { label: "Budget Utilized", value: "68%" },
        { label: "Open Invoices", value: "12" },
        { label: "Cost Centres", value: "6" },
      ]}
    />
  );
}
