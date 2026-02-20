import { Moon, Sun, Bell, Menu, ChevronDown, Search, CheckCircle, AlertTriangle, Info } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLocation, Link } from "react-router-dom";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { useState } from "react";

interface TopbarProps {
  title: string;
  onMenuClick: () => void;
}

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
  "/admin":               "Admin Panel",
};

export function Topbar({ title, onMenuClick }: TopbarProps) {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const [notifications, setNotifications] = useState([
    { id: 1, type: "success", title: "STR AML-2024-00891 filed successfully", time: "2 mins ago" },
    { id: 2, type: "warning", title: "High risk customer onboarded", time: "1 hour ago" },
    { id: 3, type: "info", title: "System maintenance scheduled", time: "2 hours ago" },
    { id: 4, type: "success", title: "Bulk name screening completed", time: "5 hours ago" },
  ]);

  const unreadCount = notifications.length;

  const paths = location.pathname.split("/").filter(Boolean);
  
  return (
    <header className="h-16 bg-card border-b border-border flex items-center justify-between px-4 md:px-6 shrink-0 z-30 sticky top-0 print:hidden">
      {/* Left — hamburger + breadcrumb */}
      <div className="flex items-center gap-4 flex-1">
        {/* Hamburger (mobile only) */}
        <button
          onClick={onMenuClick}
          className="xl:hidden p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
          aria-label="Open navigation"
        >
          <Menu size={20} />
        </button>

        {/* Breadcrumbs (Desktop) */}
        <div className="hidden sm:block">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link to="/">Home</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              {paths.length > 0 && <BreadcrumbSeparator />}
              {paths.map((path, index) => {
                const href = `/${paths.slice(0, index + 1).join("/")}`;
                const isLast = index === paths.length - 1;
                const label = PAGE_TITLES[href] || title;
                return (
                  <div key={href} className="flex items-center gap-2.5">
                    <BreadcrumbItem>
                      {isLast ? (
                        <BreadcrumbPage>{label}</BreadcrumbPage>
                      ) : (
                        <BreadcrumbLink asChild>
                          <Link to={href}>{label}</Link>
                        </BreadcrumbLink>
                      )}
                    </BreadcrumbItem>
                    {!isLast && <BreadcrumbSeparator />}
                  </div>
                );
              })}
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </div>

      {/* Center - Global Search */}
      <div className="flex-1 max-w-md hidden md:flex items-center px-4">
        <div className="relative w-full">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            type="search" 
            placeholder="Search customers, alerts, STR IDs..." 
            className="w-full bg-muted/50 border-none pl-9 focus-visible:ring-1"
            aria-label="Global search"
          />
        </div>
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-1 sm:gap-2 flex-1 justify-end">
        {/* Institution badge — hidden on small screens */}
        <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-muted border border-border mr-2">
          <div className="w-2 h-2 rounded-full bg-accent shrink-0" />
          <span className="text-xs font-semibold text-foreground leading-none">Bajaj Finance</span>
          <span className="text-2xs text-muted-foreground leading-none hidden xl:inline">— NBFC</span>
        </div>

        {/* Notification bell */}
        <Popover>
          <PopoverTrigger asChild>
            <button 
              className="relative p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label="Notifications"
            >
              <Bell size={18} />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent rounded-full border-2 border-card" />
              )}
            </button>
          </PopoverTrigger>
          <PopoverContent className="w-80 p-0" align="end">
            <div className="flex items-center justify-between px-4 py-3 border-b">
              <span className="font-semibold text-sm">Notifications</span>
              {unreadCount > 0 && (
                <Button variant="ghost" size="sm" className="h-auto px-2 py-1 text-xs" onClick={() => setNotifications([])}>
                  Mark all read
                </Button>
              )}
            </div>
            <div className="max-h-[300px] overflow-y-auto">
              {notifications.length === 0 ? (
                <div className="p-4 text-center text-sm text-muted-foreground">No new notifications</div>
              ) : (
                notifications.map((n) => (
                  <div key={n.id} className="flex gap-3 px-4 py-3 border-b last:border-0 hover:bg-muted/50 transition-colors cursor-pointer">
                    <div className="mt-0.5">
                      {n.type === 'success' && <CheckCircle className="h-4 w-4 text-green-500" />}
                      {n.type === 'warning' && <AlertTriangle className="h-4 w-4 text-amber-500" />}
                      {n.type === 'info' && <Info className="h-4 w-4 text-blue-500" />}
                    </div>
                    <div className="flex flex-col gap-1">
                      <p className="text-sm font-medium leading-none">{n.title}</p>
                      <span className="text-xs text-muted-foreground">{n.time}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </PopoverContent>
        </Popover>

        {/* Dark/Light mode toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label="Toggle theme"
          title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* User avatar (compact) */}
        <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-border ml-1">
          <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center text-white text-xs font-black">
            RA
          </div>
          <div className="hidden lg:block text-right">
            <p className="text-xs font-semibold text-foreground leading-none">Rahul Agarwal</p>
            <p className="text-2xs text-muted-foreground mt-0.5 leading-none">Principal Officer</p>
          </div>
          <ChevronDown size={14} className="text-muted-foreground hidden lg:block" />
        </div>
      </div>
    </header>
  );
}
