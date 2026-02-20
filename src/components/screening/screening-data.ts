/* ─────────────────────────────────────────────
   Name Screening — Shared Data & Types
───────────────────────────────────────────── */

export type MatchType = "Exact" | "Fuzzy" | "Phonetic" | "Alias";
export type MatchStatus = "Matched" | "Clear" | "Review" | "Error";
export type WatchlistCategory = "Sanctions" | "Regulatory" | "PEP" | "Enforcement" | "Reputational" | "EDD";

export interface WatchlistHit {
  watchlistId: string;
  watchlistName: string;
  category: WatchlistCategory;
  matchedName: string;
  matchScore: number;
  matchType: MatchType;
  listedReason: string;
  listedDate: string;
  listedBy: string;
  entryDetails: string;
}

export interface Watchlist {
  id: string;
  name: string;
  category: WatchlistCategory;
  source: string;
  geography: string;
  totalRecords: string;
  lastUpdated: string;
  updateFreq: string;
  feedType: string;
  status: "Active" | "Inactive";
}

export interface BulkRecord {
  customerId: string;
  name: string;
  entityType: string;
  status: MatchStatus;
  highestScore: number;
  watchlistHit: string;
  matchType: MatchType;
}

export interface DailyMatch {
  customerId: string;
  name: string;
  watchlist: string;
  score: number;
  matchType: MatchType;
  detectedAt: string;
}

export interface ReportQueueItem {
  reportId: string;
  customerName: string;
  customerId: string;
  screenedDate: string;
  watchlistHit: string;
  matchScore: number;
  assignedTo: string;
  status: "Pending Review" | "Under Review" | "Escalated" | "Cleared" | "Alert Raised";
}

/* ─── Watchlists (Exact spec) ─── */
export const WATCHLISTS: Watchlist[] = [
  { id: "W1", name: "UAPA 1967 Designations", category: "Sanctions", source: "Ministry of Home Affairs, India", geography: "India", totalRecords: "—", lastUpdated: "Today", updateFreq: "As Updated", feedType: "Auto", status: "Active" },
  { id: "W2", name: "UNSC Consolidated Sanctions List", category: "Sanctions", source: "United Nations", geography: "Global", totalRecords: "700+", lastUpdated: "Today", updateFreq: "Daily", feedType: "Auto", status: "Active" },
  { id: "W3", name: "OFAC SDN List", category: "Sanctions", source: "US Treasury", geography: "Global", totalRecords: "12,000+", lastUpdated: "Today", updateFreq: "Daily", feedType: "Auto", status: "Active" },
  { id: "W4", name: "OFAC Non-SDN Lists", category: "Sanctions", source: "US Treasury", geography: "Global", totalRecords: "—", lastUpdated: "2 days ago", updateFreq: "Weekly", feedType: "Auto", status: "Active" },
  { id: "W5", name: "RBI Wilful Defaulters List", category: "Regulatory", source: "Reserve Bank of India", geography: "India", totalRecords: "—", lastUpdated: "12 days ago", updateFreq: "Monthly", feedType: "Auto", status: "Active" },
  { id: "W6", name: "RBI Caution List", category: "Regulatory", source: "Reserve Bank of India", geography: "India", totalRecords: "—", lastUpdated: "3 days ago", updateFreq: "As Updated", feedType: "Auto", status: "Active" },
  { id: "W7", name: "SEBI Debarred Persons & Entities", category: "Regulatory", source: "SEBI", geography: "India", totalRecords: "—", lastUpdated: "Yesterday", updateFreq: "As Updated", feedType: "Auto", status: "Active" },
  { id: "W8", name: "IRDA Blacklist", category: "Regulatory", source: "IRDAI", geography: "India", totalRecords: "—", lastUpdated: "5 days ago", updateFreq: "As Updated", feedType: "Auto", status: "Active" },
  { id: "W9", name: "NHB Defaulters", category: "Regulatory", source: "National Housing Bank", geography: "India", totalRecords: "—", lastUpdated: "15 days ago", updateFreq: "Monthly", feedType: "Auto", status: "Active" },
  { id: "W10", name: "PEP — India (Politicians, Judiciary, Civil Services)", category: "PEP", source: "NiyamIQ Curated", geography: "India", totalRecords: "50,000+", lastUpdated: "2 days ago", updateFreq: "Weekly", feedType: "Auto", status: "Active" },
  { id: "W11", name: "PEP — Global", category: "PEP", source: "Refinitiv World-Check", geography: "Global", totalRecords: "1.5M+", lastUpdated: "Today", updateFreq: "Daily", feedType: "Auto (World-Check)", status: "Active" },
  { id: "W12", name: "EOW (Economic Offences Wing) Lists", category: "Enforcement", source: "State EOW Agencies", geography: "India", totalRecords: "—", lastUpdated: "Yesterday", updateFreq: "As Updated", feedType: "Manual", status: "Active" },
  { id: "W13", name: "CBI Most Wanted", category: "Enforcement", source: "CBI", geography: "India", totalRecords: "—", lastUpdated: "3 days ago", updateFreq: "As Updated", feedType: "Manual", status: "Active" },
  { id: "W14", name: "Interpol Red Notices", category: "Enforcement", source: "Interpol", geography: "Global", totalRecords: "7,000+", lastUpdated: "Today", updateFreq: "Daily", feedType: "Auto", status: "Active" },
  { id: "W15", name: "Adverse News / Reputational", category: "Reputational", source: "NiyamIQ AI + Refinitiv", geography: "Global", totalRecords: "Real-time", lastUpdated: "Real-time", updateFreq: "Real-time", feedType: "AI-Powered", status: "Active" },
];

