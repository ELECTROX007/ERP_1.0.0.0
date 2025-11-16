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
import { MoreHorizontal, PlusCircle, Search, Info } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

const kpiData = [
  { title: "Total Items", value: "5,280", description: "Across all categories", icon: <Info /> },
  { title: "Items in Stock", value: "4,890", description: "92% of total items", icon: <Info /> },
  { title: "Low Stock Items", value: "125", description: "Items need reordering", icon: <Info />, isWarning: true },
  { title: "Out of Stock", value: "85", description: "Immediate action required", icon: <Info />, isDestructive: true },
];

const inventoryItems = [
    { id: 'ITM001', name: 'Textbooks - Class 10 Maths', category: 'Books', quantity: 150, reorderLevel: 50, status: 'In Stock' },
    { id: 'ITM002', name: 'Lab Coats - Medium', category: 'Uniforms', quantity: 45, reorderLevel: 20, status: 'In Stock' },
    { id: 'ITM003', name: 'Dell Laptops - Inspiron 15', category: 'Electronics', quantity: 5, reorderLevel: 10, status: 'Low Stock' },
    { id: 'ITM004', name: 'Whiteboard Markers - Black', category: 'Stationery', quantity: 300, reorderLevel: 100, status: 'In Stock' },
    { id: 'ITM005', name: 'First Aid Box - Large', category: 'Medical', quantity: 10, reorderLevel: 5, status: 'In Stock' },
    { id: 'ITM006', name: 'Basketballs', category: 'Sports', quantity: 0, reorderLevel: 15, status: 'Out of Stock' },
];

const suppliers = [
    { id: 'SUP001', name: 'Global Stationery Supplies', category: 'Stationery', rating: '4.5/5', status: 'Active' },
    { id: 'SUP002', name: 'Modern Tech Solutions', category: 'Electronics', rating: '4.8/5', status: 'Active' },
    { id: 'SUP003', name: 'Scholastic Books Inc.', category: 'Books', rating: '4.2/5', status: 'Active' },
];

const StatusBadge = ({ status }: { status: string }) => {
    const isLow = status === 'Low Stock';
    const isOut = status === 'Out of Stock';
    return (
        <Badge variant={isOut ? "destructive" : "default"} className={cn({
            'bg-yellow-100 text-yellow-800': isLow,
            'bg-primary/10 text-primary': !isLow && !isOut
        })}>
            {status}
        </Badge>
    );
};

export function InventoryControl() {
  return (
    <div className="space-y-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {kpiData.map(item => (
                <Card key={item.title}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">{item.title}</CardTitle>
                        {item.icon}
                    </CardHeader>
                    <CardContent>
                        <div className={cn("text-2xl font-bold", item.isWarning && "text-yellow-600", item.isDestructive && "text-destructive")}>
                            {item.value}
                        </div>
                        <p className="text-xs text-muted-foreground">{item.description}</p>
                    </CardContent>
                </Card>
            ))}
        </div>
        <Card>
            <CardHeader>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <CardTitle>Inventory Stock Management</CardTitle>
                        <CardDescription>Track real-time stock levels, batches, and manage multi-location inventory.</CardDescription>
                    </div>
                    <Button><PlusCircle className="mr-2 h-4 w-4" /> Add New Item</Button>
                </div>
                 <div className="flex flex-wrap items-center gap-4 pt-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search by item name..." className="pl-10" />
                    </div>
                    <Select>
                        <SelectTrigger className="w-full sm:w-[180px]">
                            <SelectValue placeholder="Filter by Category" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Categories</SelectItem>
                            <SelectItem value="books">Books</SelectItem>
                            <SelectItem value="uniforms">Uniforms</SelectItem>
                            <SelectItem value="electronics">Electronics</SelectItem>
                        </SelectContent>
                    </Select>
                     <Select>
                        <SelectTrigger className="w-full sm:w-[180px]">
                            <SelectValue placeholder="Filter by Status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Statuses</SelectItem>
                            <SelectItem value="in-stock">In Stock</SelectItem>
                            <SelectItem value="low-stock">Low Stock</SelectItem>
                            <SelectItem value="out-of-stock">Out of Stock</SelectItem>
                        </SelectContent>
                    </Select>
                    <Button>Apply Filters</Button>
                </div>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Item ID</TableHead>
                            <TableHead>Item Name</TableHead>
                            <TableHead>Category</TableHead>
                            <TableHead>Quantity</TableHead>
                            <TableHead>Reorder Level</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {inventoryItems.map(item => (
                            <TableRow key={item.id}>
                                <TableCell className="font-mono">{item.id}</TableCell>
                                <TableCell className="font-medium">{item.name}</TableCell>
                                <TableCell>{item.category}</TableCell>
                                <TableCell>{item.quantity}</TableCell>
                                <TableCell>{item.reorderLevel}</TableCell>
                                <TableCell><StatusBadge status={item.status} /></TableCell>
                                <TableCell className="text-right">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild><Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button></DropdownMenuTrigger>
                                        <DropdownMenuContent>
                                            <DropdownMenuItem>Edit</DropdownMenuItem>
                                            <DropdownMenuItem>View History</DropdownMenuItem>
                                            <DropdownMenuItem>Issue Stock</DropdownMenuItem>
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
                        <CardTitle>Supplier Management</CardTitle>
                        <CardDescription>Manage vendors, track performance, and oversee contracts.</CardDescription>
                    </div>
                    <Button><PlusCircle className="mr-2 h-4 w-4" /> Add Supplier</Button>
                </div>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Supplier Name</TableHead>
                            <TableHead>Category</TableHead>
                            <TableHead>Rating</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {suppliers.map(supplier => (
                            <TableRow key={supplier.id}>
                                <TableCell className="font-medium">{supplier.name}</TableCell>
                                <TableCell>{supplier.category}</TableCell>
                                <TableCell>{supplier.rating}</TableCell>
                                <TableCell><Badge>{supplier.status}</Badge></TableCell>
                                <TableCell className="text-right">
                                     <DropdownMenu>
                                        <DropdownMenuTrigger asChild><Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button></DropdownMenuTrigger>
                                        <DropdownMenuContent>
                                            <DropdownMenuItem>View Details</DropdownMenuItem>
                                            <DropdownMenuItem>Edit</DropdownMenuItem>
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
  )
}
