import { useState } from "react";
import {
  Settings,
  Users,
  Shield,
  Bell,
  Database,
  Key,
  Globe,
  Clock,
  ChevronRight,
  CheckCircle2,
  FlaskConical,
} from "lucide-react";
import { useAuth, MOCK_USERS, type UserRole } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";

/* ── Section wrapper ── */
function SettingsSection({
  title,
  description,
  icon: Icon,
  children,
}: {
  title: string;
  description: string;
  icon: React.ElementType;
  children?: React.ReactNode;
}) {
  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden">
      <div className="px-5 py-4 border-b border-border flex items-start gap-3">
        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
          <Icon size={16} className="text-primary" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground text-sm">{title}</h3>
          <p className="text-muted-foreground text-xs mt-0.5">{description}</p>
        </div>
      </div>
      {children && <div className="divide-y divide-border">{children}</div>}
    </div>
  );
}

/* ── Setting row ── */
function SettingRow({
  label,
  value,
  action,
}: {
  label: string;
  value?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between px-5 py-3.5 gap-4">
      <div className="min-w-0">
        <p className="text-sm font-medium text-foreground">{label}</p>
        {value && <p className="text-xs text-muted-foreground mt-0.5">{value}</p>}
      </div>
      {action ?? (
        <button className="text-muted-foreground hover:text-foreground transition-colors shrink-0">
          <ChevronRight size={16} />
        </button>
      )}
    </div>
  );
}

/* ── Dev: Role Switcher ── */
function DevRoleSwitcher() {
  const { user, switchRole } = useAuth();
  const [switched, setSwitched] = useState<UserRole | null>(null);

  const handleSwitch = (role: UserRole) => {
    switchRole(role);
    setSwitched(role);
    setTimeout(() => setSwitched(null), 2000);
  };

  if (!user) return null;

  return (
    <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700/40 rounded-xl overflow-hidden">
      {/* Header */}
      <div className="px-5 py-4 border-b border-amber-200 dark:border-amber-700/40 flex items-start gap-3">
        <div className="w-8 h-8 rounded-lg bg-amber-500/15 flex items-center justify-center shrink-0 mt-0.5">
          <FlaskConical size={16} className="text-amber-600 dark:text-amber-400" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-amber-800 dark:text-amber-300 text-sm">
              Dev: Switch Role
            </h3>
            <span className="px-1.5 py-0.5 bg-amber-200 dark:bg-amber-800/50 text-amber-700 dark:text-amber-400 text-2xs font-bold rounded uppercase tracking-wide">
              Dev Only
            </span>
          </div>
          <p className="text-amber-700/70 dark:text-amber-400/70 text-xs mt-0.5">
            Instantly switch between roles to test RBAC access controls. Changes persist in localStorage.
          </p>
        </div>
      </div>

      {/* Role cards */}
      <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {MOCK_USERS.map((mockUser) => {
          const isActive = user.role === mockUser.role;
          const justSwitched = switched === mockUser.role;

          return (
            <button
              key={mockUser.role}
              onClick={() => handleSwitch(mockUser.role)}
              disabled={isActive}
              className={cn(
                "text-left p-3.5 rounded-lg border transition-all duration-150",
                isActive
                  ? "border-amber-400 dark:border-amber-500 bg-amber-100 dark:bg-amber-800/30 cursor-default"
                  : "border-amber-200 dark:border-amber-700/40 bg-white dark:bg-amber-950/20 hover:border-amber-400 hover:shadow-sm"
              )}
            >
              {/* Role avatar + name */}
              <div className="flex items-center gap-2.5 mb-2">
                <div
                  className={cn(
                    "w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black shrink-0",
                    isActive
                      ? "bg-amber-500 text-white"
                      : "bg-amber-200 dark:bg-amber-800/50 text-amber-700 dark:text-amber-300"
                  )}
                >
                  {mockUser.initials}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-amber-900 dark:text-amber-200 leading-none truncate">
                    {mockUser.name}
                  </p>
                </div>
                {(isActive || justSwitched) && (
                  <CheckCircle2 size={15} className="ml-auto shrink-0 text-amber-600 dark:text-amber-400" />
                )}
              </div>

              {/* Role label */}
              <p className="text-xs font-bold text-amber-700 dark:text-amber-400 mb-1">
                {mockUser.roleLabel}
              </p>

              {/* Email */}
              <p className="text-2xs text-amber-600/70 dark:text-amber-500 font-mono truncate">
                {mockUser.email}
              </p>

              {/* Password */}
              <p className="text-2xs text-amber-600/60 dark:text-amber-500/70 font-mono mt-0.5 truncate">
                pw: {mockUser.password}
              </p>

              {isActive && (
                <div className="mt-2 pt-2 border-t border-amber-300/50 dark:border-amber-700/30">
                  <span className="text-2xs font-semibold text-amber-600 dark:text-amber-400 uppercase tracking-wide">
                    ✓ Active Session
                  </span>
                </div>
              )}
            </button>
          );
        })}
      </div>

      <div className="px-5 pb-4 text-xs text-amber-600/70 dark:text-amber-500/70">
        💡 After switching, navigate to any page to see RBAC filters applied to the sidebar.
      </div>
    </div>
  );
}

