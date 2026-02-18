import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Search, Download, UserCheck, XCircle, CheckCircle2, ArrowRight,
  Eye, Shield,
} from "lucide-react";
import { MOCK_CKYC_RESULTS, DocType, CKYCRecord } from "./kyc-data";

const DOC_TYPES: DocType[] = ["PAN", "Aadhaar", "Passport", "Voter ID"];

const PLACEHOLDERS: Record<DocType, string> = {
  PAN: "e.g. ABCDE1234F",
  Aadhaar: "e.g. 9876 5432 1098",
  Passport: "e.g. J8234567",
  "Voter ID": "e.g. ABC1234567",
};

const SAMPLE_HINTS: Record<DocType, string[]> = {
  PAN: ["Try: ABCDE1234F (found)", "Try: FGHIJ5678K (found)", "Try: KLMNO9012P (not found)"],
  Aadhaar: ["Try any 12-digit number"],
  Passport: ["Try any passport number"],
  "Voter ID": ["Try any voter ID"],
};

function FoundCard({ record, query }: { record: CKYCRecord; query: string }) {
  const [downloaded, setDownloaded] = useState(false);

  return (
    <div className="animate-fade-in space-y-4">
      {/* Status banner */}
      <div className="flex items-center gap-2 p-3 rounded-lg bg-[hsl(var(--risk-clear-bg))] border border-[hsl(var(--risk-clear)/0.3)]">
        <CheckCircle2 className="w-4 h-4 text-[hsl(var(--risk-clear))] shrink-0" />
        <div>
          <p className="text-xs font-bold text-[hsl(var(--risk-clear))]">KYC Registered</p>
          <p className="text-[10px] text-[hsl(var(--risk-clear))]">Record found in CERSAI CKYC Registry</p>
        </div>
        <div className="ml-auto text-right">
          <p className="text-[10px] text-muted-foreground">CKYC Number</p>
          <p className="text-sm font-black font-mono text-foreground">{record.ckycNumber}</p>
        </div>
      </div>

      {/* Detail card */}
      <Card className="border-border">
        <CardContent className="p-5">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-foreground">{record.name}</h3>
              <p className="text-xs text-muted-foreground mt-0.5">Date of Birth: {record.dob}</p>
            </div>
            <div className="flex items-center gap-1 px-2 py-1 rounded-full border border-[hsl(var(--risk-clear)/0.3)] bg-[hsl(var(--risk-clear-bg))]">
              <Shield className="w-3 h-3 text-[hsl(var(--risk-clear))]" />
              <span className="text-[10px] font-bold text-[hsl(var(--risk-clear))]">Verified</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-3">
            {[
              ["Address", record.address],
              ["KYC Completion Date", record.kycDate],
              ["Registered By", record.registeredBy],
              ["PAN", record.pan],
              ["Email", record.email],
              ["Mobile", record.mobile],
            ].map(([label, val]) => (
              <div key={label}>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">{label}</p>
                <p className="text-xs font-medium text-foreground mt-0.5">{val}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 mt-5 pt-4 border-t border-border">
            <Button
              size="sm"
              variant="outline"
              className="text-xs h-8"
              onClick={() => setDownloaded(true)}
            >
              <Download className="w-3.5 h-3.5 mr-1.5" />
              {downloaded ? "Downloaded ✓" : "Download KYC Record"}
            </Button>
            <Button
              size="sm"
              className="text-xs h-8 gradient-primary text-white border-0"
            >
              <ArrowRight className="w-3.5 h-3.5 mr-1.5" />
              Use for Onboarding
            </Button>
          </div>
        </CardContent>
      </Card>

      <p className="text-[10px] text-muted-foreground">
        <span className="font-semibold">Privacy Notice:</span> Aadhaar numbers and personal details are masked as per UIDAI norms. Full data accessible only with customer consent.
      </p>
    </div>
  );
}

function NotFoundCard({ query }: { query: string }) {
  return (
    <div className="animate-fade-in">
      <div className="flex items-start gap-3 p-4 rounded-lg bg-[hsl(var(--risk-high-bg))] border border-[hsl(var(--risk-high)/0.3)]">
        <XCircle className="w-5 h-5 text-[hsl(var(--risk-high))] mt-0.5 shrink-0" />
        <div>
          <p className="text-sm font-bold text-[hsl(var(--risk-high))]">Not Found in CKYC Registry</p>
          <p className="text-xs text-[hsl(var(--risk-high))] mt-0.5">
            No CKYC record found for <strong>{query}</strong> in the CERSAI registry.
            This customer will need fresh KYC documentation for onboarding.
          </p>
          <div className="flex gap-2 mt-3">
            <Button size="sm" variant="outline" className="text-xs h-7 border-[hsl(var(--risk-high)/0.4)] text-[hsl(var(--risk-high))]">
              Initiate Fresh KYC
            </Button>
            <Button size="sm" variant="outline" className="text-xs h-7">
              Upload to CKYC Registry
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CKYCSearchTab() {
  const [docType, setDocType] = useState<DocType>("PAN");
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<CKYCRecord | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSearch = () => {
    if (!query.trim()) return;
    setLoading(true);
    setResult(null);
    setNotFound(false);

    setTimeout(() => {
      const key = query.replace(/\s/g, "").toUpperCase();
      const found = MOCK_CKYC_RESULTS[key];
      if (found) {
        if (found.found) setResult(found);
        else setNotFound(true);
      } else {
        // Random found/not-found for unknown keys
        setNotFound(true);
      }
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="space-y-5">
      {/* Search box */}
      <Card>
        <CardContent className="p-5 space-y-4">
          <div>
            <p className="text-xs font-semibold text-foreground mb-2">Search By</p>
            <div className="flex gap-2 flex-wrap">
              {DOC_TYPES.map(d => (
                <button
                  key={d}
                  onClick={() => { setDocType(d); setQuery(""); setResult(null); setNotFound(false); }}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${docType === d ? "gradient-primary text-white border-transparent" : "bg-background border-border text-muted-foreground hover:bg-muted"}`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-muted-foreground" />
              <Input
                value={query}
                onChange={e => setQuery(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleSearch()}
                placeholder={PLACEHOLDERS[docType]}
                className="pl-9 text-sm"
              />
            </div>
            <Button
              onClick={handleSearch}
              disabled={loading || !query.trim()}
              className="gradient-primary text-white border-0 text-sm px-5"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  Searching…
                </span>
              ) : (
                <>
                  <Search className="w-3.5 h-3.5 mr-1.5" />
                  Search CKYC Registry
                </>
              )}
            </Button>
          </div>

          {/* Hints */}
          <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
            <Eye className="w-3 h-3" />
            <span>{SAMPLE_HINTS[docType].join("  ·  ")}</span>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      {result && <FoundCard record={result} query={query} />}
      {notFound && <NotFoundCard query={query} />}

      {/* Empty state */}
      {!result && !notFound && !loading && (
        <div className="text-center py-16 text-muted-foreground">
          <UserCheck className="w-10 h-10 mx-auto mb-3 opacity-20" />
          <p className="text-sm">Enter a PAN, Aadhaar, Passport or Voter ID number to search the CERSAI CKYC registry</p>
        </div>
      )}
    </div>
  );
}
