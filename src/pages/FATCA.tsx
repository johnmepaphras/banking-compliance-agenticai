/* ─────────────────────────────────────────────
   FATCA / CRS Reporting Page
───────────────────────────────────────────── */
import { Globe } from "lucide-react";
import { FATCACRSTab } from "@/components/operations/fatca/FATCACRSTab";

export default function FATCA() {
  return (
    <div>
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center shrink-0">
            <Globe size={18} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-black text-foreground tracking-tight">FATCA / CRS Reporting</h1>
            <p className="text-xs text-muted-foreground mt-0.5">CBDT · Foreign Account Tax Compliance Act · Common Reporting Standard</p>
          </div>
        </div>
      </div>
      <FATCACRSTab />
    </div>
  );
}
