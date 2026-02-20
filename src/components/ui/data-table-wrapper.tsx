import * as React from "react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ChevronLeft, ChevronRight, FileDown, Printer, SearchX } from "lucide-react";

interface DataTableWrapperProps {
  children: React.ReactNode;
  isLoading?: boolean;
  isEmpty?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  skeletonRows?: number;
  skeletonColumns?: number;
  showExport?: boolean;
  showPrint?: boolean;
  onExportCsv?: () => void;
  onExportPdf?: () => void;
  onPrint?: () => void;
  
  // Pagination
  currentPage?: number;
  totalPages?: number;
  pageSize?: number;
  totalItems?: number;
  onPageChange?: (page: number) => void;
  onPageSizeChange?: (size: number) => void;
}

export function DataTableWrapper({
  children,
  isLoading = false,
  isEmpty = false,
  emptyTitle = "No data found",
  emptyDescription = "Try adjusting your filters or search terms.",
  skeletonRows = 5,
  skeletonColumns = 4,
  showExport = false,
  showPrint = false,
  onExportCsv,
  onExportPdf,
  onPrint = () => window.print(),
  currentPage = 1,
  totalPages = 1,
  pageSize = 20,
  totalItems = 0,
  onPageChange,
  onPageSizeChange,
}: DataTableWrapperProps) {
  return (
    <div className="space-y-4">
      {(showExport || showPrint) && (
        <div className="flex justify-end gap-2 items-center">
          {showPrint && (
            <Button variant="outline" size="sm" onClick={onPrint}>
              <Printer className="mr-2 h-4 w-4" />
              Print Preview
            </Button>
          )}
          {showExport && (
            <>
              <Button variant="outline" size="sm" onClick={onExportCsv}>
                <FileDown className="mr-2 h-4 w-4" />
                Export CSV
              </Button>
              <Button variant="outline" size="sm" onClick={onExportPdf}>
                <FileDown className="mr-2 h-4 w-4" />
                Export PDF
              </Button>
            </>
          )}
        </div>
      )}

      <div className="rounded-md border bg-card relative overflow-hidden">
        {isLoading ? (
          <Table>
            <TableHeader>
              <TableRow>
                {Array.from({ length: skeletonColumns }).map((_, i) => (
                  <TableHead key={i}><Skeleton className="h-6 w-full" /></TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {Array.from({ length: skeletonRows }).map((_, r) => (
                <TableRow key={r}>
                  {Array.from({ length: skeletonColumns }).map((_, c) => (
                    <TableCell key={c}><Skeleton className="h-5 w-full" /></TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : isEmpty ? (
          <EmptyState
            icon={SearchX}
            title={emptyTitle}
            description={emptyDescription}
            className="border-none"
          />
        ) : (
          <div className="overflow-x-auto">
            {children}
          </div>
        )}
      </div>

      {!isLoading && !isEmpty && onPageChange && (
        <div className="flex items-center justify-between px-2">
          <div className="flex-1 text-sm text-muted-foreground">
            {totalItems > 0 && (
              <span>
                Showing {((currentPage - 1) * pageSize) + 1} to {Math.min(currentPage * pageSize, totalItems)} of {totalItems} entries
              </span>
            )}
          </div>
          <div className="flex items-center space-x-6 lg:space-x-8">
            <div className="flex items-center space-x-2">
              <p className="text-sm font-medium">Rows per page</p>
              {onPageSizeChange && (
                <Select
                  value={pageSize.toString()}
                  onValueChange={(v) => onPageSizeChange(Number(v))}
                >
                  <SelectTrigger className="h-8 w-[70px]">
                    <SelectValue placeholder={pageSize} />
                  </SelectTrigger>
                  <SelectContent side="top">
                    {[10, 20, 50].map((pageSize) => (
                      <SelectItem key={pageSize} value={pageSize.toString()}>
                        {pageSize}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                className="h-8 w-8 p-0"
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage <= 1}
              >
                <span className="sr-only">Go to previous page</span>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <div className="flex items-center justify-center text-sm font-medium">
                Page {currentPage} of {totalPages}
              </div>
              <Button
                variant="outline"
                className="h-8 w-8 p-0"
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage >= totalPages}
              >
                <span className="sr-only">Go to next page</span>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
