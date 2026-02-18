/* ─────────────────────────────────────────────
   Insider Trading (PIT) — Data Layer
   SEBI PIT Regulations 2015
───────────────────────────────────────────── */

export type TradingWindowStatus = "Open" | "Closed" | "Restricted";
export type PreClearanceStatus = "Obtained" | "Not Required" | "Missing";
export type AlertFlag = "Yes" | "No";
export type DPStatus = "Active" | "On Leave" | "Exited";
export type RFIStatus = "Pending" | "Responded" | "Overdue";
export type PITAlertType =
  | "Trading Window Violation"
  | "Pre-clearance Missing"
  | "Excessive Trading"
  | "Pattern Anomaly"
  | "Contra Trade";
export type Severity = "High" | "Medium" | "Low";
export type PITAlertStatus = "Open" | "Under Review" | "Closed" | "Escalated";
export type UPSIEventType =
  | "Quarterly Results"
  | "Board Meeting"
  | "M&A Discussion"
  | "Dividend Announcement"
  | "Rights Issue"
  | "Buyback Announcement";

/* ── Types ── */
export interface Trade {
  id: string;
  employeeName: string;
  designation: string;
  department: string;
  scrip: string;
  side: "Buy" | "Sell";
  quantity: number;
  tradeValue: number;
  tradeDate: string;
  windowStatus: TradingWindowStatus;
  preClearance: PreClearanceStatus;
  alertFlag: AlertFlag;
  upsiAccess: boolean;
  dpId: string;
  pan: string;
  preClearanceDate?: string;
  preClearanceRef?: string;
  explanation?: string;
}

export interface DesignatedPerson {
  id: string;
  name: string;
  designation: string;
  department: string;
  accessLevel: "Level 1 — Board" | "Level 2 — Senior Mgmt" | "Level 3 — KMP" | "Level 4 — Connected";
  pan: string;
  dpAccount: string;  // masked
  status: DPStatus;
  joinDate: string;
  tradesThisYear: number;
  lastTrade: string;
  pendingClearances: number;
}

export interface UPSIEvent {
  id: string;
  eventType: UPSIEventType;
  description: string;
  startDate: string;
  endDate: string;
  confidentiality: "Top Secret" | "Confidential" | "Restricted";
  windowStatus: TradingWindowStatus;
  createdBy: string;
  affectedPersons: number;
}

export interface DepositoryRFI {
  id: string;
  depository: "NSDL" | "CDSL";
  dateReceived: string;
  scrip: string;
  period: string;
  status: RFIStatus;
  dueDate: string;
  tradersQueried: number;
  respondedBy?: string;
  respondedOn?: string;
}

export interface PITAlert {
  id: string;
  type: PITAlertType;
  employeeName: string;
  designation: string;
  severity: Severity;
  status: PITAlertStatus;
  date: string;
  scrip: string;
  tradeId: string;
  description: string;
  investigationNotes: string[];
  assignedTo?: string;
}

