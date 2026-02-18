/* ─────────────────────────────────────────────
   STR / CTR Filing Module — Shared Mock Data
   src/components/str/str-data.ts
───────────────────────────────────────────── */

export type STRStatus = "Draft" | "Under Review" | "Approved" | "Filed";
export type CTRStatus = "Pending" | "Under Review" | "Approved" | "Filed";

export interface STRReport {
  id: string;
  customerName: string;
  customerId: string;
  triggeredFrom: string;
  preparedBy: string;
  reviewedBy: string;
  status: STRStatus;
  filingDate: string;
  fiuRefNo: string;
  alertType: string;
  amount: string;
  branch: string;
  narrativeSummary: string;
}

export interface CTRReport {
  id: string;
  customerName: string;
  customerId: string;
  accountNo: string;
  branch: string;
  cashAmount: string;
  transactionDate: string;
  transactionType: string;
  preparedBy: string;
  status: CTRStatus;
  filingDate: string;
  fiuRefNo: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  user: string;
  role: string;
  action: string;
  module: string;
  recordId: string;
  ipAddress: string;
  details: string;
}

export const STR_REPORTS: STRReport[] = [
  {
    id: "STR-2025-00142",
    customerName: "Ramesh Exports Pvt. Ltd.",
    customerId: "CIF-00-0044123",
    triggeredFrom: "AML-2024-00891",
    preparedBy: "Priya Sharma",
    reviewedBy: "Rahul Mehta",
    status: "Filed",
    filingDate: "19 Feb 2025",
    fiuRefNo: "FIU-STR-2025-0041892",
    alertType: "Structuring / Smurfing",
    amount: "₹18,42,000",
    branch: "Mumbai — BKC Branch",
    narrativeSummary: "Customer made four structured cash deposits over five days, each just below ₹5 lakh threshold, indicating deliberate avoidance of reporting requirements.",
  },
  {
    id: "STR-2025-00139",
    customerName: "Mehta Agro Industries",
    customerId: "CIF-00-0033401",
    triggeredFrom: "AML-2024-00885",
    preparedBy: "Arjun Mehta",
    reviewedBy: "Sunita Patel",
    status: "Approved",
    filingDate: "—",
    fiuRefNo: "—",
    alertType: "PEP — High Risk Transaction",
    amount: "₹45,00,000",
    branch: "Ahmedabad — SG Road",
    narrativeSummary: "Entity linked to a state-level PEP transferred ₹45 lakhs to a family trust. Enhanced due diligence completed. Principal Officer approved for FIU-IND filing.",
  },
  {
    id: "STR-2025-00137",
    customerName: "Krishnamurthy & Co.",
    customerId: "CIF-00-0067341",
    triggeredFrom: "AML-2024-00849",
    preparedBy: "Priya Sharma",
    reviewedBy: "—",
    status: "Under Review",
    filingDate: "—",
    fiuRefNo: "—",
    alertType: "Cash Structuring",
    amount: "₹9,80,000",
    branch: "Chennai — Anna Nagar",
    narrativeSummary: "Four identical cash deposits of ₹2.45 lakhs on consecutive days detected. Pattern consistent with structuring to avoid CTR reporting threshold.",
  },
  {
    id: "STR-2025-00134",
    customerName: "Vikram Nair",
    customerId: "CIF-00-0092211",
    triggeredFrom: "AML-2024-00879",
    preparedBy: "Arjun Mehta",
    reviewedBy: "—",
    status: "Draft",
    filingDate: "—",
    fiuRefNo: "—",
    alertType: "Velocity Breach — Multiple Transfers",
    amount: "₹8,75,000",
    branch: "Bengaluru — Indiranagar",
    narrativeSummary: "Draft in progress. Customer's 30-day outward transfer velocity exceeded threshold. Transactions to multiple freelance counterparties under investigation.",
  },
  {
    id: "STR-2025-00131",
    customerName: "Padma Textiles Ltd.",
    customerId: "CIF-00-0021009",
    triggeredFrom: "AML-2024-00874",
    preparedBy: "Rahul Mehta",
    reviewedBy: "Priya Sharma",
    status: "Filed",
    filingDate: "16 Feb 2025",
    fiuRefNo: "FIU-STR-2025-0041644",
    alertType: "Geographic Anomaly — High-Risk Jurisdiction",
    amount: "₹12,00,000",
    branch: "Surat — Ring Road",
    narrativeSummary: "SWIFT transfer to a Pakistan-based trading entity from a textile company with no documented cross-border business relationships. Filed to FIU-IND under PMLA §12.",
  },
  {
    id: "STR-2025-00128",
    customerName: "Rajiv Kumar Sharma",
    customerId: "CIF-00-0058812",
    triggeredFrom: "AML-2024-00871",
    preparedBy: "Sunita Patel",
    reviewedBy: "Rahul Mehta",
    status: "Filed",
    filingDate: "15 Feb 2025",
    fiuRefNo: "FIU-STR-2025-0041521",
    alertType: "Round-Tripping — Funds Layering",
    amount: "₹22,50,000",
    branch: "Delhi — Connaught Place",
    narrativeSummary: "Funds transferred to Sharma Holdings LLP and returned the next day with a higher amount. Classic round-tripping pattern consistent with layering stage of ML.",
  },
];

