
"use client"

import * as React from "react"
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
} from "@tanstack/react-table"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import type { Applicant } from "@/lib/placeholder-data"
import { applicationColumns } from "./application-columns"
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { useStudents } from "@/context/student-context";


export function ApplicationTrackingTable() {
  const { applications, loading, updateApplicationStatus, deleteApplication } = useStudents();
  const [sorting, setSorting] = React.useState<SortingState>([])
  const { toast } = useToast();

  const handleStatusUpdate = async (applicantId: string, status: Applicant['status']) => {
    try {
        await updateApplicationStatus(applicantId, status);
        if (status === 'Approved') {
            toast({
                title: "Student Enrolled",
                description: `The applicant has been approved and added to the student directory.`,
            });
        } else {
             toast({
                title: "Status Updated",
                description: `Applicant status has been changed to ${status}.`,
            });
        }
    } catch (error) {
        console.error("Error updating status or enrolling student: ", error);
        toast({
            variant: "destructive",
            title: "Error",
            description: "There was a problem updating the applicant's status.",
        });
    }
  };

  const handleApplicationDelete = async (applicantId: string) => {
    try {
        await deleteApplication(applicantId);
        toast({
            title: "Application Deleted",
            description: "The application has been successfully removed.",
        });
    } catch (error) {
        console.error("Error deleting application: ", error);
        toast({
            variant: "destructive",
            title: "Error",
            description: "There was a problem deleting the application.",
        });
    }
  };


  const columns = React.useMemo(() => applicationColumns(), []);

  const table = useReactTable({
    data: applications,
    columns,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    state: {
      sorting,
    },
     meta: {
      updateStatus: handleStatusUpdate,
      deleteApplication: handleApplicationDelete,
    },
  })

  if (loading.applications) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  )
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No pending applications found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-end space-x-2 py-4">
        <div className="flex-1 text-sm text-muted-foreground">
          {table.getFilteredRowModel().rows.length} applicant(s).
        </div>
        <div className="space-x-2">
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
      </div>
    </div>
  )
}
