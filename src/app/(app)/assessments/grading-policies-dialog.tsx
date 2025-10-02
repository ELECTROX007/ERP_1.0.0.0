
"use client";

import { useApp } from "@/context/app-context";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Edit } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Slider } from "@/components/ui/slider";
import { useState } from "react";
import { CoScholasticParameter, GradingScale, GradingScaleItem } from "@/lib/placeholder-data";
import { CoScholasticParameterDialog } from "./co-scholastic-parameter-dialog";
import { useToast } from "@/hooks/use-toast";
import { GradeScaleItemDialog } from "./grade-scale-item-dialog";
import { GradeScaleDialog } from "./grade-scale-dialog";


function CoScholasticTabContent() {
    const { coScholasticParameters, loading, addCoScholasticParameter, updateCoScholasticParameter, deleteCoScholasticParameter } = useApp();
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [selectedParameter, setSelectedParameter] = useState<CoScholasticParameter | undefined>(undefined);
    const { toast } = useToast();

    const handleSave = async (data: any) => {
        try {
            if (selectedParameter) {
                await updateCoScholasticParameter(selectedParameter.id, data);
                toast({ title: "Success", description: "Parameter has been updated." });
            } else {
                await addCoScholasticParameter(data);
                toast({ title: "Success", description: "Parameter has been added." });
            }
        } catch (error) {
            toast({ variant: "destructive", title: "Error", description: "Failed to save parameter." });
        }
    };
    
    const handleEdit = (parameter: CoScholasticParameter) => {
        setSelectedParameter(parameter);
        setIsDialogOpen(true);
    };

    const handleAddNew = () => {
        setSelectedParameter(undefined);
        setIsDialogOpen(true);
    }

    return (
        <>
            <Card>
                <CardHeader>
                    <CardTitle>Co-Scholastic Parameters</CardTitle>
                    <CardDescription>
                    Manage grading for non-academic areas like discipline, art, and music.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {loading.grading ? <Skeleton className="h-48 w-full" /> : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Parameter</TableHead>
                                    <TableHead>Grading System</TableHead>
                                    <TableHead className="text-right">Action</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {coScholasticParameters.map((item) => (
                                    <TableRow key={item.id}>
                                        <TableCell className="font-medium">{item.parameter}</TableCell>
                                        <TableCell>{item.gradingSystem}</TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="ghost" size="icon" onClick={() => handleEdit(item)}>
                                                <Edit className="h-4 w-4" />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
                <CardFooter>
                    <Button onClick={handleAddNew}>Add Parameter</Button>
                </CardFooter>
            </Card>
            <CoScholasticParameterDialog
                isOpen={isDialogOpen}
                onOpenChange={setIsDialogOpen}
                onSave={handleSave}
                parameter={selectedParameter}
            />
        </>
    );
}

function GradingScalesTabContent() {
    const { gradingScales, loading, updateGradingScale } = useApp();
    const { toast } = useToast();
    const [isItemDialogOpen, setIsItemDialogOpen] = useState(false);
    const [isScaleDialogOpen, setIsScaleDialogOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState<{item: GradingScaleItem, scaleId: string} | null>(null);

    const handleEditItem = (item: GradingScaleItem, scaleId: string) => {
        setSelectedItem({ item, scaleId });
        setIsItemDialogOpen(true);
    };

    const handleSaveItem = async (scaleId: string, updatedItem: GradingScaleItem) => {
        try {
            const scaleToUpdate = gradingScales.find(s => s.id === scaleId);
            if (scaleToUpdate) {
                const newScale = scaleToUpdate.scale.map(item => item.grade === updatedItem.grade ? updatedItem : item);
                await updateGradingScale(scaleId, { ...scaleToUpdate, scale: newScale });
                toast({ title: "Success", description: "Grading scale item updated." });
            }
        } catch (error) {
            toast({ variant: "destructive", title: "Error", description: "Failed to update item." });
        }
    };

    return (
        <>
            {loading.grading ? <Skeleton className="h-64 w-full" /> : (
                <Card>
                    <CardHeader className="flex flex-row justify-between items-center">
                        <CardTitle>{gradingScales[0]?.name || 'Grading Scale'}</CardTitle>
                        <Button variant="outline" onClick={() => setIsScaleDialogOpen(true)}>Create New Scale</Button>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Grade</TableHead>
                                    <TableHead>Marks Range</TableHead>
                                    <TableHead>Grade Points</TableHead>
                                    <TableHead className="text-right">Action</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {gradingScales[0]?.scale.map((item) => (
                                    <TableRow key={item.grade}>
                                        <TableCell className="font-medium">{item.grade}</TableCell>
                                        <TableCell>{item.marksRange}</TableCell>
                                        <TableCell>{item.gradePoints.toFixed(1)}</TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="ghost" size="icon" onClick={() => handleEditItem(item, gradingScales[0].id)}>
                                                <Edit className="h-4 w-4" />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            )}
            {selectedItem && (
                 <GradeScaleItemDialog
                    isOpen={isItemDialogOpen}
                    onOpenChange={setIsItemDialogOpen}
                    item={selectedItem.item}
                    onSave={(data) => handleSaveItem(selectedItem.scaleId, data)}
                />
            )}
            <GradeScaleDialog isOpen={isScaleDialogOpen} onOpenChange={setIsScaleDialogOpen} />
        </>
    )
}

export function GradingPoliciesDialog() {
  const { weightageConfig, loading } = useApp();
  const [formative, setFormative] = useState(weightageConfig?.formative || 30);
  const [summative, setSummative] = useState(weightageConfig?.summative || 70);

  const handleWeightageChange = (value: number[]) => {
    setFormative(value[0]);
    setSummative(100 - value[0]);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="w-full">Configure Grading Policies</Button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>Grading &amp; Weightage Policies</DialogTitle>
          <DialogDescription>
            Configure how student performance is evaluated and weighted in reports.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 max-h-[60vh] overflow-y-auto">
          <Tabs defaultValue="scales">
            <TabsList className="grid w-full grid-cols-3 sticky top-0 bg-background z-10">
              <TabsTrigger value="scales">Grading Scales</TabsTrigger>
              <TabsTrigger value="weightage">Weightage Configuration</TabsTrigger>
              <TabsTrigger value="co-scholastic">Co-Scholastic</TabsTrigger>
            </TabsList>
            <TabsContent value="scales" className="mt-4">
                <GradingScalesTabContent />
            </TabsContent>
            <TabsContent value="weightage" className="mt-4">
               {loading.grading ? <Skeleton className="h-64 w-full" /> : (
                <Card>
                    <CardHeader>
                        <CardTitle>Assessment Weightage</CardTitle>
                        <CardDescription>
                            Define the contribution of Formative and Summative assessments to the final grade.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-8 pt-6">
                        <div className="space-y-4">
                            <div className="flex justify-between font-medium">
                                <span>Formative Assessments</span>
                                <span>{formative}%</span>
                            </div>
                            <div className="flex justify-between font-medium">
                                <span>Summative Assessments</span>
                                <span>{summative}%</span>
                            </div>
                        </div>
                        <Slider
                            defaultValue={[formative]}
                            max={100}
                            step={5}
                            onValueChange={handleWeightageChange}
                        />
                         <div className="flex justify-end">
                            <Button>Save Weightage</Button>
                        </div>
                    </CardContent>
                </Card>
               )}
            </TabsContent>
             <TabsContent value="co-scholastic" className="mt-4">
                <CoScholasticTabContent />
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
}