/* ── Page ── */
export default function SettingsPage() {
  const { user } = useAuth();

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-black text-foreground tracking-tight flex items-center gap-2.5">
          <Settings size={22} className="text-primary" />
          Settings
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          System configuration, user management, and platform preferences.
        </p>
      </div>

      {/* Dev Role Switcher — always first */}
      <DevRoleSwitcher />

      {/* User & Access */}
      <SettingsSection
        icon={Users}
        title="User & Role Management"
        description="Manage user accounts, role assignments, and access permissions."
      >
        <SettingRow
          label="Current User"
          value={user ? `${user.name} · ${user.email}` : "—"}
        />
        <SettingRow
          label="Current Role"
          value={user?.roleLabel}
        />
        <SettingRow
          label="Role-Based Access Control (RBAC)"
          value="Junior Analyst → Principal Officer — 5 role tiers"
        />
        <SettingRow
          label="Two-Factor Authentication"
          value="Enforced for Senior Analyst and above"
        />
      </SettingsSection>

      {/* Institution */}
      <SettingsSection
        icon={Globe}
        title="Institution Profile"
        description="Entity type, regulator mapping, and UIDAI configuration."
      >
        <SettingRow
          label="Institution"
          value={user ? `${user.institution} — ${user.institutionType}` : "—"}
        />
        <SettingRow label="Regulatory Body" value="RBI · FIU-IND · SEBI · IRDAI" />
        <SettingRow label="UIDAI API Integration" value="AUA/KUA license configured" />
        <SettingRow label="FIU-IND Reporting ID" value="FIU-IN-NBF-2024-0091" />
      </SettingsSection>

      {/* Detection Rules */}
      <SettingsSection
        icon={Shield}
        title="Detection Rule Thresholds"
        description="Amount limits, velocity triggers, and geo-zone configuration."
      >
        <SettingRow label="Cash Threshold (PMLA)" value="₹10,00,000 (configurable)" />
        <SettingRow label="STR Auto-escalation Threshold" value="Risk Score ≥ 85" />
        <SettingRow label="Velocity Rule Window" value="30-day rolling" />
        <SettingRow label="Geo-zone Restrictions" value="42 high-risk jurisdictions flagged" />
      </SettingsSection>

      {/* API Configuration */}
      <SettingsSection
        icon={Key}
        title="API Configuration"
        description="CERSAI, FIU-IND, NESL, and CBDT portal credentials."
      >
        <SettingRow
          label="FIU-IND API"
          value="Connected · Last sync 2 hours ago"
          action={
            <span className="text-xs font-semibold text-status-active px-2 py-0.5 bg-status-active/10 rounded-full">
              Live
            </span>
          }
        />
        <SettingRow
          label="CERSAI Integration"
          value="Connected · SARFAESI compliant"
          action={
            <span className="text-xs font-semibold text-status-active px-2 py-0.5 bg-status-active/10 rounded-full">
              Live
            </span>
          }
        />
        <SettingRow label="CBDT e-Filing Portal" value="Income Tax compliance reporting" />
        <SettingRow label="NESL API" value="Insolvency & Bankruptcy Board of India" />
      </SettingsSection>

      {/* Notifications */}
      <SettingsSection
        icon={Bell}
        title="Notification Routing"
        description="Email, SMS, and in-app alerts by severity."
      >
        <SettingRow label="High-Risk Alerts" value="Email + SMS + In-App (immediate)" />
        <SettingRow label="STR Filing Deadline" value="Email 72h before + In-App" />
        <SettingRow label="System Events" value="In-App only" />
        <SettingRow label="Audit Reports" value="Email (weekly digest)" />
      </SettingsSection>

      {/* Data Retention */}
      <SettingsSection
        icon={Database}
        title="Data Retention Policy"
        description="Retention periods configured per regulatory requirement."
      >
        <SettingRow label="Transaction Records" value="10 years (PMLA mandate)" />
        <SettingRow label="Audit Logs" value="7 years (default)" />
        <SettingRow label="KYC Documents" value="5 years post account closure" />
        <SettingRow label="STR Filing Records" value="Permanent (never purged)" />
      </SettingsSection>

      {/* Session & Security */}
      <SettingsSection
        icon={Clock}
        title="Session & Security"
        description="IP whitelist, session timeouts, and device management."
      >
        <SettingRow label="Session Timeout" value="30 minutes (idle)" />
        <SettingRow label="IP Whitelist" value="12 approved IP ranges" />
        <SettingRow label="Concurrent Sessions" value="1 active session per user" />
        <SettingRow label="Password Policy" value="Min 12 chars · 90-day rotation" />
      </SettingsSection>
    </div>
  );
}