/* ── Mock Data ── */
export const TRADES: Trade[] = [
  {
    id: "TRD-2025-0814",
    employeeName: "Rajesh Agarwal",
    designation: "Director – Finance",
    department: "Finance",
    scrip: "RELIANCE",
    side: "Sell",
    quantity: 5000,
    tradeValue: 1_42_50_000,
    tradeDate: "14 Jan 2025",
    windowStatus: "Closed",
    preClearance: "Missing",
    alertFlag: "Yes",
    upsiAccess: true,
    dpId: "IN301330-19876543",
    pan: "ABCRA1234F",
    explanation: undefined,
  },
  {
    id: "TRD-2025-0783",
    employeeName: "Meera Iyer",
    designation: "VP – Strategy",
    department: "Corporate Strategy",
    scrip: "INFY",
    side: "Buy",
    quantity: 2000,
    tradeValue: 36_40_000,
    tradeDate: "10 Jan 2025",
    windowStatus: "Closed",
    preClearance: "Obtained",
    alertFlag: "No",
    upsiAccess: true,
    dpId: "IN302902-47812345",
    pan: "BCDMI5678G",
    preClearanceDate: "08 Jan 2025",
    preClearanceRef: "PCR-2025-041",
  },
  {
    id: "TRD-2025-0756",
    employeeName: "Vikram Nair",
    designation: "Company Secretary",
    department: "Legal & Compliance",
    scrip: "HDFCBANK",
    side: "Buy",
    quantity: 800,
    tradeValue: 12_80_000,
    tradeDate: "22 Jan 2025",
    windowStatus: "Open",
    preClearance: "Not Required",
    alertFlag: "No",
    upsiAccess: false,
    dpId: "IN300513-21456789",
    pan: "CDEVN9012H",
    preClearanceRef: undefined,
  },
  {
    id: "TRD-2025-0721",
    employeeName: "Priya Shankar",
    designation: "CFO",
    department: "Finance",
    scrip: "TCS",
    side: "Sell",
    quantity: 1200,
    tradeValue: 48_00_000,
    tradeDate: "05 Jan 2025",
    windowStatus: "Closed",
    preClearance: "Missing",
    alertFlag: "Yes",
    upsiAccess: true,
    dpId: "IN301637-22345678",
    pan: "EFGPS3456I",
    explanation: undefined,
  },
  {
    id: "TRD-2025-0698",
    employeeName: "Arun Krishnaswamy",
    designation: "Independent Director",
    department: "Board",
    scrip: "WIPRO",
    side: "Buy",
    quantity: 3000,
    tradeValue: 16_50_000,
    tradeDate: "18 Feb 2025",
    windowStatus: "Open",
    preClearance: "Obtained",
    alertFlag: "No",
    upsiAccess: true,
    dpId: "IN302816-33567890",
    pan: "GHIAK7890J",
    preClearanceDate: "15 Feb 2025",
    preClearanceRef: "PCR-2025-098",
  },
  {
    id: "TRD-2025-0645",
    employeeName: "Sunita Kapoor",
    designation: "Head – M&A",
    department: "Corporate Development",
    scrip: "TATAMOTORS",
    side: "Buy",
    quantity: 10000,
    tradeValue: 8_50_000,
    tradeDate: "03 Jan 2025",
    windowStatus: "Closed",
    preClearance: "Missing",
    alertFlag: "Yes",
    upsiAccess: true,
    dpId: "IN300239-44678901",
    pan: "HIJSK2345K",
    explanation: undefined,
  },
];

export const DESIGNATED_PERSONS: DesignatedPerson[] = [
  {
    id: "DP-001",
    name: "Priya Shankar",
    designation: "CFO",
    department: "Finance",
    accessLevel: "Level 3 — KMP",
    pan: "EFGPS3456I",
    dpAccount: "IN3016**-2234****",
    status: "Active",
    joinDate: "12 Apr 2019",
    tradesThisYear: 4,
    lastTrade: "05 Jan 2025",
    pendingClearances: 1,
  },
  {
    id: "DP-002",
    name: "Rajesh Agarwal",
    designation: "Director – Finance",
    department: "Finance",
    accessLevel: "Level 1 — Board",
    pan: "ABCRA1234F",
    dpAccount: "IN3013**-1987****",
    status: "Active",
    joinDate: "03 Jun 2016",
    tradesThisYear: 7,
    lastTrade: "14 Jan 2025",
    pendingClearances: 0,
  },
  {
    id: "DP-003",
    name: "Meera Iyer",
    designation: "VP – Strategy",
    department: "Corporate Strategy",
    accessLevel: "Level 2 — Senior Mgmt",
    pan: "BCDMI5678G",
    dpAccount: "IN3029**-4781****",
    status: "Active",
    joinDate: "20 Aug 2020",
    tradesThisYear: 2,
    lastTrade: "10 Jan 2025",
    pendingClearances: 0,
  },
  {
    id: "DP-004",
    name: "Vikram Nair",
    designation: "Company Secretary",
    department: "Legal & Compliance",
    accessLevel: "Level 3 — KMP",
    pan: "CDEVN9012H",
    dpAccount: "IN3005**-2145****",
    status: "Active",
    joinDate: "15 Feb 2018",
    tradesThisYear: 1,
    lastTrade: "22 Jan 2025",
    pendingClearances: 0,
  },
  {
    id: "DP-005",
    name: "Sunita Kapoor",
    designation: "Head – M&A",
    department: "Corporate Development",
    accessLevel: "Level 2 — Senior Mgmt",
    pan: "HIJSK2345K",
    dpAccount: "IN3002**-4467****",
    status: "Active",
    joinDate: "08 Nov 2021",
    tradesThisYear: 3,
    lastTrade: "03 Jan 2025",
    pendingClearances: 2,
  },
  {
    id: "DP-006",
    name: "Arun Krishnaswamy",
    designation: "Independent Director",
    department: "Board",
    accessLevel: "Level 1 — Board",
    pan: "GHIAK7890J",
    dpAccount: "IN3028**-3356****",
    status: "Active",
    joinDate: "01 Apr 2022",
    tradesThisYear: 2,
    lastTrade: "18 Feb 2025",
    pendingClearances: 0,
  },
  {
    id: "DP-007",
    name: "Deepa Venkataraman",
    designation: "GM – Accounts",
    department: "Finance",
    accessLevel: "Level 4 — Connected",
    pan: "IJKDV4567L",
    dpAccount: "IN3012**-5578****",
    status: "On Leave",
    joinDate: "22 Jul 2017",
    tradesThisYear: 0,
    lastTrade: "15 Oct 2024",
    pendingClearances: 0,
  },
];

