import { ModulePage } from "@/components/ModulePage";
import { Search } from "lucide-react";

export default function NameScreening() {
  return (
    <ModulePage
      icon={Search}
      title="Name Screening"
      subtitle="Real-time screening against 120+ global watchlists and sanctions databases"
      phase="Phase 5"
      description="Automated and batch name screening against UAPA, UNSC, OFAC, EU, UK-HMT, Interpol Red Notices, SEBI debarred entities, and RBI defaulters list. AI-powered fuzzy matching reduces false positives while ensuring zero-miss compliance with AML/CFT obligations."
      features={[
        "120+ feed coverage: UAPA, UNSC, OFAC, EU, UK-HMT, Interpol",
        "Fuzzy matching with configurable match threshold (60–100%)",
        "PEP (Politically Exposed Person) screening with family & associates",
        "Adverse media screening via NLP on 50,000+ news sources",
        "Batch screening for bulk customer onboarding (up to 1M records)",
        "Real-time screening on every transaction above threshold",
        "Match queue with analyst review workflow and audit trail",
        "Scheduled re-screening frequency configuration per customer risk tier",
      ]}
      stats={[
        { label: "Watchlists", value: "120+" },
        { label: "Screened Today", value: "8,420" },
        { label: "Pending Review", value: "3" },
        { label: "Match Rate", value: "0.04%" },
      ]}
    />
  );
}
