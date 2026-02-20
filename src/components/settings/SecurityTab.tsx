import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Key, Shield, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

const SESSIONS = [
  { user: "Rahul Agarwal", device: "Chrome / macOS", ip: "10.12.34.10", started: "Today, 08:30 AM", status: "Active" },
  { user: "Priya Sharma", device: "Firefox / Windows", ip: "10.12.34.56", started: "Today, 09:15 AM", status: "Active" },
  { user: "Arjun Mehta", device: "Chrome / Windows", ip: "10.12.34.78", started: "Yesterday, 06:01 PM", status: "Expired" },
];

const API_KEYS = [
  { name: "Production API Key", prefix: "niq_prod_****8a2f", created: "01 Jan 2025", lastUsed: "Today", status: "Active" },
  { name: "Staging API Key", prefix: "niq_stg_****c1d4", created: "15 Dec 2024", lastUsed: "18 Feb 2025", status: "Active" },
];

export function SecurityTab() {
  const [twoFA, setTwoFA] = useState(true);
  const [sessionTimeout, setSessionTimeout] = useState("30");

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-base font-bold text-foreground">Security Settings</h3>
        <p className="text-xs text-muted-foreground">Password policies, sessions, 2FA enforcement, and API key management.</p>
      </div>

      {/* Policies */}
      <Card>
        <CardContent className="p-4 space-y-4">
          <h4 className="text-sm font-bold text-foreground flex items-center gap-2"><Shield size={14} className="text-primary" /> Policies</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium block mb-1">Minimum Password Length</label>
              <Input value="12" className="h-8 text-xs w-24" readOnly />
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium block mb-1">Password Rotation</label>
              <Input value="90 days" className="h-8 text-xs w-24" readOnly />
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium block mb-1">Session Timeout (minutes)</label>
              <Input value={sessionTimeout} onChange={(e) => setSessionTimeout(e.target.value)} className="h-8 text-xs w-24" />
            </div>
            <div className="flex items-center gap-3">
              <Switch checked={twoFA} onCheckedChange={setTwoFA} />
              <div>
                <p className="text-sm font-medium text-foreground">Enforce 2FA</p>
                <p className="text-[10px] text-muted-foreground">Required for Senior Analyst and above</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* IP Whitelist */}
      <Card>
        <CardContent className="p-4">
          <h4 className="text-sm font-bold text-foreground mb-3">Allowed IP Ranges</h4>
          <div className="space-y-1.5">
            {["10.12.34.0/24", "192.168.1.0/24", "172.16.0.0/16"].map((ip) => (
              <div key={ip} className="flex items-center justify-between px-3 py-2 rounded bg-muted/50">
                <span className="text-xs font-mono text-foreground">{ip}</span>
                <Button variant="ghost" size="sm" className="text-[10px] h-6 text-destructive hover:text-destructive">Remove</Button>
              </div>
            ))}
          </div>
          <Button variant="outline" size="sm" className="text-xs h-7 mt-3">+ Add IP Range</Button>
        </CardContent>
      </Card>

      {/* Active Sessions */}
      <Card>
        <CardContent className="p-4">
          <h4 className="text-sm font-bold text-foreground mb-3">Active Sessions</h4>
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="text-[10px] font-bold uppercase">User</TableHead>
                <TableHead className="text-[10px] font-bold uppercase">Device</TableHead>
                <TableHead className="text-[10px] font-bold uppercase">IP</TableHead>
                <TableHead className="text-[10px] font-bold uppercase">Started</TableHead>
                <TableHead className="text-[10px] font-bold uppercase">Status</TableHead>
                <TableHead className="text-[10px] font-bold uppercase">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {SESSIONS.map((s, i) => (
                <TableRow key={i}>
                  <TableCell className="text-xs font-semibold">{s.user}</TableCell>
                  <TableCell className="text-xs text-muted-foreground">{s.device}</TableCell>
                  <TableCell className="text-xs font-mono text-muted-foreground">{s.ip}</TableCell>
                  <TableCell className="text-[11px] text-muted-foreground">{s.started}</TableCell>
                  <TableCell>
                    <span className={cn(
                      "text-[10px] font-bold px-2 py-0.5 rounded-full",
                      s.status === "Active" ? "bg-[hsl(var(--risk-clear-bg))] text-[hsl(var(--risk-clear))]" : "bg-muted text-muted-foreground"
                    )}>{s.status}</span>
                  </TableCell>
                  <TableCell>
                    {s.status === "Active" && (
                      <Button variant="ghost" size="sm" className="text-[10px] h-6 px-2 text-destructive hover:text-destructive">Revoke</Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* API Keys */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-bold text-foreground flex items-center gap-2"><Key size={14} className="text-primary" /> API Keys</h4>
            <Button size="sm" className="text-xs h-7">Generate New Key</Button>
          </div>
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="text-[10px] font-bold uppercase">Name</TableHead>
                <TableHead className="text-[10px] font-bold uppercase">Key</TableHead>
                <TableHead className="text-[10px] font-bold uppercase">Created</TableHead>
                <TableHead className="text-[10px] font-bold uppercase">Last Used</TableHead>
                <TableHead className="text-[10px] font-bold uppercase">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {API_KEYS.map((k) => (
                <TableRow key={k.prefix}>
                  <TableCell className="text-xs font-semibold">{k.name}</TableCell>
                  <TableCell className="text-xs font-mono text-muted-foreground">{k.prefix}</TableCell>
                  <TableCell className="text-[11px] text-muted-foreground">{k.created}</TableCell>
                  <TableCell className="text-[11px] text-muted-foreground">{k.lastUsed}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm" className="text-[10px] h-6 px-2 text-destructive hover:text-destructive">Revoke</Button>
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
