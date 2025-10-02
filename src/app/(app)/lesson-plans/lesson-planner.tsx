
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { MoreHorizontal, PlusCircle, Trash2 } from "lucide-react";
import { useApp } from "@/context/app-context";
import { useState } from "react";
import { UnitPlan } from "@/lib/placeholder-data";
import { useToast } from "@/hooks/use-toast";
import { UnitPlanDialog } from "../curriculum/unit-plan-dialog";
import { cn } from "@/lib/utils";

export function LessonPlanner() {
    const { unitPlans, deleteUnitPlan, loading } = useApp();
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState<UnitPlan | undefined>(undefined);
    const { toast } = useToast();

    const handleEditPlan = (plan: UnitPlan) => {
        setSelectedPlan(plan);
        setIsDialogOpen(true);
    };

    const handleCreatePlan = () => {
        setSelectedPlan(undefined);
        setIsDialogOpen(true);
    };
    
    const handleDeletePlan = async (id: string) => {
        try {
            await deleteUnitPlan(id);
            toast({ title: "Success", description: "Unit plan has been deleted." });
        } catch (error) {
            toast({ variant: "destructive", title: "Error", description: "Failed to delete unit plan." });
        }
    };

    return (
        <>
        <Card>
            <CardHeader className="flex flex-row justify-between items-center">
                <div>
                    <CardTitle>Unit &amp; Lesson Planner</CardTitle>
                    <CardDescription>Create, manage, and track unit plans and their lessons.</CardDescription>
                </div>
                <Button onClick={handleCreatePlan}><PlusCircle className="mr-2" /> Create New Unit Plan</Button>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-2/5">Unit / Plan</TableHead>
                            <TableHead>Subject</TableHead>
                            <TableHead>Grade</TableHead>
                            <TableHead>Progress</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {loading.unitPlans ? (
                            <TableRow><TableCell colSpan={6} className="h-24 text-center">Loading...</TableCell></TableRow>
                        ) : unitPlans.map((plan) => (
                             <TableRow key={plan.id}>
                                <TableCell className="font-medium">{plan.unit}</TableCell>
                                <TableCell>{plan.subject}</TableCell>
                                <TableCell>{plan.class}</TableCell>
                                <TableCell><Progress value={plan.progress} className="w-3/4" /></TableCell>
                                <TableCell>
                                    <Badge variant={
                                        plan.status === 'Approved' ? 'default' :
                                        plan.status === 'Rejected' ? 'destructive' :
                                        'secondary'
                                    } className={cn({
                                        'bg-green-100 text-green-800': plan.status === 'Approved',
                                        'bg-yellow-100 text-yellow-800': plan.status === 'In Review',
                                    })}>
                                        {plan.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <AlertDialog>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon"><MoreHorizontal /></Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent>
                                                <DropdownMenuItem onClick={() => handleEditPlan(plan)}>View / Edit Plan</DropdownMenuItem>
                                                <AlertDialogTrigger asChild>
                                                    <DropdownMenuItem className="text-destructive focus:bg-destructive/10 focus:text-destructive">
                                                        <Trash2 className="mr-2 h-4 w-4" /> Delete
                                                    </DropdownMenuItem>
                                                </AlertDialogTrigger>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                        <AlertDialogContent>
                                            <AlertDialogHeader>
                                                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                                <AlertDialogDescription>This will permanently delete the unit plan "{plan.unit}".</AlertDialogDescription>
                                            </AlertDialogHeader>
                                            <AlertDialogFooter>
                                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                <AlertDialogAction onClick={() => handleDeletePlan(plan.id)} className={cn("bg-destructive text-destructive-foreground hover:bg-destructive/90")}>
                                                    Delete
                                                </AlertDialogAction>
                                            </AlertDialogFooter>
                                        </AlertDialogContent>
                                    </AlertDialog>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
        <UnitPlanDialog
            isOpen={isDialogOpen}
            onOpenChange={setIsDialogOpen}
            plan={selectedPlan}
            defaultClass={11}
            defaultSubject={""}
        />
        </>
    );
}
