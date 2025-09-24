
"use client";

import { ColumnDef } from "@tanstack/react-table";
import { TCRequest, Student } from "@/lib/placeholder-data";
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
import { TCFormDialog } from "./tc-form-dialog";

type ActionHandler = (id: string, action: 'clear_fees' | 'clear_library' | 'clear_sports' | 'delete' | 'edit' | 'generate_tc', payload?: any) => void;

const ClearanceBadge = ({ status, department, handler, id }: { status: string, department: 'fees' | 'library' | 'sports', handler: ActionHandler, id: string }) => (
    <div className="flex items-center gap-2">
        <Badge variant={status === 'Cleared' ? 'default' : 'outline'}>{status}</Badge>
        {status === 'Pending' && (
            <Button size="sm" variant="ghost" onClick={() => handler(id, `clear_${department}`)}>Clear</Button>
        )}
    </div>
);

export const tcColumns = (handleAction: ActionHandler): ColumnDef<TCRequest>[] => [
  {
    accessorKey: "studentName",
    header: ({ column }) => (
      <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
        Student Name <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
  },
  {
    accessorKey: "graduationYear",
    header: "Grad. Year",
  },
  {
    id: 'fees',
    header: 'Fees Clearance',
    cell: ({ row }) => <ClearanceBadge status={row.original.clearanceStatus.fees} department="fees" handler={handleAction} id={row.original.id} />,
  },
  {
    id: 'library',
    header: 'Library Clearance',
    cell: ({ row }) => <ClearanceBadge status={row.original.clearanceStatus.library} department="library" handler={handleAction} id={row.original.id} />,
  },
  {
    id: 'sports',
    header: 'Sports Clearance',
    cell: ({ row }) => <ClearanceBadge status={row.original.clearanceStatus.sports} department="sports" handler={handleAction} id={row.original.id} />,
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const request = row.original;
      const allCleared = Object.values(request.clearanceStatus).every(s => s === 'Cleared');

      return (
        <div className="text-right flex items-center justify-end gap-2">
            <Button size="sm" disabled={!allCleared} onClick={() => handleAction(request.id, 'generate_tc')}>
                Generate TC
            </Button>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 w-8 p-0">
                    <span className="sr-only">Open menu</span>
                    <MoreHorizontal className="h-4 w-4" />
                </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuItem asChild>
                       <TCFormDialog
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
