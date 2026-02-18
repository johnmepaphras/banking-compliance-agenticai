import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, Check, ExternalLink, Terminal, Code2 } from "lucide-react";

const CURL_SAMPLE = `curl -X POST https://api.niyamiq.in/v1/aadhaar/mask \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: multipart/form-data" \\
  -F "image=@aadhaar_card.jpg" \\
  -F "format=jpeg" \\
  -F "return_base64=true"`;

const PYTHON_SAMPLE = `import requests

url = "https://api.niyamiq.in/v1/aadhaar/mask"
headers = {
    "Authorization": "Bearer YOUR_API_KEY"
}
files = {
    "image": open("aadhaar_card.jpg", "rb")
}
data = {
    "format": "jpeg",
    "return_base64": True
}

response = requests.post(url, headers=headers, files=files, data=data)
result = response.json()

print(f"Transaction ID: {result['transaction_id']}")
print(f"Processing Time: {result['processing_time_ms']}ms")
print(f"Accuracy Score: {result['accuracy_score']}")
# Decode masked image from base64
import base64
img_data = base64.b64decode(result['masked_image'])
with open("masked_aadhaar.jpg", "wb") as f:
    f.write(img_data)`;

const RESPONSE_SAMPLE = `{
  "success": true,
  "transaction_id": "TXN-2025-0218-A9K2M",
  "processing_time_ms": 1041,
  "accuracy_score": 1.0,
  "masked_image": "<base64-encoded-jpeg>",
  "digits_masked": 8,
  "aadhaar_last4": "****",
  "timestamp": "2025-02-19T10:42:31Z",
  "zero_footprint": true
}`;

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      onClick={handleCopy}
      className="flex items-center gap-1 px-2 py-1 rounded text-[10px] font-medium bg-background/10 hover:bg-background/20 text-white/80 hover:text-white transition-colors"
    >
      {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
      {copied ? "Copied!" : "Copy"}
    </button>
  );
}

function CodeBlock({ code, language, label }: { code: string; language: string; label: string }) {
  return (
    <div className="rounded-xl overflow-hidden border border-border">
      <div className="flex items-center justify-between px-4 py-2 bg-[hsl(222_47%_11%)] border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
          </div>
          <span className="text-[10px] text-white/50 font-mono">{label}</span>
        </div>
        <CopyButton text={code} />
      </div>
      <pre className="p-4 overflow-x-auto text-xs bg-[hsl(222_47%_8%)] text-[#e2e8f0] font-mono leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}

const RATE_LIMITS = [
  { plan: "Free", rps: "1 req/sec", rpm: "60 req/min", batch: "Max 10 files", price: "₹2.50 / image" },
  { plan: "Pro", rps: "10 req/sec", rpm: "600 req/min", batch: "Max 100 files", price: "₹1.80 / image" },
  { plan: "Business", rps: "50 req/sec", rpm: "3,000 req/min", batch: "Max 500 files", price: "₹1.20 / image" },
  { plan: "Enterprise", rps: "Custom", rpm: "Unlimited", batch: "Unlimited", price: "Custom SLA" },
];

export function APIDocumentationTab() {
  return (
    <div className="space-y-6 max-w-3xl">
      {/* Endpoint card */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm flex items-center gap-2">
            <Terminal className="w-4 h-4 text-primary" /> API Endpoint
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Method + URL */}
          <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/40 border border-border font-mono text-sm">
            <span className="px-2 py-0.5 rounded text-xs font-bold bg-[hsl(var(--risk-clear-bg))] text-[hsl(var(--risk-clear))] border border-[hsl(var(--risk-clear)/0.3)]">POST</span>
            <span className="text-foreground font-semibold">https://api.niyamiq.in/v1/aadhaar/mask</span>
          </div>

          {/* Auth */}
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <p className="text-muted-foreground font-semibold uppercase tracking-wide text-[10px] mb-1">Authentication</p>
              <code className="block bg-muted px-2 py-1.5 rounded border border-border text-foreground">Authorization: Bearer YOUR_API_KEY</code>
            </div>
            <div>
              <p className="text-muted-foreground font-semibold uppercase tracking-wide text-[10px] mb-1">Content-Type</p>
              <code className="block bg-muted px-2 py-1.5 rounded border border-border text-foreground">multipart/form-data</code>
            </div>
          </div>

          {/* Request params */}
          <div>
            <p className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wide mb-2">Request Parameters</p>
            <div className="rounded-lg border border-border overflow-hidden">
              {[
                { param: "image", type: "file", required: true, desc: "Aadhaar card image — JPG, PNG, or PDF" },
                { param: "format", type: "string", required: false, desc: "Output format: jpeg (default), png" },
                { param: "return_base64", type: "boolean", required: false, desc: "Return masked image as base64 string" },
                { param: "webhook_url", type: "string", required: false, desc: "Callback URL for async batch processing" },
              ].map((p, i) => (
                <div key={p.param} className={`flex items-start gap-3 px-3 py-2.5 text-xs ${i > 0 ? "border-t border-border" : ""} ${i % 2 === 0 ? "bg-muted/20" : ""}`}>
                  <code className="text-primary font-mono w-24 shrink-0">{p.param}</code>
                  <span className="text-muted-foreground w-16 shrink-0 font-mono">{p.type}</span>
                  <span className={`w-16 shrink-0 font-semibold ${p.required ? "text-[hsl(var(--risk-high))]" : "text-muted-foreground"}`}>{p.required ? "required" : "optional"}</span>
                  <span className="text-foreground">{p.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Code samples */}
      <div className="space-y-3">
        <p className="text-sm font-semibold text-foreground flex items-center gap-2">
          <Code2 className="w-4 h-4 text-primary" /> Code Samples
        </p>
        <CodeBlock code={CURL_SAMPLE} language="bash" label="cURL" />
        <CodeBlock code={PYTHON_SAMPLE} language="python" label="Python 3" />
        <CodeBlock code={RESPONSE_SAMPLE} language="json" label="Response JSON" />
      </div>

      {/* Rate limits */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm">Rate Limits by Plan</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="rounded-b-lg overflow-hidden">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-muted/60">
                  {["Plan", "Req/Sec", "Req/Min", "Batch Size", "Pricing"].map(h => (
                    <th key={h} className="text-left px-4 py-2.5 text-muted-foreground font-semibold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {RATE_LIMITS.map((r, i) => (
                  <tr key={r.plan} className={`border-t border-border ${i % 2 === 0 ? "" : "bg-muted/20"}`}>
                    <td className="px-4 py-2.5 font-semibold text-foreground">{r.plan}</td>
                    <td className="px-4 py-2.5 font-mono text-foreground">{r.rps}</td>
                    <td className="px-4 py-2.5 font-mono text-foreground">{r.rpm}</td>
                    <td className="px-4 py-2.5 text-foreground">{r.batch}</td>
                    <td className="px-4 py-2.5 font-semibold text-[hsl(var(--risk-clear))]">{r.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Generate API Key */}
      <div className="flex items-center gap-3 p-4 rounded-xl border border-primary/20 bg-primary/5">
        <div>
          <p className="text-sm font-semibold text-foreground">Ready to integrate?</p>
          <p className="text-xs text-muted-foreground mt-0.5">Generate an API key in your account settings to get started.</p>
        </div>
        <Button className="ml-auto gradient-primary text-white border-0 text-xs shrink-0">
          <ExternalLink className="w-3.5 h-3.5 mr-1.5" /> Generate API Key
        </Button>
      </div>
    </div>
  );
}