export const CTR_REPORTS: CTRReport[] = [
  {
    id: "CTR-2025-00891",
    customerName: "Deepa Narayanan",
    customerId: "CIF-00-0039901",
    accountNo: "SB-10003-55902244",
    branch: "Pune — Koregaon Park",
    cashAmount: "₹11,50,000",
    transactionDate: "18 Feb 2025",
    transactionType: "Cash Deposit",
    preparedBy: "Arjun Mehta",
    status: "Pending",
    filingDate: "—",
    fiuRefNo: "—",
  },
  {
    id: "CTR-2025-00888",
    customerName: "Suresh Babu & Sons",
    customerId: "CIF-00-0048891",
    accountNo: "SB-10003-77112340",
    branch: "Hyderabad — Banjara Hills",
    cashAmount: "₹14,20,000",
    transactionDate: "15 Feb 2025",
    transactionType: "Cash Deposit",
    preparedBy: "Sunita Patel",
    status: "Filed",
    filingDate: "16 Feb 2025",
    fiuRefNo: "FIU-CTR-2025-0089201",
  },
  {
    id: "CTR-2025-00884",
    customerName: "Anjali Devi Enterprises",
    customerId: "CIF-00-0031122",
    accountNo: "OD-10003-55401234",
    branch: "Kolkata — Park Street",
    cashAmount: "₹10,80,000",
    transactionDate: "13 Feb 2025",
    transactionType: "Cash Withdrawal",
    preparedBy: "Arjun Mehta",
    status: "Under Review",
    filingDate: "—",
    fiuRefNo: "—",
  },
  {
    id: "CTR-2025-00879",
    customerName: "Krishnamurthy & Co.",
    customerId: "CIF-00-0067341",
    accountNo: "CA-40021-88001122",
    branch: "Chennai — Anna Nagar",
    cashAmount: "₹9,80,000",
    transactionDate: "18 Feb 2025",
    transactionType: "Cash Deposit",
    preparedBy: "Priya Sharma",
    status: "Approved",
    filingDate: "—",
    fiuRefNo: "—",
  },
  {
    id: "CTR-2025-00875",
    customerName: "Ramesh Exports Pvt. Ltd.",
    customerId: "CIF-00-0044123",
    accountNo: "CA-40021-38820099",
    branch: "Mumbai — BKC Branch",
    cashAmount: "₹18,42,000",
    transactionDate: "17 Feb 2025",
    transactionType: "Cash Deposit",
    preparedBy: "Priya Sharma",
    status: "Filed",
    filingDate: "18 Feb 2025",
    fiuRefNo: "FIU-CTR-2025-0088921",
  },
];