/* ─── Mock search results keyed by query trigger ─── */
export const MOCK_HITS: Record<string, WatchlistHit[]> = {
  "rajesh kumar sharma": [
    {
      watchlistId: "wl-uapa",
      watchlistName: "UAPA 1967 Designations",
      category: "Sanctions",
      matchedName: "RAJESH KUMAR SHARMA",
      matchScore: 88,
      matchType: "Fuzzy",
      listedReason: "Designated under UAPA 1967 — Section 35 — Terrorist Financing",
      listedDate: "12 May 2019",
      listedBy: "Ministry of Home Affairs, India",
      entryDetails: "Linked to domestic terror funding cells. AKAs: Rajesh K. Sharma, R.K. Sharma. DOB: 14 Aug 1975. Nationality: Indian.",
    },
    {
      watchlistId: "wl-pep-india",
      watchlistName: "PEP — India",
      category: "PEP",
      matchedName: "Rajesh Sharma",
      matchScore: 78,
      matchType: "Phonetic",
      listedReason: "Domestic PEP — Senior Government Official",
      listedDate: "05 Jan 2020",
      listedBy: "NiyamIQ PEP Intelligence",
      entryDetails: "Position: Joint Secretary, Ministry of Defence. Country: India. Relationship Type: Direct. PEP status requires Enhanced Due Diligence per RBI Master Direction on KYC.",
    },
    {
      watchlistId: "wl-eow",
      watchlistName: "EOW (Economic Offences Wing) Lists",
      category: "Enforcement",
      matchedName: "R. K. Sharma",
      matchScore: 65,
      matchType: "Alias",
      listedReason: "Real Estate Fraud — ₹50 Cr+ scam",
      listedDate: "20 Nov 2021",
      listedBy: "EOW Mumbai",
      entryDetails: "FIR No. 44/2021. Investigation ongoing regarding fraudulent land sales in Panvel.",
    }
  ],
};

/* ─── Bulk screening mock results ─── */
export const BULK_RESULTS: BulkRecord[] = [
  { customerId: "CIF-0044123", name: "Ramesh Exports Pvt. Ltd.", entityType: "Corporate", status: "Clear", highestScore: 22, watchlistHit: "—", matchType: "Exact" },
  { customerId: "CIF-0071892", name: "Sunita Kumari Iyer", entityType: "Individual", status: "Matched", highestScore: 98, watchlistHit: "UNSC Consolidated List", matchType: "Exact" },
  { customerId: "CIF-0033401", name: "Mehta Agro Industries", entityType: "Corporate", status: "Review", highestScore: 68, watchlistHit: "PEP — India", matchType: "Fuzzy" },
  { customerId: "CIF-0092211", name: "Vikram Nair", entityType: "Individual", status: "Clear", highestScore: 15, watchlistHit: "—", matchType: "Exact" },
  { customerId: "CIF-0021009", name: "Padma Textiles Ltd.", entityType: "Corporate", status: "Clear", highestScore: 31, watchlistHit: "—", matchType: "Exact" },
  { customerId: "CIF-0058812", name: "Rajiv Kumar Sharma", entityType: "Individual", status: "Review", highestScore: 74, watchlistHit: "RBI Wilful Defaulters", matchType: "Phonetic" },
  { customerId: "CIF-0031122", name: "Anjali Devi Enterprises", entityType: "Corporate", status: "Clear", highestScore: 18, watchlistHit: "—", matchType: "Exact" },
  { customerId: "CIF-0048891", name: "Suresh Babu & Sons", entityType: "Corporate", status: "Clear", highestScore: 27, watchlistHit: "—", matchType: "Exact" },
  { customerId: "CIF-0067341", name: "Krishnamurthy & Co.", entityType: "Corporate", status: "Matched", highestScore: 88, watchlistHit: "UAPA 1967 Designations", matchType: "Exact" },
  { customerId: "CIF-0039901", name: "Deepa Narayanan", entityType: "Individual", status: "Clear", highestScore: 11, watchlistHit: "—", matchType: "Exact" },
  { customerId: "CIF-0081234", name: "Nirav Modi Jewellers Pvt. Ltd.", entityType: "Corporate", status: "Matched", highestScore: 99, watchlistHit: "OFAC SDN List", matchType: "Exact" },
  { customerId: "CIF-0055678", name: "Arjun Kapoor Trading", entityType: "Corporate", status: "Error", highestScore: 0, watchlistHit: "—", matchType: "Exact" },
];

