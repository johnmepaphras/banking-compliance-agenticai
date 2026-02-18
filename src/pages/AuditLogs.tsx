import { ModulePage } from "@/components/ModulePage";
import { History } from "lucide-react";

export default function AuditLogs() {
  return (
    <ModulePage
      icon={History}
      title="Audit Logs"
      subtitle="Immutable audit trail for all compliance actions and system events"
      phase="Phase 13"
      description="Complete, immutable audit log for every action performed within NiyamIQ — from alert triage decisions and STR filings to configuration changes and user login events. Designed for regulator inspections, internal audit reviews, and forensic investigations with advanced search and export capabilities."
      features={[
        "Immutable event log with tamper-evident cryptographic hashing",
        "Full-text search across all audit events with date range filtering",
        "User action tracking — who did what, when, from which IP",
        "Alert lifecycle audit — from trigger to close / STR filing",
        "Configuration change log — rules engine, thresholds, risk parameters",
        "RBAC access log — login, failed attempts, role changes, approvals",
        "Export for regulator inspection: PDF, CSV, signed XML",
        "Retention policy management (7-year default per PMLA requirement)",
      ]}
      stats={[
        { label: "Events (Today)", value: "12,840" },
        { label: "Events (Total)", value: "4.2M" },
        { label: "Retention", value: "7 Years" },
        { label: "Export Ready", value: "Yes" },
      ]}
    />
  );
}