export const AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: "LOG-000001",
    timestamp: "19 Feb 2025, 10:42:31 AM",
    user: "Priya Sharma",
    role: "Senior Analyst",
    action: "Filed STR",
    module: "STR Filing",
    recordId: "STR-2025-00142",
    ipAddress: "10.12.34.56",
    details: "STR filed to FIU-IND. Reference: FIU-STR-2025-0041892",
  },
  {
    id: "LOG-000002",
    timestamp: "19 Feb 2025, 10:30:12 AM",
    user: "Anil Kumar (PO)",
    role: "Principal Officer",
    action: "Approved STR",
    module: "STR Filing",
    recordId: "STR-2025-00139",
    ipAddress: "10.12.34.10",
    details: "STR-2025-00139 approved for FIU-IND submission by Principal Officer.",
  },
  {
    id: "LOG-000003",
    timestamp: "19 Feb 2025, 09:18:44 AM",
    user: "Arjun Mehta",
    role: "Analyst",
    action: "Submitted for Review",
    module: "STR Filing",
    recordId: "STR-2025-00134",
    ipAddress: "10.12.34.78",
    details: "STR draft submitted for senior review. Alert: AML-2024-00879.",
  },
  {
    id: "LOG-000004",
    timestamp: "19 Feb 2025, 09:05:22 AM",
    user: "System",
    role: "System",
    action: "Auto-Generated CTR",
    module: "CTR Filing",
    recordId: "CTR-2025-00891",
    ipAddress: "Internal",
    details: "CTR auto-generated for cash deposit ₹11,50,000 by Deepa Narayanan. Threshold: ₹10L.",
  },
  {
    id: "LOG-000005",
    timestamp: "18 Feb 2025, 04:55:01 PM",
    user: "Rahul Mehta",
    role: "Senior Analyst",
    action: "Reviewed STR",
    module: "STR Filing",
    recordId: "STR-2025-00137",
    ipAddress: "10.12.34.99",
    details: "STR marked Under Review. Additional evidence requested from branch.",
  },
  {
    id: "LOG-000006",
    timestamp: "18 Feb 2025, 02:30:45 PM",
    user: "Sunita Patel",
    role: "Analyst",
    action: "Created STR Draft",
    module: "STR Filing",
    recordId: "STR-2025-00137",
    ipAddress: "10.12.34.45",
    details: "New STR draft created for Krishnamurthy & Co. — Cash Structuring pattern.",
  },
  {
    id: "LOG-000007",
    timestamp: "18 Feb 2025, 11:20:10 AM",
    user: "Admin",
    role: "Administrator",
    action: "Rule Updated",
    module: "AML Rules Engine",
    recordId: "RULE-ST-0042",
    ipAddress: "10.12.34.02",
    details: "Structuring rule threshold updated from ₹4.5L to ₹5L. Change logged for audit trail.",
  },
  {
    id: "LOG-000008",
    timestamp: "18 Feb 2025, 09:00:00 AM",
    user: "System",
    role: "System",
    action: "Daily Screening Run",
    module: "Name Screening",
    recordId: "BATCH-20250218",
    ipAddress: "Internal",
    details: "Daily screening completed: 1,12,480 customers screened. 3 new matches.",
  },
  {
    id: "LOG-000009",
    timestamp: "17 Feb 2025, 06:01:22 PM",
    user: "Priya Sharma",
    role: "Senior Analyst",
    action: "Escalated Alert",
    module: "AML Monitoring",
    recordId: "AML-2024-00891",
    ipAddress: "10.12.34.56",
    details: "Alert escalated to Principal Officer for STR decision. Rationale documented.",
  },
  {
    id: "LOG-000010",
    timestamp: "17 Feb 2025, 11:30:14 AM",
    user: "Arjun Mehta",
    role: "Analyst",
    action: "Login",
    module: "Authentication",
    recordId: "—",
    ipAddress: "10.12.34.78",
    details: "Successful login. Session initiated.",
  },
  {
    id: "LOG-000011",
    timestamp: "17 Feb 2025, 08:00:00 AM",
    user: "System",
    role: "System",
    action: "Risk Rating Batch",
    module: "Risk Rating",
    recordId: "BATCH-RR-20250217",
    ipAddress: "Internal",
    details: "Automated periodic review flagged 14 customers overdue for risk rating reassessment.",
  },
  {
    id: "LOG-000012",
    timestamp: "16 Feb 2025, 05:22:09 PM",
    user: "Rahul Mehta",
    role: "Senior Analyst",
    action: "Filed STR",
    module: "STR Filing",
    recordId: "STR-2025-00131",
    ipAddress: "10.12.34.99",
    details: "STR-2025-00131 filed to FIU-IND. Reference: FIU-STR-2025-0041644.",
  },
];

