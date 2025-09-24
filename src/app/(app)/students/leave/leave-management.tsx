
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
import { collection, onSnapshot, doc, updateDoc, addDoc, deleteDoc, serverTimestamp, writeBatch } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { LeaveRequest } from "@/lib/placeholder-data";
import { useToast } from "@/hooks/use-toast";
import { leaveColumns } from "./leave-columns";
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
import { LeaveFormDialog } from "./leave-form-dialog";

export function LeaveManagement() {
  const [data, setData] = React.useState<LeaveRequest[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const { toast } = useToast();
  const importInputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "leaveRequests"), (snapshot) => {
      const requests = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as LeaveRequest));
      setData(requests);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleAction = async (id: string, action: 'approve' | 'reject' | 'delete' | 'add' | 'edit', payload?: any) => {
    try {
        if (action === 'approve' || action === 'reject') {
            const requestRef = doc(db, "leaveRequests", id);
            const status = action === 'approve' ? 'Approved' : 'Rejected';
            await updateDoc(requestRef, { status });
            toast({ title: "Request Updated", description: `The leave request has been ${status.toLowerCase()}.` });
        } else if (action === 'delete') {
            const requestRef = doc(db, "leaveRequests", id);
            await deleteDoc(requestRef);
            toast({ title: "Request Deleted", description: "The leave request has been removed." });
        } else if (action === 'add') {
            const newRequest = { ...payload, createdAt: serverTimestamp() };
            await addDoc(collection(db, "leaveRequests"), newRequest);
            toast({ title: "Request Added", description: "The new leave request has been created." });
        } else if (action === 'edit') {
            const requestRef = doc(db, "leaveRequests", id);
            await updateDoc(requestRef, payload);
            toast({ title: "Request Updated", description: "The leave request has been successfully updated." });
        }
    } catch (error) {
        console.error(`Error performing action ${action}:`, error);
        toast({ variant: "destructive", title: "Error", description: "An unexpected error occurred." });
    }
  };

  const handleExport = () => {
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "LeaveRequests");
    XLSX.writeFile(wb, "leave_requests.xlsx");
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
                    const docRef = doc(collection(db, "leaveRequests"));
                    batch.set(docRef, {
                        ...row,
                        status: row.status || 'Pending Approval',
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

  const columns = React.useMemo(() => leaveColumns(handleAction), []);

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
                <CardTitle>Leave Requests</CardTitle>
                <CardDescription>Review, approve, or reject student leave requests.</CardDescription>
            </div>
            <div className="flex gap-2">
                <input type="file" ref={importInputRef} className="hidden" onChange={handleImport} accept=".xlsx, .xls"/>
                <Button variant="outline" onClick={() => importInputRef.current?.click()}><Upload className="mr-2 h-4 w-4" /> Import</Button>
                <Button variant="outline" onClick={handleExport}><Download className="mr-2 h-4 w-4" /> Export</Button>
                <LeaveFormDialog onSave={(data) => handleAction('', 'add', data)} />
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
                      No leave requests found.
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
