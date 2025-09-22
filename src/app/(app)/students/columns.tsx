"use client"

import { ColumnDef } from "@tanstack/react-table"
import { MoreHorizontal } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Student } from "@/lib/placeholder-data"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

export const columns: ColumnDef<Student>[] = [
  {
    accessorKey: "id",
    header: "Adm No.",
  },
  {
    accessorKey: "name",
    header: "Student Name",
    cell: ({ row }) => {
      const student = row.original;
      const name = `${student.firstName} ${student.lastName}`;
      const getInitials = (name: string) => {
          const names = name.split(' ');
          if (names.length > 1) {
            return `${names[0][0]}${names[names.length - 1][0]}`;
          }
          return name.substring(0, 2);
      };

      return (
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8">
            <AvatarImage src={student.avatar} alt={name} />
            <AvatarFallback>{getInitials(name)}</AvatarFallback>
          </Avatar>
          <span className="font-medium">{name}</span>
        </div>
      );
    },
  },
  {
    accessorKey: "grade",
    header: "Class",
    cell: ({ row }) => <div className="text-center">{row.getValue("grade")}</div>,
  },
  {
    accessorKey: "parentName",
    header: "Parent's Name",
  },
  {
    accessorKey: "parentContact",
    header: "Phone"
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
        const status = row.getValue("status") as string;
        const variant = status === 'Active' ? 'default' : status === 'Graduated' ? 'secondary' : 'destructive';
        const finalVariant = variant === 'default' ? 'outline' : variant;
        const badgeClass = status === 'Active' ? 'border-green-500 text-green-700' : '';

        return <Badge variant={finalVariant} className={cn(badgeClass, "capitalize")}>{status}</Badge>
    }
  },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => {
      const student = row.original

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem>View details</DropdownMenuItem>
            <DropdownMenuItem>Edit student</DropdownMenuItem>
            <DropdownMenuItem className="text-destructive focus:bg-destructive/10 focus:text-destructive">Delete student</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  },
]