export const UPSI_EVENTS: UPSIEvent[] = [
  {
    id: "UPSI-2025-001",
    eventType: "Quarterly Results",
    description: "Q3 FY2025 Financial Results — Board Meeting and Announcement",
    startDate: "2025-01-01",
    endDate: "2025-01-22",
    confidentiality: "Top Secret",
    windowStatus: "Closed",
    createdBy: "Vikram Nair",
    affectedPersons: 47,
  },
  {
    id: "UPSI-2025-002",
    eventType: "M&A Discussion",
    description: "Strategic acquisition discussions — Project Falcon",
    startDate: "2025-01-10",
    endDate: "2025-02-28",
    confidentiality: "Top Secret",
    windowStatus: "Closed",
    createdBy: "Priya Shankar",
    affectedPersons: 12,
  },
  {
    id: "UPSI-2025-003",
    eventType: "Board Meeting",
    description: "Board Meeting — Dividend declaration and capex approval",
    startDate: "2025-02-10",
    endDate: "2025-02-14",
    confidentiality: "Confidential",
    windowStatus: "Restricted",
    createdBy: "Vikram Nair",
    affectedPersons: 8,
  },
  {
    id: "UPSI-2025-004",
    eventType: "Quarterly Results",
    description: "Q4 FY2025 Financial Results — Advance preparation",
    startDate: "2025-03-20",
    endDate: "2025-04-25",
    confidentiality: "Confidential",
    windowStatus: "Open",
    createdBy: "Vikram Nair",
    affectedPersons: 52,
  },
];

export const DEPOSITORY_RFIS: DepositoryRFI[] = [
  {
    id: "RFI-NSDL-2025-0043",
    depository: "NSDL",
    dateReceived: "20 Jan 2025",
    scrip: "RELIANCE",
    period: "01 Jan 2025 – 15 Jan 2025",
    status: "Overdue",
    dueDate: "27 Jan 2025",
    tradersQueried: 3,
  },
  {
    id: "RFI-CDSL-2025-0021",
    depository: "CDSL",
    dateReceived: "15 Jan 2025",
    scrip: "TCS",
    period: "01 Jan 2025 – 10 Jan 2025",
    status: "Responded",
    dueDate: "22 Jan 2025",
    tradersQueried: 1,
    respondedBy: "Vikram Nair",
    respondedOn: "21 Jan 2025",
  },
  {
    id: "RFI-NSDL-2025-0067",
    depository: "NSDL",
    dateReceived: "05 Feb 2025",
    scrip: "TATAMOTORS",
    period: "01 Jan 2025 – 05 Jan 2025",
    status: "Pending",
    dueDate: "12 Feb 2025",
    tradersQueried: 2,
  },
  {
    id: "RFI-CDSL-2025-0038",
    depository: "CDSL",
    dateReceived: "10 Feb 2025",
    scrip: "INFY",
    period: "08 Jan 2025 – 12 Jan 2025",
    status: "Pending",
    dueDate: "17 Feb 2025",
    tradersQueried: 1,
  },
];

