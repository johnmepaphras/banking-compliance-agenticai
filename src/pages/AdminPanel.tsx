import React, { useState, useMemo } from "react";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge, badgeVariants } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Separator } from "@/components/ui/separator";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ConfirmModal } from "@/components/ui/confirm-modal";
import { DataTableWrapper } from "@/components/ui/data-table-wrapper";

// --- MOCK DATA ---

// Mock User Roles/Status for styling
type UserRole = "Administrator" | "Manager" | "Auditor" | "Standard";
type Status = "Active" | "Inactive" | "Suspended";

interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  department: string;
  institution: string;
  status: Status;
  twoFactor: boolean;
  lastActive: string;
}

const MOCK_USERS: User[] = [
  { id: 1, name: "Alice Johnson", email: "alice.j@niyam.com", role: "Administrator", department: "IT", institution: "HQ", status: "Active", twoFactor: true, lastActive: "2 minutes ago" },
  { id: 2, name: "Bob Smith", email: "bob.s@niyam.com", role: "Manager", department: "Compliance", institution: "Branch A", status: "Active", twoFactor: true, lastActive: "1 hour ago" },
  { id: 3, name: "Charlie Brown", email: "charlie.b@niyam.com", role: "Standard", department: "Operations", institution: "Branch B", status: "Inactive", twoFactor: false, lastActive: "3 days ago" },
  { id: 4, name: "Diana Prince", email: "diana.p@niyam.com", role: "Auditor", department: "Internal Audit", institution: "HQ", status: "Active", twoFactor: true, lastActive: "5 minutes ago" },
];

// Mock Module Configuration
interface ModuleConfig {
  id: string;
  name: string;
  isActive: boolean;
  lastConfiguredBy: string;
  lastConfiguredDate: string;
}

const MODULES: ModuleConfig[] = [
  { id: "AML", name: "AML Transaction Monitoring", isActive: true, lastConfiguredBy: "Alice Johnson", lastConfiguredDate: "2026-02-01" },
  { id: "NS", name: "Name Screening", isActive: true, lastConfiguredBy: "Bob Smith", lastConfiguredDate: "2026-01-15" },
  { id: "RR", name: "Risk Rating & Periodic Review", isActive: true, lastConfiguredBy: "Alice Johnson", lastConfiguredDate: "2026-02-10" },
  { id: "STRICT", name: "STR / CTR Filing", isActive: false, lastConfiguredBy: "System", lastConfiguredDate: "2025-12-01" },
  { id: "KYC", name: "KYC & CKYC", isActive: true, lastConfiguredBy: "Bob Smith", lastConfiguredDate: "2026-02-15" },
  { id: "AM", name: "Aadhaar Image Masking", isActive: true, lastConfiguredBy: "Charlie Brown", lastConfiguredDate: "2026-02-01" },
  { id: "PIT", name: "Insider Trading / PIT", isActive: false, lastConfiguredBy: "Alice Johnson", lastConfiguredDate: "2026-01-01" },
  { id: "FATCA", name: "FATCA / CRS Reporting", isActive: true, lastConfiguredBy: "Diana Prince", lastConfiguredDate: "2026-02-20" },
  { id: "IU", name: "Information Utility (NESL)", isActive: false, lastConfiguredBy: "System", lastConfiguredDate: "2025-11-01" },
  { id: "SM", name: "Spend Management", isActive: true, lastConfiguredBy: "Bob Smith", lastConfiguredDate: "2026-02-18" },
  { id: "CO", name: "Customer Onboarding", isActive: true, lastConfiguredBy: "Alice Johnson", lastConfiguredDate: "2026-02-19" },
];

// Mock API Keys
interface ApiKey {
    keyId: string;
    createdBy: string;
    createdDate: string;
    lastUsed: string;
    permissionsScope: string;
}

const MOCK_API_KEYS: ApiKey[] = [
    { keyId: "key-0a1b2c3d4e", createdBy: "Bob Smith", createdDate: "2026-01-05", lastUsed: "2026-02-22", permissionsScope: "AML_READ, KYC_WRITE" },
    { keyId: "key-f5e4d3c2b1", createdBy: "Diana Prince", createdDate: "2026-02-10", lastUsed: "Never", permissionsScope: "AUDIT_READ" },
];

