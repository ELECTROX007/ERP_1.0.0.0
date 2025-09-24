
"use client"

import { ColumnDef } from "@tanstack/react-table"
import { Applicant } from "@/lib/placeholder-data"
import { Button } from "@/components/ui/button"
import { ArrowUpDown, Check, MoreHorizontal, Trash2, X } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import Link from "next/link"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { cn } from "@/lib/utils"

const StatusBadge = ({ status }: { status: Applicant["status"] }) => {
    const variant: "default" | "secondary" | "destructive" | "outline" =
        status === "Approved" ? "default" :
        status === "Waitlisted" ? "secondary" :
        status === "Rejected" ? "destructive" :
        "outline";
    const className = status === 'Approved' ? 'bg-green-100 text-green-800 border-green-300' 
        : status === 'Pending Review' ? 'border-yellow-300 text-yellow-800 bg-yellow-100'
        : ''

    return <Badge variant={variant} className={className}>{status}</Badge>
}

const StatusSelector = ({
  row,
  table,
}: {
  row: any,
  table: any
}) => {
  const applicant = row.original;
  
  return (
    <Select
      onValueChange={(value) => table.options.meta?.updateStatus(applicant.id, value)}
      defaultValue={applicant.status}
    >
      <SelectTrigger className="w-48">
        <SelectValue asChild>
            <StatusBadge status={applicant.status} />
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="Pending Review">Pending Review</SelectItem>
        <SelectItem value="Approved">Approved</SelectItem>
        <SelectItem value="Waitlisted">Waitlisted</SelectItem>
        <SelectItem value="Rejected">Rejected</SelectItem>
      </SelectContent>
    </Select>
  );
};


export const applicationColumns = (): ColumnDef<Applicant>[] => [
    {
        accessorKey: "id",
        header: "Application ID",
        cell: ({ row }) => <div className="font-mono truncate w-24">{row.getValue("id")}</div>,
    },
    {
        accessorKey: "name",
        header: ({ column }) => {
        return (
            <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
            Name
            <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        )
        },
        cell: ({ row }) => {
            const applicant = row.original;
            return <div className="font-medium">{applicant.firstName} {applicant.lastName}</div>
        },
    },
    {
        accessorKey: "grade",
        header: "Grade",
        cell: ({ row }) => <div>Grade {row.getValue("grade")}</div>,
    },
    {
        accessorKey: "submitted",
        header: "Submitted",
        cell: ({ row }) => <div>{new Date(row.getValue("submitted")).toLocaleDateString()}</div>,
    },
    {
        accessorKey: "status",
        header: "Status",
        cell: StatusSelector,
    },
    {
        id: "actions",
        enableHiding: false,
        cell: ({ row, table }) => {
            const applicant = row.original

            return (
                <AlertDialog>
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
                            <Link href={`/students/application/${applicant.id}`}>View Application</Link>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => table.options.meta?.updateStatus(applicant.id, 'Approved')}>
                            <Check className="mr-2 h-4 w-4"/> Approve
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => table.options.meta?.updateStatus(applicant.id, 'Rejected')}>
                            <X className="mr-2 h-4 w-4"/> Reject
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <AlertDialogTrigger asChild>
                                <DropdownMenuItem className="text-destructive focus:bg-destructive/10 focus:text-destructive">
                                    <Trash2 className="mr-2 h-4 w-4" /> Delete Application
                                </DropdownMenuItem>
                            </AlertDialogTrigger>
                        </DropdownMenuContent>
                    </DropdownMenu>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                            <AlertDialogDescription>
                                This action cannot be undone. This will permanently delete the application for {applicant.firstName} {applicant.lastName}.
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction 
                                onClick={() => table.options.meta?.deleteApplication(applicant.id)}
                                className={cn("bg-destructive text-destructive-foreground hover:bg-destructive/90")}
                            >
                                Delete
                            </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            )
        },
    },
]
