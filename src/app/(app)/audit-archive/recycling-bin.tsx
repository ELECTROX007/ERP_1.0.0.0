
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { RotateCcw, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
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
import { cn } from "@/lib/utils";

const deletedInvoices = [
    { id: 'INV-00115', student: 'Rohan Mehta', deletedBy: 'accountant', deletedAt: '2023-11-20 10:30 AM' },
    { id: 'INV-00116', student: 'Sonia Singh', deletedBy: 'admin', deletedAt: '2023-11-19 02:15 PM' },
];

export function RecyclingBin() {
    const { toast } = useToast();

    const handleRestore = (id: string) => {
        toast({
            title: "Record Restored",
            description: `Record ${id} has been restored successfully.`,
        });
    };

    const handlePurge = () => {
        toast({
            title: "Purge Initiated",
            description: "The recycling bin will be purged in the background.",
        });
    };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recycling Bin</CardTitle>
        <CardDescription>
          View and restore soft-deleted records. Records are automatically purged after 30 days.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="invoices">
            <TabsList>
                <TabsTrigger value="invoices">Deleted Invoices</TabsTrigger>
                <TabsTrigger value="transactions">Voided Transactions</TabsTrigger>
                <TabsTrigger value="masters">Deleted Masters</TabsTrigger>
            </TabsList>
            <TabsContent value="invoices" className="mt-4">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Invoice ID</TableHead>
                            <TableHead>Student</TableHead>
                            <TableHead>Deleted By</TableHead>
                            <TableHead>Deleted At</TableHead>
                            <TableHead className="text-right">Action</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {deletedInvoices.map((item) => (
                            <TableRow key={item.id}>
                                <TableCell className="font-mono">{item.id}</TableCell>
                                <TableCell>{item.student}</TableCell>
                                <TableCell>{item.deletedBy}</TableCell>
                                <TableCell>{item.deletedAt}</TableCell>
                                <TableCell className="text-right">
                                    <Button variant="outline" size="sm" onClick={() => handleRestore(item.id)}>
                                        <RotateCcw className="mr-2 h-4 w-4"/>
                                        Restore
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TabsContent>
            <TabsContent value="transactions" className="mt-4">
                 <div className="text-center py-12 text-muted-foreground">
                    No voided transactions found.
                </div>
            </TabsContent>
            <TabsContent value="masters" className="mt-4">
                <div className="text-center py-12 text-muted-foreground">
                    No deleted master records found.
                </div>
            </TabsContent>
        </Tabs>
      </CardContent>
      <CardFooter className="flex justify-end">
        <AlertDialog>
            <AlertDialogTrigger asChild>
                <Button variant="destructive">
                    <Trash2 className="mr-2 h-4 w-4"/> Purge Bin
                </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This action is irreversible and will permanently delete all records in the recycling bin.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handlePurge} className={cn("bg-destructive text-destructive-foreground hover:bg-destructive/90")}>
                        Confirm Purge
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
      </CardFooter>
    </Card>
  );
}
