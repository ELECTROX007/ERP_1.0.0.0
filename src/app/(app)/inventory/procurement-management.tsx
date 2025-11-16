"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, PlusCircle, ShoppingCart } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

const requisitions = [
    { id: 'REQ001', item: 'Dell Laptops (x10)', department: 'IT', date: '2024-09-20', status: 'Approved' },
    { id: 'REQ002', item: 'A4 Paper Reams (x200)', department: 'Administration', date: '2024-09-18', status: 'Pending Approval' },
    { id: 'REQ003', item: 'Microscopes (x5)', department: 'Science', date: '2024-09-15', status: 'PO Raised' },
];

const assets = [
    { id: 'ASSET001', name: 'Projector - Epson EB-X05', location: 'Room 501', purchaseDate: '2023-01-15', status: 'In Use' },
    { id: 'ASSET002', name: 'School Bus - Tata Marcopolo', location: 'Transport', purchaseDate: '2022-08-01', status: 'In Repair' },
    { id: 'ASSET003', name: 'Library Server - Dell PowerEdge', location: 'Server Room', purchaseDate: '2023-05-20', status: 'In Use' },
];

export function ProcurementManagement() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Procurement Workflow</CardTitle>
              <CardDescription>Manage purchase requisitions, approvals, and purchase orders.</CardDescription>
            </div>
            <Button><PlusCircle className="mr-2 h-4 w-4"/> New Requisition</Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Requisition ID</TableHead>
                <TableHead>Item / Description</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {requisitions.map(req => (
                <TableRow key={req.id}>
                  <TableCell className="font-mono">{req.id}</TableCell>
                  <TableCell className="font-medium">{req.item}</TableCell>
                  <TableCell>{req.department}</TableCell>
                  <TableCell>{req.date}</TableCell>
                  <TableCell>
                    <Badge variant={
                      req.status === 'Approved' ? 'default' : 
                      req.status === 'PO Raised' ? 'secondary' : 'outline'
                    } className={cn({
                        'bg-green-100 text-green-800': req.status === 'Approved',
                        'bg-yellow-100 text-yellow-800': req.status === 'Pending Approval',
                        'bg-blue-100 text-blue-800': req.status === 'PO Raised',
                    })}>
                      {req.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        {req.status === 'Approved' && (
                          <DropdownMenuItem><ShoppingCart className="mr-2 h-4 w-4" /> Create PO</DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Fixed Asset Lifecycle Management</CardTitle>
              <CardDescription>Track and manage valuable school assets from acquisition to disposal.</CardDescription>
            </div>
            <Button><PlusCircle className="mr-2 h-4 w-4"/> Add Fixed Asset</Button>
          </div>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Asset ID</TableHead>
                        <TableHead>Asset Name</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Purchase Date</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {assets.map(asset => (
                        <TableRow key={asset.id}>
                            <TableCell className="font-mono">{asset.id}</TableCell>
                            <TableCell className="font-medium">{asset.name}</TableCell>
                            <TableCell>{asset.location}</TableCell>
                            <TableCell>{asset.purchaseDate}</TableCell>
                            <TableCell>
                               <Badge variant={asset.status === 'In Use' ? 'default' : 'secondary'} className={cn({'bg-green-100 text-green-800': asset.status === 'In Use'})}>
                                    {asset.status}
                                </Badge>
                            </TableCell>
                            <TableCell className="text-right">
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild><Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button></DropdownMenuTrigger>
                                    <DropdownMenuContent>
                                        <DropdownMenuItem>View Details</DropdownMenuItem>
                                        <DropdownMenuItem>Schedule Maintenance</DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
      </Card>
    </div>
  );
}
