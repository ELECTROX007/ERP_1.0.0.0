
"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Student } from "@/lib/placeholder-data";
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
import { AlumniFormDialog } from "./alumni-form-dialog";

type ActionHandler = (id: string, action: 'delete' | 'edit', payload?: any) => void;

export const alumniColumns = (handleAction: ActionHandler): ColumnDef<Student>[] => [
  {
    accessorKey: "firstName",
    header: ({ column }) => (
      <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
        Alumni Name <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => `${row.original.firstName} ${row.original.lastName}`,
  },
  {
    accessorKey: "graduationYear",
    header: "Graduation Year",
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "alumniStatus",
    header: "Network Status",
    cell: ({ row }) => {
      const status = row.original.alumniStatus || 'Not Joined';
      return (
        <Badge variant={status === 'Alumni Network Joined' ? 'default' : 'secondary'}>
          {status}
        </Badge>
      );
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const alumnus = row.original;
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
              <DropdownMenuItem asChild>
                <AlumniFormDialog
                  alumnus={alumnus}
                  onSave={(data) => handleAction(alumnus.id, 'edit', data)}
                  trigger={<div>Edit Profile</div>}
                />
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive" onClick={() => handleAction(alumnus.id, 'delete')}>
                <Trash2 className="mr-2 h-4 w-4" /> Delete Record
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      );
    },
  },
];
