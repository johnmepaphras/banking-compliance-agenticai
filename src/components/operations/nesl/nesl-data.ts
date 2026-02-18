/* ─────────────────────────────────────────────
   NESL Information Utility — Data Layer
   Insolvency and Bankruptcy Code 2016
───────────────────────────────────────────── */

export type NESLStatus = "Accepted" | "Pending" | "Rejected" | "Awaiting Consent";
export type DebtType = "Term Loan" | "Working Capital" | "Non-Fund Based" | "Letter of Credit" | "Bank Guarantee" | "Debenture";

export interface NESLSubmission {
  id: string;
  neslRefId: string;
  borrowerName: string;
  borrowerPAN: string;
  debtAmount: number;
  debtType: DebtType;
  submissionDate: string;
  dueDate: string;
  status: NESLStatus;
  ibcAlerted: boolean;
  lenderName: string;
}

export interface BorrowerSearchResult {
  pan: string;
  companyName: string;
  cin: string;
  creditFacilities: number;
  totalDebt: number;
  ibcStatus: "Active" | "No Filing" | "CIRP Admitted" | "Liquidation";
  lastUpdated: string;
}

/* ── Mock Data ── */
export const NESL_SUBMISSIONS: NESLSubmission[] = [
  {
    id: "NS-001",
    neslRefId: "NESL/2025/TL/00841",
    borrowerName: "Sunrise Steel Industries Pvt Ltd",
    borrowerPAN: "AADCS7823P",
    debtAmount: 4_50_00_000,
    debtType: "Term Loan",
    submissionDate: "12 Jan 2025",
    dueDate: "31 Mar 2025",
    status: "Accepted",
    ibcAlerted: false,
    lenderName: "NiyamIQ Financial Services",
  },
  {
    id: "NS-002",
    neslRefId: "NESL/2025/WC/00392",
    borrowerName: "Greenfield Textiles Ltd",
    borrowerPAN: "AAACG4512Q",
    debtAmount: 1_80_00_000,
    debtType: "Working Capital",
    submissionDate: "08 Jan 2025",
    dueDate: "30 Jun 2025",
    status: "Awaiting Consent",
    ibcAlerted: false,
    lenderName: "NiyamIQ Financial Services",
  },
  {
    id: "NS-003",
    neslRefId: "NESL/2024/DEB/00217",
    borrowerName: "Horizon Infrastructure Pvt Ltd",
    borrowerPAN: "AADCH1192R",
    debtAmount: 8_00_00_000,
    debtType: "Debenture",
    submissionDate: "15 Nov 2024",
    dueDate: "15 Nov 2029",
    status: "Accepted",
    ibcAlerted: true,
    lenderName: "NiyamIQ Financial Services",
  },
  {
    id: "NS-004",
    neslRefId: "NESL/2025/BG/00118",
    borrowerName: "Pacific Logistics Solutions",
    borrowerPAN: "AAHCP9871S",
    debtAmount: 75_00_000,
    debtType: "Bank Guarantee",
    submissionDate: "22 Jan 2025",
    dueDate: "22 Jan 2026",
    status: "Pending",
    ibcAlerted: false,
    lenderName: "NiyamIQ Financial Services",
  },
  {
    id: "NS-005",
    neslRefId: "NESL/2024/TL/00743",
    borrowerName: "Eastcore Pharma Ltd",
    borrowerPAN: "AAACE7234T",
    debtAmount: 2_20_00_000,
    debtType: "Term Loan",
    submissionDate: "05 Sep 2024",
    dueDate: "05 Sep 2027",
    status: "Rejected",
    ibcAlerted: false,
    lenderName: "NiyamIQ Financial Services",
  },
];

export const DEMO_BORROWER_RESULT: BorrowerSearchResult = {
  pan: "AADCS7823P",
  companyName: "Sunrise Steel Industries Pvt Ltd",
  cin: "U27100MH2015PTC261234",
  creditFacilities: 3,
  totalDebt: 7_50_00_000,
  ibcStatus: "No Filing",
  lastUpdated: "12 Jan 2025",
};

export const DEBT_TYPES: DebtType[] = [
  "Term Loan", "Working Capital", "Non-Fund Based",
  "Letter of Credit", "Bank Guarantee", "Debenture",
];
