import React, { useState } from "react";
import { RefreshCw, CheckCircle2, AlertTriangle, Database, ToggleLeft, ToggleRight, ExternalLink, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ConfirmModal } from "@/components/ui/confirm-modal";
import { WATCHLISTS, Watchlist, CATEGORY_STYLES } from "./screening-data";

type CatFilter = "All" | "Sanctions" | "Regulatory" | "PEP" | "Enforcement" | "Reputational" | "EDD";

const FEED_BADGE: Record<string, string> = {
  "Auto":   "bg-green-50 text-green-700 border-green-200 dark:bg-green-950/30 dark:text-green-400 dark:border-green-800",
  "Auto (World-Check)": "bg-green-50 text-green-700 border-green-200 dark:bg-green-950/30 dark:text-green-400 dark:border-green-800",
  "AI-Powered": "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/30 dark:text-blue-400 dark:border-blue-800",
  "Manual": "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/30 dark:text-amber-400 dark:border-amber-800",
};

export function WatchlistManagementTab() {
  const [lists, setLists] = useState<Watchlist[]>(WATCHLISTS);
  const [catFilter, setCatFilter] = useState<CatFilter>("All");
  
  const [confirmModal, setConfirmModal] = useState<{isOpen: boolean; watchlistId: string | null; currentStatus: string | null}>({isOpen: false, watchlistId: null, currentStatus: null});

  const handleToggleClick = (id: string, currentStatus: string) => {
    setConfirmModal({isOpen: true, watchlistId: id, currentStatus});
  };

  const executeToggle = () => {
    if (confirmModal.watchlistId) {
      setLists((prev) =>
        prev.map((w) => w.id === confirmModal.watchlistId ? { ...w, status: w.status === "Active" ? "Inactive" : "Active" } : w)
      );
    }
  };

  const visible = lists.filter((w) => catFilter === "All" || w.category === catFilter);

  const getIsStale = (lastUpdated: string) => {
    return lastUpdated.includes("days ago") && parseInt(lastUpdated) > 7;
  };

  return (
    <div className="space-y-6">
      {/* Header Summary */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-foreground">127 Active Watchlists across 6 Categories</h2>
          <p className="text-sm text-muted-foreground mt-1">Last global sync: {new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}</p>
        </div>
        <Button className="bg-[#1A1A6E] hover:bg-[#1A1A6E]/90 text-white">
          Request New Watchlist
        </Button>
      </div>

      {/* Filters and Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex flex-wrap items-center gap-2 bg-muted/50 border border-border rounded-lg p-1">
          {(["All", "Sanctions", "Regulatory", "PEP", "Enforcement", "Reputational", "EDD"] as CatFilter[]).map((f) => {
            const count = f === "All" ? lists.length : lists.filter(l => l.category === f).length;
            return (
              <button
                key={f}
                onClick={() => setCatFilter(f)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${catFilter === f ? 'bg-card shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
              >
                {f} <span className="opacity-60 ml-1">({count})</span>
              </button>
            )
          })}
        </div>
        
        <div className="flex gap-2 shrink-0">
          <Button variant="outline" size="sm"><Upload className="w-4 h-4 mr-2"/> Upload Manual List</Button>
          <Button variant="outline" size="sm"><RefreshCw className="w-4 h-4 mr-2"/> Sync All Feeds</Button>
        </div>
      </div>

      {/* Table */}
      <Card className="border-border">
        <div className="overflow-x-auto">
          <Table className="min-w-[1000px]">
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="text-xs font-semibold">Watchlist Name</TableHead>
                <TableHead className="text-xs font-semibold">Category</TableHead>
                <TableHead className="text-xs font-semibold">Source / Provider</TableHead>
                <TableHead className="text-xs font-semibold">Geography</TableHead>
                <TableHead className="text-xs font-semibold">Total Records</TableHead>
                <TableHead className="text-xs font-semibold">Last Updated</TableHead>
                <TableHead className="text-xs font-semibold">Feed Type</TableHead>
                <TableHead className="text-xs font-semibold">Status</TableHead>
                <TableHead className="text-xs font-semibold text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {visible.map((wl) => (
                <TableRow key={wl.id} className="hover:bg-muted/30">
                  <TableCell className="font-semibold text-sm">
                    {wl.name}
                    <div className="text-[10px] text-muted-foreground font-normal mt-0.5 flex items-center gap-1 cursor-pointer hover:text-primary">
                      <ExternalLink className="w-3 h-3" /> View Records Sample
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${CATEGORY_STYLES[wl.category]}`}>
                      {wl.category}
                    </span>
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">{wl.source}</TableCell>
                  <TableCell className="text-xs">{wl.geography}</TableCell>
                  <TableCell className="text-xs font-bold">{wl.totalRecords}</TableCell>
                  <TableCell>
                    <p className={`text-xs font-semibold ${getIsStale(wl.lastUpdated) ? 'text-red-600' : 'text-foreground'}`}>
                      {wl.lastUpdated}
                    </p>
                    <p className="text-[10px] text-muted-foreground">{wl.updateFreq}</p>
                  </TableCell>
                  <TableCell>
                     <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border whitespace-nowrap ${FEED_BADGE[wl.feedType] || FEED_BADGE["Manual"]}`}>
                      {wl.feedType}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1.5">
                      {wl.status === "Active" ? <CheckCircle2 className="w-3.5 h-3.5 text-green-500" /> : <AlertTriangle className="w-3.5 h-3.5 text-muted-foreground" />}
                      <span className={`text-xs font-semibold ${wl.status === "Active" ? "text-green-600 dark:text-green-500" : "text-muted-foreground"}`}>
                        {wl.status}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <button 
                      onClick={() => handleToggleClick(wl.id, wl.status)} 
                      title={`${wl.status === "Active" ? "Disable Watchlist" : "Enable Watchlist"}`}
                      className="inline-block align-middle"
                    >
                      {wl.status === "Active" ? (
                        <ToggleRight size={32} className="text-green-500 hover:text-green-600 transition-colors" />
                      ) : (
                        <ToggleLeft size={32} className="text-muted-foreground hover:text-foreground transition-colors" />
                      )}
                    </button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>

      <ConfirmModal 
          isOpen={confirmModal.isOpen} 
          onClose={() => setConfirmModal({isOpen: false, watchlistId: null, currentStatus: null})}
          onConfirm={executeToggle}
          title={confirmModal.currentStatus === 'Active' ? "Disable Watchlist?" : "Enable Watchlist?"}
          description={
              confirmModal.currentStatus === 'Active' 
                ? "Disabling this watchlist will immediately stop all ongoing and ad-hoc screening against it across all institution segments. This action is audit-logged and requires Principal Officer privileges."
                : "Enabling this watchlist will include it in the next ongoing screening batch and make it available for ad-hoc screening. This action is audit-logged."
          }
          variant={confirmModal.currentStatus === 'Active' ? "destructive" : "default"}
          confirmText={confirmModal.currentStatus === 'Active' ? "Disable" : "Enable"}
      />
    </div>
  );
}
