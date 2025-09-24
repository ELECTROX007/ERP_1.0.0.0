
"use client";

import * as React from "react";
import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
} from "@tanstack/react-table";
import { collection, onSnapshot, doc, updateDoc, addDoc, deleteDoc, serverTimestamp, writeBatch } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Student, TCRequest } from "@/lib/placeholder-data";
import { useToast } from "@/hooks/use-toast";
import { tcColumns } from "./tc-columns";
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
import { TCFormDialog } from "./tc-form-dialog";
import { useStudents } from "@/context/student-context";
import { generateTCDocument } from "@/lib/tc-generator";

export function TcManagement() {
  const [data, setData] = React.useState<TCRequest[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const { toast } = useToast();
  const { students } = useStudents();
  const importInputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "tcRequests"), (snapshot) => {
      const requests = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as TCRequest));
      setData(requests);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleAction = async (id: string, action: 'clear_fees' | 'clear_library' | 'clear_sports' | 'delete' | 'add' | 'edit' | 'generate_tc', payload?: any) => {
    if (action === 'generate_tc') {
        const tcRequest = data.find(req => req.id === id);
        const student = students.find(s => s.id === tcRequest?.studentId);
        if (tcRequest && student) {
            generateTCDocument(student, tcRequest);
        } else {
            toast({ variant: "destructive", title: "Error", description: "Could not find student or TC request data." });
        }
        return;
    }
    
    try {
        if (action === 'add') {
            const newRequest = {
                ...payload,
                clearanceStatus: { fees: 'Pending', library: 'Pending', sports: 'Pending' },
                createdAt: serverTimestamp()
            };
            const docRef = await addDoc(collection(db, "tcRequests"), newRequest);
            setData(prev => [...prev, {id: docRef.id, ...newRequest} as TCRequest]);
            toast({ title: "Request Added", description: "The new TC request has been created." });
        } else {
            const requestRef = doc(db, "tcRequests", id);
            if (action.startsWith('clear_')) {
                const department = action.split('_')[1] as keyof TCRequest['clearanceStatus'];
                await updateDoc(requestRef, { [`clearanceStatus.${department}`]: 'Cleared' });
                toast({ title: "Clearance Updated", description: `The ${department} department has cleared the student.` });
            } else if (action === 'delete') {
                await deleteDoc(requestRef);
                toast({ title: "Request Deleted", description: "The TC request has been removed." });
            } else if (action === 'edit') {
                await updateDoc(requestRef, payload);
                toast({ title: "Request Updated", description: "The TC request has been successfully updated." });
            }
        }
    } catch (error) {
        console.error(`Error performing action ${action}:`, error);
        toast({ variant: "destructive", title: "Error", description: "An unexpected error occurred." });
    }
  };
  
  const handleExport = () => {
    const exportData = data.map(d => ({
        ...d,
        fees_clearance: d.clearanceStatus.fees,
        library_clearance: d.clearanceStatus.library,
        sports_clearance: d.clearanceStatus.sports,
    }));
    const ws = XLSX.utils.json_to_sheet(exportData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "TCRequests");
    XLSX.writeFile(wb, "tc_requests.xlsx");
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
                    const docRef = doc(collection(db, "tcRequests"));
                    batch.set(docRef, {
                        ...row,
                        clearanceStatus: {
                            fees: row.fees_clearance || 'Pending',
                            library: row.library_clearance || 'Pending',
                            sports: row.sports_clearance || 'Pending',
                        },
                        createdAt: serverTimestamp()
                    });
                });
                await batch.commit();
                toast({ title: "Import Successful", description: `${json.length} records imported.` });
            } catch (error) {
                toast({ variant: "destructive", title: "Import Failed", description: "There was an error processing your file." });
            }
        };
        reader.readAsBinaryString(file);
    }
  };

  const columns = React.useMemo(() => tcColumns(handleAction), [data, students]);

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
                <CardTitle>Transfer Certificate Workflow</CardTitle>
                <CardDescription>Manage the "no-dues" clearance process for departing students.</CardDescription>
            </div>
            <div className="flex gap-2">
                <input type="file" ref={importInputRef} className="hidden" onChange={handleImport} accept=".xlsx, .xls"/>
                <Button variant="outline" onClick={() => importInputRef.current?.click()}><Upload className="mr-2 h-4 w-4" /> Import</Button>
                <Button variant="outline" onClick={handleExport}><Download className="mr-2 h-4 w-4" /> Export</Button>
                <TCFormDialog onSave={(data) => handleAction('', 'add', data)} />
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
                      No TC requests found.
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
