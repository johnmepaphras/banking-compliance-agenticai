/* ─────────────────────────────────────────────
   Audit Logs Module — Data Layer
   src/components/audit/audit-data.ts
───────────────────────────────────────────── */

export type RiskLevel = "Normal" | "Elevated" | "Critical";
export type ActionType = "Login" | "View" | "Create" | "Edit" | "Submit" | "Approve" | "Delete" | "Export";
export type AuditModule = "AML" | "Screening" | "KYC" | "STR" | "PIT" | "Operations" | "Admin" | "Onboarding" | "Risk Rating" | "Aadhaar";

export interface AuditEntry {
  id: string;
  timestamp: string;
  user: string;
  role: string;
  action: ActionType;
  module: AuditModule;
  recordId: string;
  details: string;
  ipAddress: string;
  riskLevel: RiskLevel;
  sessionId?: string;
  beforeValue?: string;
  afterValue?: string;
  sha256: string;
}

export const USERS_LIST = [
  "All Users",
  "Rahul Agarwal",
  "Priya Sharma",
  "Arjun Mehta",
  "Sunita Patel",
  "Vikram Nair",
  "System",
];

export const MODULE_OPTIONS: ("All" | AuditModule)[] = [
  "All", "AML", "Screening", "KYC", "STR", "PIT", "Operations", "Admin", "Onboarding", "Risk Rating", "Aadhaar",
];

export const ACTION_OPTIONS: ("All" | ActionType)[] = [
  "All", "Login", "View", "Create", "Edit", "Submit", "Approve", "Delete", "Export",
];

export const RISK_OPTIONS: ("All" | RiskLevel)[] = ["All", "Normal", "Elevated", "Critical"];

