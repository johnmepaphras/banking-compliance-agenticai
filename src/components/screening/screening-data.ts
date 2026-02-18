/* ─────────────────────────────────────────────
   Name Screening — Shared Data & Types
───────────────────────────────────────────── */

export type MatchType = "Exact" | "Fuzzy" | "Phonetic" | "Alias";
export type MatchStatus = "Matched" | "Clear" | "Review";

export interface WatchlistHit {
  watchlistId: string;
  watchlistName: string;
  category: "Sanctions" | "PEP" | "Regulatory" | "Enforcement";
  matchedName: string;
  matchScore: number;
  matchType: MatchType;
  listedReason: string;
  listedDate: string;
  listedBy: string;
  entryDetails: string;
}

export interface ScreeningResult {
  query: string;
  timestamp: string;
  status: MatchStatus;
  hits: WatchlistHit[];
}

export interface BulkRecord {
  customerId: string;
  name: string;
  status: MatchStatus;
  highestScore: number;
  watchlistHit: string;
}

export interface DailyMatch {
  customerId: string;
  name: string;
  watchlist: string;
  score: number;
  matchType: MatchType;
  detectedAt: string;
}

export interface Watchlist {
  id: string;
  name: string;
  category: "Sanctions" | "PEP" | "Regulatory" | "Enforcement";
  subType: "Domestic" | "International";
  source: string;
  lastUpdated: string;
  totalRecords: number;
  status: "Active" | "Inactive";
  feedType: "Auto" | "Manual";
  updateFrequency: string;
}

/* ─── All 11 watchlists ─── */
export const WATCHLISTS: Watchlist[] = [
  {
    id: "wl-uapa",
    name: "UAPA 1967 Designations",
    category: "Sanctions",
    subType: "Domestic",
    source: "Ministry of Home Affairs (MHA)",
    lastUpdated: "18 Feb 2026, 02:00 AM",
    totalRecords: 412,
    status: "Active",
    feedType: "Manual",
    updateFrequency: "As notified by MHA",
  },
  {
    id: "wl-unsc",
    name: "UNSC Consolidated List",
    category: "Sanctions",
    subType: "International",
    source: "United Nations Security Council",
    lastUpdated: "17 Feb 2026, 11:30 PM",
    totalRecords: 3840,
    status: "Active",
    feedType: "Auto",
    updateFrequency: "Daily (auto-sync)",
  },
  {
    id: "wl-ofac",
    name: "OFAC SDN List",
    category: "Sanctions",
    subType: "International",
    source: "US Treasury — OFAC",
    lastUpdated: "18 Feb 2026, 03:15 AM",
    totalRecords: 11842,
    status: "Active",
    feedType: "Auto",
    updateFrequency: "Real-time API",
  },
  {
    id: "wl-rbi",
    name: "RBI Wilful Defaulters",
    category: "Regulatory",
    subType: "Domestic",
    source: "Reserve Bank of India",
    lastUpdated: "15 Feb 2026, 06:00 AM",
    totalRecords: 2290,
    status: "Active",
    feedType: "Auto",
    updateFrequency: "Quarterly",
  },
  {
    id: "wl-sebi",
    name: "SEBI Debarred Persons",
    category: "Regulatory",
    subType: "Domestic",
    source: "SEBI Official Orders",
    lastUpdated: "10 Feb 2026, 09:00 AM",
    totalRecords: 789,
    status: "Active",
    feedType: "Manual",
    updateFrequency: "As per SEBI orders",
  },
  {
    id: "wl-irda",
    name: "IRDAI Blacklist",
    category: "Regulatory",
    subType: "Domestic",
    source: "Insurance Regulatory & Development Authority",
    lastUpdated: "01 Feb 2026, 10:00 AM",
    totalRecords: 156,
    status: "Active",
    feedType: "Manual",
    updateFrequency: "Monthly",
  },
  {
    id: "wl-nhb",
    name: "NHB Defaulters List",
    category: "Regulatory",
    subType: "Domestic",
    source: "National Housing Bank",
    lastUpdated: "31 Jan 2026, 08:00 AM",
    totalRecords: 344,
    status: "Active",
    feedType: "Manual",
    updateFrequency: "Quarterly",
  },
  {
    id: "wl-pep-india",
    name: "PEP — India",
    category: "PEP",
    subType: "Domestic",
    source: "NiyamIQ PEP Intelligence",
    lastUpdated: "18 Feb 2026, 01:00 AM",
    totalRecords: 48200,
    status: "Active",
    feedType: "Auto",
    updateFrequency: "Weekly (election cycle: daily)",
  },
  {
    id: "wl-pep-global",
    name: "PEP — Global (World-Check)",
    category: "PEP",
    subType: "International",
    source: "Refinitiv World-Check / Acuris",
    lastUpdated: "18 Feb 2026, 00:30 AM",
    totalRecords: 1180000,
    status: "Active",
    feedType: "Auto",
    updateFrequency: "Daily",
  },
  {
    id: "wl-eow",
    name: "EOW / CBI Investigation List",
    category: "Enforcement",
    subType: "Domestic",
    source: "Economic Offences Wing / CBI",
    lastUpdated: "12 Feb 2026, 04:00 AM",
    totalRecords: 1102,
    status: "Active",
    feedType: "Manual",
    updateFrequency: "As per agency notification",
  },
  {
    id: "wl-interpol",
    name: "Interpol Red Notices",
    category: "Enforcement",
    subType: "International",
    source: "Interpol I-24/7 Gateway",
    lastUpdated: "18 Feb 2026, 05:00 AM",
    totalRecords: 7491,
    status: "Active",
    feedType: "Auto",
    updateFrequency: "Real-time API",
  },
];

