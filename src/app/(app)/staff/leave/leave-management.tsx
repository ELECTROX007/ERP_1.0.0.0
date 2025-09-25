
"use client";

import * as React from "react";
import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
} from "@tanstack/react-table";
import { useToast } from "@/hooks/use-toast";
import { leaveColumns } from "./leave-columns";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, Upload } from "lucide-react";
import * as XLSX from 'xlsx';
import { LeaveFormDialog } from "./leave-form-dialog";
import { useApp } from "@/context/app-context";
import { StaffLeaveRequest } from "@/lib/placeholder-data";

export function LeaveManagement() {
  const { staffLeaveRequests, loading, handleStaffLeaveAction } = useApp();
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const { toast } = useToast();
  const importInputRef = React.useRef<HTMLInputElement>(null);

  const performAction = async (id: string, action: 'approve' | 'reject' | 'delete' | 'add' | 'edit', payload?: any) => {
    try {
        await handleStaffLeaveAction(id, action, payload);
        toast({ title: "Success", description: `Action ${action} performed successfully.` });
    } catch (error) {
        console.error(`Error performing action ${action}:`, error);
        toast({ variant: "destructive", title: "Error", description: "An unexpected error occurred." });
    }
  };

  const handleExport = () => {
    const ws = XLSX.utils.json_to_sheet(staffLeaveRequests);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "StaffLeaveRequests");
    XLSX.writeFile(wb, "staff_leave_requests.xlsx");
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = async (event) => {
            try {
                const data = event.target?.result;
                const workbook = XLSX.read(data, { type: 'binary' });
                const sheetName = workbook.SheetNames[0];
                const worksheet = workbook.Sheets[sheetName];
                const json: Partial<StaffLeaveRequest>[] = XLSX.utils.sheet_to_json(worksheet);

                for (const row of json) {
                    if (row.staffId && row.dateFrom && row.dateTo && row.reason) {
                        const payload = { ...row, status: row.status || 'Pending Approval' };
                        await handleStaffLeaveAction('', 'add', payload);
                    }
                }
                toast({ title: "Import Successful", description: `${json.length} records processed.` });
            } catch (error) {
                toast({ variant: "destructive", title: "Import Failed", description: "There was an error processing your file." });
            }
        };
        reader.readAsBinaryString(file);
    }
  };

  const columns = React.useMemo(() => leaveColumns(performAction), [staffLeaveRequests]);

  const table = useReactTable({
    data: staffLeaveRequests,
    columns,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    state: { sorting },
  });

  return (
    <Card>
      <CardHeader>
          <div className="flex justify-between items-center">
            <div>
                <CardTitle>Staff Leave Requests</CardTitle>
                <CardDescription>Review, approve, or reject staff leave requests.</CardDescription>
            </div>
            <div className="flex gap-2">
                <input type="file" ref={importInputRef} className="hidden" onChange={handleImport} accept=".xlsx, .xls"/>
                <Button variant="outline" onClick={() => importInputRef.current?.click()}><Upload className="mr-2 h-4 w-4" /> Import</Button>
                <Button variant="outline" onClick={handleExport}><Download className="mr-2 h-4 w-4" /> Export</Button>
                <LeaveFormDialog onSave={(data) => performAction('', 'add', data)} />
            </div>
          </div>
      </CardHeader>
      <CardContent>
        {loading.staffLeave ? (
          <div className="space-y-2">
            {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-10 w-full" />)}
          </div>
        ) : (
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                {table.getHeaderGroups().map((headerGroup) => (
                  <TableRow key={headerGroup.id}>
                    {headerGroup.headers.map((header) => (
                      <TableHead key={header.id}>
                        {flexRender(header.column.columnDef.header, header.getContext())}
                      </TableHead>
                    ))}
                  </TableRow>
                ))}
              </TableHeader>
              <TableBody>
                {table.getRowModel().rows?.length ? (
                  table.getRowModel().rows.map((row) => (
                    <TableRow key={row.id}>
                      {row.getVisibleCells().map((cell) => (
                        <TableCell key={cell.id}>
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={columns.length} className="h-24 text-center">
                      No leave requests found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        )}
        <div className="flex items-center justify-end space-x-2 py-4">
            <Button
                variant="outline"
                size="sm"
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
            >
                Previous
            </Button>
            <Button
                variant="outline"
                size="sm"
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
            >
                Next
            </Button>
        </div>
      </CardContent>
    </Card>
  );
}

    