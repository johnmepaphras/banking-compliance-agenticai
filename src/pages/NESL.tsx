/* ─────────────────────────────────────────────
   NESL Information Utility Page
───────────────────────────────────────────── */
import { Database } from "lucide-react";
import { NESLTab } from "@/components/operations/nesl/NESLTab";

export default function NESL() {
  return (
    <div>
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center shrink-0">
            <Database size={18} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-black text-foreground tracking-tight">Information Utility (NESL)</h1>
            <p className="text-xs text-muted-foreground mt-0.5">Insolvency and Bankruptcy Code 2016 · NESL Integration · IBC Sec. 215</p>
          </div>
        </div>
      </div>
      <NESLTab />
    </div>
  );
}