export const STR_CUSTOMERS = [
  { id: "CIF-00-0044123", name: "Ramesh Exports Pvt. Ltd.", accountType: "Current Account", branch: "Mumbai — BKC", segment: "Corporate", onboardingDate: "14 Mar 2019", riskRating: "High" },
  { id: "CIF-00-0071892", name: "Sunita Kumari Iyer", accountType: "Savings Account", branch: "Chennai — T. Nagar", segment: "Retail", onboardingDate: "02 Jun 2021", riskRating: "Critical" },
  { id: "CIF-00-0033401", name: "Mehta Agro Industries", accountType: "Cash Credit", branch: "Ahmedabad — SG Road", segment: "Corporate", onboardingDate: "29 Aug 2017", riskRating: "High" },
  { id: "CIF-00-0092211", name: "Vikram Nair", accountType: "Savings Account", branch: "Bengaluru — Indiranagar", segment: "Retail", onboardingDate: "11 Jan 2022", riskRating: "Medium" },
  { id: "CIF-00-0021009", name: "Padma Textiles Ltd.", accountType: "Current Account", branch: "Surat — Ring Road", segment: "Corporate", onboardingDate: "07 Mar 2016", riskRating: "High" },
  { id: "CIF-00-0058812", name: "Rajiv Kumar Sharma", accountType: "Savings Account", branch: "Delhi — Connaught Place", segment: "HNI", onboardingDate: "20 Dec 2015", riskRating: "High" },
];

export const TEAM_ANALYSTS = [
  { name: "Priya Sharma", role: "Senior Analyst", level: "Senior Analysts", region: "West", strs: 142, closureRate: 92, avgTime: 3.1, auditScore: 99.2, pending: 42, underReview: 12, escalated: 3 },
  { name: "Rahul Mehta", role: "Senior Analyst", level: "Senior Analysts", region: "North", strs: 128, closureRate: 88, avgTime: 3.8, auditScore: 98.5, pending: 38, underReview: 9, escalated: 2 },
  { name: "Ananya Singh", role: "Intermediate Analyst", level: "Intermediate Analysts", region: "South", strs: 115, closureRate: 76, avgTime: 4.2, auditScore: 94.1, pending: 56, underReview: 14, escalated: 5 },
  { name: "Kiran Patel", role: "Junior Associate", level: "Junior Associates", region: "East", strs: 94, closureRate: 65, avgTime: 5.5, auditScore: 89.4, pending: 21, underReview: 6, escalated: 1 },
  { name: "Deepak Verma", role: "Intermediate Analyst", level: "Intermediate Analysts", region: "Central", strs: 101, closureRate: 71, avgTime: 4.8, auditScore: 91.2, pending: 33, underReview: 8, escalated: 3 },
  { name: "Meena Krishnan", role: "Senior Analyst", level: "Senior Analysts", region: "South", strs: 119, closureRate: 85, avgTime: 3.5, auditScore: 97.3, pending: 29, underReview: 7, escalated: 1 },
];
