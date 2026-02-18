/* ─────────────────────────────────────────────
   Spend Management Page
───────────────────────────────────────────── */
import { CreditCard } from "lucide-react";
import { SpendManagementTab } from "@/components/operations/spend/SpendManagementTab";

export default function SpendManagement() {
  return (
    <div>
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center shrink-0">
            <CreditCard size={18} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-black text-foreground tracking-tight">Spend Management</h1>
            <p className="text-xs text-muted-foreground mt-0.5">Enterprise-wide compliance spend · Budget vs Actuals · Cost Centre Allocation</p>
          </div>
        </div>
      </div>
      <SpendManagementTab />
    </div>
  );
}