export const PIT_ALERTS: PITAlert[] = [
  {
    id: "PIT-2025-0034",
    type: "Trading Window Violation",
    employeeName: "Rajesh Agarwal",
    designation: "Director – Finance",
    severity: "High",
    status: "Open",
    date: "14 Jan 2025",
    scrip: "RELIANCE",
    tradeId: "TRD-2025-0814",
    description: "Trade executed during closed trading window without pre-clearance. 5,000 shares of RELIANCE sold on 14 Jan 2025 — Q3 results blackout period.",
    investigationNotes: [
      "14 Jan 2025, 09:45 — Alert auto-generated by surveillance engine",
      "14 Jan 2025, 11:00 — Compliance officer notified via email",
    ],
    assignedTo: "Vikram Nair",
  },
  {
    id: "PIT-2025-0031",
    type: "Pre-clearance Missing",
    employeeName: "Sunita Kapoor",
    designation: "Head – M&A",
    severity: "High",
    status: "Under Review",
    date: "03 Jan 2025",
    scrip: "TATAMOTORS",
    tradeId: "TRD-2025-0645",
    description: "10,000 shares of TATAMOTORS purchased without obtaining pre-clearance. Employee has Level 2 access to UPSI — Project Falcon.",
    investigationNotes: [
      "03 Jan 2025, 14:20 — Alert flagged. Pre-clearance system shows no request filed.",
      "06 Jan 2025, 10:00 — Employee notified. Response awaited.",
    ],
    assignedTo: "Vikram Nair",
  },
  {
    id: "PIT-2025-0028",
    type: "Trading Window Violation",
    employeeName: "Priya Shankar",
    designation: "CFO",
    severity: "High",
    status: "Escalated",
    date: "05 Jan 2025",
    scrip: "TCS",
    tradeId: "TRD-2025-0721",
    description: "CFO sold 1,200 TCS shares during closed window — Q3 results blackout. Trade value ₹48L. No pre-clearance obtained.",
    investigationNotes: [
      "05 Jan 2025, 16:00 — Auto-flagged. CFO trades during blackout period.",
      "07 Jan 2025, 09:30 — SEBI escalation memo prepared. Principal Officer notified.",
    ],
    assignedTo: "Compliance Head",
  },
  {
    id: "PIT-2025-0019",
    type: "Pattern Anomaly",
    employeeName: "Deepa Venkataraman",
    designation: "GM – Accounts",
    severity: "Medium",
    status: "Closed",
    date: "15 Oct 2024",
    scrip: "HDFCBANK",
    tradeId: "TRD-2024-1189",
    description: "Unusual trade pattern detected — multiple small trades spread across 3 days totalling ₹22L. Pattern consistent with structured trading to avoid disclosure threshold.",
    investigationNotes: [
      "16 Oct 2024 — Pattern detection triggered. Trades reviewed.",
      "22 Oct 2024 — Employee on maternity leave. Trades found to be via power-of-attorney. Closed — No Action.",
    ],
    assignedTo: undefined,
  },
  {
    id: "PIT-2025-0015",
    type: "Contra Trade",
    employeeName: "Meera Iyer",
    designation: "VP – Strategy",
    severity: "Medium",
    status: "Closed",
    date: "12 Dec 2024",
    scrip: "INFY",
    tradeId: "TRD-2024-1045",
    description: "Buy of 2,000 shares followed by Sell within 6-month window — potential contra-trade under SEBI PIT Regulation 4(1).",
    investigationNotes: [
      "13 Dec 2024 — Contra-trade detection rule triggered.",
      "18 Dec 2024 — Pre-clearance obtained for both trades. Within approved limits. Closed.",
    ],
    assignedTo: undefined,
  },
];
