/* ─────────────────────────────────────────────
   KYC & CKYC Module — Shared Mock Data & Types
   src/components/kyc/kyc-data.ts
───────────────────────────────────────────── */

export type DocType = "PAN" | "Aadhaar" | "Passport" | "Voter ID";
export type RemediationStatus = "Pending" | "In Progress" | "Complete";

export interface CKYCRecord {
  found: boolean;
  ckycNumber: string;
  name: string;
  dob: string;
  address: string;
  kycDate: string;
  registeredBy: string;
  pan: string;
  email: string;
  mobile: string;
}

export interface RemediationRecord {
  id: string;
  name: string;
  customerId: string;
  kycStatus: "Valid" | "Expired" | "Pending" | "Missing";
  documentsMissing: string[];
  lastContacted: string;
  remediationStatus: RemediationStatus;
  assignedTo: string;
  branch: string;
}

export const MOCK_CKYC_RESULTS: Record<string, CKYCRecord> = {
  "ABCDE1234F": {
    found: true,
    ckycNumber: "53291048772614",
    name: "Rajiv Kumar Sharma",
    dob: "12 Aug 1978",
    address: "Flat 4B, Anand Vihar, New Delhi – 110 0**",
    kycDate: "14 Mar 2022",
    registeredBy: "HDFC Bank Ltd.",
    pan: "ABCDE****F",
    email: "r*****@gmail.com",
    mobile: "+91 98*****210",
  },
  "FGHIJ5678K": {
    found: true,
    ckycNumber: "48820194857301",
    name: "Priya Menon",
    dob: "03 Jan 1990",
    address: "201 Lotus Heights, Whitefield, Bengaluru – 560 0**",
    kycDate: "07 Sep 2021",
    registeredBy: "ICICI Bank Ltd.",
    pan: "FGHIJ****K",
    email: "p*****@yahoo.com",
    mobile: "+91 77*****488",
  },
  "KLMNO9012P": {
    found: false,
    ckycNumber: "",
    name: "",
    dob: "",
    address: "",
    kycDate: "",
    registeredBy: "",
    pan: "KLMNO9012P",
    email: "",
    mobile: "",
  },
};

export const REMEDIATION_RECORDS: RemediationRecord[] = [
  {
    id: "CIF-00-0044123",
    name: "Ramesh Exports Pvt. Ltd.",
    customerId: "CIF-00-0044123",
    kycStatus: "Expired",
    documentsMissing: ["Current Address Proof", "Updated Photo"],
    lastContacted: "14 Feb 2025",
    remediationStatus: "In Progress",
    assignedTo: "Meena Krishnan",
    branch: "Mumbai — BKC",
  },
  {
    id: "CIF-00-0071892",
    name: "Sunita Kumari Iyer",
    customerId: "CIF-00-0071892",
    kycStatus: "Missing",
    documentsMissing: ["PAN Card", "Aadhaar", "Address Proof"],
    lastContacted: "10 Feb 2025",
    remediationStatus: "Pending",
    assignedTo: "Kiran Patel",
    branch: "Chennai — T. Nagar",
  },
  {
    id: "CIF-00-0033401",
    name: "Mehta Agro Industries",
    customerId: "CIF-00-0033401",
    kycStatus: "Pending",
    documentsMissing: ["Certificate of Incorporation (latest)", "Board Resolution"],
    lastContacted: "17 Feb 2025",
    remediationStatus: "In Progress",
    assignedTo: "Deepak Verma",
    branch: "Ahmedabad — SG Road",
  },
  {
    id: "CIF-00-0092211",
    name: "Vikram Nair",
    customerId: "CIF-00-0092211",
    kycStatus: "Expired",
    documentsMissing: ["Address Proof"],
    lastContacted: "18 Feb 2025",
    remediationStatus: "Complete",
    assignedTo: "Ananya Singh",
    branch: "Bengaluru — Indiranagar",
  },
  {
    id: "CIF-00-0021009",
    name: "Padma Textiles Ltd.",
    customerId: "CIF-00-0021009",
    kycStatus: "Expired",
    documentsMissing: ["GST Certificate", "Partnership Deed"],
    lastContacted: "12 Feb 2025",
    remediationStatus: "Pending",
    assignedTo: "Kiran Patel",
    branch: "Surat — Ring Road",
  },
  {
    id: "CIF-00-0058812",
    name: "Rajiv Kumar Sharma",
    customerId: "CIF-00-0058812",
    kycStatus: "Valid",
    documentsMissing: [],
    lastContacted: "—",
    remediationStatus: "Complete",
    assignedTo: "Priya Sharma",
    branch: "Delhi — Connaught Place",
  },
  {
    id: "CIF-00-0039901",
    name: "Deepa Narayanan",
    customerId: "CIF-00-0039901",
    kycStatus: "Pending",
    documentsMissing: ["Aadhaar (updated)"],
    lastContacted: "15 Feb 2025",
    remediationStatus: "Pending",
    assignedTo: "—",
    branch: "Pune — Koregaon Park",
  },
  {
    id: "CIF-00-0048891",
    name: "Suresh Babu & Sons",
    customerId: "CIF-00-0048891",
    kycStatus: "Valid",
    documentsMissing: [],
    lastContacted: "—",
    remediationStatus: "Complete",
    assignedTo: "Rahul Mehta",
    branch: "Hyderabad — Banjara Hills",
  },
];

export const UPLOAD_TREND_DATA = [
  { month: "Sep '24", success: 412, failure: 18 },
  { month: "Oct '24", success: 389, failure: 31 },
  { month: "Nov '24", success: 445, failure: 12 },
  { month: "Dec '24", success: 501, failure: 9 },
  { month: "Jan '25", success: 476, failure: 24 },
  { month: "Feb '25", success: 348, failure: 14 },
];

export const EXTRACTED_FIELDS_PAN = [
  { field: "Document Type", value: "PAN Card", confidence: 100 },
  { field: "Name", value: "PRIYA RAMESH MENON", confidence: 98.7 },
  { field: "Father's Name", value: "RAMESH GOPAL MENON", confidence: 97.2 },
  { field: "Date of Birth", value: "03/01/1990", confidence: 99.1 },
  { field: "PAN Number", value: "FGHIJ*****", confidence: 99.9 },
];

export const EXTRACTED_FIELDS_AADHAAR = [
  { field: "Document Type", value: "Aadhaar Card", confidence: 100 },
  { field: "Name", value: "RAJIV KUMAR SHARMA", confidence: 97.4 },
  { field: "Date of Birth", value: "12/08/1978", confidence: 98.8 },
  { field: "Gender", value: "Male", confidence: 99.5 },
  { field: "Address", value: "Flat 4B, Anand Vihar, New Delhi — 110092", confidence: 91.3 },
  { field: "Aadhaar Number", value: "XXXX XXXX 4821", confidence: 99.9 },
];

export const OPS_TEAM = [
  "Meena Krishnan", "Kiran Patel", "Deepak Verma", "Ananya Singh", "Rahul Mehta", "Priya Sharma",
];