/* ─── Mock search results keyed by query trigger ─── */
export const MOCK_HITS: Record<string, WatchlistHit[]> = {
  "dawood ibrahim": [
    {
      watchlistId: "wl-uapa",
      watchlistName: "UAPA 1967 Designations",
      category: "Sanctions",
      matchedName: "Dawood Ibrahim Kaskar",
      matchScore: 98,
      matchType: "Exact",
      listedReason: "Designated terrorist — Mumbai serial blasts 1993, D-Company funding",
      listedDate: "14 Sep 2001",
      listedBy: "Ministry of Home Affairs, Government of India",
      entryDetails: "D-Company leader. Associated aliases: Sheikh Dawood, Ibrahim Kaskar. DOB: 26 Dec 1955. Nationality: Indian/Pakistani.",
    },
    {
      watchlistId: "wl-unsc",
      watchlistName: "UNSC Consolidated List",
      category: "Sanctions",
      matchedName: "Dawood Ibrahim Kaskar",
      matchScore: 98,
      matchType: "Exact",
      listedReason: "Al-Qaida / Taliban associated individual — UNSCR 1267",
      listedDate: "25 Jun 2002",
      listedBy: "UN Security Council Al-Qaida Sanctions Committee",
      entryDetails: "QDi.135. Travel ban, asset freeze, arms embargo in effect.",
    },
  ],
  "vijay mallya": [
    {
      watchlistId: "wl-rbi",
      watchlistName: "RBI Wilful Defaulters",
      category: "Regulatory",
      matchedName: "Vijay Vittal Mallya",
      matchScore: 94,
      matchType: "Exact",
      listedReason: "Wilful defaulter — United Spirits / Kingfisher Airlines loan default ₹9,000 Cr+",
      listedDate: "08 Mar 2016",
      listedBy: "State Bank of India & Consortium",
      entryDetails: "Former Chairman, United Breweries Group. Currently subject to extradition proceedings in UK.",
    },
    {
      watchlistId: "wl-interpol",
      watchlistName: "Interpol Red Notices",
      category: "Enforcement",
      matchedName: "Vijay Mallya",
      matchScore: 91,
      matchType: "Fuzzy",
      listedReason: "Fraud and money laundering — Kingfisher Airlines loan default",
      listedDate: "22 Apr 2017",
      listedBy: "Interpol at request of CBI",
      entryDetails: "Red Notice No. A-1082/4-2017. Whereabouts: United Kingdom.",
    },
  ],
  "mehul choksi": [
    {
      watchlistId: "wl-eow",
      watchlistName: "EOW / CBI Investigation List",
      category: "Enforcement",
      matchedName: "Mehul Chinubhai Choksi",
      matchScore: 97,
      matchType: "Exact",
      listedReason: "PNB Fraud — ₹13,578 Cr fraud via fraudulent Letters of Undertaking",
      listedDate: "15 Feb 2018",
      listedBy: "CBI / ED",
      entryDetails: "Co-accused in PNB fraud with Nirav Modi. Fled India in Jan 2018. Currently in Antigua & Barbuda.",
    },
    {
      watchlistId: "wl-interpol",
      watchlistName: "Interpol Red Notices",
      category: "Enforcement",
      matchedName: "Mehul Choksi",
      matchScore: 97,
      matchType: "Exact",
      listedReason: "Fraud, breach of trust and money laundering",
      listedDate: "16 Feb 2018",
      listedBy: "Interpol at request of CBI",
      entryDetails: "Red Notice No. A-312/2-2018.",
    },
  ],
  "priya sharma": [
    {
      watchlistId: "wl-pep-india",
      watchlistName: "PEP — India",
      category: "PEP",
      matchedName: "Priya Sharma",
      matchScore: 72,
      matchType: "Fuzzy",
      listedReason: "PEP — Relative of elected official (State Legislature)",
      listedDate: "12 Jun 2023",
      listedBy: "NiyamIQ PEP Intelligence",
      entryDetails: "Spouse of sitting MLA (Madhya Pradesh). Requires enhanced due diligence per FATF Recommendation 12.",
    },
  ],
};

