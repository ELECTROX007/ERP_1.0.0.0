
"use client";

import { ColumnDef } from "@tanstack/react-table";
import { StaffLeaveRequest } from "@/lib/placeholder-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowUpDown, MoreHorizontal, Trash2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LeaveFormDialog } from "./leave-form-dialog";

type ActionHandler = (id: string, action: 'approve' | 'reject' | 'delete' | 'edit', payload?: any) => void;

export const leaveColumns = (handleAction: ActionHandler): ColumnDef<StaffLeaveRequest>[] => [
  {
    accessorKey: "name",
    header: ({ column }) => (
      <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
        Staff Name <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
  },
  {
    accessorKey: "department",
    header: "Department",
  },
  {
    id: 'dateRange',
    header: "Date Range",
    cell: ({ row }) => `${row.original.dateFrom} to ${row.original.dateTo}`,
  },
  {
    accessorKey: "reason",
    header: "Reason",
    cell: ({ row }) => <div className="truncate max-w-xs">{row.getValue("reason")}</div>,
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as string;
      return (
        <Badge variant={
            status === 'Approved' ? 'default'
            : status === 'Rejected' ? 'destructive'
            : 'secondary'
        } className={
            status === 'Approved' ? 'bg-green-100 text-green-800' : ''
        }>
            {status}
        </Badge>
      );
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const request = row.original;
      return (
        <div className="text-right">
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 w-8 p-0">
                    <span className="sr-only">Open menu</span>
                    <MoreHorizontal className="h-4 w-4" />
                </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuItem onClick={() => handleAction(request.id, 'approve')} disabled={request.status === 'Approved'}>
                        Approve
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleAction(request.id, 'reject')} disabled={request.status === 'Rejected'}>
                        Reject
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                       <LeaveFormDialog
                         request={request}
                         onSave={(data) => handleAction(request.id, 'edit', data)}
                         trigger={<div>Edit</div>}
                       />
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive" onClick={() => handleAction(request.id, 'delete')}>
                        <Trash2 className="mr-2 h-4 w-4"/> Delete
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
      );
    },
  },
];