// Mock Admin Log
interface AdminAction {
    id: number;
    timestamp: string;
    admin: string;
    action: string;
    target: string;
}

const MOCK_ADMIN_LOGS: AdminAction[] = [
    { id: 1, timestamp: "2026-02-23 10:01:15", admin: "Alice Johnson", action: "Role Change", target: "Charlie Brown -> Standard" },
    { id: 2, timestamp: "2026-02-23 09:55:02", admin: "Bob Smith", action: "Module Toggle", target: "STR / CTR Filing (Deactivated)" },
    { id: 3, timestamp: "2026-02-23 08:10:45", admin: "Alice Johnson", action: "User Deactivated", target: "charlie.b@niyam.com" },
    { id: 4, timestamp: "2026-02-22 17:30:10", admin: "Diana Prince", action: "API Key Revoked", target: "key-b1a2c3d4e5" },
    { id: 5, timestamp: "2026-02-22 15:00:00", admin: "Bob Smith", action: "Configuration Update", target: "Spend Management" },
];


// --- UI COMPONENTS ---

const AdminHeader = ({ title, subtitle }: { title: string; subtitle: string }) => (
  <div className="mb-6">
    <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
    <p className="text-sm text-muted-foreground">{subtitle}</p>
    <Separator className="mt-4" />
  </div>
);

// Helper for role/status badges
const getStatusBadge = (status: Status) => {
  const variant = status === "Active" ? "default" : status === "Inactive" ? "secondary" : "destructive";
  return <Badge variant={variant}>{status}</Badge>;
};

// --- TAB 1: OVERVIEW ---

