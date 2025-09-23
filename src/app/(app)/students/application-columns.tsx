
"use client"

import { ColumnDef } from "@tanstack/react-table"
import { Applicant } from "@/lib/placeholder-data"
import { Button } from "@/components/ui/button"
import { ArrowUpDown, Check, MoreHorizontal, X } from "lucide-react"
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
  getValue,
  row: { index },
  column: { id },
  table,
}: {
  getValue: () => any,
  row: { index: number },
  column: { id: string },
  table: any
}) => {
  const initialValue = getValue()
  
  return (
    <Select
      onValueChange={(value) => table.options.meta?.updateData(index, id, value)}
      defaultValue={initialValue}
    >
      <SelectTrigger className="w-48">
        <SelectValue asChild>
            <StatusBadge status={initialValue} />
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


export const applicationColumns = (
    data: Applicant[],
    setData: React.Dispatch<React.SetStateAction<Applicant[]>>
): ColumnDef<Applicant>[] => [
    {
        accessorKey: "id",
        header: "Application ID",
        cell: ({ row }) => <div className="font-mono">{row.getValue("id")}</div>,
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
        cell: ({ row }) => <div className="font-medium">{row.getValue("name")}</div>,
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
        cell: ({ row }) => {
            const applicant = row.original

            const handleStatusUpdate = (status: Applicant['status']) => {
                setData(prev => prev.map(a => a.id === applicant.id ? { ...a, status } : a));
            }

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
                        <DropdownMenuItem asChild>
                           <Link href="#">View Application</Link>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => handleStatusUpdate('Approved')}>
                           <Check className="mr-2 h-4 w-4"/> Approve
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive" onClick={() => handleStatusUpdate('Rejected')}>
                           <X className="mr-2 h-4 w-4"/> Reject
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            )
        },
    },
]
