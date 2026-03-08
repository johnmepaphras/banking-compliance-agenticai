import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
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
  ShieldAlert,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth, canAccess, type NavKey } from "@/hooks/use-auth";
import logoImage from "@/assets/logo.png";

/* ── Role badge colors ── */
const ROLE_BADGE_STYLES: Record<string, string> = {
  principal_officer: "bg-primary/20 text-primary dark:bg-primary/30",
  senior_analyst:    "bg-blue-500/15 text-blue-600 dark:text-blue-400",
  analyst:           "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
  operations_user:   "bg-amber-500/15 text-amber-600 dark:text-amber-400",
  administrator:     "bg-rose-500/15 text-rose-600 dark:text-rose-400",
};

/* ── Navigation config ── */
interface NavChild {
  label: string;
  icon: React.ElementType;
  path: string;
  navKey: NavKey;
}

interface NavItem {
  label: string;
  icon: React.ElementType;
  path: string;
  navKey: NavKey;
  badge?: string | number;
  children?: NavChild[];
}

const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard",         icon: LayoutDashboard, path: "/",               navKey: "dashboard" },
  { label: "AML & Monitoring",  icon: Shield,          path: "/aml",            navKey: "aml",           badge: "12" },
  { label: "Name Screening",    icon: Search,          path: "/name-screening", navKey: "name-screening" },
  { label: "Risk Rating",       icon: BarChart2,       path: "/risk-rating",    navKey: "risk-rating" },
  { label: "STR / CTR Filing",  icon: FileText,        path: "/str-ctr",        navKey: "str-ctr" },
  { label: "KYC & CKYC",        icon: UserCheck,       path: "/kyc",            navKey: "kyc" },
  { label: "Aadhaar Masking",   icon: Fingerprint,     path: "/aadhaar-masking",navKey: "aadhaar-masking" },
  { label: "Insider Trading",   icon: TrendingUp,      path: "/insider-trading",navKey: "insider-trading" },
  {
    label: "Operations",
    icon: Settings2,
    path: "/operations",
    navKey: "operations",
    children: [
      { label: "FATCA / CRS",       icon: Globe,      path: "/operations/fatca", navKey: "operations" },
      { label: "NESL (Insolvency)", icon: Database,   path: "/operations/nesl",  navKey: "operations" },
      { label: "Spend Management",  icon: CreditCard, path: "/operations/spend", navKey: "operations" },
    ],
  },
  { label: "Customer Onboarding", icon: Users,      path: "/onboarding",  navKey: "onboarding" },
  { label: "Audit Logs",          icon: History,    path: "/audit-logs",  navKey: "audit-logs" },
  { label: "Settings",            icon: Settings,   path: "/settings",    navKey: "settings" },
  { label: "Admin Panel",         icon: ShieldAlert,path: "/admin",       navKey: "admin" },
];

/* ── Sidebar Item ── */
interface SidebarItemProps {
  item: NavItem;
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
            "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all duration-150 group md:justify-center xl:justify-start",
            isParentActive
              ? "bg-sidebar-accent text-white"
              : "text-sidebar-muted hover:bg-white/8 hover:text-sidebar-foreground"
          )}
        >
          <Icon
            size={18}
            className={cn(
              "shrink-0",
              isParentActive ? "text-white" : "text-sidebar-muted group-hover:text-sidebar-foreground"
            )}
          />
          <span className="flex-1 text-sm font-medium leading-none md:hidden xl:block truncate">{item.label}</span>
          {isOpen ? (
            <ChevronDown size={14} className="shrink-0 opacity-60 md:hidden xl:block" />
          ) : (
            <ChevronRight size={14} className="shrink-0 opacity-60 md:hidden xl:block" />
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
                  <ChildIcon
                    size={15}
                    className={cn(
                      "shrink-0",
                      childActive ? "text-white" : "text-sidebar-muted group-hover:text-sidebar-foreground"
                    )}
                  />
                  <span className="leading-none md:hidden xl:block truncate">{child.label}</span>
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
        "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-150 group md:justify-center xl:justify-start",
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
  const logo = new URL("@/assets/logo.png", import.meta.url).href;
  return (
    <div className="flex items-center gap-3 px-4 py-4">
      <img src={logo} alt="NiyamIQ Logo" className="w-9 h-9 shrink-0" />
      <div className="min-w-0 md:hidden xl:block">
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
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (!user) return null;

  const badgeClass = ROLE_BADGE_STYLES[user.role] ?? "bg-primary/20 text-primary";

  return (
    <div className="border-t border-sidebar-border p-3">
      <div className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-white/5 transition-colors group">
        {/* Avatar */}
        <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center text-white text-xs font-black shrink-0">
          {user.initials}
        </div>
        <div className="flex-1 min-w-0 md:hidden xl:block">
          <p className="text-sidebar-foreground text-sm font-semibold leading-none truncate">
            {user.name}
          </p>
          <p className={cn("text-2xs mt-1 leading-none truncate font-medium px-1.5 py-0.5 rounded-full inline-block", badgeClass)}>
            {user.roleLabel}
          </p>
        </div>
        <button
          onClick={handleLogout}
          className="text-sidebar-muted hover:text-destructive transition-colors shrink-0 md:hidden xl:block"
          title="Logout"
        >
          <LogOut size={15} />
        </button>
      </div>
      {/* Institution badge */}
      <div className="mt-2 mx-2 px-2 py-1.5 rounded bg-white/5 border border-white/10 md:hidden xl:block">
        <p className="text-2xs text-sidebar-muted font-medium uppercase tracking-wider leading-none">Institution</p>
        <p className="text-xs text-sidebar-foreground font-semibold mt-0.5 leading-none truncate">
          {user.institution} — {user.institutionType}
        </p>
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
  const { user } = useAuth();

  /* Close on ESC */
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  /* Filter nav items by role */
  const visibleItems = NAV_ITEMS.filter((item) =>
    user ? canAccess(user.role, item.navKey) : false
  );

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
          "fixed top-0 left-0 h-full w-64 md:w-20 xl:w-64 z-50 flex flex-col group/sidebar overflow-hidden print:hidden",
          "bg-sidebar border-r border-sidebar-border",
          "transition-transform duration-300 ease-in-out",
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
          {visibleItems.map((item) => (
            <SidebarItem key={item.path} item={item} onNavigate={onClose} />
          ))}
        </nav>

        {/* User footer */}
        <SidebarUserFooter />
      </aside>
    </>
  );
}
