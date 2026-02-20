import { useState } from "react";
import { Building2, Save, Upload } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/use-auth";

function Field({ label, value, disabled }: { label: string; value: string; disabled?: boolean }) {
  const [v, setV] = useState(value);
  return (
    <div>
      <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium block mb-1">{label}</label>
      <Input value={v} onChange={(e) => setV(e.target.value)} className="h-9 text-sm" disabled={disabled} />
    </div>
  );
}

export function InstitutionProfileTab() {
  const { user } = useAuth();

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-bold text-foreground">Institution Profile</h3>
          <p className="text-xs text-muted-foreground">Entity details, registrations, and principal officer information.</p>
        </div>
        <Button size="sm" className="text-xs h-8"><Save size={14} className="mr-1" /> Save Changes</Button>
      </div>

      {/* Logo upload */}
      <Card>
        <CardContent className="p-4 flex items-center gap-4">
          <div className="w-16 h-16 rounded-xl gradient-primary flex items-center justify-center text-white font-black text-xl shrink-0">
            {user?.institution?.charAt(0) || "N"}
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">{user?.institution || "Institution"}</p>
            <p className="text-xs text-muted-foreground">{user?.institutionType || "NBFC"}</p>
            <Button variant="outline" size="sm" className="text-xs h-7 mt-1.5">
              <Upload size={12} className="mr-1" /> Upload Logo
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Institution Name" value={user?.institution || "Bajaj Finance"} />
        <Field label="Institution Type" value={user?.institutionType || "NBFC"} />
        <Field label="RBI Registration No." value="B-13.02254" />
        <Field label="SEBI Registration" value="INZ000209036" />
        <Field label="FIU-IND Registration" value="FIU-IN-NBF-2024-0091" />
        <Field label="CIN" value="L65910MH1987PLC042961" />
      </div>

      <div className="border-t border-border pt-4">
        <h4 className="text-sm font-bold text-foreground mb-3 flex items-center gap-2">
          <Building2 size={14} className="text-primary" /> Principal Officer Details
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Name" value="Rahul Agarwal" />
          <Field label="Designation" value="Chief Compliance Officer" />
          <Field label="Email" value="rahul.agarwal@bajajfinance.in" />
          <Field label="Phone" value="+91 98765 43210" />
        </div>
      </div>

      <div className="border-t border-border pt-4">
        <h4 className="text-sm font-bold text-foreground mb-3">Registered Address</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Address Line 1" value="Bajaj Auto Building, 4th Floor" />
          <Field label="Address Line 2" value="Mumbai-Pune Road, Akurdi" />
          <Field label="City" value="Pune" />
          <Field label="State" value="Maharashtra" />
          <Field label="PIN" value="411035" />
          <Field label="Country" value="India" disabled />
        </div>
      </div>
    </div>
  );
}
