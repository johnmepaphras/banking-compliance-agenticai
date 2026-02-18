/* ─────────────────────────────────────────────
   AML Module — Shared Mock Data
   src/components/aml/aml-data.ts
───────────────────────────────────────────── */

export type AlertStatus = "Open" | "Under Review" | "Escalated" | "Closed";
export type RiskLevel   = "High" | "Medium" | "Low";

export interface Transaction {
  date: string;
  amount: string;
  type: string;
  counterparty: string;
}

export interface TimelineEvent {
  event: string;
  detail?: string;
  time: string;
  done: boolean;
}

export interface AMLAlert {
  id: string;
  customer: string;
  customerId: string;
  accountNo: string;
  accountType: string;
  onboardingDate: string;
  customerRisk: string;
  branch: string;
  alertType: string;
  amount: string;
  riskScore: number;
  assignedTo: string;
  status: AlertStatus;
  lastUpdated: string;
  rule: string;
  transactions: Transaction[];
  timeline: TimelineEvent[];
  linkedScreening: { list: string; matchType: string; score: number }[];
  ratingHistory: { initial: string; lastReview: string; change: string; nextDue: string };
  previousCases: { id: string; type: string; date: string; outcome: string }[];
}

export const AML_ALERTS: AMLAlert[] = [
  {
    id: "AML-2024-00891",
    customer: "Ramesh Exports Pvt. Ltd.",
    customerId: "CIF-00-0044123",
    accountNo: "CA-40021-38820099",
    accountType: "Current Account",
    onboardingDate: "14 Mar 2019",
    customerRisk: "High",
    branch: "Mumbai — BKC Branch",
    alertType: "Unusual Cash Deposits",
    amount: "₹18,42,000",
    riskScore: 91,
    assignedTo: "Priya Sharma",
    status: "Escalated",
    lastUpdated: "Today, 10:22 AM",
    rule: "RULE-ST-0042 · Structuring / Smurfing Pattern",
    transactions: [
      { date: "17 Feb", amount: "₹4,90,000", type: "Cash Deposit", counterparty: "Self" },
      { date: "16 Feb", amount: "₹4,85,000", type: "Cash Deposit", counterparty: "Self" },
      { date: "15 Feb", amount: "₹4,80,000", type: "Cash Deposit", counterparty: "Self" },
      { date: "13 Feb", amount: "₹3,87,000", type: "Cash Deposit", counterparty: "Self" },
    ],
    timeline: [
      { event: "Alert Auto-Generated", detail: "AML Engine flagged structuring pattern", time: "17 Feb, 09:04 AM", done: true },
      { event: "Assigned to Analyst", detail: "AI auto-assigned to Priya Sharma", time: "17 Feb, 09:05 AM", done: true },
      { event: "Under Review", detail: "Analyst opened case workbench", time: "17 Feb, 11:30 AM", done: true },
      { event: "Escalated", detail: "Escalated to Principal Officer for STR decision", time: "Today, 10:22 AM", done: true },
      { event: "STR Filed / Closed", detail: "Pending decision", time: "Pending", done: false },
    ],
    linkedScreening: [
      { list: "RBI Caution List", matchType: "Fuzzy", score: 87 },
    ],
    ratingHistory: { initial: "Medium", lastReview: "12 Jan 2025", change: "Medium → High (+1 tier)", nextDue: "12 Jan 2026" },
    previousCases: [
      { id: "AML-2023-00312", type: "Velocity Breach", date: "Apr 2023", outcome: "Closed" },
    ],
  },
  {
    id: "AML-2024-00889",
    customer: "Sunita Kumari Iyer",
    customerId: "CIF-00-0071892",
    accountNo: "SB-10003-44419918",
    accountType: "Savings Account",
    onboardingDate: "02 Jun 2021",
    customerRisk: "Critical",
    branch: "Chennai — T. Nagar",
    alertType: "Sanctions Match",
    amount: "₹3,20,000",
    riskScore: 96,
    assignedTo: "Rahul Agarwal",
    status: "Open",
    lastUpdated: "Today, 08:52 AM",
    rule: "RULE-SC-0011 · OFAC / UN Consolidated Sanctions",
    transactions: [
      { date: "17 Feb", amount: "₹3,20,000", type: "RTGS Inward", counterparty: "Overseas Remitter (UAE)" },
    ],
    timeline: [
      { event: "Alert Auto-Generated", detail: "Sanctions hit detected on name screen", time: "17 Feb, 08:50 AM", done: true },
      { event: "Assigned to Analyst", detail: "Escalated directly to Principal Officer", time: "17 Feb, 08:51 AM", done: true },
      { event: "Under Review", detail: "Pending review", time: "Pending", done: false },
      { event: "STR Filed / Closed", detail: "Pending", time: "Pending", done: false },
    ],
    linkedScreening: [
      { list: "UN Consolidated List", matchType: "Exact", score: 98 },
      { list: "OFAC SDN List", matchType: "Phonetic", score: 82 },
    ],
    ratingHistory: { initial: "Low", lastReview: "15 Nov 2024", change: "Low → Critical (Sanctions Hit)", nextDue: "Immediate" },
    previousCases: [],
  },
  {
    id: "AML-2024-00885",
    customer: "Mehta Agro Industries",
    customerId: "CIF-00-0033401",
    accountNo: "CC-20019-55512340",
    accountType: "Cash Credit",
    onboardingDate: "29 Aug 2017",
    customerRisk: "High",
    branch: "Ahmedabad — SG Road",
    alertType: "PEP Detected",
    amount: "₹45,00,000",
    riskScore: 84,
    assignedTo: "Arjun Mehta",
    status: "Under Review",
    lastUpdated: "Today, 07:30 AM",
    rule: "RULE-PEP-0003 · Politically Exposed Person Relationship",
    transactions: [
      { date: "16 Feb", amount: "₹25,00,000", type: "NEFT Transfer", counterparty: "Mehta Family Trust" },
      { date: "14 Feb", amount: "₹20,00,000", type: "Cheque Deposit", counterparty: "Anand Mehta (MLA)" },
    ],
    timeline: [
      { event: "Alert Auto-Generated", detail: "PEP link identified via KYC graph", time: "17 Feb, 06:00 AM", done: true },
      { event: "Assigned to Analyst", detail: "Assigned to Arjun Mehta", time: "17 Feb, 06:01 AM", done: true },
      { event: "Under Review", detail: "Analyst reviewing transaction context", time: "Today, 07:30 AM", done: true },
      { event: "Decision Pending", detail: "Awaiting enhanced due-diligence documents", time: "Pending", done: false },
    ],
    linkedScreening: [
      { list: "PEP Master Database", matchType: "Exact", score: 100 },
    ],
    ratingHistory: { initial: "Medium", lastReview: "03 Sep 2024", change: "Medium → High", nextDue: "03 Mar 2025" },
    previousCases: [
      { id: "AML-2022-00541", type: "PEP Review", date: "Sep 2022", outcome: "Closed" },
      { id: "AML-2023-00189", type: "Unusual Deposits", date: "Feb 2023", outcome: "Closed" },
    ],
  },
  {
    id: "AML-2024-00879",
    customer: "Vikram Nair",
    customerId: "CIF-00-0092211",
    accountNo: "SB-10003-98120011",
    accountType: "Savings Account",
    onboardingDate: "11 Jan 2022",
    customerRisk: "Medium",
    branch: "Bengaluru — Indiranagar",
    alertType: "Velocity Breach",
    amount: "₹8,75,000",
    riskScore: 73,
    assignedTo: "Arjun Mehta",
    status: "Under Review",
    lastUpdated: "Today, 06:15 AM",
    rule: "RULE-VL-0017 · 30-Day Velocity Threshold Exceeded",
    transactions: [
      { date: "17 Feb", amount: "₹1,25,000", type: "UPI Transfer", counterparty: "Multiple Payees" },
      { date: "16 Feb", amount: "₹2,50,000", type: "IMPS", counterparty: "Freelance Client A" },
      { date: "15 Feb", amount: "₹5,00,000", type: "NEFT", counterparty: "Freelance Client B" },
    ],
    timeline: [
      { event: "Alert Auto-Generated", detail: "30-day outflow exceeded ₹8L limit", time: "17 Feb, 05:50 AM", done: true },
      { event: "Assigned to Analyst", detail: "Arjun Mehta (auto-assigned)", time: "17 Feb, 05:51 AM", done: true },
      { event: "Under Review", done: true, time: "Today, 06:15 AM" },
      { event: "Decision Pending", done: false, time: "Pending" },
    ],
    linkedScreening: [],
    ratingHistory: { initial: "Low", lastReview: "11 Jan 2025", change: "Low → Medium", nextDue: "11 Jul 2025" },
    previousCases: [],
  },
  {
    id: "AML-2024-00874",
    customer: "Padma Textiles Ltd.",
    customerId: "CIF-00-0021009",
    accountNo: "CA-40021-77001234",
    accountType: "Current Account",
    onboardingDate: "07 Mar 2016",
    customerRisk: "High",
    branch: "Surat — Ring Road",
    alertType: "Geographic Anomaly",
    amount: "₹12,00,000",
    riskScore: 68,
    assignedTo: "Priya Sharma",
    status: "Open",
    lastUpdated: "Yesterday, 11:40 PM",
    rule: "RULE-GEO-0029 · High-Risk Jurisdiction Transaction",
    transactions: [
      { date: "15 Feb", amount: "₹12,00,000", type: "SWIFT Outward", counterparty: "Al-Farooq Trading (Pakistan)" },
    ],
    timeline: [
      { event: "Alert Auto-Generated", detail: "SWIFT to high-risk jurisdiction detected", time: "15 Feb, 11:38 PM", done: true },
      { event: "Assigned to Analyst", time: "15 Feb, 11:39 PM", done: true },
      { event: "Under Review", done: false, time: "Pending" },
      { event: "Decision", done: false, time: "Pending" },
    ],
    linkedScreening: [],
    ratingHistory: { initial: "Medium", lastReview: "07 Mar 2024", change: "No change", nextDue: "07 Mar 2025" },
    previousCases: [
      { id: "AML-2023-00711", type: "Geographic Anomaly", date: "Nov 2023", outcome: "Closed" },
    ],
  },
  {
    id: "AML-2024-00871",
    customer: "Rajiv Kumar Sharma",
    customerId: "CIF-00-0058812",
    accountNo: "SB-10003-12345678",
    accountType: "Savings Account",
    onboardingDate: "20 Dec 2015",
    customerRisk: "High",
    branch: "Delhi — Connaught Place",
    alertType: "Round-Tripping",
    amount: "₹22,50,000",
    riskScore: 79,
    assignedTo: "Sunita Patel",
    status: "Open",
    lastUpdated: "Yesterday, 08:10 PM",
    rule: "RULE-RT-0006 · Funds Layering / Round-Trip",
    transactions: [
      { date: "14 Feb", amount: "₹10,00,000", type: "NEFT Outward", counterparty: "Sharma Holdings LLP" },
      { date: "15 Feb", amount: "₹12,50,000", type: "NEFT Inward", counterparty: "Sharma Holdings LLP" },
    ],
    timeline: [
      { event: "Alert Auto-Generated", detail: "Funds left and returned same entity in 24h", time: "15 Feb, 08:00 PM", done: true },
      { event: "Assigned to Analyst", time: "15 Feb, 08:01 PM", done: true },
      { event: "Under Review", done: false, time: "Pending" },
      { event: "Decision", done: false, time: "Pending" },
    ],
    linkedScreening: [],
    ratingHistory: { initial: "Low", lastReview: "20 Dec 2024", change: "Low → High (pattern detected)", nextDue: "20 Jun 2025" },
    previousCases: [],
  },
  {
    id: "AML-2024-00863",
    customer: "Anjali Devi Enterprises",
    customerId: "CIF-00-0031122",
    accountNo: "OD-10003-55401234",
    accountType: "Overdraft Account",
    onboardingDate: "09 Sep 2018",
    customerRisk: "Medium",
    branch: "Kolkata — Park Street",
    alertType: "Dormant Account Activity",
    amount: "₹1,95,000",
    riskScore: 61,
    assignedTo: "Arjun Mehta",
    status: "Closed",
    lastUpdated: "Yesterday, 03:45 PM",
    rule: "RULE-DA-0022 · Dormant Account Reactivated (>2 years)",
    transactions: [
      { date: "13 Feb", amount: "₹1,95,000", type: "Cash Deposit", counterparty: "Self" },
    ],
    timeline: [
      { event: "Alert Auto-Generated", time: "13 Feb, 03:40 PM", done: true },
      { event: "Assigned to Analyst", time: "13 Feb, 03:41 PM", done: true },
      { event: "Under Review", done: true, time: "14 Feb, 09:00 AM" },
      { event: "Closed — No Action", detail: "Legitimate reactivation — customer moved cities", time: "Yesterday, 03:45 PM", done: true },
    ],
    linkedScreening: [],
    ratingHistory: { initial: "Low", lastReview: "09 Sep 2024", change: "No change", nextDue: "09 Sep 2025" },
    previousCases: [],
  },
  {
    id: "AML-2024-00857",
    customer: "Suresh Babu & Sons",
    customerId: "CIF-00-0048891",
    accountNo: "SB-10003-77112340",
    accountType: "Savings Account",
    onboardingDate: "14 Apr 2020",
    customerRisk: "Medium",
    branch: "Hyderabad — Banjara Hills",
    alertType: "Third-Party Funding",
    amount: "₹6,40,000",
    riskScore: 55,
    assignedTo: "Sunita Patel",
    status: "Closed",
    lastUpdated: "Yesterday, 01:20 PM",
    rule: "RULE-TPF-0014 · Unrelated Third-Party Funding",
    transactions: [
      { date: "12 Feb", amount: "₹6,40,000", type: "RTGS Inward", counterparty: "XYZ Finserv Pvt. Ltd." },
    ],
    timeline: [
      { event: "Alert Auto-Generated", time: "12 Feb, 01:00 PM", done: true },
      { event: "Assigned to Analyst", time: "12 Feb, 01:01 PM", done: true },
      { event: "Under Review", done: true, time: "13 Feb, 10:00 AM" },
      { event: "Closed — No Action", detail: "Business payment — invoice verified", time: "Yesterday, 01:20 PM", done: true },
    ],
    linkedScreening: [],
    ratingHistory: { initial: "Low", lastReview: "14 Apr 2024", change: "Low → Medium", nextDue: "14 Oct 2025" },
    previousCases: [],
  },
  {
    id: "AML-2024-00849",
    customer: "Krishnamurthy & Co.",
    customerId: "CIF-00-0067341",
    accountNo: "CA-40021-88001122",
    accountType: "Current Account",
    onboardingDate: "22 Jul 2015",
    customerRisk: "High",
    branch: "Chennai — Anna Nagar",
    alertType: "Structuring",
    amount: "₹9,80,000",
    riskScore: 82,
    assignedTo: "Priya Sharma",
    status: "Open",
    lastUpdated: "18 Feb, 11:55 AM",
    rule: "RULE-ST-0042 · Cash Structuring Below Reporting Threshold",
    transactions: [
      { date: "18 Feb", amount: "₹2,45,000", type: "Cash Deposit", counterparty: "Self" },
      { date: "17 Feb", amount: "₹2,45,000", type: "Cash Deposit", counterparty: "Self" },
      { date: "16 Feb", amount: "₹2,45,000", type: "Cash Deposit", counterparty: "Self" },
      { date: "15 Feb", amount: "₹2,45,000", type: "Cash Deposit", counterparty: "Self" },
    ],
    timeline: [
      { event: "Alert Auto-Generated", time: "18 Feb, 11:50 AM", done: true },
      { event: "Assigned to Analyst", time: "18 Feb, 11:51 AM", done: true },
      { event: "Under Review", done: false, time: "Pending" },
      { event: "Decision", done: false, time: "Pending" },
    ],
    linkedScreening: [],
    ratingHistory: { initial: "Medium", lastReview: "22 Jul 2024", change: "Medium → High", nextDue: "22 Jan 2025" },
    previousCases: [
      { id: "AML-2023-00441", type: "Structuring", date: "Jan 2023", outcome: "Escalated" },
    ],
  },
  {
    id: "AML-2024-00841",
    customer: "Deepa Narayanan",
    customerId: "CIF-00-0039901",
    accountNo: "SB-10003-55902244",
    accountType: "Savings Account",
    onboardingDate: "30 Oct 2020",
    customerRisk: "Low",
    branch: "Pune — Koregaon Park",
    alertType: "Unusual Cash Deposits",
    amount: "₹11,50,000",
    riskScore: 48,
    assignedTo: "Arjun Mehta",
    status: "Open",
    lastUpdated: "18 Feb, 09:30 AM",
    rule: "RULE-CD-0008 · Cash Deposit > ₹10L Single Day",
    transactions: [
      { date: "18 Feb", amount: "₹11,50,000", type: "Cash Deposit", counterparty: "Self" },
    ],
    timeline: [
      { event: "Alert Auto-Generated", detail: "Single-day cash >₹10L threshold breached", time: "18 Feb, 09:25 AM", done: true },
      { event: "Assigned to Analyst", time: "18 Feb, 09:26 AM", done: true },
      { event: "Under Review", done: false, time: "Pending" },
      { event: "Decision", done: false, time: "Pending" },
    ],
    linkedScreening: [],
    ratingHistory: { initial: "Low", lastReview: "30 Oct 2024", change: "No change", nextDue: "30 Oct 2025" },
    previousCases: [],
  },
];

export const ANALYSTS = [
  "All Analysts",
  "Rahul Agarwal",
  "Priya Sharma",
  "Arjun Mehta",
  "Sunita Patel",
];

export const ALERT_TYPES = [
  "All Types",
  "Unusual Cash Deposits",
  "Sanctions Match",
  "PEP Detected",
  "Velocity Breach",
  "Geographic Anomaly",
  "Round-Tripping",
  "Dormant Account Activity",
  "Third-Party Funding",
  "Structuring",
];
