/* ─────────────────────────────────────────────
   Insider Trading — Tab 4: Depository RFI
───────────────────────────────────────────── */
import { useState } from "react";
import {
  FileText, Download, Send, AlertTriangle, CheckCircle2,
  Clock, ChevronRight, X, Building2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { DEPOSITORY_RFIS, TRADES, type DepositoryRFI, type RFIStatus } from "./insider-data";

const STATUS_PILL: Record<RFIStatus, string> = {
  Pending:    "bg-risk-medium-bg text-risk-medium border-risk-medium/25",
  Responded:  "bg-risk-clear-bg text-risk-clear border-risk-clear/25",
  Overdue:    "bg-risk-high-bg text-risk-high border-risk-high/25",
};
const STATUS_ICON: Record<RFIStatus, React.ElementType> = {
  Pending:   Clock,
  Responded: CheckCircle2,
  Overdue:   AlertTriangle,
};

function RFIDrawer({ rfi, onClose }: { rfi: DepositoryRFI; onClose: () => void }) {
  const relatedTrades = TRADES.filter(t => t.scrip === rfi.scrip).slice(0, 3);
  const [responded, setResponded] = useState(rfi.status === "Responded");

  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <aside className="fixed top-0 right-0 h-full w-full max-w-[480px] z-50 bg-card border-l border-border shadow-2xl flex flex-col animate-fade-in overflow-hidden">
        <div className="flex items-start justify-between px-5 py-4 border-b border-border shrink-0">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-mono text-sm font-black text-foreground">{rfi.id}</span>
              <span className={cn("text-xs font-bold px-2 py-0.5 rounded-full border", STATUS_PILL[responded ? "Responded" : rfi.status])}>
                {responded ? "Responded" : rfi.status}
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">{rfi.depository} · {rfi.scrip}</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors">
            <X size={16} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto scrollbar-thin p-5 space-y-5">
          {/* RFI Details */}
          <section>
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">RFI Details</p>
            <div className="rounded-lg border border-border overflow-hidden divide-y divide-border">
              {[
                ["RFI ID", rfi.id],
                ["Depository", rfi.depository],
                ["Date Received", rfi.dateReceived],
                ["Due Date", rfi.dueDate],
                ["Scrip", rfi.scrip],
                ["Period Under Inquiry", rfi.period],
                ["Traders Queried", rfi.tradersQueried.toString()],
              ].map(([l, v]) => (
                <div key={l} className="flex items-start justify-between gap-3 py-2.5 px-3">
                  <span className="text-xs text-muted-foreground shrink-0 w-44">{l}</span>
                  <span className="text-xs font-semibold text-foreground text-right">{v}</span>
                </div>
              ))}
              {rfi.respondedBy && (
                <>
                  <div className="flex items-start justify-between gap-3 py-2.5 px-3">
                    <span className="text-xs text-muted-foreground shrink-0 w-44">Responded By</span>
                    <span className="text-xs font-semibold text-foreground text-right">{rfi.respondedBy}</span>
                  </div>
                  <div className="flex items-start justify-between gap-3 py-2.5 px-3">
                    <span className="text-xs text-muted-foreground shrink-0 w-44">Responded On</span>
                    <span className="text-xs font-semibold text-foreground text-right">{rfi.respondedOn}</span>
                  </div>
                </>
              )}
            </div>
          </section>

          {/* Related Trades */}
          <section>
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Related Trades — {rfi.scrip}</p>
            {relatedTrades.length === 0 ? (
              <p className="text-xs text-muted-foreground text-center py-4 bg-muted/20 rounded-lg border border-border">No matching trades in surveillance window</p>
            ) : (
              <div className="rounded-lg border border-border overflow-hidden divide-y divide-border">
                {relatedTrades.map(t => (
                  <div key={t.id} className={cn("flex items-center gap-3 px-3 py-3",
                    t.alertFlag === "Yes" && "bg-risk-high-bg/30"
                  )}>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-foreground">{t.id}</span>
                        {t.alertFlag === "Yes" && <AlertTriangle size={11} className="text-risk-high" />}
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">{t.employeeName} · {t.side} {t.quantity.toLocaleString("en-IN")} · {t.tradeDate}</p>
                    </div>
                    <span className={cn("text-xs font-bold px-2 py-0.5 rounded-full border shrink-0",
                      t.windowStatus === "Closed" ? "bg-risk-high-bg text-risk-high border-risk-high/25" : "bg-risk-clear-bg text-risk-clear border-risk-clear/25"
                    )}>
                      {t.windowStatus}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Response Document Preview */}
          <section>
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Response Document</p>
            <div className="rounded-xl border border-border bg-muted/20 p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <FileText size={18} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs font-bold text-foreground">RFI_Response_{rfi.id}.pdf</p>
                  <p className="text-xs text-muted-foreground">Auto-generated from trade data · {relatedTrades.length} records</p>
                </div>
              </div>
              <div className="space-y-1.5 text-xs text-muted-foreground bg-card rounded-lg border border-border p-3 font-mono">
                <p>To: {rfi.depository} Compliance Division</p>
                <p>Re: RFI {rfi.id} — {rfi.scrip} trades during {rfi.period}</p>
                <p className="mt-2">Total trades in period: {relatedTrades.length}</p>
                <p>Flagged trades: {relatedTrades.filter(t => t.alertFlag === "Yes").length}</p>
                <p className="mt-2 text-foreground">Certified correct as per internal surveillance records.</p>
              </div>
              <button className="mt-3 w-full h-8 rounded-lg border border-border text-xs font-semibold text-foreground hover:bg-muted transition-colors flex items-center justify-center gap-1.5">
                <Download size={12} /> Download Response Document
              </button>
            </div>
          </section>
        </div>

        <div className="px-4 py-3.5 border-t border-border bg-card shrink-0 grid grid-cols-2 gap-2">
          {responded ? (
            <>
              <button className="col-span-2 h-9 rounded-lg bg-risk-clear-bg text-risk-clear border border-risk-clear/25 text-xs font-bold flex items-center justify-center gap-1.5">
                <CheckCircle2 size={13} /> Response Submitted
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setResponded(true)}
                className="h-9 rounded-lg bg-primary text-primary-foreground text-xs font-bold hover:bg-primary-light transition-colors flex items-center justify-center gap-1.5"
              >
                <Send size={13} /> Submit Response
              </button>
              <button className="h-9 rounded-lg border border-border text-foreground text-xs font-semibold hover:bg-muted transition-colors flex items-center justify-center gap-1.5">
                <Download size={13} /> Download Draft
              </button>
            </>
          )}
        </div>
      </aside>
    </>
  );
}

export function DepositoryRFITab() {
  const [selected, setSelected] = useState<DepositoryRFI | null>(null);

  const overdue = DEPOSITORY_RFIS.filter(r => r.status === "Overdue").length;
  const pending = DEPOSITORY_RFIS.filter(r => r.status === "Pending").length;

  return (
    <div className="space-y-4">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-card border border-border rounded-lg p-3">
          <p className="text-xs text-muted-foreground">Total RFIs (YTD)</p>
          <p className="text-2xl font-black text-foreground mt-0.5">{DEPOSITORY_RFIS.length}</p>
        </div>
        <div className="bg-card border border-border rounded-lg p-3">
          <p className="text-xs text-muted-foreground">Pending Response</p>
          <p className="text-2xl font-black text-risk-medium mt-0.5">{pending}</p>
        </div>
        <div className="bg-card border border-border rounded-lg p-3">
          <p className="text-xs text-muted-foreground">Overdue</p>
          <p className="text-2xl font-black text-risk-high mt-0.5">{overdue}</p>
        </div>
      </div>

      {/* Overdue Warning */}
      {overdue > 0 && (
        <div className="flex items-center gap-3 p-4 rounded-xl border border-risk-high/30 bg-risk-high-bg">
          <AlertTriangle size={16} className="text-risk-high shrink-0" />
          <div>
            <p className="text-sm font-bold text-risk-high">{overdue} Overdue RFI{overdue > 1 ? "s" : ""} — Immediate Action Required</p>
            <p className="text-xs text-risk-high/80 mt-0.5">Failure to respond to depository RFIs may attract regulatory action from SEBI.</p>
          </div>
        </div>
      )}

      {/* RFI Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          <h3 className="text-sm font-bold text-foreground">Incoming RFIs</h3>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Building2 size={12} className="text-primary" />
              <span className="font-semibold text-foreground">NSDL</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Building2 size={12} className="text-accent" />
              <span className="font-semibold text-foreground">CDSL</span>
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                {["RFI ID", "Depository", "Date Received", "Scrip", "Period", "Status", "Due Date", "Traders"].map(h => (
                  <th key={h} className="text-left px-3 py-3 text-xs font-bold text-muted-foreground uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
                <th className="px-3 py-3 w-8" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {DEPOSITORY_RFIS.map(rfi => {
                const Icon = STATUS_ICON[rfi.status];
                return (
                  <tr
                    key={rfi.id}
                    onClick={() => setSelected(rfi)}
                    className={cn(
                      "cursor-pointer transition-colors hover:bg-muted/30",
                      rfi.status === "Overdue" && "bg-risk-high-bg/20 hover:bg-risk-high-bg/40"
                    )}
                  >
                    <td className="px-3 py-3 font-mono font-semibold text-foreground whitespace-nowrap">{rfi.id}</td>
                    <td className="px-3 py-3 whitespace-nowrap">
                      <span className={cn("font-bold", rfi.depository === "NSDL" ? "text-primary" : "text-accent")}>
                        {rfi.depository}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-muted-foreground whitespace-nowrap">{rfi.dateReceived}</td>
                    <td className="px-3 py-3 font-bold text-foreground whitespace-nowrap">{rfi.scrip}</td>
                    <td className="px-3 py-3 text-muted-foreground whitespace-nowrap max-w-[180px] truncate">{rfi.period}</td>
                    <td className="px-3 py-3 whitespace-nowrap">
                      <span className={cn("flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full border w-fit", STATUS_PILL[rfi.status])}>
                        <Icon size={10} /> {rfi.status}
                      </span>
                    </td>
                    <td className={cn("px-3 py-3 font-semibold whitespace-nowrap",
                      rfi.status === "Overdue" ? "text-risk-high" : "text-foreground"
                    )}>
                      {rfi.dueDate}
                    </td>
                    <td className="px-3 py-3 text-muted-foreground whitespace-nowrap">{rfi.tradersQueried}</td>
                    <td className="px-3 py-3"><ChevronRight size={14} className="text-muted-foreground" /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {selected && <RFIDrawer rfi={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
