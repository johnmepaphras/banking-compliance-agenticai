/* ─────────────────────────────────────────────
   FATCA / CRS — Data Layer
   CBDT FATCA | OECD CRS
───────────────────────────────────────────── */

export type USIndicia =
  | "US Citizenship"
  | "US Birthplace"
  | "US Address"
  | "US Phone"
  | "US Power of Attorney"
  | "Standing Instruction to US Account";

export type ReportType = "FATCA" | "CRS";
export type FilingStatus = "Filed" | "Pending" | "Rejected";
export type ReportableFlag = "Yes" | "No" | "Undocumented";

export interface FATCAAccount {
  id: string;
  customerName: string;
  accountNumber: string; // masked
  accountType: "Savings" | "Current" | "Fixed Deposit" | "NRI Account" | "Demat Account";
  balance: number;
  indicia: USIndicia[];
  reportable: ReportableFlag;
  selfCertStatus: "Received" | "Pending" | "Expired" | "Not Required";
  nationality: string;
}

export interface FilingRecord {
  id: string;
  reportType: ReportType;
  period: string;
  filedDate: string;
  referenceNo: string;
  status: FilingStatus;
  accountCount: number;
  jurisdiction?: string;
}

export interface CRSAccount {
  id: string;
  customerName: string;
  accountNumber: string;
  accountType: string;
  balance: number;
  country: string;
  tin: string; // masked
  reportable: ReportableFlag;
}

/* ── Mock Data ── */
export const FATCA_ACCOUNTS: FATCAAccount[] = [
  {
    id: "FA-001",
    customerName: "Arjun Patel",
    accountNumber: "HDFC****5821",
    accountType: "Savings",
    balance: 42_50_000,
    indicia: ["US Citizenship", "US Address"],
    reportable: "Yes",
    selfCertStatus: "Received",
    nationality: "US / Indian",
  },
  {
    id: "FA-002",
    customerName: "Kavita Krishnan",
    accountNumber: "HDFC****3344",
    accountType: "NRI Account",
    balance: 1_20_00_000,
    indicia: ["US Birthplace", "US Phone"],
    reportable: "Yes",
    selfCertStatus: "Received",
    nationality: "US",
  },
  {
    id: "FA-003",
    customerName: "Rajnish Gupta",
    accountNumber: "HDFC****9812",
    accountType: "Fixed Deposit",
    balance: 25_00_000,
    indicia: ["US Address"],
    reportable: "Undocumented",
    selfCertStatus: "Pending",
    nationality: "Indian",
  },
  {
    id: "FA-004",
    customerName: "Meenakshi Sundaram",
    accountNumber: "HDFC****4477",
    accountType: "Current",
    balance: 8_75_000,
    indicia: [],
    reportable: "No",
    selfCertStatus: "Not Required",
    nationality: "Indian",
  },
  {
    id: "FA-005",
    customerName: "Vikrant Shah",
    accountNumber: "HDFC****6621",
    accountType: "Demat Account",
    balance: 67_00_000,
    indicia: ["US Power of Attorney", "Standing Instruction to US Account"],
    reportable: "Yes",
    selfCertStatus: "Expired",
    nationality: "Indian",
  },
  {
    id: "FA-006",
    customerName: "Divya Nambiar",
    accountNumber: "HDFC****2290",
    accountType: "Savings",
    balance: 3_40_000,
    indicia: [],
    reportable: "No",
    selfCertStatus: "Not Required",
    nationality: "Indian",
  },
];

export const CRS_ACCOUNTS: CRSAccount[] = [
  { id: "CR-001", customerName: "Harpreet Singh", accountNumber: "HDFC****7741", accountType: "Savings", balance: 38_00_000, country: "United Kingdom", tin: "GB****7821", reportable: "Yes" },
  { id: "CR-002", customerName: "Anita Desai", accountNumber: "HDFC****8834", accountType: "NRI Account", balance: 95_00_000, country: "Germany", tin: "DE****1122", reportable: "Yes" },
  { id: "CR-003", customerName: "Mohammed Rafi", accountNumber: "HDFC****1199", accountType: "Fixed Deposit", balance: 12_50_000, country: "UAE", tin: "AE****4455", reportable: "Yes" },
  { id: "CR-004", customerName: "Pooja Mehta", accountNumber: "HDFC****5566", accountType: "Current", balance: 5_20_000, country: "Singapore", tin: "SG****8899", reportable: "No" },
];

export const FILING_HISTORY: FilingRecord[] = [
  { id: "FH-001", reportType: "FATCA", period: "FY 2023-24", filedDate: "31 May 2024", referenceNo: "CBDT-FATCA-2024-0082", status: "Filed", accountCount: 842 },
  { id: "FH-002", reportType: "CRS", period: "FY 2023-24", filedDate: "31 May 2024", referenceNo: "CBDT-CRS-2024-0041", status: "Filed", accountCount: 312, jurisdiction: "Multiple (48)" },
  { id: "FH-003", reportType: "FATCA", period: "FY 2022-23", filedDate: "31 May 2023", referenceNo: "CBDT-FATCA-2023-0067", status: "Filed", accountCount: 790 },
  { id: "FH-004", reportType: "CRS", period: "FY 2022-23", filedDate: "31 May 2023", referenceNo: "CBDT-CRS-2023-0034", status: "Filed", accountCount: 281, jurisdiction: "Multiple (44)" },
  { id: "FH-005", reportType: "FATCA", period: "FY 2024-25", filedDate: "—", referenceNo: "—", status: "Pending", accountCount: 0 },
  { id: "FH-006", reportType: "CRS", period: "FY 2024-25", filedDate: "—", referenceNo: "—", status: "Pending", accountCount: 0, jurisdiction: "—" },
];

export const CRS_JURISDICTIONS = [
  "United Kingdom", "Germany", "France", "Australia", "Singapore", "UAE",
  "Canada", "Japan", "Netherlands", "New Zealand", "Hong Kong", "Switzerland",
];
