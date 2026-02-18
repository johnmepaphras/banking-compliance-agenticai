/* ─────────────────────────────────────────────
   Risk Rating & Periodic Review — Data Layer
───────────────────────────────────────────── */

export type RiskTier = "High" | "Medium" | "Low" | "No Rating";
export type ReviewStatus = "Due" | "Overdue" | "Completed" | "In Progress";
export type CustomerSegment = "Retail" | "Corporate" | "HNI" | "MSME";
export type AccountType = "Savings" | "Current" | "OD/CC" | "Fixed Deposit" | "Loan Account" | "NRE/NRO";

/* ── Rated Customer ── */
export interface RatedCustomer {
  id: string;
  customerId: string;
  name: string;
  accountType: AccountType;
  segment: CustomerSegment;
  onboardingDate: string;
  riskScore: number;
  riskTier: RiskTier;
  lastRatedDate: string;
  nextReviewDue: string;
  assignedTo: string;
  branch: string;
  constitution: string; // Individual / Company / Trust / Partnership
}

/* ── Periodic Review Queue Item ── */
export interface ReviewQueueItem {
  id: string;
  customerId: string;
  name: string;
  segment: CustomerSegment;
  currentTier: RiskTier;
  lastReviewDate: string;
  dueDate: string;
  daysOverdue: number; // negative means days until due
  assignedTo: string;
  status: ReviewStatus;
  branch: string;
}

/* ── Mock Analysts ── */
export const RR_ANALYSTS = [
  "All Analysts",
  "Meera Pillai",
  "Rohit Gupta",
  "Sanjana Iyer",
  "Arjun Mehta",
  "Priya Sharma",
];

/* ── Mock Rated Customers ── */
export const RATED_CUSTOMERS: RatedCustomer[] = [
  {
    id: "RR-2024-0891", customerId: "CUST-BJ-440221", name: "Rajiv Bajaj", accountType: "Current",
    segment: "HNI", onboardingDate: "12 Mar 2019", riskScore: 82, riskTier: "High",
    lastRatedDate: "04 Jan 2025", nextReviewDue: "04 Jul 2025", assignedTo: "Meera Pillai", branch: "Mumbai - BKC", constitution: "Individual",
  },
  {
    id: "RR-2024-0892", customerId: "CUST-BJ-118844", name: "Suresh Chandra Textiles Pvt Ltd", accountType: "OD/CC",
    segment: "Corporate", onboardingDate: "08 Jun 2017", riskScore: 71, riskTier: "Medium",
    lastRatedDate: "19 Dec 2024", nextReviewDue: "19 Dec 2025", assignedTo: "Rohit Gupta", branch: "Surat - Ring Road", constitution: "Private Limited Company",
  },
  {
    id: "RR-2024-0893", customerId: "CUST-BJ-229900", name: "Fatima Shaikh", accountType: "Savings",
    segment: "Retail", onboardingDate: "22 Feb 2022", riskScore: 28, riskTier: "Low",
    lastRatedDate: "15 Jan 2025", nextReviewDue: "15 Jan 2027", assignedTo: "Sanjana Iyer", branch: "Pune - Kothrud", constitution: "Individual",
  },
  {
    id: "RR-2024-0894", customerId: "CUST-BJ-334411", name: "Mahesh Kumar Agarwal", accountType: "Current",
    segment: "MSME", onboardingDate: "11 Nov 2020", riskScore: 67, riskTier: "Medium",
    lastRatedDate: "30 Nov 2024", nextReviewDue: "30 Nov 2025", assignedTo: "Arjun Mehta", branch: "Ahmedabad - CG Road", constitution: "Proprietorship",
  },
  {
    id: "RR-2024-0895", customerId: "CUST-BJ-556677", name: "Anjali Nair", accountType: "NRE/NRO",
    segment: "HNI", onboardingDate: "05 Sep 2018", riskScore: 79, riskTier: "High",
    lastRatedDate: "10 Jan 2025", nextReviewDue: "10 Jul 2025", assignedTo: "Meera Pillai", branch: "Kochi - Marine Drive", constitution: "Individual",
  },
  {
    id: "RR-2024-0896", customerId: "CUST-BJ-667788", name: "Prakash Industries Ltd", accountType: "Current",
    segment: "Corporate", onboardingDate: "14 Mar 2015", riskScore: 88, riskTier: "High",
    lastRatedDate: "02 Feb 2025", nextReviewDue: "02 Aug 2025", assignedTo: "Priya Sharma", branch: "Delhi - Connaught Place", constitution: "Public Limited Company",
  },
  {
    id: "RR-2024-0897", customerId: "CUST-BJ-778899", name: "Ritu Mehrotra", accountType: "Savings",
    segment: "Retail", onboardingDate: "28 Jan 2023", riskScore: 22, riskTier: "Low",
    lastRatedDate: "20 Jan 2025", nextReviewDue: "20 Jan 2027", assignedTo: "Sanjana Iyer", branch: "Jaipur - MI Road", constitution: "Individual",
  },
  {
    id: "RR-2024-0898", customerId: "CUST-BJ-889900", name: "Devendra Prasad Exports", accountType: "Current",
    segment: "MSME", onboardingDate: "03 Jul 2019", riskScore: 55, riskTier: "Medium",
    lastRatedDate: "08 Dec 2024", nextReviewDue: "08 Dec 2025", assignedTo: "Rohit Gupta", branch: "Varanasi - Cantonment", constitution: "Partnership Firm",
  },
];