/* ─── Bulk screening mock results ─── */
export const BULK_RESULTS: BulkRecord[] = [
  { customerId: "CIF-00-0044123", name: "Ramesh Exports Pvt. Ltd.", status: "Clear", highestScore: 22, watchlistHit: "—" },
  { customerId: "CIF-00-0071892", name: "Sunita Kumari Iyer", status: "Matched", highestScore: 98, watchlistHit: "UNSC Consolidated List" },
  { customerId: "CIF-00-0033401", name: "Mehta Agro Industries", status: "Review", highestScore: 68, watchlistHit: "PEP — India (Fuzzy)" },
  { customerId: "CIF-00-0092211", name: "Vikram Nair", status: "Clear", highestScore: 15, watchlistHit: "—" },
  { customerId: "CIF-00-0021009", name: "Padma Textiles Ltd.", status: "Clear", highestScore: 31, watchlistHit: "—" },
  { customerId: "CIF-00-0058812", name: "Rajiv Kumar Sharma", status: "Review", highestScore: 74, watchlistHit: "RBI Wilful Defaulters (Phonetic)" },
  { customerId: "CIF-00-0031122", name: "Anjali Devi Enterprises", status: "Clear", highestScore: 18, watchlistHit: "—" },
  { customerId: "CIF-00-0048891", name: "Suresh Babu & Sons", status: "Clear", highestScore: 27, watchlistHit: "—" },
  { customerId: "CIF-00-0067341", name: "Krishnamurthy & Co.", status: "Matched", highestScore: 88, watchlistHit: "UAPA 1967 Designations" },
  { customerId: "CIF-00-0039901", name: "Deepa Narayanan", status: "Clear", highestScore: 11, watchlistHit: "—" },
  { customerId: "CIF-00-0081234", name: "Nirav Modi Jewellers Pvt. Ltd.", status: "Matched", highestScore: 99, watchlistHit: "OFAC SDN List" },
  { customerId: "CIF-00-0055678", name: "Arjun Kapoor Trading", status: "Clear", highestScore: 34, watchlistHit: "—" },
];

/* ─── Daily screening new matches ─── */
export const DAILY_MATCHES: DailyMatch[] = [
  { customerId: "CIF-00-0071892", name: "Sunita Kumari Iyer", watchlist: "UNSC Consolidated List", score: 98, matchType: "Exact", detectedAt: "Today, 02:14 AM" },
  { customerId: "CIF-00-0067341", name: "Krishnamurthy & Co.", watchlist: "UAPA 1967 Designations", score: 88, matchType: "Fuzzy", detectedAt: "Today, 02:17 AM" },
  { customerId: "CIF-00-0033401", name: "Mehta Agro Industries", watchlist: "PEP — India", score: 74, matchType: "Phonetic", detectedAt: "Today, 02:19 AM" },
  { customerId: "CIF-00-0081234", name: "Nirav Modi Jewellers", watchlist: "OFAC SDN List", score: 99, matchType: "Exact", detectedAt: "Today, 02:20 AM" },
];

/* ─── Watchlist category colors ─── */
export const CATEGORY_STYLES: Record<string, string> = {
  Sanctions:   "bg-risk-high-bg text-risk-high border-risk-high/25",
  PEP:         "bg-accent-muted text-accent border-accent/25",
  Regulatory:  "bg-risk-medium-bg text-risk-medium border-risk-medium/25",
  Enforcement: "bg-risk-low-bg text-risk-low border-risk-low/25",
};
