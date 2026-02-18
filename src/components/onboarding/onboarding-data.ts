/* ─────────────────────────────────────────────
   Customer Onboarding — Data Layer
   PMLA | RBI KYC Master 2023
───────────────────────────────────────────── */

export type CustomerType = "individual_retail" | "individual_hni" | "corporate" | "trust";
export type OnboardingStatus =
  | "Initiated"
  | "KYC Pending"
  | "Screening"
  | "Risk Review"
  | "Approved"
  | "Rejected"
  | "On Hold";
export type RiskTier = "Low" | "Medium" | "High";
export type ScreeningResult = "Clear" | "Match Found" | "Pending";

export interface CKYCRecord {
  ckycNo: string;
  name: string;
  dob: string;
  pan: string;
  aadhaarMasked: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  nationality: string;
  occupation: string;
  incomeRange: string;
  fetchedAt: string;
}

export interface PipelineApplication {
  id: string;
  customerName: string;
  customerType: CustomerType;
  pan: string;
  status: OnboardingStatus;
  assignedTo: string;
  submittedDate: string;
  daysInStage: number;
  nextAction: string;
  riskTier?: RiskTier;
}

export interface WholesaleEntity {
  id: string;
  entityName: string;
  cin: string;
  gstin: string;
  incorporationDate: string;
  registeredAddress: string;
  authorisedSignatory: string;
  uboCount: number;
  status: OnboardingStatus;
  daysInStage: number;
  riskTier?: RiskTier;
}

/* ── Mock CKYC Record (PAN: ABCPD1234F) ── */
export const DEMO_CKYC_RECORD: CKYCRecord = {
  ckycNo: "30001234567890",
  name: "Priya Rajan",
  dob: "14 Mar 1988",
  pan: "ABCPD1234F",
  aadhaarMasked: "XXXX XXXX 6712",
  address: "Flat 4B, Surya Apartments, MG Road",
  city: "Bengaluru",
  state: "Karnataka",
  pincode: "560001",
  nationality: "Indian",
  occupation: "Salaried",
  incomeRange: "₹10L – ₹25L",
  fetchedAt: "18 Feb 2025, 10:42 AM",
};

/* ── Mock Pipeline ── */
export const PIPELINE_APPLICATIONS: PipelineApplication[] = [
  {
    id: "ONB-2025-0041", customerName: "Arjun Mehta", customerType: "individual_retail",
    pan: "AAZPM9821K", status: "Initiated", assignedTo: "Rohan Verma",
    submittedDate: "18 Feb 2025", daysInStage: 0, nextAction: "KYC Document Upload",
  },
  {
    id: "ONB-2025-0040", customerName: "Kavita Krishnan", customerType: "individual_hni",
    pan: "BKZPK7734J", status: "KYC Pending", assignedTo: "Sneha Iyer",
    submittedDate: "17 Feb 2025", daysInStage: 1, nextAction: "Await PAN Verification",
  },
  {
    id: "ONB-2025-0039", customerName: "Ravi Nambiar", customerType: "individual_retail",
    pan: "CRZPN4412H", status: "Screening", assignedTo: "Rohan Verma",
    submittedDate: "16 Feb 2025", daysInStage: 2, nextAction: "Watchlist Screening in Progress",
  },
  {
    id: "ONB-2025-0038", customerName: "Deepa Sharma", customerType: "individual_hni",
    pan: "DRFPD9981G", status: "Risk Review", assignedTo: "Sneha Iyer",
    submittedDate: "14 Feb 2025", daysInStage: 4, nextAction: "Senior Analyst Review Required", riskTier: "Medium",
  },
  {
    id: "ONB-2025-0037", customerName: "Anil Kumar Singh", customerType: "individual_retail",
    pan: "AKUPS1234E", status: "Approved", assignedTo: "Rohan Verma",
    submittedDate: "12 Feb 2025", daysInStage: 0, nextAction: "Account Opening Queued", riskTier: "Low",
  },
  {
    id: "ONB-2025-0036", customerName: "Mohammed Rafiq", customerType: "individual_hni",
    pan: "MRFPQ8821C", status: "On Hold", assignedTo: "Sneha Iyer",
    submittedDate: "10 Feb 2025", daysInStage: 8, nextAction: "Additional Documents Required", riskTier: "High",
  },
  {
    id: "ONB-2025-0035", customerName: "Pooja Malhotra", customerType: "individual_retail",
    pan: "PJMPM5512B", status: "Rejected", assignedTo: "Rohan Verma",
    submittedDate: "08 Feb 2025", daysInStage: 0, nextAction: "Adverse Screening Match — Closed",
  },
];

