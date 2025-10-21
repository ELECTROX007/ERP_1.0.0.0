
"use client"

import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  useReactTable,
  SortingState,
  getSortedRowModel,
  getPaginationRowModel,
  ColumnFiltersState,
} from "@tanstack/react-table"
import * as React from "react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Search, Upload, Download } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import * as XLSX from 'xlsx';
import { Student } from "@/lib/placeholder-data"
import { useApp } from "@/context/app-context"
import { useToast } from "@/hooks/use-toast"

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
}

export function DataTable<TData, TValue>({
  columns,
  data,
}: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [globalFilter, setGlobalFilter] = React.useState('')
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  )
  const importInputRef = React.useRef<HTMLInputElement>(null);
  const { bulkAddStudents, updateStudent } = useApp();
  const { toast } = useToast();

  const handleUpdateStudent = async (id: string, data: Partial<Student>) => {
    try {
        await updateStudent(id, data);
        toast({
            title: "Success",
            description: `Student's section has been updated.`,
        });
    } catch(e) {
        toast({
            variant: "destructive",
            title: "Error",
            description: `Failed to update student's section.`,
        });
    }
  }

  const table = useReactTable({
    data,
    columns,
    autoResetPageIndex: false,
    getCoreRowModel: getCoreRowModel(),
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    onGlobalFilterChange: setGlobalFilter,
    onColumnFiltersChange: setColumnFilters,
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    state: {
      sorting,
      globalFilter,
      columnFilters,
    },
    meta: {
        updateStudent: handleUpdateStudent,
    }
  })

  const handleExport = () => {
    const tableData = table.getFilteredRowModel().rows.map(row => {
        const original = row.original as Student;
        // Flatten the data for easier export
        return {
            // 'Admission No': original.id, // We don't export the ID as it's auto-generated on import
            'FirstName': original.firstName,
            'LastName': original.lastName,
            'Email': original.email,
            'Grade': original.grade,
            'Status': original.status,
            'FatherName': original.fatherName,
            'FatherContact': original.fatherContact,
            'MotherName': original.motherName,
            'MotherContact': original.motherContact,
            'CurrentAddress': original.currentAddress,
            'Gender': original.gender,
            'Nationality': original.nationality,
            'DateOfBirth': original.dateOfBirth,
        };
    });

    const worksheet = XLSX.utils.json_to_sheet(tableData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Students");
    XLSX.writeFile(workbook, "student_data_template.xlsx");
  };

  const handleImportClick = () => {
      importInputRef.current?.click();
  }

  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
          const reader = new FileReader();
          reader.onload = async (event) => {
              try {
                const data = event.target?.result;
                const workbook = XLSX.read(data, { type: 'binary' });
                const sheetName = workbook.SheetNames[0];
                const worksheet = workbook.Sheets[sheetName];
                const json = XLSX.utils.sheet_to_json(worksheet) as any[];

                // Map excel columns to student object keys
                const newStudents = json.map(row => ({
                    firstName: row.FirstName || 'N/A',
                    lastName: row.LastName || 'N/A',
                    email: row.Email || `temp${Date.now()}@example.com`,
                    grade: parseInt(row.Grade) || 1,
                    fatherName: row.FatherName || 'N/A',
                    fatherContact: String(row.FatherContact) || '0000000000',
                    motherName: row.MotherName || 'N/A',
                    motherContact: String(row.MotherContact) || '0000000000',
                    currentAddress: row.CurrentAddress || 'N/A',
                    gender: row.Gender || 'Other',
                    nationality: row.Nationality || 'N/A',
                    dateOfBirth: new Date(row.DateOfBirth || '2010-01-01'),
                }));
                
                await bulkAddStudents(newStudents);

                toast({
                    title: "Import Successful",
                    description: `${newStudents.length} students have been added to the database.`,
                })

              } catch (error) {
                console.error("Error importing students:", error);
                toast({
                    variant: "destructive",
                    title: "Import Failed",
                    description: "There was an error processing your file. Please ensure it's in the correct format.",
                })
              }
          };
          reader.readAsBinaryString(file);
      }
      // Reset the input value to allow selecting the same file again
      e.target.value = '';
  }

  return (
    <div>
        <div className="flex flex-wrap items-center gap-4 py-4">
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                    placeholder="Search all columns..."
                    value={globalFilter ?? ''}
                    onChange={e => setGlobalFilter(e.target.value)}
                    className="max-w-sm pl-10"
                />
            </div>
            <Select
              value={(table.getColumn("grade")?.getFilterValue() as string) ?? ""}
              onValueChange={(value) =>
                table.getColumn("grade")?.setFilterValue(value === 'all' ? '' : value)
              }
            >
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Filter by Class" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">All Classes</SelectItem>
                    {Array.from({length: 12}, (_, i) => i + 1).map(grade => (
                        <SelectItem key={grade} value={String(grade)}>Grade {grade}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
            
             <Select
                value={(table.getColumn("section")?.getFilterValue() as string) ?? ""}
                onValueChange={(value) =>
                    table.getColumn("section")?.setFilterValue(value === 'all' ? '' : value)
                }
             >
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Filter by Section" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">All Sections</SelectItem>
                    <SelectItem value="A">Section A</SelectItem>
                    <SelectItem value="B">Section B</SelectItem>
                    <SelectItem value="C">Section C</SelectItem>
                </SelectContent>
            </Select>

             <Select
                value={(table.getColumn("status")?.getFilterValue() as string) ?? ""}
                onValueChange={(value) =>
                    table.getColumn("status")?.setFilterValue(value === 'all' ? '' : value)
                }
             >
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Filter by Status" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Inactive">Inactive</SelectItem>
                    <SelectItem value="Graduated">Graduated</SelectItem>
                </SelectContent>
            </Select>
        </div>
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
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                    ))}
                </TableRow>
                ))
            ) : (
                <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                    No students found matching your filters.
                </TableCell>
                </TableRow>
            )}
            </TableBody>
        </Table>
        </div>
        <div className="flex items-center justify-between space-x-2 py-4">
            <div className="flex gap-2">
                <input 
                    type="file" 
                    ref={importInputRef} 
                    className="hidden"
                    accept=".xlsx, .xls, .csv"
                    onChange={handleFileImport}
                />
                <Button variant="outline" onClick={handleImportClick}><Upload className="mr-2 h-4 w-4" /> Import</Button>
                <Button variant="outline" onClick={handleExport}><Download className="mr-2 h-4 w-4" /> Export</Button>
            </div>
            <div className="flex gap-2">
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
