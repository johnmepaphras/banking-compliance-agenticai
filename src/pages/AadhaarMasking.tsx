import { ModulePage } from "@/components/ModulePage";
import { Fingerprint } from "lucide-react";

export default function AadhaarMasking() {
  return (
    <ModulePage
      icon={Fingerprint}
      title="Aadhaar Image Masking"
      subtitle="CV/OCR-powered Aadhaar masking — compliant with UIDAI guidelines"
      phase="Phase 9"
      description="Automated Aadhaar card image masking engine that uses Computer Vision and OCR to detect and redact the first 8 digits of the Aadhaar number on both physical and e-Aadhaar documents. Ensures zero-footprint data handling and UIDAI circular compliance. Target response time < 1.3 seconds per document."
      features={[
        "AI/CV-based Aadhaar number detection on any document layout",
        "Automatic masking of first 8 digits (XXXX-XXXX-1234 format)",
        "Supports physical scan, mobile photo, and e-Aadhaar PDF inputs",
        "< 1.3 second processing time per document (SLA-backed)",
        "Batch processing for bulk customer onboarding workflows",
        "Zero-footprint: processed image returned without server retention",
        "API endpoint for integration with onboarding and KYC systems",
        "Audit log of all masking operations with document hash",
      ]}
      stats={[
        { label: "Processed Today", value: "1,240" },
        { label: "Avg. Latency", value: "0.9s" },
        { label: "Success Rate", value: "99.8%" },
        { label: "Batch Queue", value: "0" },
      ]}
    />
  );
}
