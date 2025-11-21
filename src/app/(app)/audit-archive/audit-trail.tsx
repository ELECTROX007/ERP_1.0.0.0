
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Download, Eye } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";

const auditLogData = [
  { timestamp: '2023-11-20 10:30 AM', user: 'accountant', action: 'DELETE', recordType: 'Invoice', recordId: 'INV-00115', description: 'Voided an invoice.' },
  { timestamp: '2023-11-20 09:15 AM', user: 'admin', action: 'UPDATE', recordType: 'Vendor', recordId: 'VND-002', description: 'Updated bank details for Modern Tech Solutions.' },
  { timestamp: '2023-11-19 04:00 PM', user: 'principal', action: 'APPROVE', recordType: 'Expense Bill', recordId: 'BILL-045', description: 'Approved stationery bill.' },
  { timestamp: '2023-11-19 02:15 PM', user: 'admin', action: 'DELETE', recordType: 'Discount', recordId: 'DISC-003', description: 'Deleted sibling discount rule.' },
];

export function AuditTrail() {
  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
                <CardTitle>Audit Trail</CardTitle>
                <CardDescription>An immutable log of all significant financial activities.</CardDescription>
            </div>
            <div className="flex items-center gap-2">
                <Select>
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Filter by User" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Users</SelectItem>
                        <SelectItem value="admin">admin</SelectItem>
                        <SelectItem value="accountant">accountant</SelectItem>
                    </SelectContent>
                </Select>
                <Input type="date" className="w-auto" />
                <Button variant="outline"><Download className="mr-2 h-4 w-4"/> Export Log</Button>
            </div>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Timestamp</TableHead>
              <TableHead>User</TableHead>
              <TableHead>Action</TableHead>
              <TableHead>Record Type</TableHead>
              <TableHead>Record ID</TableHead>
              <TableHead>Description</TableHead>
              <TableHead className="text-right">Details</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {auditLogData.map((log, index) => (
              <TableRow key={index}>
                <TableCell>{log.timestamp}</TableCell>
                <TableCell>{log.user}</TableCell>
                <TableCell>{log.action}</TableCell>
                <TableCell>{log.recordType}</TableCell>
                <TableCell className="font-mono">{log.recordId}</TableCell>
                <TableCell>{log.description}</TableCell>
                <TableCell className="text-right">
                    <Button variant="ghost" size="icon">
                        <Eye className="h-4 w-4"/>
                    </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
