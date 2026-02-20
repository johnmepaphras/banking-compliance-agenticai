import { useState } from "react";
import { useLocation } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";

/* ── Page title map ── */
const PAGE_TITLES: Record<string, string> = {
  "/":                    "Dashboard",
  "/aml":                 "AML & Transaction Monitoring",
  "/name-screening":      "Name Screening",
  "/risk-rating":         "Risk Rating",
  "/str-ctr":             "STR / CTR Filing",
  "/kyc":                 "KYC & CKYC",
  "/aadhaar-masking":     "Aadhaar Image Masking",
  "/insider-trading":     "Insider Trading (PIT)",
  "/operations":          "Operations",
  "/operations/fatca":    "FATCA / CRS Reporting",
  "/operations/nesl":     "NESL — Information Utility",
  "/operations/spend":    "Spend Management",
  "/onboarding":          "Customer Onboarding",
  "/audit-logs":          "Audit Logs",
  "/settings":            "Settings",
};

interface AppLayoutProps {
  children: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const title = PAGE_TITLES[location.pathname] ?? "NiyamIQ";

  return (
    <div className="min-h-screen flex bg-background">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main content — offset by sidebar on desktop */}
        <div className="flex-1 flex flex-col min-w-0 md:ml-20 xl:ml-64 print:ml-0 transition-all duration-300">
        {/* Topbar */}
        <Topbar title={title} onMenuClick={() => setSidebarOpen(true)} />

        {/* Page content */}
        <main className="flex-1 p-4 md:p-8 overflow-auto scrollbar-thin animate-fade-in">
          {children}
        </main>
      </div>
    </div>
  );
}
