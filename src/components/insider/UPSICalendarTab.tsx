/* ─────────────────────────────────────────────
   Insider Trading — Tab 3: UPSI Calendar
───────────────────────────────────────────── */
import { useState } from "react";
import {
  Calendar, List, Plus, X, Lock, AlertTriangle,
  CheckCircle2, Clock, ChevronLeft, ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { UPSI_EVENTS, type UPSIEvent, type TradingWindowStatus, type UPSIEventType } from "./insider-data";

const WINDOW_COLORS: Record<TradingWindowStatus, { row: string; badge: string; dot: string }> = {
  Open:       { row: "", badge: "bg-risk-clear-bg text-risk-clear border-risk-clear/25", dot: "bg-risk-clear" },
  Closed:     { row: "bg-risk-high-bg/20", badge: "bg-risk-high-bg text-risk-high border-risk-high/25", dot: "bg-risk-high" },
  Restricted: { row: "bg-risk-medium-bg/20", badge: "bg-risk-medium-bg text-risk-medium border-risk-medium/25", dot: "bg-risk-medium" },
};

const CONF_PILL: Record<string, string> = {
  "Top Secret":   "bg-risk-high-bg text-risk-high border-risk-high/25",
  "Confidential": "bg-risk-medium-bg text-risk-medium border-risk-medium/25",
  "Restricted":   "bg-muted text-muted-foreground border-border",
};

const EVENT_TYPE_OPTIONS: UPSIEventType[] = [
  "Quarterly Results", "Board Meeting", "M&A Discussion",
  "Dividend Announcement", "Rights Issue", "Buyback Announcement",
];

/* ── Month Calendar (simplified visual) ── */
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}
function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

function getWindowForDay(year: number, month: number, day: number): TradingWindowStatus | null {
  const date = new Date(year, month, day);
  for (const ev of UPSI_EVENTS) {
    const start = new Date(ev.startDate);
    const end = new Date(ev.endDate);
    if (date >= start && date <= end) return ev.windowStatus;
  }
  return null;
}