/* ── Mock Review Queue ── */
export const REVIEW_QUEUE: ReviewQueueItem[] = [
  {
    id: "REV-2025-0112", customerId: "CUST-BJ-440221", name: "Rajiv Bajaj",
    segment: "HNI", currentTier: "High", lastReviewDate: "04 Jul 2024",
    dueDate: "04 Jan 2025", daysOverdue: 45, assignedTo: "Meera Pillai", status: "Overdue", branch: "Mumbai - BKC",
  },
  {
    id: "REV-2025-0113", customerId: "CUST-BJ-556677", name: "Anjali Nair",
    segment: "HNI", currentTier: "High", lastReviewDate: "10 Jul 2024",
    dueDate: "10 Jan 2025", daysOverdue: 39, assignedTo: "Meera Pillai", status: "Overdue", branch: "Kochi - Marine Drive",
  },
  {
    id: "REV-2025-0114", customerId: "CUST-BJ-334411", name: "Mahesh Kumar Agarwal",
    segment: "MSME", currentTier: "Medium", lastReviewDate: "30 Nov 2023",
    dueDate: "30 Nov 2024", daysOverdue: 81, assignedTo: "Arjun Mehta", status: "Overdue", branch: "Ahmedabad - CG Road",
  },
  {
    id: "REV-2025-0115", customerId: "CUST-BJ-667788", name: "Prakash Industries Ltd",
    segment: "Corporate", currentTier: "High", lastReviewDate: "02 Aug 2024",
    dueDate: "02 Feb 2025", daysOverdue: 16, assignedTo: "Priya Sharma", status: "In Progress", branch: "Delhi - Connaught Place",
  },
  {
    id: "REV-2025-0116", customerId: "CUST-BJ-990011", name: "Vikas Sharma",
    segment: "Retail", currentTier: "Low", lastReviewDate: "10 Jan 2023",
    dueDate: "10 Jan 2025", daysOverdue: 39, assignedTo: "Sanjana Iyer", status: "Due", branch: "Bengaluru - Indiranagar",
  },
  {
    id: "REV-2025-0117", customerId: "CUST-BJ-112233", name: "Laxmi Enterprises",
    segment: "MSME", currentTier: "Medium", lastReviewDate: "18 Feb 2024",
    dueDate: "18 Feb 2025", daysOverdue: -2, assignedTo: "Rohit Gupta", status: "Due", branch: "Nashik - CBS Road",
  },
  {
    id: "REV-2025-0118", customerId: "CUST-BJ-223344", name: "Dr. Sunil Kapoor",
    segment: "HNI", currentTier: "High", lastReviewDate: "01 Aug 2024",
    dueDate: "01 Feb 2025", daysOverdue: 17, assignedTo: "Meera Pillai", status: "Overdue", branch: "Chennai - Anna Nagar",
  },
  {
    id: "REV-2025-0119", customerId: "CUST-BJ-445566", name: "Savitri Trading Co.",
    segment: "MSME", currentTier: "Medium", lastReviewDate: "15 Feb 2024",
    dueDate: "15 Feb 2025", daysOverdue: -5, assignedTo: "Arjun Mehta", status: "Due", branch: "Hyderabad - Banjara Hills",
  },
];

/* ── Risk Distribution for Donut ── */
export const RISK_DISTRIBUTION = [
  { tier: "High" as RiskTier,      count: 842,    pct: 4.8,  color: "hsl(var(--risk-high))" },
  { tier: "Medium" as RiskTier,    count: 4210,   pct: 23.9, color: "hsl(var(--risk-medium))" },
  { tier: "Low" as RiskTier,       count: 12840,  pct: 72.8, color: "hsl(var(--risk-clear))" },
  { tier: "No Rating" as RiskTier, count: 248,    pct: 1.4,  color: "hsl(var(--muted-foreground))" },
];

/* ── Methodology Weights ── */
export const METHODOLOGY_WEIGHTS = [
  { category: "Customer Risk",         weight: 25, description: "Customer type, constitution, PEP/sanction status, nationality" },
  { category: "Product / Service Risk",weight: 20, description: "Account products held, transaction instruments, credit facilities" },
  { category: "Geography Risk",        weight: 20, description: "Jurisdiction of operations, FATF grey/black list, high-risk states" },
  { category: "Transaction Risk",      weight: 25, description: "Cash transaction ratio, monthly volume, international transfer frequency" },
  { category: "Adverse Intelligence",  weight: 10, description: "Screening hits, negative news, law enforcement inquiries" },
];

/* ── Searchable customer pool (for Rate a Customer tab) ── */
export interface CustomerSearchResult {
  customerId: string;
  name: string;
  accountType: AccountType;
  segment: CustomerSegment;
  onboardingDate: string;
  constitution: string;
  branch: string;
  currentScore?: number;
  currentTier?: RiskTier;
}

