import { useState } from "react";
import {
  Settings,
  Users,
  Shield,
  Bell,
  CreditCard,
  Globe,
  Link2,
  FlaskConical,
  CheckCircle2,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth, MOCK_USERS, type UserRole } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";

import { InstitutionProfileTab } from "@/components/settings/InstitutionProfileTab";
import { UserManagementTab } from "@/components/settings/UserManagementTab";
import { IntegrationsTab } from "@/components/settings/IntegrationsTab";
import { SecurityTab } from "@/components/settings/SecurityTab";
import { NotificationsTab } from "@/components/settings/NotificationsTab";
import { BillingTab } from "@/components/settings/BillingTab";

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
      <div className="px-5 py-4 border-b border-amber-200 dark:border-amber-700/40 flex items-start gap-3">
        <div className="w-8 h-8 rounded-lg bg-amber-500/15 flex items-center justify-center shrink-0 mt-0.5">
          <FlaskConical size={16} className="text-amber-600 dark:text-amber-400" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-amber-800 dark:text-amber-300 text-sm">Dev: Switch Role</h3>
            <span className="px-1.5 py-0.5 bg-amber-200 dark:bg-amber-800/50 text-amber-700 dark:text-amber-400 text-2xs font-bold rounded uppercase tracking-wide">Dev Only</span>
          </div>
          <p className="text-amber-700/70 dark:text-amber-400/70 text-xs mt-0.5">
            Instantly switch between roles to test RBAC access controls.
          </p>
        </div>
      </div>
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
              <div className="flex items-center gap-2.5 mb-2">
                <div className={cn(
                  "w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black shrink-0",
                  isActive ? "bg-amber-500 text-white" : "bg-amber-200 dark:bg-amber-800/50 text-amber-700 dark:text-amber-300"
                )}>
                  {mockUser.initials}
                </div>
                <p className="text-sm font-semibold text-amber-900 dark:text-amber-200 leading-none truncate">{mockUser.name}</p>
                {(isActive || justSwitched) && <CheckCircle2 size={15} className="ml-auto shrink-0 text-amber-600 dark:text-amber-400" />}
              </div>
              <p className="text-xs font-bold text-amber-700 dark:text-amber-400 mb-1">{mockUser.roleLabel}</p>
              <p className="text-2xs text-amber-600/70 dark:text-amber-500 font-mono truncate">{mockUser.email}</p>
              {isActive && (
                <div className="mt-2 pt-2 border-t border-amber-300/50 dark:border-amber-700/30">
                  <span className="text-2xs font-semibold text-amber-600 dark:text-amber-400 uppercase tracking-wide">✓ Active Session</span>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ── Page ── */
export default function SettingsPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-foreground tracking-tight flex items-center gap-2.5">
          <Settings size={22} className="text-primary" />
          Settings
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          System configuration, user management, and platform preferences.
        </p>
      </div>

      {/* Dev Role Switcher */}
      <DevRoleSwitcher />

      {/* Tabs */}
      <Tabs defaultValue="institution" className="w-full">
        <TabsList className="bg-muted/50 border border-border w-full justify-start overflow-x-auto flex-nowrap h-10">
          <TabsTrigger value="institution" className="text-xs gap-1.5"><Globe size={13} /> Institution Profile</TabsTrigger>
          <TabsTrigger value="users" className="text-xs gap-1.5"><Users size={13} /> User Management</TabsTrigger>
          <TabsTrigger value="integrations" className="text-xs gap-1.5"><Link2 size={13} /> Integrations</TabsTrigger>
          <TabsTrigger value="security" className="text-xs gap-1.5"><Shield size={13} /> Security</TabsTrigger>
          <TabsTrigger value="notifications" className="text-xs gap-1.5"><Bell size={13} /> Notifications</TabsTrigger>
          <TabsTrigger value="billing" className="text-xs gap-1.5"><CreditCard size={13} /> Billing</TabsTrigger>
        </TabsList>

        <TabsContent value="institution" className="mt-4"><InstitutionProfileTab /></TabsContent>
        <TabsContent value="users" className="mt-4"><UserManagementTab /></TabsContent>
        <TabsContent value="integrations" className="mt-4"><IntegrationsTab /></TabsContent>
        <TabsContent value="security" className="mt-4"><SecurityTab /></TabsContent>
        <TabsContent value="notifications" className="mt-4"><NotificationsTab /></TabsContent>
        <TabsContent value="billing" className="mt-4"><BillingTab /></TabsContent>
      </Tabs>
    </div>
  );
}
