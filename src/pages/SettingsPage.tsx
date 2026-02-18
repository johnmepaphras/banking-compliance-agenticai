import { ModulePage } from "@/components/ModulePage";
import { Settings } from "lucide-react";

export default function SettingsPage() {
  return (
    <ModulePage
      icon={Settings}
      title="Settings"
      subtitle="System configuration, user management, and platform preferences"
      phase="Phase 13"
      description="Central settings hub for NiyamIQ platform configuration. Manage user roles and permissions, configure institution-specific thresholds and typologies, set up API integrations, manage notification preferences, and control data retention and security policies."
      features={[
        "Role-Based Access Control (RBAC) — Junior to Principal Officer",
        "Institution profile — entity type, regulator, UIDAI mapping",
        "Detection rule thresholds — amount limits, velocity triggers, geo-zones",
        "API configuration — CERSAI, FIU-IND, NESL, CBDT portal credentials",
        "Notification routing — email, SMS, in-app by alert severity",
        "Data retention policy — configurable per regulation requirement",
        "Two-factor authentication enforcement by role level",
        "IP whitelist and session timeout configuration",
      ]}
    />
  );
}
