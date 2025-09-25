
"use client";

import { ColumnDef } from "@tanstack/react-table";
import { PerformanceAppraisal } from "@/lib/placeholder-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowUpDown, MoreHorizontal } from "lucide-react";
import Link from "next/link";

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
        const variant = status === 'Completed' ? 'default'
            : status === 'Manager Review' ? 'secondary'
            : 'outline';
        const className = status === 'Completed' ? 'bg-green-100 text-green-800'
            : status === 'Self-Appraisal Pending' ? 'border-yellow-300 text-yellow-800 bg-yellow-100'
            : '';

        return <Badge variant={variant} className={className}>{status}</Badge>;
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