function CalendarView() {
  const now = new Date(2025, 0, 1); // Jan 2025 for demo
  const [viewYear, setViewYear] = useState(now.getFullYear());
  const [viewMonth, setViewMonth] = useState(now.getMonth());

  const daysInMonth = getDaysInMonth(viewYear, viewMonth);
  const firstDay = getFirstDayOfMonth(viewYear, viewMonth);
  const cells: (number | null)[] = [...Array(firstDay).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
    else setViewMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
    else setViewMonth(m => m + 1);
  };

  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden">
      {/* Calendar Header */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-border bg-muted/30">
        <button onClick={prevMonth} className="w-7 h-7 rounded-lg hover:bg-muted flex items-center justify-center text-muted-foreground transition-colors">
          <ChevronLeft size={14} />
        </button>
        <span className="text-sm font-bold text-foreground">{MONTHS[viewMonth]} {viewYear}</span>
        <button onClick={nextMonth} className="w-7 h-7 rounded-lg hover:bg-muted flex items-center justify-center text-muted-foreground transition-colors">
          <ChevronRight size={14} />
        </button>
      </div>

      {/* Day headers */}
      <div className="grid grid-cols-7 border-b border-border">
        {DAYS.map(d => (
          <div key={d} className="py-2 text-center text-xs font-bold text-muted-foreground">{d}</div>
        ))}
      </div>

      {/* Cells */}
      <div className="grid grid-cols-7">
        {cells.map((day, i) => {
          const winStatus = day ? getWindowForDay(viewYear, viewMonth, day) : null;
          const today = day === 14 && viewMonth === 0 && viewYear === 2025; // demo "today"
          return (
            <div
              key={i}
              className={cn(
                "min-h-[52px] border-b border-r border-border p-1 last:border-r-0",
                winStatus === "Closed" && "bg-risk-high-bg/30",
                winStatus === "Restricted" && "bg-risk-medium-bg/30",
                winStatus === "Open" && "bg-risk-clear-bg/10",
                !day && "bg-muted/20",
              )}
            >
              {day && (
                <div className="flex flex-col h-full">
                  <span className={cn(
                    "w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold self-end",
                    today ? "bg-primary text-primary-foreground" : "text-foreground"
                  )}>
                    {day}
                  </span>
                  {winStatus && (
                    <div className={cn(
                      "mt-1 px-1 rounded text-[9px] font-bold truncate",
                      winStatus === "Closed" ? "text-risk-high" : winStatus === "Restricted" ? "text-risk-medium" : "text-risk-clear"
                    )}>
                      {winStatus}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-5 px-5 py-3 border-t border-border bg-muted/20">
        {(["Open", "Restricted", "Closed"] as TradingWindowStatus[]).map(w => (
          <div key={w} className="flex items-center gap-1.5">
            <div className={cn("w-3 h-3 rounded-sm", WINDOW_COLORS[w].dot)} />
            <span className="text-xs text-muted-foreground font-medium">{w} Window</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Add UPSI Event Form ── */
function AddEventModal({ onClose }: { onClose: () => void }) {
  const [form, setForm] = useState({
    eventType: "Quarterly Results" as UPSIEventType,
    description: "",
    startDate: "",
    endDate: "",
    confidentiality: "Confidential" as "Top Secret" | "Confidential" | "Restricted",
  });

  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-card border border-border rounded-2xl w-full max-w-md shadow-2xl animate-fade-in">
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <h3 className="text-sm font-bold text-foreground">Add UPSI Event</h3>
            <button onClick={onClose} className="w-7 h-7 rounded-lg hover:bg-muted flex items-center justify-center text-muted-foreground transition-colors">
              <X size={14} />
            </button>
          </div>
          <div className="p-5 space-y-4">
            <div>
              <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Event Type</label>
              <select
                value={form.eventType}
                onChange={e => setForm(f => ({ ...f, eventType: e.target.value as UPSIEventType }))}
                className="input-base h-9 text-xs"
              >
                {EVENT_TYPE_OPTIONS.map(o => <option key={o}>{o}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Description</label>
              <textarea
                value={form.description}
                onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                placeholder="Describe the UPSI event…"
                rows={3}
                className="input-base text-xs resize-none py-2"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Start Date</label>
                <input type="date" value={form.startDate} onChange={e => setForm(f => ({ ...f, startDate: e.target.value }))} className="input-base h-9 text-xs" />
              </div>
              <div>
                <label className="text-xs font-semibold text-muted-foreground block mb-1.5">End Date</label>
                <input type="date" value={form.endDate} onChange={e => setForm(f => ({ ...f, endDate: e.target.value }))} className="input-base h-9 text-xs" />
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Confidentiality Level</label>
              <select
                value={form.confidentiality}
                onChange={e => setForm(f => ({ ...f, confidentiality: e.target.value as typeof form.confidentiality }))}
                className="input-base h-9 text-xs"
              >
                {["Top Secret", "Confidential", "Restricted"].map(o => <option key={o}>{o}</option>)}
              </select>
            </div>
          </div>
          <div className="flex items-center gap-2 px-5 pb-5">
            <button onClick={onClose} className="flex-1 h-9 rounded-lg border border-border text-xs font-semibold text-foreground hover:bg-muted transition-colors">
              Cancel
            </button>
            <button onClick={onClose} className="flex-1 h-9 rounded-lg bg-primary text-primary-foreground text-xs font-bold hover:bg-primary-light transition-colors">
              Create UPSI Event
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export function UPSICalendarTab() {
  const [view, setView] = useState<"calendar" | "list">("list");
  const [showAdd, setShowAdd] = useState(false);

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-1 bg-muted/40 border border-border rounded-lg p-0.5">
          <button
            onClick={() => setView("list")}
            className={cn("flex items-center gap-1.5 h-7 px-3 rounded-md text-xs font-semibold transition-colors",
              view === "list" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
            )}
          >
            <List size={12} /> List View
          </button>
          <button
            onClick={() => setView("calendar")}
            className={cn("flex items-center gap-1.5 h-7 px-3 rounded-md text-xs font-semibold transition-colors",
              view === "calendar" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Calendar size={12} /> Calendar View
          </button>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="h-8 px-3 rounded-lg bg-primary text-primary-foreground text-xs font-bold flex items-center gap-1.5 hover:bg-primary-light transition-colors"
        >
          <Plus size={13} /> Add UPSI Event
        </button>
      </div>

      {/* Current window status banner */}
      <div className="flex items-center gap-3 p-4 rounded-xl border border-risk-high/30 bg-risk-high-bg">
        <div className="w-2.5 h-2.5 rounded-full bg-risk-high animate-pulse shrink-0" />
        <div className="flex-1">
          <p className="text-sm font-bold text-risk-high">Trading Window: CLOSED</p>
          <p className="text-xs text-risk-high/80 mt-0.5">Q3 FY2025 Results blackout active · Ends 22 Jan 2025 · 47 persons affected</p>
        </div>
        <Lock size={16} className="text-risk-high shrink-0" />
      </div>

      {view === "calendar" ? <CalendarView /> : (
        <div className="space-y-3">
          {UPSI_EVENTS.map(ev => {
            const colors = WINDOW_COLORS[ev.windowStatus];
            return (
              <div key={ev.id} className={cn("bg-card border border-border rounded-xl p-4", colors.row)}>
                <div className="flex items-start justify-between gap-3 flex-wrap">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className="font-mono text-xs font-semibold text-muted-foreground">{ev.id}</span>
                      <span className={cn("text-xs font-bold px-2 py-0.5 rounded-full border", colors.badge)}>
                        Window {ev.windowStatus}
                      </span>
                      <span className={cn("text-xs font-bold px-2 py-0.5 rounded-full border", CONF_PILL[ev.confidentiality])}>
                        {ev.confidentiality}
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-foreground">{ev.eventType}</h4>
                    <p className="text-xs text-muted-foreground mt-0.5">{ev.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 mt-3 pt-3 border-t border-border/50 flex-wrap">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Clock size={11} />
                    <span>{ev.startDate} → {ev.endDate}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <span>Created by <strong className="text-foreground">{ev.createdBy}</strong></span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <AlertTriangle size={11} />
                    <span>{ev.affectedPersons} persons affected</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {showAdd && <AddEventModal onClose={() => setShowAdd(false)} />}
    </div>
  );
}
