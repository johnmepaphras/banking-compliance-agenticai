import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/hooks/use-theme";
import { AppLayout } from "@/components/layout/AppLayout";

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
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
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
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AppLayout>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
