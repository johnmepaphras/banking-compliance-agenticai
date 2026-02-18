import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

/* ─────────────────────────────────────────────
   Types
───────────────────────────────────────────── */
export type UserRole =
  | "principal_officer"
  | "senior_analyst"
  | "analyst"
  | "operations_user"
  | "administrator";

export interface MockUser {
  id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  roleLabel: string;
  initials: string;
  institution: string;
  institutionType: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  roleLabel: string;
  initials: string;
  institution: string;
  institutionType: string;
}

/* ─────────────────────────────────────────────
   Mock Users (5 roles)
───────────────────────────────────────────── */
export const MOCK_USERS: MockUser[] = [
  {
    id: "usr_001",
    name: "Rahul Agarwal",
    email: "rahul.agarwal@bajajfinance.in",
    password: "Admin@123",
    role: "principal_officer",
    roleLabel: "Principal Officer",
    initials: "RA",
    institution: "Bajaj Finance",
    institutionType: "NBFC",
  },
  {
    id: "usr_002",
    name: "Priya Sharma",
    email: "priya.sharma@bajajfinance.in",
    password: "Senior@123",
    role: "senior_analyst",
    roleLabel: "Senior Analyst",
    initials: "PS",
    institution: "Bajaj Finance",
    institutionType: "NBFC",
  },
  {
    id: "usr_003",
    name: "Arjun Mehta",
    email: "arjun.mehta@bajajfinance.in",
    password: "Analyst@123",
    role: "analyst",
    roleLabel: "Analyst",
    initials: "AM",
    institution: "Bajaj Finance",
    institutionType: "NBFC",
  },
  {
    id: "usr_004",
    name: "Sunita Patel",
    email: "sunita.patel@bajajfinance.in",
    password: "Ops@12345",
    role: "operations_user",
    roleLabel: "Operations User",
    initials: "SP",
    institution: "Bajaj Finance",
    institutionType: "NBFC",
  },
  {
    id: "usr_005",
    name: "Vikram Nair",
    email: "vikram.nair@bajajfinance.in",
    password: "AdminPlatform@1",
    role: "administrator",
    roleLabel: "Administrator",
    initials: "VN",
    institution: "Bajaj Finance",
    institutionType: "NBFC",
  },
];

/* ─────────────────────────────────────────────
   Role → Allowed Routes/Nav items
   Each role carries a set of "allowed keys"
   that map to NAV_ITEM keys in the sidebar.
───────────────────────────────────────────── */
export type NavKey =
  | "dashboard"
  | "aml"
  | "name-screening"
  | "risk-rating"
  | "str-ctr"
  | "kyc"
  | "aadhaar-masking"
  | "insider-trading"
  | "operations"
  | "onboarding"
  | "audit-logs"
  | "settings"
  | "admin";

export const ROLE_NAV_ACCESS: Record<UserRole, NavKey[]> = {
  principal_officer: [
    "dashboard", "aml", "name-screening", "risk-rating", "str-ctr",
    "kyc", "aadhaar-masking", "insider-trading", "operations",
    "onboarding", "audit-logs", "settings",
  ],
  senior_analyst: [
    "dashboard", "aml", "name-screening", "risk-rating", "str-ctr",
    "kyc", "aadhaar-masking", "insider-trading", "operations",
    "onboarding", "audit-logs",
  ],
  analyst: [
    "dashboard", "aml", "name-screening", "risk-rating", "str-ctr",
    "kyc", "aadhaar-masking", "insider-trading", "onboarding",
  ],
  operations_user: [
    "dashboard", "kyc", "aadhaar-masking", "operations", "onboarding", "audit-logs",
  ],
  administrator: [
    "dashboard", "aml", "name-screening", "risk-rating", "str-ctr",
    "kyc", "aadhaar-masking", "insider-trading", "operations",
    "onboarding", "audit-logs", "settings", "admin",
  ],
};

export function canAccess(role: UserRole, key: NavKey): boolean {
  return ROLE_NAV_ACCESS[role]?.includes(key) ?? false;
}

/* ─────────────────────────────────────────────
   Context
───────────────────────────────────────────── */
interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string, remember: boolean) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  switchRole: (role: UserRole) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const SESSION_KEY = "niyamiq_session";

/* ─────────────────────────────────────────────
   Provider
───────────────────────────────────────────── */
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  /* Restore session on mount */
  useEffect(() => {
    try {
      const stored = localStorage.getItem(SESSION_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as AuthUser;
        setUser(parsed);
      }
    } catch {
      localStorage.removeItem(SESSION_KEY);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = useCallback(
    async (email: string, password: string, remember: boolean): Promise<{ success: boolean; error?: string }> => {
      /* Simulate network latency */
      await new Promise((r) => setTimeout(r, 1200));

      const found = MOCK_USERS.find(
        (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
      );

      if (!found) {
        return { success: false, error: "Invalid email or password. Please try again." };
      }

      const authUser: AuthUser = {
        id: found.id,
        name: found.name,
        email: found.email,
        role: found.role,
        roleLabel: found.roleLabel,
        initials: found.initials,
        institution: found.institution,
        institutionType: found.institutionType,
      };

      setUser(authUser);
      if (remember) {
        localStorage.setItem(SESSION_KEY, JSON.stringify(authUser));
      } else {
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(authUser));
      }

      return { success: true };
    },
    []
  );

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
  }, []);

  /** Dev-only: switch active role without re-login */
  const switchRole = useCallback(
    (role: UserRole) => {
      if (!user) return;
      const mockForRole = MOCK_USERS.find((u) => u.role === role);
      if (!mockForRole) return;

      const updated: AuthUser = {
        id: mockForRole.id,
        name: mockForRole.name,
        email: mockForRole.email,
        role: mockForRole.role,
        roleLabel: mockForRole.roleLabel,
        initials: mockForRole.initials,
        institution: user.institution,
        institutionType: user.institutionType,
      };
      setUser(updated);
      localStorage.setItem(SESSION_KEY, JSON.stringify(updated));
    },
    [user]
  );

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, login, logout, switchRole }}>
      {children}
    </AuthContext.Provider>
  );
}

/* ─────────────────────────────────────────────
   Hook
───────────────────────────────────────────── */
export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within <AuthProvider>");
  return ctx;
}
