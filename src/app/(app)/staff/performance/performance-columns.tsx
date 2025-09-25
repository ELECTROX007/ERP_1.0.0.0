
"use client";

import { ColumnDef } from "@tanstack/react-table";
import { PerformanceAppraisal } from "@/lib/placeholder-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowUpDown, MoreHorizontal } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export const performanceColumns: ColumnDef<PerformanceAppraisal>[] = [
  {
    accessorKey: "employeeName",
    header: ({ column }) => (
      <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
        Employee <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
  },
  {
    accessorKey: "role",
    header: "Role",
  },
  {
    accessorKey: "appraisalStatus",
    header: "Appraisal Status",
    cell: ({ row }) => {
        const status = row.getValue("appraisalStatus") as string;
        
        return <Badge className={cn({
            'bg-green-100 text-green-800': status === 'Completed',
            'bg-yellow-100 text-yellow-800': status === 'Manager Review'
        })}>{status}</Badge>;
    }
  },
  {
    accessorKey: "dueDate",
    header: "Due Date",
  },
  {
    id: "actions",
    cell: ({ row }) => (
      <div className="text-right">
        <Button asChild variant="outline" size="sm">
          <Link href={`/staff/performance/${row.original.id}`}>View Appraisal</Link>
        </Button>
      </div>
    ),
  },
];

    