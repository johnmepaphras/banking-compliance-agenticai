import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Shield,
  Search,
  BarChart2,
  FileText,
  UserCheck,
  Fingerprint,
  TrendingUp,
  Settings2,
  Users,
  History,
  Settings,
  Globe,
  Database,
  CreditCard,
  ChevronDown,
  ChevronRight,
  LogOut,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

/* ── Navigation config ── */
interface NavChild {
  label: string;
  icon: React.ElementType;
  path: string;
}

interface NavItem {
  label: string;
  icon: React.ElementType;
  path: string;
  badge?: string | number;
  children?: NavChild[];
}

const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard",                  icon: LayoutDashboard, path: "/" },
  { label: "AML & Monitoring",           icon: Shield,          path: "/aml",              badge: "12" },
  { label: "Name Screening",             icon: Search,          path: "/name-screening" },
  { label: "Risk Rating",                icon: BarChart2,       path: "/risk-rating" },
  { label: "STR / CTR Filing",           icon: FileText,        path: "/str-ctr" },
  { label: "KYC & CKYC",                 icon: UserCheck,       path: "/kyc" },
  { label: "Aadhaar Masking",            icon: Fingerprint,     path: "/aadhaar-masking" },
  { label: "Insider Trading",            icon: TrendingUp,      path: "/insider-trading" },
  {
    label: "Operations",
    icon: Settings2,
    path: "/operations",
    children: [
      { label: "FATCA / CRS",       icon: Globe,       path: "/operations/fatca" },
      { label: "NESL (Insolvency)", icon: Database,    path: "/operations/nesl" },
      { label: "Spend Management",  icon: CreditCard,  path: "/operations/spend" },
    ],
  },
  { label: "Customer Onboarding", icon: Users,    path: "/onboarding" },
  { label: "Audit Logs",          icon: History,  path: "/audit-logs" },
  { label: "Settings",            icon: Settings, path: "/settings" },
];

/* ── Sidebar Item ── */
interface SidebarItemProps {
  item: NavItem;
  isCollapsed?: boolean;
  onNavigate?: () => void;
}

