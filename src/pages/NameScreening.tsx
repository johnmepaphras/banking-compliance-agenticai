import React, { useState } from "react";
import { Search } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { SingleSearchTab } from "@/components/screening/SingleSearchTab";
import { BulkScreeningTab } from "@/components/screening/BulkScreeningTab";
import { OngoingScreeningTab } from "@/components/screening/OngoingScreeningTab";
import { WatchlistManagementTab } from "@/components/screening/WatchlistManagementTab";
import { ScreeningReportsTab } from "@/components/screening/ScreeningReportsTab";

export default function NameScreening() {
  const [activeTab, setActiveTab] = useState("single-search");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-border pb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <Search className="h-8 w-8 text-primary" />
            Name Screening & Sanctions
          </h1>
          <p className="text-sm text-muted-foreground mt-2 font-medium">
            <span className="text-primary font-bold">Screenzaa Engine</span>  |  120+ Watchlists  |  UAPA · UNSC · OFAC · PEP · RBI · SEBI · IRDA · NHB · EOW · Refinitiv World-Check
          </p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[hsl(var(--risk-clear-bg))] border border-[hsl(var(--risk-clear)/0.3)]">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[hsl(var(--risk-clear))] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[hsl(var(--risk-clear))]" />
          </span>
          <span className="text-xs font-semibold text-[hsl(var(--risk-clear))] uppercase tracking-wider leading-none">
            Live — Last batch run: Today 03:00 AM IST
          </span>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-5 bg-muted/50 mb-6">
          <TabsTrigger value="single-search">Single Search</TabsTrigger>
          <TabsTrigger value="bulk-screening">Bulk Screening</TabsTrigger>
          <TabsTrigger value="ongoing-screening">Ongoing Screening</TabsTrigger>
          <TabsTrigger value="watchlist-management">Watchlist Management</TabsTrigger>
          <TabsTrigger value="screening-reports">Screening Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="single-search" className="animate-in fade-in-50 duration-500">
          <SingleSearchTab />
        </TabsContent>
        
        <TabsContent value="bulk-screening" className="animate-in fade-in-50 duration-500">
          <BulkScreeningTab />
        </TabsContent>

        <TabsContent value="ongoing-screening" className="animate-in fade-in-50 duration-500">
          <OngoingScreeningTab />
        </TabsContent>

        <TabsContent value="watchlist-management" className="animate-in fade-in-50 duration-500">
          <WatchlistManagementTab />
        </TabsContent>

        <TabsContent value="screening-reports" className="animate-in fade-in-50 duration-500">
          <ScreeningReportsTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
