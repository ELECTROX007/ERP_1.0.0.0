
"use client";

import { useMemo, useState } from "react";
import { useApp } from "@/context/app-context";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Search } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Staff } from "@/lib/placeholder-data";

export function StaffAccessTab() {
    const { staff, loading, updateStaffMember } = useApp();
    const [searchQuery, setSearchQuery] = useState("");
    const { toast } = useToast();

    const filteredStaff = useMemo(() => {
        if (!searchQuery) {
            return staff;
        }

        const lowercasedQuery = searchQuery.toLowerCase();
        return staff.filter(user => 
            user.name.toLowerCase().includes(lowercasedQuery) ||
            user.role.toLowerCase().includes(lowercasedQuery) ||
            user.department.toLowerCase().includes(lowercasedQuery)
        );

    }, [staff, searchQuery]);

    const handleAccessLevelChange = async (staffId: string, accessLevel: Staff['accessLevel']) => {
        try {
            await updateStaffMember(staffId, { accessLevel });
            toast({ title: "Success", description: "Access level updated." });
        } catch (error) {
            toast({ variant: "destructive", title: "Error", description: "Failed to update access level." });
        }
    };
    
    const handleStatusChange = async (staffId: string, status: Staff['status']) => {
        try {
            await updateStaffMember(staffId, { status });
            toast({ title: "Success", description: "Login status updated." });
        } catch (error) {
            toast({ variant: "destructive", title: "Error", description: "Failed to update status." });
        }
    };
    
    const handleAction = (staffId: string, action: 'reset' | 'resend') => {
        toast({ title: "Action Triggered", description: `The '${action}' action for staff ID ${staffId} would be handled here.`});
    };


    return (
        <Card>
            <CardHeader>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <CardTitle>Staff Access Control</CardTitle>
                        <CardDescription>Assign roles and manage login credentials for staff members.</CardDescription>
                    </div>
                    <div className="relative">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input 
                            placeholder="Filter by name, role, department..." 
                            className="pl-8"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                {loading.staff ? (
                    <div className="space-y-2">
                        {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}
                    </div>
                ) : (
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Staff Name</TableHead>
                                <TableHead>Department</TableHead>
                                <TableHead>Role</TableHead>
                                <TableHead>Access Level</TableHead>
                                <TableHead>Login Status</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredStaff.map(user => (
                                <TableRow key={user.id}>
                                    <TableCell className="font-medium">{user.name}</TableCell>
                                    <TableCell>{user.department}</TableCell>
                                    <TableCell>{user.role}</TableCell>
                                    <TableCell>
                                        <Select value={user.accessLevel} onValueChange={(value: Staff['accessLevel']) => handleAccessLevelChange(user.id, value)}>
                                            <SelectTrigger className="w-32">
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="Admin">Admin</SelectItem>
                                                <SelectItem value="Teacher">Teacher</SelectItem>
                                                <SelectItem value="Support Staff">Support Staff</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant={
                                            user.status === 'Active' ? 'default' : 
                                            user.status === 'Disabled' ? 'destructive' : 'secondary'
                                        }>{user.status}</Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent>
                                                <DropdownMenuItem onClick={() => handleAction(user.id, 'reset')}>Reset Password</DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => handleAction(user.id, 'resend')} disabled={user.status !== 'Invited'}>
                                                    Resend Invitation
                                                </DropdownMenuItem>
                                                <DropdownMenuItem
                                                    onClick={() => handleStatusChange(user.id, 'Active')}
                                                    disabled={user.status === 'Active'}
                                                >
                                                    Enable Account
                                                </DropdownMenuItem>
                                                <DropdownMenuItem
                                                    className="text-destructive focus:text-destructive"
                                                    onClick={() => handleStatusChange(user.id, 'Disabled')}
                                                    disabled={user.status === 'Disabled'}
                                                >
                                                    Disable Account
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                )}
            </CardContent>
        </Card>
    );
}
