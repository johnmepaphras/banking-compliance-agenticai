/* ─────────────────────────────────────────────
   Customer Onboarding — Main Page
   Retail | Premium / Wealth | Wholesale / Corporate
───────────────────────────────────────────── */
import { useState } from "react";
import { Users, UserPlus, Kanban, Building2, Code2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { NewOnboardingTab } from "@/components/onboarding/NewOnboardingTab";
import { PipelineTab }      from "@/components/onboarding/PipelineTab";
import { WholesaleTab }     from "@/components/onboarding/WholesaleTab";
import { APIOnboardingTab } from "@/components/onboarding/APIOnboardingTab";

const TABS = [
  { key: "new",       label: "New Onboarding",       icon: UserPlus   },
  { key: "pipeline",  label: "Pipeline",              icon: Kanban     },
  { key: "wholesale", label: "Wholesale / Corporate", icon: Building2  },
  { key: "api",       label: "API Onboarding",        icon: Code2      },
] as const;

type TabKey = typeof TABS[number]["key"];

export default function CustomerOnboarding() {
  const [activeTab, setActiveTab] = useState<TabKey>("new");

  return (
    <div>
      {/* Page Header */}
      <div className="flex items-start justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center shrink-0">
            <Users size={18} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-black text-foreground tracking-tight">Customer Onboarding</h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              Retail · Premium / Wealth Segment · Wholesale / Corporate
            </p>
          </div>
        </div>

        {/* Quick stats */}
        <div className="hidden md:flex items-center gap-4">
          {[
            { label: "Onboarded (MTD)", value: "1,842" },
            { label: "STP Rate",        value: "78%"   },
            { label: "EDD Triggered",   value: "42"    },
            { label: "Avg. TAT",        value: "4.2m"  },
          ].map(s => (
            <div key={s.label} className="text-right">
              <p className="text-xs font-black text-foreground">{s.value}</p>
              <p className="text-2xs text-muted-foreground mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tab Bar */}
      <div className="flex items-center gap-1 border-b border-border mb-6 overflow-x-auto">
        {TABS.map(tab => {
          const Icon = tab.icon;
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={cn(
                "flex items-center gap-2 px-4 py-2.5 text-sm font-semibold whitespace-nowrap border-b-2 transition-all -mb-px",
                active
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground hover:border-border"
              )}
            >
              <Icon size={15} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      {activeTab === "new"       && <NewOnboardingTab />}
      {activeTab === "pipeline"  && <PipelineTab />}
      {activeTab === "wholesale" && <WholesaleTab />}
      {activeTab === "api"       && <APIOnboardingTab />}
    </div>
  );
}
