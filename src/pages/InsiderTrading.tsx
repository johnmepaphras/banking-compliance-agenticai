import { ModulePage } from "@/components/ModulePage";
import { TrendingUp } from "lucide-react";

export default function InsiderTrading() {
  return (
    <ModulePage
      icon={TrendingUp}
      title="Insider Trading (PIT)"
      subtitle="SEBI PIT Regulation monitoring — insider watchlist and trade surveillance"
      phase="Phase 10"
      description="Surveillance module for SEBI Prohibition of Insider Trading (PIT) Regulations 2015 compliance. Monitors designated persons, connected persons, and their immediate relatives for trades during trading windows and UPSI periods. Automated STR generation for suspected insider trading events."
      features={[
        "Designated persons (DP) and connected persons registry management",
        "Trading window calendar — open/closed periods with automated alerts",
        "UPSI (Unpublished Price Sensitive Information) event tracking",
        "Real-time trade surveillance against DP and connected persons list",
        "Pre-clearance workflow for large trades by insiders",
        "Contra-trade detection within 6-month window (SEBI PIT 4(1))",
        "Automated STR generation for suspected PIT violations",
        "SEBI integrated disclosure management (Form C, D, E)",
      ]}
      stats={[
        { label: "Designated Persons", value: "284" },
        { label: "Window Status", value: "Closed" },
        { label: "Alerts (MTD)", value: "7" },
        { label: "Pending Clearance", value: "3" },
      ]}
    />
  );
}