const OverviewTab = () => (
  <div className="space-y-6">
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Active Users</CardTitle>
          <Badge variant="default">Current</Badge>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{MOCK_USERS.filter(u => u.status === 'Active').length}</div>
          <p className="text-xs text-muted-foreground">Total active users</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Modules Active</CardTitle>
          <Badge variant="default">{MODULES.filter(m => m.isActive).length} / {MODULES.length}</Badge>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{MODULES.filter(m => m.isActive).length}</div>
          <p className="text-xs text-muted-foreground">Total modules enabled</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">API Calls Today</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">1,452</div>
          <p className="text-xs text-muted-foreground">vs. 1,200 yesterday</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">System Status</CardTitle>
        </CardHeader>
        <CardContent>
          <Badge variant="default" className="bg-green-500 hover:bg-green-600">All Green</Badge>
          <p className="text-xs text-muted-foreground mt-2">No critical incidents</p>
        </CardContent>
      </Card>
    </div>

    {/* Usage by module bar chart */}
    <Card>
      <CardHeader>
        <CardTitle>Usage by Module (Last 7 Days)</CardTitle>
        <CardDescription>Which modules are used most</CardDescription>
      </CardHeader>
      <CardContent className="h-64 flex items-end gap-4 p-2">
        {/* Placeholder for Bar Chart */}
        {[{ name: "AML", usage: 850 }, { name: "KYC", usage: 520 }, { name: "Name Screening", usage: 410 }, { name: "Risk Rating", usage: 290 }, { name: "Spend Mgmt", usage: 150 }].map((item, index) => (
          <div key={item.name} className="flex flex-col items-center w-full h-full justify-end">
            <div
              className="w-full rounded-t-sm bg-blue-500 transition-all duration-500 hover:bg-blue-600 cursor-pointer"
              style={{ height: `${(item.usage / 1000) * 100}%` }}
              title={`${item.name}: ${item.usage} transactions`}
            ></div>
            <span className="text-xs mt-1 truncate max-w-[60px]">{item.name}</span>
          </div>
        ))}
      </CardContent>
    </Card>

    <div className="grid gap-4 lg:grid-cols-2">
        {/* User activity heatmap */}
        <Card>
            <CardHeader>
                <CardTitle>User Activity Heatmap</CardTitle>
                <CardDescription>Last 30 days</CardDescription>
            </CardHeader>
            <CardContent className="h-64 p-2">
                {/* Placeholder for Heatmap - 5 weeks x 7 days structure */}
                <div className="grid grid-cols-7 gap-1 h-full">
                    {Array(30).fill(0).map((_, i) => {
                        const intensity = Math.floor(Math.random() * 5); // 0 (low) to 4 (high)
                        const colorClass = ['bg-gray-100', 'bg-green-100', 'bg-green-300', 'bg-green-500', 'bg-green-700'][intensity];
                        return (
                            <div
                                key={i}
                                className={`${colorClass} rounded-sm transition-colors hover:ring-2 hover:ring-primary`}
                                title={`Day ${i + 1} activity: ${intensity} units`}
                            />
                        );
                    })}
                </div>
            </CardContent>
        </Card>

        {/* Recent admin actions log */}
        <Card>
            <CardHeader>
                <CardTitle>Recent Admin Actions Log</CardTitle>
                <CardDescription>Last 10 actions</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[150px]">Time</TableHead>
                            <TableHead>Admin</TableHead>
                            <TableHead>Action Details</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {MOCK_ADMIN_LOGS.slice(0, 10).map((action) => (
                            <TableRow key={action.id}>
                                <TableCell className="text-xs text-muted-foreground">{action.timestamp.split(' ')[1]}</TableCell>
                                <TableCell className="font-medium">{action.admin}</TableCell>
                                <TableCell className="truncate max-w-[200px]">{action.action}: {action.target}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    </div>
  </div>
);

// --- TAB 2: USER MANAGEMENT ---

const UserManagementTab = () => {
  const [users, setUsers] = useState(MOCK_USERS);
  const [selectedUsers, setSelectedUsers] = useState<number[]>([]);
  const [actionRole, setActionRole] = useState<UserRole | ''>('');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [confirmModal, setConfirmModal] = useState<{isOpen: boolean; action: 'deactivate'|'role'|null; targetId: number|null; newRole?: UserRole}>({isOpen: false, action: null, targetId: null});

  const handleBulkAction = (action: 'activate' | 'deactivate' | 'export') => {
    if (selectedUsers.length === 0) return;
    
    if (action === 'export') {
        alert(`Export of ${selectedUsers.length} user details initiated (Audit Logged).`);
    } else if (action === 'deactivate') {
        setConfirmModal({isOpen: true, action: 'deactivate', targetId: null});
    } else {
        setUsers(prevUsers => prevUsers.map(u => 
            selectedUsers.includes(u.id) ? { ...u, status: 'Active' } : u
        ));
        setSelectedUsers([]);
    }
  };

  const executeDeactivate = () => {
      setUsers(prevUsers => prevUsers.map(u => 
          selectedUsers.includes(u.id) ? { ...u, status: 'Inactive' } : u
      ));
      setSelectedUsers([]);
  };

  const handleRoleChange = (userId: number, currentRole: UserRole) => {
    const newRole = currentRole === 'Administrator' ? 'Manager' : 'Administrator'; // Simple toggle for demo
    setConfirmModal({isOpen: true, action: 'role', targetId: userId, newRole});
  };

  const executeRoleChange = () => {
      if (confirmModal.targetId && confirmModal.newRole) {
          console.log(`Role change to ${confirmModal.newRole} submitted for User ${confirmModal.targetId}`);
      }
  };

  const allSelected = useMemo(() => selectedUsers.length === users.length && users.length > 0, [selectedUsers, users.length]);
  
  const paginatedUsers = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return users.slice(start, start + pageSize);
  }, [users, currentPage, pageSize]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex gap-2">
          <Button variant="default">Add User</Button>
          <Button variant="outline">Import Users (CSV)</Button>
        </div>
        <div className="flex gap-2 items-center">
            <Select onValueChange={(v) => setActionRole(v as UserRole)} value={actionRole}>
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Change Role To..." />
                </SelectTrigger>
                <SelectContent>
                    {([ "Administrator", "Manager", "Auditor", "Standard" ] as UserRole[]).map(role => (
                        <SelectItem key={role} value={role}>{role}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
            <Button 
                variant="secondary" 
                onClick={() => handleBulkAction('activate')} 
                disabled={selectedUsers.length === 0 || !actionRole}
            >
                Activate
            </Button>
            <Button 
                variant="destructive" 
                onClick={() => handleBulkAction('deactivate')} 
                disabled={selectedUsers.length === 0 || !actionRole}
            >
                Deactivate
            </Button>
            <Button 
                variant="outline" 
                onClick={() => handleBulkAction('export')} 
                disabled={selectedUsers.length === 0}
            >
                Export ({selectedUsers.length})
            </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
            <CardTitle>Full User Directory</CardTitle>
            <CardDescription>Directory with Name, Email, Role, Department, Institution, Status, 2FA, Last Active.</CardDescription>
        </CardHeader>
        <CardContent>
          <DataTableWrapper
             isEmpty={users.length === 0}
             totalItems={users.length}
             currentPage={currentPage}
             pageSize={pageSize}
             totalPages={Math.ceil(users.length / pageSize)}
             onPageChange={setCurrentPage}
             onPageSizeChange={setPageSize}
          >
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[10px]">
                    <input type="checkbox" checked={allSelected} onChange={() => {
                        if (allSelected) setSelectedUsers([]);
                        else setSelectedUsers(users.map(u => u.id));
                    }} className="rounded border-gray-300 text-primary focus:ring-primary" />
                </TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Institution</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-center">2FA</TableHead>
                <TableHead>Last Active</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedUsers.map((user) => (
                <TableRow key={user.id} data-state={user.status === 'Active' ? 'active' : 'inactive'}>
                  <TableCell className="text-center">
                    <input 
                        type="checkbox" 
                        checked={selectedUsers.includes(user.id)} 
                        onChange={() => setSelectedUsers(prev => 
                            prev.includes(user.id) ? prev.filter(id => id !== user.id) : [...prev, user.id]
                        )}
                        className="rounded border-gray-300 text-primary focus:ring-primary"
                    />
                  </TableCell>
                  <TableCell className="font-medium">{user.name}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{user.email}</TableCell>
                  <TableCell>
                    <Badge variant={user.role === 'Administrator' ? 'destructive' : user.role === 'Auditor' ? 'outline' : 'secondary'}>{user.role}</Badge>
                  </TableCell>
                  <TableCell className="text-sm">{user.institution}</TableCell>
                  <TableCell>{getStatusBadge(user.status)}</TableCell>
                  <TableCell className="text-center">{user.twoFactor ? 'Yes' : 'No'}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{user.lastActive}</TableCell>
                  <TableCell className="text-right">
                    <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => handleRoleChange(user.id, user.role)}
                        title="Initiate Role Change (Requester → Admin approval → Audit logged)"
                    >
                        Change Role
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          </DataTableWrapper>
        </CardContent>
      </Card>
      
      <ConfirmModal 
          isOpen={confirmModal.isOpen} 
          onClose={() => setConfirmModal({isOpen: false, action: null, targetId: null})}
          onConfirm={() => {
              if (confirmModal.action === 'deactivate') executeDeactivate();
              if (confirmModal.action === 'role') executeRoleChange();
          }}
          title={confirmModal.action === 'deactivate' ? "Deactivate Users" : "Change User Role"}
          description={
              confirmModal.action === 'deactivate' 
                ? `Are you sure you want to deactivate ${selectedUsers.length} user(s)? This action will be audit-logged.`
                : `Are you sure you want to change this user's role to ${confirmModal.newRole}? This requires secondary approval and will be audit-logged.`
          }
          variant="destructive"
          confirmText={confirmModal.action === 'deactivate' ? "Deactivate" : "Submit Request"}
      />
    </div>
  );
};

// --- TAB 3: MODULE CONFIGURATION ---

const ModuleConfigurationTab = () => {
  const [configs, setConfigs] = useState(MODULES);
  const [isMethodologyEditorOpen, setIsMethodologyEditorOpen] = useState(false);

  const handleToggle = (id: string) => {
    setConfigs(prev => prev.map(m => 
        m.id === id 
        ? { ...m, isActive: !m.isActive, lastConfiguredDate: new Date().toISOString().split('T')[0], lastConfiguredBy: "Current Admin" } 
        : m
    ));
    console.log(`Module ${id} toggled. Audit logged.`);
  };

  const RiskRatingMethodologyEditor = () => {
    const [weights, setWeights] = useState({ high: 50, medium: 30, low: 10 });
    const [reviewFreq, setReviewFreq] = useState({ high: '6 months', medium: '1 year', low: '2 years' });

    const handleWeightChange = (tier: string, value: string) => {
        const val = parseInt(value);
        if (!isNaN(val) && val >= 0 && val <= 100) {
            setWeights(prev => ({ ...prev, [tier]: val }));
        }
    };

    const handleSave = () => {
        // Simple validation check (not perfect for sum=100 but shows Admin interaction)
        const totalWeight = weights.high + weights.medium + weights.low;
        if (totalWeight !== 100) {
             console.warn(`Risk Methodology Save Attempted with weight total: ${totalWeight}. Should be 100.`);
        }
        console.log("Risk Methodology Saved & Audited:", { weights, reviewFreq });
        alert(`Risk Rating Methodology updated and audited (Admin Only action).`);
        setIsMethodologyEditorOpen(false);
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Risk Rating Methodology Editor (Admin Only)</CardTitle>
                <CardDescription>Edit score weights and review frequency per tier.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {/* Score Weights Editor */}
                <h4 className="font-semibold mt-4 border-b pb-2">Score Weights (Target sum: 100)</h4>
                <div className="grid grid-cols-3 gap-4">
                    {Object.keys(weights).map(tier => (
                        <div key={tier} className="flex flex-col space-y-1">
                            <label className="capitalize text-sm font-medium">{tier} Tier Score</label>
                            <Input 
                                type="number" 
                                value={weights[tier as keyof typeof weights]} 
                                onChange={(e) => handleWeightChange(tier, e.target.value)}
                                max={100}
                                min={0}
                            />
                            <p className="text-xs text-muted-foreground">Current Total: {weights.high + weights.medium + weights.low}</p>
                        </div>
                    ))}
                </div>
                
                {/* Review Frequency Editor */}
                <h4 className="font-semibold pt-4 border-b pb-2">Periodic Review Frequency</h4>
                <div className="grid grid-cols-3 gap-4">
                    {Object.keys(reviewFreq).map(tier => (
                        <div key={tier} className="flex flex-col space-y-1">
                            <label className="capitalize text-sm font-medium">{tier} Review Frequency</label>
                            <Select onValueChange={(v) => setReviewFreq(prev => ({...prev, [tier]: v}))} value={reviewFreq[tier as keyof typeof reviewFreq]}>
                                <SelectTrigger>
                                    <SelectValue placeholder={`Select ${tier} frequency`} />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="3 months">3 Months</SelectItem>
                                    <SelectItem value="6 months">6 Months</SelectItem>
                                    <SelectItem value="1 year">1 Year</SelectItem>
                                    <SelectItem value="2 years">2 Years</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    ))}
                </div>

                <div className="flex justify-end gap-2 pt-4">
                    <Button variant="outline" onClick={() => setIsMethodologyEditorOpen(false)}>Cancel</Button>
                    <Button onClick={handleSave} variant="destructive">Save & Audit</Button>
                </div>
            </CardContent>
        </Card>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Button onClick={() => setIsMethodologyEditorOpen(true)} variant="destructive">
            Risk Rating Methodology Editor
        </Button>
      </div>

      {isMethodologyEditorOpen && <RiskRatingMethodologyEditor />}

      <Card>
        <CardHeader>
          <CardTitle>Module Activation Status</CardTitle>
          <CardDescription>Table of all NiyamIQ modules with on/off toggle per institution (showing global toggle placeholder).</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[300px]">Module Name</TableHead>
                <TableHead className="text-center">Active Toggle</TableHead>
                <TableHead>Configuration</TableHead>
                <TableHead>Last Configured</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {configs.map((module) => (
                <TableRow key={module.id}>
                  <TableCell className="font-medium">{module.name}</TableCell>
                  <TableCell className="text-center">
                    <Button 
                        variant={module.isActive ? "default" : "outline"} 
                        size="sm" 
                        onClick={() => handleToggle(module.id)}
                        className={module.isActive ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'}
                    >
                        {module.isActive ? "Active" : "Inactive"}
                    </Button>
                  </TableCell>
                  <TableCell>
                    <Button variant="outline" size="sm" disabled={!module.isActive}>
                        Configure
                    </Button>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {module.lastConfiguredDate} by {module.lastConfiguredBy}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};


// --- TAB 4: DATA & INTEGRATIONS ---

const DataIntegrationsTab = () => {
    const [keys, setKeys] = useState(MOCK_API_KEYS);
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);

    const handleRevoke = (keyId: string) => {
        setKeys(prev => prev.filter(k => k.keyId !== keyId));
        alert(`API Key ${keyId} revoked. (Audit Logged)`);
    };

    const handleWebhookTest = (url: string) => {
        alert(`Test webhook sent to ${url}. Check logs for response.`);
    };
    
    const handleDataExport = (moduleName: string) => {
        alert(`Data export for ${moduleName} scheduled. Audit log entry created.`);
    };
    
    const paginatedKeys = useMemo(() => {
        const start = (currentPage - 1) * pageSize;
        return keys.slice(start, start + pageSize);
    }, [keys, currentPage, pageSize]);

    return (
        <div className="space-y-8">
            {/* API Keys */}
            <Card>
                <CardHeader>
                    <div className="flex justify-between items-center">
                        <CardTitle>API Keys</CardTitle>
                        <Button size="sm">Issue New Key</Button>
                    </div>
                    <CardDescription>Table of issued API keys — Key ID, Created By, Created Date, Last Used, Permissions Scope, Revoke button</CardDescription>
                </CardHeader>
                <CardContent>
                   <DataTableWrapper
                     isEmpty={keys.length === 0}
                     totalItems={keys.length}
                     currentPage={currentPage}
                     pageSize={pageSize}
                     totalPages={Math.ceil(keys.length / pageSize)}
                     onPageChange={setCurrentPage}
                     onPageSizeChange={setPageSize}
                     showExport={true}
                     onExportCsv={() => alert("Exporting API Keys CSV")}
                  >
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Key ID</TableHead>
                                <TableHead>Created By</TableHead>
                                <TableHead>Created Date</TableHead>
                                <TableHead>Last Used</TableHead>
                                <TableHead>Permissions Scope</TableHead>
                                <TableHead className="text-right">Revoke</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {paginatedKeys.map((key) => (
                                <TableRow key={key.keyId}>
                                    <TableCell className="font-mono text-sm">{key.keyId.substring(0, 10)}...</TableCell>
                                    <TableCell>{key.createdBy}</TableCell>
                                    <TableCell className="text-sm">{key.createdDate}</TableCell>
                                    <TableCell className="text-sm">{key.lastUsed}</TableCell>
                                    <TableCell><Badge variant="outline">{key.permissionsScope}</Badge></TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="outline" size="sm" onClick={() => handleRevoke(key.keyId)}>Revoke</Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                    </DataTableWrapper>
                </CardContent>
            </Card>

            {/* Webhook Config */}
            <Card>
                <CardHeader>
                    <CardTitle>Webhook Config</CardTitle>
                    <CardDescription>Endpoint URLs, events subscribed, test webhook button.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Endpoint URL</TableHead>
                                <TableHead>Events Subscribed</TableHead>
                                <TableHead className="text-right">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            <TableRow>
                                <TableCell className="font-mono text-sm truncate max-w-xs">https://webhooks.partner.com/niyam/receive</TableCell>
                                <TableCell>UserCreate, ModuleConfigUpdate</TableCell>
                                <TableCell className="text-right">
                                    <Button variant="outline" size="sm" onClick={() => handleWebhookTest("https://webhooks.partner.com/niyam/receive")}>Test Webhook</Button>
                                </TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            {/* Data Export & Retention */}
            <Card>
                <CardHeader>
                    <CardTitle>Data & Archiving</CardTitle>
                    <CardDescription>Bulk export and Data Retention Policy settings.</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-2 gap-6">
                    <div>
                        <h4 className="font-semibold mb-2">Bulk Data Export (Archive)</h4>
                        <div className="flex gap-2 items-center mb-3">
                            <Select defaultValue="AML">
                                <SelectTrigger className="w-[200px]">
                                    <SelectValue placeholder="Select Module" />
                                </SelectTrigger>
                                <SelectContent>
                                    {MODULES.map(m => <SelectItem key={m.id} value={m.id}>{m.name}</SelectItem>)}
                                </SelectContent>
                            </Select>
                            <Input type="date" defaultValue={new Date(Date.now() - 86400000 * 30).toISOString().split('T')[0]} className="w-[150px]" placeholder="Start Date"/>
                            <Input type="date" defaultValue={new Date().toISOString().split('T')[0]} className="w-[150px]" placeholder="End Date"/>
                        </div>
                        <Button onClick={() => handleDataExport("AML")} variant="outline">Export Data (Audit Log Entry Auto-Created)</Button>
                    </div>
                    
                    <div>
                        <h4 className="font-semibold mb-2">Data Retention Policy</h4>
                        <p className="text-sm text-muted-foreground mb-3">Current Policy: <span className="font-bold">7 Years</span> for Transaction Data.</p>
                        <Button variant="outline" onClick={() => alert("Opening Data Retention Policy Editor")}>Policy Settings</Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};


// --- TAB 5: SYSTEM HEALTH ---

const SystemHealthTab = () => {
    const MOCK_ERRORS = [
        { timestamp: "2026-02-23 10:15:30", severity: "High", message: "Database connection pool exhausted" },
        { timestamp: "2026-02-23 09:45:12", severity: "Medium", message: "Module Config Sync Failed (Branch A)" },
        { timestamp: "2026-02-23 08:00:01", severity: "Low", message: "Cache invalidation warning" },
    ];

    const SystemMetricCard = ({ title, value, description, colorClass = "text-foreground" }: { title: string, value: string | React.ReactNode, description: string, colorClass?: string }) => (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{title}</CardTitle>
            </CardHeader>
            <CardContent>
                <div className={`text-2xl font-bold ${colorClass}`}>{value}</div>
                <p className="text-xs text-muted-foreground mt-1">{description}</p>
            </CardContent>
        </Card>
    );

    return (
        <div className="space-y-6">
            {/* Metrics Cards */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <SystemMetricCard 
                    title="API Response Time" 
                    value="120 ms" 
                    description="p95 Metric (Last Hour)" 
                    colorClass="text-green-600"
                />
                <SystemMetricCard 
                    title="Uptime Percentage" 
                    value={<><Badge variant="default" className="bg-green-500 hover:bg-green-600 mr-2" /> 99.98%</> }
                    description="Last 30 days"
                />
                <SystemMetricCard 
                    title="Error Rate" 
                    value="0.03%" 
                    description="Last 24 hours"
                    colorClass="text-yellow-600"
                />
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Scheduled Maintenance</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="p-2 bg-yellow-100 border border-yellow-400 rounded-lg">
                            <p className="text-sm text-yellow-800 font-medium">Next: 2026-03-15, 02:00 UTC</p>
                        </div>
                        <p className="text-xs text-muted-foreground mt-2">Banner if scheduled.</p>
                    </CardContent>
                </Card>
            </div>

            {/* Charts */}
            <div className="grid gap-4 lg:grid-cols-2">
                <Card>
                    <CardHeader><CardTitle>Error Rate Chart</CardTitle></CardHeader>
                    <CardContent className="h-64 p-2">
                        {/* Placeholder for Error Rate Chart */}
                        <div className="flex justify-around items-end h-full border-b border-l p-2">
                            {Array(7).fill(0).map((_, i) => {
                                const rate = [0.01, 0.05, 0.02, 0.10, 0.08, 0.04, 0.03][i]; // Mock daily rate %
                                return (
                                    <div key={i} className="flex flex-col items-center h-full justify-end">
                                        <div
                                            className={`w-8 rounded-t-sm bg-red-500 transition-all hover:bg-red-600`}
                                            style={{ height: `${rate * 100}%` }}
                                            title={`Day ${i + 1}: ${rate * 100}%`}
                                        ></div>
                                        <span className="text-xs mt-1">{7 - i}d ago</span>
                                    </div>
                                );
                            })}
                        </div>
                    </CardContent>
                </Card>

                {/* Last 10 system errors log */}
                <Card>
                    <CardHeader>
                        <CardTitle>Last 10 System Errors Log</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-[150px]">Time</TableHead>
                                    <TableHead>Severity</TableHead>
                                    <TableHead>Message</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {MOCK_ERRORS.map((error, index) => (
                                    <TableRow key={index}>
                                        <TableCell className="text-xs text-muted-foreground">{error.timestamp.split(' ')[1]}</TableCell>
                                        <TableCell>
                                            <Badge variant={error.severity === 'High' ? 'destructive' : error.severity === 'Medium' ? 'secondary' : 'outline'}>{error.severity}</Badge>
                                        </TableCell>
                                        <TableCell className="text-sm truncate max-w-[300px]">{error.message}</TableCell>
                                    </TableRow>
                                ))}
                                {MOCK_ERRORS.length < 10 && Array(10 - MOCK_ERRORS.length).fill(0).map((_, i) => (
                                     <TableRow key={`empty-${i}`}>
                                        <TableCell className="text-xs text-muted-foreground">--</TableCell>
                                        <TableCell><Badge variant="outline">N/A</Badge></TableCell>
                                        <TableCell className="text-sm text-muted-foreground">No recent error</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};


// --- MAIN COMPONENT ---

const TABS = [
    { id: "overview", title: "Overview" },
    { id: "user-management", title: "User Management" },
    { id: "module-configuration", title: "Module Configuration" },
    { id: "data-integrations", title: "Data & Integrations" },
    { id: "system-health", title: "System Health" },
];

const AdminPanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState(TABS[0].id);
  
  // Security check placeholder: Only accessible to users with the Administrator role.
  const currentUserRole: UserRole = "Administrator"; 

  if (currentUserRole !== "Administrator") {
    return (
        <div className="min-h-screen flex items-center justify-center p-6 lg:p-10 bg-background">
            <Card className="max-w-lg w-full">
                <CardHeader>
                    <CardTitle className="text-xl text-destructive">Access Denied</CardTitle>
                    <CardDescription>You do not have the Administrator role required to view the NiyamIQ Admin Panel.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="mt-4">Please ensure you are logged in with an account possessing the 'Administrator' role.</p>
                </CardContent>
            </Card>
        </div>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case "overview":
        return <OverviewTab />;
      case "user-management":
        return <UserManagementTab />;
      case "module-configuration":
        return <ModuleConfigurationTab />;
      case "data-integrations":
        return <DataIntegrationsTab />;
      case "system-health":
        return <SystemHealthTab />;
      default:
        return <OverviewTab />;
    }
  };

  return (
    <div className="min-h-screen p-6 lg:p-10 bg-background">
      <AdminHeader 
        title="Admin Panel" 
        subtitle="Platform Administration — NiyamIQ Compliance Suite" 
      />

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-5 bg-muted/50">
          {TABS.map((tab) => (
            <TabsTrigger key={tab.id} value={tab.id} className="capitalize">
              {tab.title}
            </TabsTrigger>
          ))}
        </TabsList>
        
        <Card className="p-0">
            <CardContent className="p-6">
                {renderContent()}
            </CardContent>
        </Card>
      </Tabs>
    </div>
  );
};

export default AdminPanel;