function SidebarItem({ item, onNavigate }: SidebarItemProps) {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(() => {
    if (!item.children) return false;
    return item.children.some((c) => location.pathname.startsWith(c.path));
  });

  const isActive =
    item.path === "/"
      ? location.pathname === "/"
      : location.pathname.startsWith(item.path) && !item.children;

  const isParentActive = item.children?.some((c) =>
    location.pathname.startsWith(c.path)
  );

  const Icon = item.icon;

  if (item.children) {
    return (
      <div>
        <button
          onClick={() => setIsOpen((p) => !p)}
          className={cn(
            "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all duration-150 group",
            isParentActive
              ? "bg-sidebar-accent text-white"
              : "text-sidebar-muted hover:bg-white/8 hover:text-sidebar-foreground"
          )}
        >
          <Icon className={cn("w-4.5 h-4.5 shrink-0", isParentActive ? "text-white" : "text-sidebar-muted group-hover:text-sidebar-foreground")} size={18} />
          <span className="flex-1 text-sm font-medium leading-none">{item.label}</span>
          {isOpen ? (
            <ChevronDown size={14} className="shrink-0 opacity-60" />
          ) : (
            <ChevronRight size={14} className="shrink-0 opacity-60" />
          )}
        </button>

        {isOpen && (
          <div className="mt-1 ml-4 pl-3 border-l border-white/10 space-y-0.5">
            {item.children.map((child) => {
              const ChildIcon = child.icon;
              const childActive = location.pathname === child.path;
              return (
                <Link
                  key={child.path}
                  to={child.path}
                  onClick={onNavigate}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-150 text-sm group",
                    childActive
                      ? "bg-sidebar-accent text-white font-medium"
                      : "text-sidebar-muted hover:bg-white/8 hover:text-sidebar-foreground"
                  )}
                >
                  <ChildIcon size={15} className={cn("shrink-0", childActive ? "text-white" : "text-sidebar-muted group-hover:text-sidebar-foreground")} />
                  <span className="leading-none">{child.label}</span>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  return (
    <Link
      to={item.path}
      onClick={onNavigate}
      className={cn(
        "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-150 group",
        isActive
          ? "gradient-sidebar-active text-white shadow-sm shadow-primary/30"
          : "text-sidebar-muted hover:bg-white/8 hover:text-sidebar-foreground"
      )}
    >
      <Icon
        size={18}
        className={cn(
          "shrink-0",
          isActive ? "text-white" : "text-sidebar-muted group-hover:text-sidebar-foreground"
        )}
      />
      <span className="flex-1 text-sm font-medium leading-none">{item.label}</span>
      {item.badge && (
        <span className="px-1.5 py-0.5 bg-accent text-white text-2xs font-bold rounded-full leading-none tabular-nums">
          {item.badge}
        </span>
      )}
    </Link>
  );
}

/* ── Sidebar Logo ── */
function SidebarLogo() {
  return (
    <div className="flex items-center gap-3 px-4 py-4">
      <div className="w-9 h-9 gradient-primary rounded-lg flex items-center justify-center shrink-0 shadow-primary">
        <Shield size={18} className="text-white" />
      </div>
      <div className="min-w-0">
        <div className="flex items-baseline gap-0.5">
          <span className="text-white font-black text-lg leading-none tracking-tight">Niyam</span>
          <span className="text-accent font-black text-lg leading-none tracking-tight">IQ</span>
        </div>
        <p className="text-sidebar-muted text-2xs font-medium uppercase tracking-widest mt-0.5 leading-none">
          Compliance Suite
        </p>
      </div>
    </div>
  );
}

/* ── User Footer ── */
function SidebarUserFooter() {
  return (
    <div className="border-t border-sidebar-border p-3">
      <div className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-white/5 transition-colors group">
        <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center text-white text-xs font-black shrink-0">
          RA
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sidebar-foreground text-sm font-semibold leading-none truncate">Rahul Agarwal</p>
          <p className="text-sidebar-muted text-2xs mt-1 leading-none truncate">Principal Officer</p>
        </div>
        <button className="text-sidebar-muted hover:text-destructive transition-colors shrink-0" title="Logout">
          <LogOut size={15} />
        </button>
      </div>
      {/* Institution badge */}
      <div className="mt-2 mx-2 px-2 py-1.5 rounded bg-white/5 border border-white/10">
        <p className="text-2xs text-sidebar-muted font-medium uppercase tracking-wider leading-none">Institution</p>
        <p className="text-xs text-sidebar-foreground font-semibold mt-0.5 leading-none truncate">Bajaj Finance — NBFC</p>
      </div>
    </div>
  );
}

/* ── Main Sidebar Component ── */
interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  // Close on ESC
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
          onClick={onClose}
          aria-hidden
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={cn(
          "fixed top-0 left-0 h-full w-64 z-50 flex flex-col",
          "bg-sidebar border-r border-sidebar-border",
          "transition-transform duration-300 ease-in-out",
          // Mobile: slide in/out; Desktop: always visible
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        )}
      >
        {/* Mobile close button */}
        <button
          className="md:hidden absolute top-4 right-4 text-sidebar-muted hover:text-white transition-colors z-10"
          onClick={onClose}
          aria-label="Close navigation"
        >
          <X size={18} />
        </button>

        {/* Logo */}
        <SidebarLogo />

        {/* Divider */}
        <div className="mx-4 h-px bg-sidebar-border" />

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto sidebar-scrollbar px-3 py-3 space-y-0.5">
          {NAV_ITEMS.map((item) => (
            <SidebarItem key={item.path} item={item} onNavigate={onClose} />
          ))}
        </nav>

        {/* User footer */}
        <SidebarUserFooter />
      </aside>
    </>
  );
}
