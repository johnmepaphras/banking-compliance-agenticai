/* ─────────────────────────────────────────────
   Spend Management — Data Layer
───────────────────────────────────────────── */

export type SpendStatus = "Approved" | "Pending" | "Rejected" | "Under Review";
export type SpendCategory =
  | "Regulatory Fees"
  | "External Counsel"
  | "Technology"
  | "Training & Certification"
  | "Audit & Assurance"
  | "Miscellaneous";

export type Department =
  | "AML & Compliance"
  | "KYC Operations"
  | "Legal"
  | "Risk & Audit"
  | "IT & Technology"
  | "Operations";

export interface SpendTransaction {
  id: string;
  date: string;
  vendor: string;
  department: Department;
  category: SpendCategory;
  amount: number;
  approvedBy: string;
  status: SpendStatus;
  description: string;
}

export interface DeptSpend {
  department: Department;
  budget: number;
  spent: number;
}

/* ── Mock Transactions ── */
export const TRANSACTIONS: SpendTransaction[] = [
  { id: "SPD-001", date: "15 Feb 2025", vendor: "FIU-IND", department: "AML & Compliance", category: "Regulatory Fees", amount: 2_50_000, approvedBy: "Priya Shankar", status: "Approved", description: "Annual FIU-IND reporting compliance fee" },
  { id: "SPD-002", date: "12 Feb 2025", vendor: "Cyril Amarchand Mangaldas", department: "Legal", category: "External Counsel", amount: 8_75_000, approvedBy: "Vikram Nair", status: "Approved", description: "PMLA advisory retainer — Feb 2025" },
  { id: "SPD-003", date: "10 Feb 2025", vendor: "NICE Actimize", department: "IT & Technology", category: "Technology", amount: 12_00_000, approvedBy: "Pending", status: "Pending", description: "AML platform annual subscription renewal" },
  { id: "SPD-004", date: "08 Feb 2025", vendor: "NISM", department: "KYC Operations", category: "Training & Certification", amount: 45_000, approvedBy: "Rajesh Agarwal", status: "Approved", description: "KYC officer certification — 5 staff" },
  { id: "SPD-005", date: "05 Feb 2025", vendor: "Deloitte India", department: "Risk & Audit", category: "Audit & Assurance", amount: 6_50_000, approvedBy: "Priya Shankar", status: "Approved", description: "Independent AML process audit — Q3 FY25" },
  { id: "SPD-006", date: "01 Feb 2025", vendor: "SEBI", department: "AML & Compliance", category: "Regulatory Fees", amount: 75_000, approvedBy: "Rajesh Agarwal", status: "Approved", description: "SEBI PIT compliance annual fee" },
  { id: "SPD-007", date: "28 Jan 2025", vendor: "LexisNexis Risk Solutions", department: "AML & Compliance", category: "Technology", amount: 3_20_000, approvedBy: "Pending", status: "Pending", description: "World-Check screening platform — monthly" },
  { id: "SPD-008", date: "25 Jan 2025", vendor: "Internal Training", department: "Operations", category: "Training & Certification", amount: 18_500, approvedBy: "Vikram Nair", status: "Approved", description: "PIT regulations refresher training" },
  { id: "SPD-009", date: "20 Jan 2025", vendor: "CERSAI", department: "KYC Operations", category: "Regulatory Fees", amount: 30_000, approvedBy: "Rajesh Agarwal", status: "Rejected", description: "CKYC registry bulk upload fee — batch rejected" },
  { id: "SPD-010", date: "18 Jan 2025", vendor: "AWS India", department: "IT & Technology", category: "Technology", amount: 1_85_000, approvedBy: "Priya Shankar", status: "Approved", description: "Cloud infrastructure — compliance modules" },
  { id: "SPD-011", date: "15 Jan 2025", vendor: "Khaitan & Co", department: "Legal", category: "External Counsel", amount: 4_50_000, approvedBy: "Pending", status: "Under Review", description: "FEMA advisory — Jan 2025" },
  { id: "SPD-012", date: "10 Jan 2025", vendor: "KPMG India", department: "Risk & Audit", category: "Audit & Assurance", amount: 5_25_000, approvedBy: "Priya Shankar", status: "Approved", description: "SOC 2 readiness assessment" },
];

export const DEPT_BUDGETS: DeptSpend[] = [
  { department: "AML & Compliance", budget: 40_00_000, spent: 32_50_000 },
  { department: "Legal", budget: 25_00_000, spent: 24_80_000 },
  { department: "IT & Technology", budget: 35_00_000, spent: 22_00_000 },
  { department: "Risk & Audit", budget: 20_00_000, spent: 18_75_000 },
  { department: "KYC Operations", budget: 15_00_000, spent: 9_20_000 },
  { department: "Operations", budget: 8_00_000, spent: 3_50_000 },
];

export const CATEGORY_SPEND = [
  { name: "Technology", value: 38_00_000, fill: "hsl(240 62% 26%)" },
  { name: "External Counsel", value: 28_00_000, fill: "hsl(22 83% 49%)" },
  { name: "Audit & Assurance", value: 18_00_000, fill: "hsl(217 91% 58%)" },
  { name: "Regulatory Fees", value: 9_00_000, fill: "hsl(142 76% 34%)" },
  { name: "Training", value: 4_00_000, fill: "hsl(38 92% 50%)" },
  { name: "Miscellaneous", value: 3_00_000, fill: "hsl(215 16% 47%)" },
];

export const MONTHLY_SPEND = [
  { month: "Sep", amount: 28 },
  { month: "Oct", amount: 35 },
  { month: "Nov", amount: 42 },
  { month: "Dec", amount: 31 },
  { month: "Jan", amount: 48 },
  { month: "Feb", amount: 52 },
];
