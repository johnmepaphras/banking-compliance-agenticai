/* ─────────────────────────────────────────────
   API Onboarding Tab
   Programmatic onboarding integration guide
───────────────────────────────────────────── */
import { useState } from "react";
import { Copy, CheckCircle2, ExternalLink, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

function CopyableBlock({ code, language = "bash" }: { code: string; language?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="relative group rounded-xl overflow-hidden border border-border">
      <div className="flex items-center justify-between px-4 py-2 bg-foreground/5 border-b border-border">
        <span className="text-2xs font-bold text-muted-foreground uppercase tracking-wider">{language}</span>
        <button
          onClick={copy}
          className="flex items-center gap-1.5 text-2xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
        >
          {copied ? <CheckCircle2 size={12} className="text-risk-clear" /> : <Copy size={12} />}
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <pre className="bg-foreground/[0.03] text-xs p-4 overflow-x-auto leading-relaxed text-foreground font-mono">
        <code>{code}</code>
      </pre>
    </div>
  );
}

const CURL_EXAMPLE = `curl -X POST https://api.niyamiq.com/v1/onboarding/initiate \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "customer_type": "individual_retail",
    "pan": "ABCPD1234F",
    "full_name": "Priya Rajan",
    "dob": "1988-03-14",
    "nationality": "IN",
    "occupation": "Salaried",
    "annual_income_range": "10L_25L",
    "address": {
      "line1": "Flat 4B, Surya Apartments, MG Road",
      "city": "Bengaluru",
      "state": "Karnataka",
      "pincode": "560001"
    },
    "rm_id": "RM-0042",
    "product_code": "SAVINGS_STANDARD",
    "webhook_url": "https://yourapp.com/webhooks/onboarding"
  }'`;

const PYTHON_EXAMPLE = `import requests

API_KEY = "your_api_key_here"
BASE_URL = "https://api.niyamiq.com/v1"

def initiate_onboarding(customer_data: dict) -> dict:
    """Initiate a new customer onboarding via NiyamIQ API"""
    response = requests.post(
        f"{BASE_URL}/onboarding/initiate",
        headers={
            "Authorization": f"Bearer {API_KEY}",
            "Content-Type": "application/json",
        },
        json=customer_data,
    )
    response.raise_for_status()
    return response.json()

# Example usage
customer = {
    "customer_type": "individual_retail",
    "pan": "ABCPD1234F",
    "full_name": "Priya Rajan",
    "dob": "1988-03-14",
    "nationality": "IN",
    "occupation": "Salaried",
    "annual_income_range": "10L_25L",
    "product_code": "SAVINGS_STANDARD",
}

result = initiate_onboarding(customer)
print(f"Application ID: {result['application_id']}")
print(f"CKYC Status: {result['ckyc_status']}")`;

const RESPONSE_EXAMPLE = `{
  "application_id": "ONB-2025-0042",
  "status": "initiated",
  "ckyc_status": "fetched",
  "ckyc_no": "30001234567890",
  "screening_status": "pending",
  "risk_tier": null,
  "next_step": "document_upload",
  "upload_token": "ut_xK9mPqR2vL...",
  "expires_at": "2025-02-19T10:42:00Z",
  "transaction_id": "txn_8fGhJkL9mNpQ",
  "processing_time_ms": 312
}`;

const WEBHOOK_EXAMPLE = `{
  "event": "onboarding.status_changed",
  "application_id": "ONB-2025-0042",
  "previous_status": "screening",
  "current_status": "approved",
  "risk_tier": "Low",
  "customer_name": "Priya Rajan",
  "timestamp": "2025-02-18T11:30:00Z",
  "account_number": "HDFC****7823",
  "metadata": {
    "screening_result": "clear",
    "ckyc_linked": true,
    "rm_assigned": "Sneha Iyer"
  }
}`;

const RATE_LIMITS = [
  { tier: "Starter", rate: "100 req/min", monthly: "10,000", sla: "2s", price: "₹2.50 / call" },
  { tier: "Growth",  rate: "500 req/min", monthly: "1,00,000", sla: "1s", price: "₹1.80 / call" },
  { tier: "Enterprise", rate: "Unlimited", monthly: "Unlimited", sla: "500ms", price: "Custom" },
];

export function APIOnboardingTab() {
  const [activeSection, setActiveSection] = useState<"initiate" | "documents" | "status" | "webhook">("initiate");

  const SECTIONS = [
    { key: "initiate" as const,  label: "Initiate Onboarding",    method: "POST", path: "/v1/onboarding/initiate"  },
    { key: "documents" as const, label: "Upload Documents",        method: "POST", path: "/v1/onboarding/{id}/docs" },
    { key: "status" as const,    label: "Get Status",              method: "GET",  path: "/v1/onboarding/{id}"      },
    { key: "webhook" as const,   label: "Webhook Events",          method: "—",    path: "Callback"                 },
  ];

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-black text-foreground">API Integration Guide</p>
          <p className="text-xs text-muted-foreground mt-0.5">Programmatically onboard customers via REST API · Bearer token auth</p>
        </div>
        <button className="h-9 px-4 rounded-lg bg-primary text-primary-foreground text-xs font-bold flex items-center gap-1.5 hover:bg-primary-light transition-colors">
          <Settings size={13} /> Generate API Key
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">

        {/* Left sidebar — endpoints */}
        <div className="lg:col-span-1 space-y-1">
          <p className="text-2xs font-black text-muted-foreground uppercase tracking-wider px-2 mb-2">Endpoints</p>
          {SECTIONS.map(s => (
            <button
              key={s.key}
              onClick={() => setActiveSection(s.key)}
              className={cn(
                "w-full flex flex-col items-start gap-1 p-3 rounded-xl border text-left transition-colors",
                activeSection === s.key ? "border-primary bg-primary-muted" : "border-border bg-card hover:border-primary/40"
              )}
            >
              <div className="flex items-center gap-2">
                <span className={cn(
                  "text-2xs font-black px-1.5 py-0.5 rounded font-mono",
                  s.method === "POST" ? "bg-accent/10 text-accent" :
                  s.method === "GET"  ? "bg-risk-clear-bg text-risk-clear" :
                  "bg-muted text-muted-foreground"
                )}>
                  {s.method}
                </span>
                <span className={cn("text-xs font-bold", activeSection === s.key ? "text-primary" : "text-foreground")}>
                  {s.label}
                </span>
              </div>
              <code className="text-2xs text-muted-foreground font-mono break-all">{s.path}</code>
            </button>
          ))}
        </div>

        {/* Right — docs content */}
        <div className="lg:col-span-3 space-y-4">

          {activeSection === "initiate" && (
            <>
              <div className="p-4 rounded-xl border border-border bg-card">
                <p className="text-sm font-bold text-foreground mb-1">POST /v1/onboarding/initiate</p>
                <p className="text-xs text-muted-foreground">
                  Initiates a new onboarding application. Automatically checks CKYC registry, triggers watchlist screening, and returns an application ID + upload token for document submission.
                </p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {["Bearer Token Required", "CKYC Auto-Check", "Screening Auto-Triggered", "Webhook Supported"].map(t => (
                    <span key={t} className="text-2xs font-semibold px-2 py-0.5 rounded-full bg-primary-muted text-primary border border-primary/20">{t}</span>
                  ))}
                </div>
              </div>

              <div className="p-3 rounded-xl border border-border bg-muted/20">
                <p className="text-xs font-bold text-foreground mb-1">Authentication</p>
                <code className="text-xs font-mono text-muted-foreground">Authorization: Bearer &lt;your_api_key&gt;</code>
              </div>

              <CopyableBlock code={CURL_EXAMPLE} language="cURL" />
              <CopyableBlock code={PYTHON_EXAMPLE} language="Python" />

              <div>
                <p className="text-xs font-bold text-foreground mb-2">Response — 201 Created</p>
                <CopyableBlock code={RESPONSE_EXAMPLE} language="JSON" />
              </div>
            </>
          )}

          {activeSection === "webhook" && (
            <>
              <div className="p-4 rounded-xl border border-border bg-card">
                <p className="text-sm font-bold text-foreground mb-1">Webhook Events</p>
                <p className="text-xs text-muted-foreground">
                  NiyamIQ pushes real-time status updates to your configured webhook URL. Events are signed with HMAC-SHA256 using your webhook secret.
                </p>
              </div>
              <div className="space-y-2">
                {[
                  { event: "onboarding.initiated",       desc: "Application created" },
                  { event: "onboarding.kyc_completed",   desc: "All KYC documents verified" },
                  { event: "onboarding.screening_done",  desc: "Watchlist screening complete" },
                  { event: "onboarding.status_changed",  desc: "Any status transition" },
                  { event: "onboarding.approved",        desc: "Customer approved for onboarding" },
                  { event: "onboarding.rejected",        desc: "Application rejected" },
                ].map(e => (
                  <div key={e.event} className="flex items-center gap-3 p-2.5 rounded-lg border border-border bg-card">
                    <code className="text-xs font-mono text-primary">{e.event}</code>
                    <span className="text-xs text-muted-foreground ml-auto">{e.desc}</span>
                  </div>
                ))}
              </div>
              <div>
                <p className="text-xs font-bold text-foreground mb-2">Webhook Payload Example</p>
                <CopyableBlock code={WEBHOOK_EXAMPLE} language="JSON" />
              </div>
            </>
          )}

          {(activeSection === "documents" || activeSection === "status") && (
            <div className="p-8 rounded-xl border border-border bg-card flex flex-col items-center gap-3 text-center">
              <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center">
                <ExternalLink size={20} className="text-muted-foreground" />
              </div>
              <p className="text-sm font-bold text-foreground">
                {activeSection === "documents" ? "POST /v1/onboarding/{id}/docs" : "GET /v1/onboarding/{id}"}
              </p>
              <p className="text-xs text-muted-foreground max-w-sm">
                Full documentation available in the NiyamIQ developer portal. Use your API key to access interactive sandbox and test endpoints.
              </p>
              <button className="h-8 px-4 rounded-lg bg-primary text-primary-foreground text-xs font-bold hover:bg-primary-light transition-colors flex items-center gap-1.5">
                <ExternalLink size={12} /> Open Developer Portal
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Rate Limits Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="px-4 py-3 border-b border-border">
          <h3 className="text-sm font-bold text-foreground">Rate Limits by Plan Tier</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                {["Plan", "Rate Limit", "Monthly Calls", "SLA Response", "Pricing"].map(h => (
                  <th key={h} className="text-left px-4 py-3 font-bold text-muted-foreground uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {RATE_LIMITS.map(r => (
                <tr key={r.tier} className={cn("hover:bg-muted/20 transition-colors", r.tier === "Enterprise" && "bg-primary-muted/40")}>
                  <td className="px-4 py-3 font-black text-foreground">{r.tier}</td>
                  <td className="px-4 py-3 font-mono text-foreground">{r.rate}</td>
                  <td className="px-4 py-3 text-muted-foreground">{r.monthly}</td>
                  <td className="px-4 py-3 font-semibold text-risk-clear">{r.sla}</td>
                  <td className="px-4 py-3 font-semibold text-foreground">{r.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