export const CUSTOMER_POOL: CustomerSearchResult[] = [
  { customerId: "CUST-BJ-440221", name: "Rajiv Bajaj",                    accountType: "Current",      segment: "HNI",       onboardingDate: "12 Mar 2019", constitution: "Individual",              branch: "Mumbai - BKC",             currentScore: 82, currentTier: "High"   },
  { customerId: "CUST-BJ-118844", name: "Suresh Chandra Textiles Pvt Ltd",accountType: "OD/CC",         segment: "Corporate", onboardingDate: "08 Jun 2017", constitution: "Private Limited Company", branch: "Surat - Ring Road",         currentScore: 71, currentTier: "Medium" },
  { customerId: "CUST-BJ-229900", name: "Fatima Shaikh",                  accountType: "Savings",       segment: "Retail",    onboardingDate: "22 Feb 2022", constitution: "Individual",              branch: "Pune - Kothrud",            currentScore: 28, currentTier: "Low"    },
  { customerId: "CUST-BJ-334411", name: "Mahesh Kumar Agarwal",           accountType: "Current",       segment: "MSME",      onboardingDate: "11 Nov 2020", constitution: "Proprietorship",          branch: "Ahmedabad - CG Road",       currentScore: 67, currentTier: "Medium" },
  { customerId: "CUST-BJ-556677", name: "Anjali Nair",                    accountType: "NRE/NRO",       segment: "HNI",       onboardingDate: "05 Sep 2018", constitution: "Individual",              branch: "Kochi - Marine Drive",      currentScore: 79, currentTier: "High"   },
  { customerId: "CUST-BJ-667788", name: "Prakash Industries Ltd",         accountType: "Current",       segment: "Corporate", onboardingDate: "14 Mar 2015", constitution: "Public Limited Company",  branch: "Delhi - Connaught Place",   currentScore: 88, currentTier: "High"   },
  { customerId: "CUST-BJ-778899", name: "Ritu Mehrotra",                  accountType: "Savings",       segment: "Retail",    onboardingDate: "28 Jan 2023", constitution: "Individual",              branch: "Jaipur - MI Road",          currentScore: 22, currentTier: "Low"    },
  { customerId: "CUST-BJ-889900", name: "Devendra Prasad Exports",        accountType: "Current",       segment: "MSME",      onboardingDate: "03 Jul 2019", constitution: "Partnership Firm",        branch: "Varanasi - Cantonment",     currentScore: 55, currentTier: "Medium" },
  { customerId: "CUST-BJ-990011", name: "Vikas Sharma",                   accountType: "Savings",       segment: "Retail",    onboardingDate: "10 Jan 2021", constitution: "Individual",              branch: "Bengaluru - Indiranagar",   currentScore: 22, currentTier: "Low"    },
  { customerId: "CUST-BJ-112233", name: "Laxmi Enterprises",              accountType: "Current",       segment: "MSME",      onboardingDate: "18 Feb 2020", constitution: "Partnership Firm",        branch: "Nashik - CBS Road",         currentScore: 55, currentTier: "Medium" },
  { customerId: "CUST-BJ-223344", name: "Dr. Sunil Kapoor",               accountType: "Fixed Deposit", segment: "HNI",       onboardingDate: "01 Aug 2020", constitution: "Individual",              branch: "Chennai - Anna Nagar",      currentScore: 79, currentTier: "High"   },
  { customerId: "CUST-BJ-445566", name: "Savitri Trading Co.",            accountType: "Current",       segment: "MSME",      onboardingDate: "15 Mar 2019", constitution: "Proprietorship",          branch: "Hyderabad - Banjara Hills", currentScore: 55, currentTier: "Medium" },
  { customerId: "CUST-BJ-557799", name: "Kavita Deshmukh",                accountType: "Loan Account",  segment: "Retail",    onboardingDate: "09 Oct 2022", constitution: "Individual",              branch: "Nagpur - Sitabuldi",         },
  { customerId: "CUST-BJ-668800", name: "Mohammed Arif Khan",             accountType: "Savings",       segment: "Retail",    onboardingDate: "23 Apr 2021", constitution: "Individual",              branch: "Lucknow - Hazratganj",       },
];

/* ── helpers ── */
export function tierColor(tier: RiskTier): string {
  if (tier === "High")      return "text-risk-high bg-risk-high-bg border-risk-high/30";
  if (tier === "Medium")    return "text-risk-medium bg-risk-medium-bg border-risk-medium/30";
  if (tier === "Low")       return "text-risk-clear bg-risk-clear-bg border-risk-clear/30";
  return "text-muted-foreground bg-muted border-border";
}

export function scoreColor(score: number): string {
  if (score >= 75) return "text-risk-high bg-risk-high-bg border-risk-high/30";
  if (score >= 40) return "text-risk-medium bg-risk-medium-bg border-risk-medium/30";
  return "text-risk-clear bg-risk-clear-bg border-risk-clear/30";
}

export function scoreTier(score: number): RiskTier {
  if (score >= 75) return "High";
  if (score >= 40) return "Medium";
  return "Low";
}
