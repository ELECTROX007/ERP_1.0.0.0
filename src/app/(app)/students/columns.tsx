
"use client"

import { ColumnDef, FilterFn, Row, SortDirection } from "@tanstack/react-table"
import { MoreHorizontal } from "lucide-react"
import Link from "next/link";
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
import { useApp } from "@/context/app-context";
import { useToast } from "@/hooks/use-toast";
import { ArrowUpDown } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";


const StudentActions = ({ student }: { student: Student }) => {
    const { deleteStudent } = useApp();
    const { toast } = useToast();

    const handleDelete = async () => {
        try {
            await deleteStudent(student.id);
            toast({
                title: "Student Deleted",
                description: `${student.firstName} ${student.lastName} has been removed from the system.`,
            });
        } catch (error) {
            toast({
                variant: "destructive",
                title: "Error",
                description: "Failed to delete student.",
            });
            console.error("Error deleting student:", error);
        }
    };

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
                    <Link href={`/students/${student.id}`}>View details</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                    <Link href={`/students/${student.id}/edit`}>Edit student</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <AlertDialogTrigger asChild>
                    <DropdownMenuItem className="text-destructive focus:bg-destructive/10 focus:text-destructive">
                        Delete student
                    </DropdownMenuItem>
                </AlertDialogTrigger>
            </DropdownMenuContent>
            </DropdownMenu>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete the student record for {student.firstName} {student.lastName} from the database.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handleDelete} className={cn("bg-destructive text-destructive-foreground hover:bg-destructive/90")}>
                        Delete
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
};

const gradeFilter: FilterFn<Student> = (row: Row<Student>, columnId: string, value: any, addMeta: (meta: any) => void) => {
    const grade = row.original.grade;
    return grade.toString() === value;
};

const DataTableColumnHeader = ({
  column,
  title,
  className,
}: {
  column: any;
  title: string;
  className?: string;
}) => {
  if (!column.getCanSort()) {
    return <div className={cn(className)}>{title}</div>;
  }

  const sortIcon = (direction: false | SortDirection) => {
    if (!direction) {
      return <ArrowUpDown className="ml-2 h-4 w-4" />;
    }
    return direction === "desc" ? (
      <ArrowUpDown className="ml-2 h-4 w-4" /> // Replace with specific down icon if desired
    ) : (
      <ArrowUpDown className="ml-2 h-4 w-4" /> // Replace with specific up icon if desired
    );
  };

  return (
    <div className={cn("flex items-center space-x-2", className)}>
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        <span>{title}</span>
        {sortIcon(column.getIsSorted())}
      </Button>
    </div>
  );
};


export const columns: ColumnDef<Student>[] = [
  {
    id: "admNo",
    header: "Adm No.",
    cell: ({ row }) => {
        const sequentialId = String(row.index + 1).padStart(3, '0');
        return <div className="font-mono">STU{sequentialId}</div>
    },
  },
  {
    accessorKey: "firstName",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Student Name" />,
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
    filterFn: gradeFilter,
  },
  {
    accessorKey: "section",
    header: "Section",
    cell: ({ row, table }) => {
      const student = row.original;
      const { updateStudent } = table.options.meta as any;
      
      const handleSectionChange = async (newSection: string) => {
        await updateStudent(student.id, { section: newSection });
      };

      return (
        <Select value={student.section} onValueChange={handleSectionChange}>
            <SelectTrigger className="w-28">
                <SelectValue placeholder="Select Section"/>
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="A">Section A</SelectItem>
                <SelectItem value="B">Section B</SelectItem>
                <SelectItem value="C">Section C</SelectItem>
            </SelectContent>
        </Select>
      );
    },
  },
  {
    accessorKey: "fatherName",
    header: "Parent's Name",
  },
  {
    accessorKey: "fatherContact",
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
    header: () => <div className="text-right">Actions</div>,
    cell: ({ row }) => <div className="flex justify-end"><StudentActions student={row.original} /></div>,
  },
]
