import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { UserPlus, Search, ShieldCheck, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

interface UserRow {
  name: string;
  email: string;
  role: string;
  department: string;
  status: "Active" | "Inactive";
  lastLogin: string;
  twoFA: boolean;
}

const USERS: UserRow[] = [
  { name: "Rahul Agarwal", email: "rahul.agarwal@bajajfinance.in", role: "Principal Officer", department: "Compliance", status: "Active", lastLogin: "Today, 10:30 AM", twoFA: true },
  { name: "Priya Sharma", email: "priya.sharma@bajajfinance.in", role: "Senior Analyst", department: "AML/CFT", status: "Active", lastLogin: "Today, 09:15 AM", twoFA: true },
  { name: "Arjun Mehta", email: "arjun.mehta@bajajfinance.in", role: "Analyst", department: "AML/CFT", status: "Active", lastLogin: "Yesterday, 06:01 PM", twoFA: true },
  { name: "Sunita Patel", email: "sunita.patel@bajajfinance.in", role: "Operations User", department: "Operations", status: "Active", lastLogin: "Yesterday, 02:30 PM", twoFA: false },
  { name: "Vikram Nair", email: "vikram.nair@bajajfinance.in", role: "Administrator", department: "IT", status: "Active", lastLogin: "Today, 08:45 AM", twoFA: true },
  { name: "Deepak Verma", email: "deepak.verma@bajajfinance.in", role: "Analyst", department: "AML/CFT", status: "Inactive", lastLogin: "10 Feb 2025", twoFA: false },
];

export function UserManagementTab() {
  const [search, setSearch] = useState("");
  const filtered = USERS.filter((u) => {
    const q = search.toLowerCase();
    return u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || u.role.toLowerCase().includes(q);
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-bold text-foreground">User Management</h3>
          <p className="text-xs text-muted-foreground">Manage user accounts, roles, and access permissions.</p>
        </div>
        <Button size="sm" className="text-xs h-8"><UserPlus size={14} className="mr-1" /> Invite User</Button>
      </div>

      {/* Audit note */}
      <div className="flex items-center gap-2 p-2.5 rounded-lg border border-[hsl(var(--risk-medium)/0.3)] bg-[hsl(var(--risk-medium-bg))]">
        <ShieldCheck className="w-3.5 h-3.5 text-[hsl(var(--risk-medium))] shrink-0" />
        <p className="text-[11px] text-[hsl(var(--risk-medium))]">
          All role changes and user management actions are audit-logged with timestamps, IP addresses, and approver details.
        </p>
      </div>

      <div className="relative w-64">
        <Search className="absolute left-2.5 top-2 w-3.5 h-3.5 text-muted-foreground" />
        <Input placeholder="Search users..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-8 h-8 text-xs" />
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="text-[10px] font-bold uppercase tracking-wider">Name</TableHead>
                <TableHead className="text-[10px] font-bold uppercase tracking-wider">Email</TableHead>
                <TableHead className="text-[10px] font-bold uppercase tracking-wider">Role</TableHead>
                <TableHead className="text-[10px] font-bold uppercase tracking-wider">Department</TableHead>
                <TableHead className="text-[10px] font-bold uppercase tracking-wider">Status</TableHead>
                <TableHead className="text-[10px] font-bold uppercase tracking-wider">Last Login</TableHead>
                <TableHead className="text-[10px] font-bold uppercase tracking-wider">2FA</TableHead>
                <TableHead className="text-[10px] font-bold uppercase tracking-wider">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((u) => (
                <TableRow key={u.email} className="hover:bg-muted/20">
                  <TableCell className="text-xs font-semibold text-foreground">{u.name}</TableCell>
                  <TableCell className="text-xs font-mono text-muted-foreground">{u.email}</TableCell>
                  <TableCell>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary">{u.role}</span>
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">{u.department}</TableCell>
                  <TableCell>
                    <span className={cn(
                      "text-[10px] font-bold px-2 py-0.5 rounded-full",
                      u.status === "Active" ? "bg-[hsl(var(--risk-clear-bg))] text-[hsl(var(--risk-clear))]" : "bg-muted text-muted-foreground"
                    )}>
                      {u.status}
                    </span>
                  </TableCell>
                  <TableCell className="text-[11px] text-muted-foreground">{u.lastLogin}</TableCell>
                  <TableCell>
                    {u.twoFA ? (
                      <span className="text-[10px] font-bold text-[hsl(var(--risk-clear))]">Enabled</span>
                    ) : (
                      <span className="text-[10px] font-bold text-[hsl(var(--risk-medium))]">Disabled</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Button variant="ghost" size="sm" className="text-[10px] h-6 px-2">Edit Role</Button>
                      <Button variant="ghost" size="sm" className="text-[10px] h-6 px-2 text-destructive hover:text-destructive">
                        {u.status === "Active" ? "Deactivate" : "Activate"}
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