/* ── Mock Wholesale Entities ── */
export const WHOLESALE_ENTITIES: WholesaleEntity[] = [
  {
    id: "CORP-2025-0012", entityName: "Sunrise Steel Industries Pvt Ltd",
    cin: "U27100MH2015PTC261234", gstin: "27AADCS7823P1Z8",
    incorporationDate: "12 Mar 2015", registeredAddress: "Plot 45, MIDC, Andheri East, Mumbai — 400093",
    authorisedSignatory: "Ramesh Patel (Director)", uboCount: 2,
    status: "Risk Review", daysInStage: 3, riskTier: "Medium",
  },
  {
    id: "CORP-2025-0011", entityName: "Greenfield Textiles Ltd",
    cin: "L17110GJ2010PLC059812", gstin: "24AAACG4512Q1ZM",
    incorporationDate: "05 Jun 2010", registeredAddress: "Survey No. 142, Naroda Road, Ahmedabad — 382330",
    authorisedSignatory: "Sneha Joshi (MD)", uboCount: 3,
    status: "KYC Pending", daysInStage: 2, riskTier: undefined,
  },
  {
    id: "CORP-2025-0010", entityName: "Pacific Logistics Solutions Pvt Ltd",
    cin: "U63090DL2018PTC329871", gstin: "07AAHCP9871S1ZQ",
    incorporationDate: "22 Jan 2018", registeredAddress: "C-14, Connaught Place, New Delhi — 110001",
    authorisedSignatory: "Vikrant Kapoor (CEO)", uboCount: 1,
    status: "Approved", daysInStage: 0, riskTier: "Low",
  },
];

/* ── RM List ── */
export const RM_LIST = ["Sneha Iyer", "Rohan Verma", "Preethi Nair", "Kiran Joshi"];

/* ── Occupation List ── */
export const OCCUPATIONS = [
  "Salaried", "Self-Employed (Business)", "Self-Employed (Professional)",
  "Retired", "Student", "Homemaker", "Agriculturist", "Others",
];

/* ── Income Ranges ── */
export const INCOME_RANGES = [
  "Below ₹1L", "₹1L – ₹5L", "₹5L – ₹10L",
  "₹10L – ₹25L", "₹25L – ₹50L", "Above ₹50L",
];

/* ── Account Types ── */
export const ACCOUNT_TYPES = ["Savings Account", "Current Account", "NRI Account (NRE)", "NRI Account (NRO)", "Demat Account", "Fixed Deposit"];
export const PRODUCTS = ["Standard Savings", "Wealth Select", "NRI Premium", "Elite Salary", "Digital First"];
export const SEGMENTS = ["Retail", "Premium", "Wealth", "NRI", "Corporate"];

/* ── Status color helpers ── */
export const STATUS_COLORS: Record<OnboardingStatus, string> = {
  Initiated:    "bg-muted text-muted-foreground border-border",
  "KYC Pending":"bg-risk-low-bg text-risk-low border-risk-low/25",
  Screening:    "bg-risk-medium-bg text-risk-medium border-risk-medium/25",
  "Risk Review":"bg-accent/10 text-accent border-accent/25",
  Approved:     "bg-risk-clear-bg text-risk-clear border-risk-clear/25",
  Rejected:     "bg-risk-high-bg text-risk-high border-risk-high/25",
  "On Hold":    "bg-risk-high-bg/60 text-risk-high border-risk-high/20",
};

export const RISK_COLORS: Record<RiskTier, string> = {
  Low:    "bg-risk-clear-bg text-risk-clear border-risk-clear/25",
  Medium: "bg-risk-medium-bg text-risk-medium border-risk-medium/25",
  High:   "bg-risk-high-bg text-risk-high border-risk-high/25",
};

export const CUSTOMER_TYPE_LABEL: Record<CustomerType, string> = {
  individual_retail: "Individual (Retail)",
  individual_hni:    "Individual (HNI / Premium)",
  corporate:         "Corporate Entity",
  trust:             "Trust / Foundation",
};