export const AUDIT_ENTRIES: AuditEntry[] = [
  {
    id: "AUD-000001",
    timestamp: "2025-02-19 10:42:31",
    user: "Priya Sharma",
    role: "Senior Analyst",
    action: "Submit",
    module: "STR",
    recordId: "STR-2025-00142",
    details: "STR filed to FIU-IND. Reference: FIU-STR-2025-0041892. Customer: Ramesh Exports Pvt. Ltd.",
    ipAddress: "10.12.34.56",
    riskLevel: "Critical",
    sessionId: "sess_a8f3c901",
    sha256: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
  },
  {
    id: "AUD-000002",
    timestamp: "2025-02-19 10:30:12",
    user: "Rahul Agarwal",
    role: "Principal Officer",
    action: "Approve",
    module: "STR",
    recordId: "STR-2025-00139",
    details: "STR-2025-00139 approved for FIU-IND submission. Approver: Principal Officer.",
    ipAddress: "10.12.34.10",
    riskLevel: "Critical",
    sessionId: "sess_b2d1e442",
    sha256: "d7a8fbb307d7809469ca9abcb0082e4f8d5651e46d3cdb762d02d0bf37c9e592",
  },
  {
    id: "AUD-000003",
    timestamp: "2025-02-19 09:18:44",
    user: "Arjun Mehta",
    role: "Analyst",
    action: "Submit",
    module: "STR",
    recordId: "STR-2025-00134",
    details: "STR draft submitted for senior review. Alert: AML-2024-00879.",
    ipAddress: "10.12.34.78",
    riskLevel: "Elevated",
    sessionId: "sess_c4a2f891",
    sha256: "6b86b273ff34fce19d6b804eff5a3f5747ada4eaa22f1d49c01e52ddb7875b4b",
  },
  {
    id: "AUD-000004",
    timestamp: "2025-02-19 09:05:22",
    user: "System",
    role: "System",
    action: "Create",
    module: "STR",
    recordId: "CTR-2025-00891",
    details: "CTR auto-generated for cash deposit ₹11,50,000 by Deepa Narayanan. Threshold: ₹10L.",
    ipAddress: "Internal",
    riskLevel: "Normal",
    sha256: "4e07408562bedb8b60ce05c1decfe3ad16b72230967de01f640b7e4729b49fce",
  },
  {
    id: "AUD-000005",
    timestamp: "2025-02-18 16:55:01",
    user: "Vikram Nair",
    role: "Administrator",
    action: "Edit",
    module: "Admin",
    recordId: "USR-005",
    details: "User role changed: Arjun Mehta from 'Junior Analyst' to 'Analyst'. Approved by Admin.",
    ipAddress: "10.12.34.02",
    riskLevel: "Critical",
    sessionId: "sess_d9e3a112",
    beforeValue: "Junior Analyst",
    afterValue: "Analyst",
    sha256: "ef2d127de37b942baad06145e54b0c619a1f22327b2ebbcfbec78f5564afe39d",
  },
  {
    id: "AUD-000006",
    timestamp: "2025-02-18 14:30:45",
    user: "Priya Sharma",
    role: "Senior Analyst",
    action: "View",
    module: "AML",
    recordId: "AML-2024-00891",
    details: "Viewed alert details and transaction timeline for Ramesh Exports. Case under investigation.",
    ipAddress: "10.12.34.56",
    riskLevel: "Normal",
    sessionId: "sess_a8f3c901",
    sha256: "e7f6c011776e8db7cd330b54174fd76f7d0216b612387a5ffcfb81e6f0919683",
  },
  {
    id: "AUD-000007",
    timestamp: "2025-02-18 11:20:10",
    user: "Vikram Nair",
    role: "Administrator",
    action: "Edit",
    module: "AML",
    recordId: "RULE-ST-0042",
    details: "Structuring rule threshold updated from ₹4.5L to ₹5L. Change logged for audit trail.",
    ipAddress: "10.12.34.02",
    riskLevel: "Elevated",
    sessionId: "sess_d9e3a112",
    beforeValue: "₹4,50,000",
    afterValue: "₹5,00,000",
    sha256: "7902699be42c8a8e46fbbb4501726517e86b22c56a189f7625a6da49081b2451",
  },
  {
    id: "AUD-000008",
    timestamp: "2025-02-18 09:00:00",
    user: "System",
    role: "System",
    action: "Create",
    module: "Screening",
    recordId: "BATCH-20250218",
    details: "Daily screening completed: 1,12,480 customers screened against 120+ watchlists. 3 new matches found.",
    ipAddress: "Internal",
    riskLevel: "Normal",
    sha256: "2c624232cdd221771294dfbb310aca000a0df6ac8b166e8b32c4bdd36e636720",
  },
  {
    id: "AUD-000009",
    timestamp: "2025-02-17 18:01:22",
    user: "Priya Sharma",
    role: "Senior Analyst",
    action: "Submit",
    module: "AML",
    recordId: "AML-2024-00891",
    details: "Alert escalated to Principal Officer for STR decision. Rationale documented in case notes.",
    ipAddress: "10.12.34.56",
    riskLevel: "Elevated",
    sessionId: "sess_a8f3c901",
    sha256: "19581e27de7ced00ff1ce50b2047e7a567c76b1cbaebabe5ef03f7c3017bb5b7",
  },
  {
    id: "AUD-000010",
    timestamp: "2025-02-17 11:30:14",
    user: "Arjun Mehta",
    role: "Analyst",
    action: "Login",
    module: "Admin",
    recordId: "—",
    details: "Successful login. Session initiated. 2FA verified via TOTP.",
    ipAddress: "10.12.34.78",
    riskLevel: "Normal",
    sessionId: "sess_c4a2f891",
    sha256: "4a44dc15364204a80fe80e9039455cc1608281820fe2b24f1e5233ade6af1dd5",
  },
  {
    id: "AUD-000011",
    timestamp: "2025-02-17 08:00:00",
    user: "System",
    role: "System",
    action: "Create",
    module: "Risk Rating",
    recordId: "BATCH-RR-20250217",
    details: "Periodic review flagged 14 customers overdue for risk rating reassessment. Notifications sent.",
    ipAddress: "Internal",
    riskLevel: "Normal",
    sha256: "4fc82b26aecb47d2868c4efbe3581732a3e7cbcc6c2efb32062c08170a05eeb8",
  },
  {
    id: "AUD-000012",
    timestamp: "2025-02-16 17:22:09",
    user: "Rahul Agarwal",
    role: "Principal Officer",
    action: "Export",
    module: "STR",
    recordId: "RPT-STR-FEB2025",
    details: "Bulk export of 42 STR records for regulatory audit. Format: CSV with integrity hashes.",
    ipAddress: "10.12.34.10",
    riskLevel: "Critical",
    sessionId: "sess_b2d1e442",
    sha256: "8a8de823d5ed3e12746a62ef169bcf372be0ca44f0a1236abc35df05d96928e1",
  },
  {
    id: "AUD-000013",
    timestamp: "2025-02-16 15:10:33",
    user: "Sunita Patel",
    role: "Operations User",
    action: "Create",
    module: "KYC",
    recordId: "KYC-2025-08821",
    details: "New KYC record created for customer CIF-00-0099201. Documents uploaded: Aadhaar, PAN.",
    ipAddress: "10.12.34.45",
    riskLevel: "Normal",
    sessionId: "sess_e1f2a903",
    sha256: "e5a01fee14e0ed5c48714f22180f25ad8365b53f9779f79dc4a3d7e93963f94a",
  },
  {
    id: "AUD-000014",
    timestamp: "2025-02-16 10:05:00",
    user: "Arjun Mehta",
    role: "Analyst",
    action: "Delete",
    module: "Screening",
    recordId: "WL-CUST-0044",
    details: "False positive resolved. Customer removed from internal watchlist after review by senior analyst.",
    ipAddress: "10.12.34.78",
    riskLevel: "Elevated",
    sessionId: "sess_c4a2f891",
    sha256: "b17ef6d19c7a5b1ee83b907c595526dcb1eb06db8227d650d5dda0a9f4ce8cd9",
  },
  {
    id: "AUD-000015",
    timestamp: "2025-02-15 14:44:19",
    user: "Vikram Nair",
    role: "Administrator",
    action: "Edit",
    module: "Admin",
    recordId: "CFG-TIMEOUT",
    details: "Session timeout changed from 30 minutes to 20 minutes. Security policy update.",
    ipAddress: "10.12.34.02",
    riskLevel: "Elevated",
    sessionId: "sess_d9e3a112",
    beforeValue: "30 minutes",
    afterValue: "20 minutes",
    sha256: "4523540f1504cd17100c4835e85b7eefd49911580f8efff0599a8f283be6b9e3",
  },
];
