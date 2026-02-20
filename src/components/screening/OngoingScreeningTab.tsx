import React, { useState } from "react";
import { Play, Download, Clock, CheckCircle2, AlertTriangle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DAILY_MATCHES } from "./screening-data";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Switch } from "@/components/ui/switch";

export function OngoingScreeningTab() {
  const [isAdHocRunning, setIsAdHocRunning] = useState(false);

  const runAdHoc = () => {
    setIsAdHocRunning(true);
    setTimeout(() => setIsAdHocRunning(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider mb-2">Total Customers Under Ongoing Screening</p>
            <p className="text-3xl font-black">48,240</p>
            <p className="text-xs text-muted-foreground mt-2 border-t pt-2 border-border">Updated daily via core banking sync</p>
          </CardContent>
        </Card>
        <Card className="border-green-200 dark:border-green-900/50 bg-green-50/50 dark:bg-green-900/10">
          <CardContent className="p-6">
            <p className="text-[10px] uppercase font-bold text-green-800 dark:text-green-500 tracking-wider mb-2">Last Batch Run</p>
            <p className="text-xl font-bold text-green-700 dark:text-green-400">Today 03:00 AM IST</p>
            <div className="flex items-center gap-1.5 mt-3 text-xs font-semibold text-green-600">
              <CheckCircle2 className="w-4 h-4" /> Completed Successfully
            </div>
          </CardContent>
        </Card>
        <Card className="border-amber-200 dark:border-amber-900/50 bg-amber-50/50 dark:bg-amber-900/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-3">
             <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
              </span>
          </div>
          <CardContent className="p-6">
            <p className="text-[10px] uppercase font-bold text-amber-800 dark:text-amber-500 tracking-wider mb-2">New Matches Since Last Run</p>
            <p className="text-3xl font-black text-amber-600">{DAILY_MATCHES.length}</p>
            <p className="text-xs text-amber-700/70 mt-2 border-t border-amber-200/50 pt-2 font-medium">Requires immediate review</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider mb-2">Cleared Since Last Run</p>
            <p className="text-3xl font-black text-foreground">3</p>
            <p className="text-xs text-muted-foreground mt-2 border-t pt-2 border-border">False positives resolved</p>
          </CardContent>
        </Card>
      </div>

      {/* New Matches Amber Panel */}
      {DAILY_MATCHES.length > 0 && (
        <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/50 rounded-xl overflow-hidden">
          <div className="bg-amber-100 dark:bg-amber-900/40 px-5 py-3 border-b border-amber-200 dark:border-amber-900/50 flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
            <p className="font-bold text-amber-800 dark:text-amber-500 text-sm">
              {DAILY_MATCHES.length} new screening matches identified in the latest batch run. Review required.
            </p>
          </div>
          <Table>
            <TableHeader>
              <TableRow className="border-amber-200/50 dark:border-amber-900/50 hover:bg-transparent">
                <TableHead className="text-xs font-semibold text-amber-800/70">Customer Name</TableHead>
                <TableHead className="text-xs font-semibold text-amber-800/70">Watchlist</TableHead>
                <TableHead className="text-xs font-semibold text-amber-800/70">Match Type</TableHead>
                <TableHead className="text-xs font-semibold text-amber-800/70">Match Score</TableHead>
                <TableHead className="text-xs font-semibold text-right text-amber-800/70">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {DAILY_MATCHES.map((m, i) => (
                <TableRow key={i} className="border-amber-200/50 dark:border-amber-900/50 hover:bg-amber-100/50 dark:hover:bg-amber-900/30">
                  <TableCell className="font-semibold text-sm">{m.name} <span className="font-mono text-[10px] text-muted-foreground ml-2">{m.customerId}</span></TableCell>
                  <TableCell className="text-xs font-medium">{m.watchlist}</TableCell>
                  <TableCell><Badge variant="outline" className="text-[10px] bg-white dark:bg-black">{m.matchType}</Badge></TableCell>
                  <TableCell className="font-bold text-red-600">{m.score}%</TableCell>
                  <TableCell className="text-right">
                    <Button size="sm" variant="outline" className="h-7 text-xs border-amber-300 text-amber-700 hover:bg-amber-100">Review</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Batch Run History */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Batch Run History</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="text-xs font-semibold">Batch ID</TableHead>
                  <TableHead className="text-xs font-semibold">Run Date & Time</TableHead>
                  <TableHead className="text-xs font-semibold">Total Screened</TableHead>
                  <TableHead className="text-xs font-semibold">New Matches</TableHead>
                  <TableHead className="text-xs font-semibold">Status</TableHead>
                  <TableHead className="text-xs font-semibold text-right">Report</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  { id: "BCH-20260223", date: "Today 03:00 AM", total: "48,240", new: 7, status: "Completed" },
                  { id: "BCH-20260222", date: "Yesterday 03:00 AM", total: "48,150", new: 0, status: "Completed" },
                  { id: "BCH-20260221", date: "21 Feb 03:00 AM", total: "48,102", new: 2, status: "Completed" },
                  { id: "BCH-20260220", date: "20 Feb 03:00 AM", total: "48,010", new: 0, status: "Completed" },
                  { id: "BCH-20260219", date: "19 Feb 03:00 AM", total: "47,955", new: 1, status: "Completed" },
                ].map(r => (
                  <TableRow key={r.id}>
                    <TableCell className="font-mono text-xs font-medium text-muted-foreground">{r.id}</TableCell>
                    <TableCell className="text-xs">{r.date}</TableCell>
                    <TableCell className="text-xs">{r.total}</TableCell>
                    <TableCell className="text-xs font-bold">{r.new > 0 ? <span className="text-red-600">{r.new}</span> : <span className="text-muted-foreground">-</span>}</TableCell>
                    <TableCell>
                       <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 text-[10px]"><CheckCircle2 className="w-3 h-3 mr-1"/>{r.status}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                       <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground"><Download className="w-4 h-4"/></Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Next Run & Ad Hoc */}
        <div className="space-y-6">
          <Card className="bg-primary text-primary-foreground border-none">
            <CardContent className="p-6 flex flex-col items-center justify-center text-center h-full min-h-[200px]">
              <Clock className="w-12 h-12 mb-4 opacity-80" />
              <h3 className="text-xl font-bold mb-1">Next Scheduled Run</h3>
              <p className="text-primary-foreground/80 mb-6">Tomorrow 03:00 AM IST</p>
              
              <Button 
                variant="secondary" 
                className="w-full font-bold bg-white text-primary hover:bg-gray-100"
                onClick={runAdHoc}
                disabled={isAdHocRunning}
              >
                {isAdHocRunning ? <><Loader2 className="w-4 h-4 mr-2 animate-spin"/> Initializing Ad-Hoc Run...</> : <><Play className="w-4 h-4 mr-2"/> Run Now (Ad Hoc)</>}
              </Button>
              <p className="text-[10px] mt-3 opacity-60">Requires Senior Analyst or above role. Ad-hoc runs will screen the entire base of 48,240 customers.</p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Segment Configuration */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Screening Configuration by Institution Segment</CardTitle>
            <Button variant="outline" size="sm" className="text-xs">Edit Configuration (Admin Only)</Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
           <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="text-xs font-semibold">Customer Segment</TableHead>
                <TableHead className="text-xs font-semibold text-center">Sanctions (UAPA/UN/OFAC)</TableHead>
                <TableHead className="text-xs font-semibold text-center">Regulatory (RBI/SEBI)</TableHead>
                <TableHead className="text-xs font-semibold text-center">PEP</TableHead>
                <TableHead className="text-xs font-semibold text-center">Enforcement (EOW/Interpol)</TableHead>
                <TableHead className="text-xs font-semibold text-center">Adverse Media</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                { s: "NBFC Retail Borrowers", f: [true, true, false, true, false] },
                { s: "NBFC Corporate", f: [true, true, true, true, true] },
                { s: "HNI / Wealth", f: [true, true, true, true, true] },
                { s: "Insurance Policyholders", f: [true, true, false, false, false] },
              ].map((row, idx) => (
                <TableRow key={idx}>
                  <TableCell className="font-semibold text-sm">{row.s}</TableCell>
                  {row.f.map((isOn, i) => (
                    <TableCell key={i} className="text-center">
                      {isOn ? <CheckCircle2 className="w-4 h-4 text-green-500 mx-auto" /> : <span className="text-muted-foreground/30">—</span>}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
