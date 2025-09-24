
"use client";

import * as React from "react";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
} from "@tanstack/react-table";
import { collection, onSnapshot, doc, updateDoc, addDoc, deleteDoc, serverTimestamp, where, query, writeBatch } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Student } from "@/lib/placeholder-data";
import { useToast } from "@/hooks/use-toast";
import { alumniColumns } from "./alumni-columns";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, Upload } from "lucide-react";
import * as XLSX from 'xlsx';
import { AlumniFormDialog } from "./alumni-form-dialog";

export function AlumniManagement() {
  const [data, setData] = React.useState<Student[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const { toast } = useToast();
  const importInputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    const q = query(collection(db, "students"), where("status", "==", "Graduated"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const alumniList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Student));
      setData(alumniList);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleAction = async (id: string, action: 'delete' | 'add' | 'edit', payload?: any) => {
    try {
        if (action === 'delete') {
            await deleteDoc(doc(db, "students", id));
            toast({ title: "Alumnus Removed", description: "The alumni record has been deleted." });
        } else if (action === 'add') {
            const newAlumnus = { 
                ...payload, 
                status: 'Graduated', 
                createdAt: serverTimestamp(),
                // Ensure date is a string
                dateOfBirth: payload.dateOfBirth instanceof Date ? payload.dateOfBirth.toISOString().split('T')[0] : payload.dateOfBirth,
            };
            await addDoc(collection(db, "students"), newAlumnus);
            toast({ title: "Alumnus Added", description: "The new alumni record has been created." });
        } else if (action === 'edit') {
            const alumnusRef = doc(db, "students", id);
            const updatePayload = {
                ...payload,
                // Ensure date is a string if it's a Date object
                dateOfBirth: payload.dateOfBirth instanceof Date ? payload.dateOfBirth.toISOString().split('T')[0] : payload.dateOfBirth,
            }
            await updateDoc(alumnusRef, updatePayload);
            toast({ title: "Alumnus Updated", description: "The alumni record has been successfully updated." });
        }
    } catch (error) {
        console.error(`Error performing action ${action}:`, error);
        toast({ variant: "destructive", title: "Error", description: "An unexpected error occurred." });
    }
  };

  const handleExport = () => {
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Alumni");
    XLSX.writeFile(wb, "alumni_data.xlsx");
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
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

                const batch = writeBatch(db);
                json.forEach(row => {
                    const docRef = doc(collection(db, "students"));
                    batch.set(docRef, {
                        ...row,
                        status: 'Graduated',
                        alumniStatus: row.alumniStatus || 'Not Joined',
                        createdAt: serverTimestamp()
                    });
                });
                await batch.commit();
                toast({ title: "Import Successful", description: `${json.length} alumni records imported.` });
            } catch (error) {
                console.error(error);
                toast({ variant: "destructive", title: "Import Failed", description: "There was an error processing your file." });
            }
        };
        reader.readAsBinaryString(file);
    }
  };


  const columns = React.useMemo(() => alumniColumns(handleAction), []);

  const table = useReactTable({
    data,
    columns,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    state: { sorting },
  });

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
            <div>
                <CardTitle>Alumni Records</CardTitle>
                <CardDescription>Track graduated students and manage their engagement.</CardDescription>
            </div>
            <div className="flex gap-2">
                <input type="file" ref={importInputRef} className="hidden" onChange={handleImport} accept=".xlsx, .xls"/>
                <Button variant="outline" onClick={() => importInputRef.current?.click()}><Upload className="mr-2 h-4 w-4" /> Import</Button>
                <Button variant="outline" onClick={handleExport}><Download className="mr-2 h-4 w-4" /> Export</Button>
                <AlumniFormDialog onSave={(data) => handleAction('', 'add', data)} />
            </div>
        </div>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="space-y-2">
            {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-10 w-full" />)}
          </div>
        ) : (
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                {table.getHeaderGroups().map((headerGroup) => (
                  <TableRow key={headerGroup.id}>
                    {headerGroup.headers.map((header) => (
                      <TableHead key={header.id}>
                        {flexRender(header.column.columnDef.header, header.getContext())}
                      </TableHead>
                    ))}
                  </TableRow>
                ))}
              </TableHeader>
              <TableBody>
                {table.getRowModel().rows?.length ? (
                  table.getRowModel().rows.map((row) => (
                    <TableRow key={row.id}>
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
                      No alumni records found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