/* ─── Daily screening new matches ─── */
export const DAILY_MATCHES: DailyMatch[] = [
  { customerId: "CIF-0071892", name: "Sunita Kumari Iyer", watchlist: "UNSC Consolidated List", score: 98, matchType: "Exact", detectedAt: "Today, 02:14 AM" },
  { customerId: "CIF-0067341", name: "Krishnamurthy & Co.", watchlist: "UAPA 1967 Designations", score: 88, matchType: "Fuzzy", detectedAt: "Today, 02:17 AM" },
  { customerId: "CIF-0033401", name: "Mehta Agro Industries", watchlist: "PEP — India", score: 74, matchType: "Phonetic", detectedAt: "Today, 02:19 AM" },
  { customerId: "CIF-0081234", name: "Nirav Modi Jewellers", watchlist: "OFAC SDN List", score: 99, matchType: "Exact", detectedAt: "Today, 02:20 AM" },
  { customerId: "CIF-0058812", name: "Rajiv Kumar Sharma", watchlist: "RBI Wilful Defaulters", score: 74, matchType: "Phonetic", detectedAt: "Today, 02:22 AM" },
  { customerId: "CIF-0012399", name: "Mohammed Asif", watchlist: "Interpol Red Notices", score: 95, matchType: "Exact", detectedAt: "Today, 02:25 AM" },
  { customerId: "CIF-0044556", name: "Future Retail Ltd", watchlist: "SEBI Debarred Entities", score: 92, matchType: "Exact", detectedAt: "Today, 02:28 AM" },
];

/* ─── Review Queue ─── */
export const REVIEW_QUEUE: ReportQueueItem[] = [
  { reportId: "SCR-24-0911", customerName: "Rajesh Kumar Sharma", customerId: "CIF-10293", screenedDate: "2026-02-23", watchlistHit: "UAPA 1967 Designations", matchScore: 88, assignedTo: "Rahul A.", status: "Pending Review" },
  { reportId: "SCR-24-0912", customerName: "Mehta Agro Industries", customerId: "CIF-0033401", screenedDate: "2026-02-23", watchlistHit: "PEP — India", matchScore: 68, assignedTo: "Priya S.", status: "Under Review" },
  { reportId: "SCR-24-0913", customerName: "Sunita Kumari Iyer", customerId: "CIF-0071892", screenedDate: "2026-02-23", watchlistHit: "UNSC Consolidated List", matchScore: 98, assignedTo: "Rahul A.", status: "Escalated" },
  { reportId: "SCR-24-0914", customerName: "Rajiv Kumar Sharma", customerId: "CIF-0058812", screenedDate: "2026-02-22", watchlistHit: "RBI Wilful Defaulters", matchScore: 74, assignedTo: "Amit P.", status: "Cleared" },
  { reportId: "SCR-24-0915", customerName: "Nirav Modi Jewellers", customerId: "CIF-0081234", screenedDate: "2026-02-22", watchlistHit: "OFAC SDN List", matchScore: 99, assignedTo: "System", status: "Alert Raised" },
];

/* ─── Watchlist category colors ─── */
export const CATEGORY_STYLES: Record<string, string> = {
  Sanctions:   "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 border-red-200 dark:border-red-800",
  Regulatory:  "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 border-amber-200 dark:border-amber-800",
  PEP:         "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 border-purple-200 dark:border-purple-800",
  Enforcement: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400 border-orange-200 dark:border-orange-800",
  Reputational: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700",
  EDD:         "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 border-blue-200 dark:border-blue-800",
};

export const getScoreColor = (score: number) => {
  if (score >= 90) return "text-red-600 dark:text-red-500 border-red-600 dark:border-red-500 bg-red-50 dark:bg-red-950/20";
  if (score >= 75) return "text-orange-500 border-orange-500 bg-orange-50 dark:bg-orange-950/20";
  if (score >= 60) return "text-amber-500 border-amber-500 bg-amber-50 dark:bg-amber-950/20";
  return "text-yellow-600 dark:text-yellow-500 border-yellow-500 bg-yellow-50 dark:bg-yellow-950/20";
};

export const getScoreProgressColor = (score: number) => {
  if (score >= 90) return "text-red-500";
  if (score >= 75) return "text-orange-500";
  if (score >= 60) return "text-amber-500";
  return "text-yellow-500";
};
