import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { ThemeProvider } from "@/hooks/use-theme";
import { AuthProvider, useAuth } from "@/hooks/use-auth";
import { AppLayout } from "@/components/layout/AppLayout";
import logoImage from "@/assets/logo.png";

import LoginPage from "./pages/LoginPage";
import Index from "./pages/Index";
import AMLMonitoring from "./pages/AMLMonitoring";
import NameScreening from "./pages/NameScreening";
import RiskRating from "./pages/RiskRating";
import STRFiling from "./pages/STRFiling";
import KYC from "./pages/KYC";
import AadhaarMasking from "./pages/AadhaarMasking";
import InsiderTrading from "./pages/InsiderTrading";
import FATCA from "./pages/FATCA";
import NESL from "./pages/NESL";
import SpendManagement from "./pages/SpendManagement";
import CustomerOnboarding from "./pages/CustomerOnboarding";
import AuditLogs from "./pages/AuditLogs";
import SettingsPage from "./pages/SettingsPage";
import AdminPanel from "./pages/AdminPanel";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

/* ── Protected Route wrapper ── */
function RequireAuth({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    const logo = new URL("@/assets/logo.png", import.meta.url).href;
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-3">
          <img src={logo} alt="NiyamIQ Logo" className="w-10 h-10 rounded-xl animate-pulse" />
          <p className="text-muted-foreground text-sm">Loading NiyamIQ…</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
}

/* ── Guest-only Route (redirect to / if already authed) ── */
function GuestOnly({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();
  if (isLoading) return null;
  if (isAuthenticated) return <Navigate to="/" replace />;
  return <>{children}</>;
}

/* ── App Routes (inside BrowserRouter + AuthProvider) ── */
function AppRoutes() {
  return (
    <Routes>
      {/* Public route */}
      <Route
        path="/login"
        element={
          <GuestOnly>
            <LoginPage />
          </GuestOnly>
        }
      />

      {/* Protected routes */}
      <Route
        path="/*"
        element={
          <RequireAuth>
            <AppLayout>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/aml" element={<AMLMonitoring />} />
                <Route path="/name-screening" element={<NameScreening />} />
                <Route path="/risk-rating" element={<RiskRating />} />
                <Route path="/str-ctr" element={<STRFiling />} />
                <Route path="/kyc" element={<KYC />} />
                <Route path="/aadhaar-masking" element={<AadhaarMasking />} />
                <Route path="/insider-trading" element={<InsiderTrading />} />
                <Route path="/operations/fatca" element={<FATCA />} />
                <Route path="/operations/nesl" element={<NESL />} />
                <Route path="/operations/spend" element={<SpendManagement />} />
                <Route path="/onboarding" element={<CustomerOnboarding />} />
                <Route path="/audit-logs" element={<AuditLogs />} />
                <Route path="/settings" element={<SettingsPage />} />
                <Route path="/admin" element={<AdminPanel />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </AppLayout>
          </RequireAuth>
        }
      />
    </Routes>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AuthProvider>
            <AppRoutes />
          </AuthProvider>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
