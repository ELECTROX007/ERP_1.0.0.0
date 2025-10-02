
"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useApp } from "@/context/app-context";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Bot, Sofa, Printer, Download, RefreshCw, Loader2, Search } from "lucide-react";
import { useState, useMemo } from "react";
import { Resource } from "@/lib/placeholder-data";
import { generateSeatingPlan, SeatingPlan } from "@/ai/flows/generate-seating-plan";
import { useToast } from "@/hooks/use-toast";
import { Checkbox } from "@/components/ui/checkbox";
import { generateSeatingPlanDocument } from "@/lib/seating-plan-doc-generator";
import * as XLSX from "xlsx";
import { Input } from "@/components/ui/input";


export function SeatingPlanDialog() {
  const { exams, resources, students } = useApp();
  const { toast } = useToast();
  const [selectedExamId, setSelectedExamId] = useState<string>('');
  const [selectedHalls, setSelectedHalls] = useState<Resource[]>([]);
  const [randomize, setRandomize] = useState(true);
  const [leaveEmpty, setLeaveEmpty] = useState(false);
  const [separateClasses, setSeparateClasses] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [seatingPlan, setSeatingPlan] = useState<SeatingPlan | null>(null);
  const [hallSearch, setHallSearch] = useState('');

  const upcomingExams = useMemo(() => {
    return exams.filter(exam => exam.status === 'Upcoming');
  }, [exams]);

  const examHalls = useMemo(() => {
    // Include halls, labs, and rooms suitable for exams, excluding things like sports facilities.
    const suitableTypes = ['hall', 'lab', 'room'];
    const filteredResources = resources.filter(res => 
        suitableTypes.some(type => res.type.toLowerCase().includes(type))
    );
    if (!hallSearch) return filteredResources;
    return filteredResources.filter(hall => 
      hall.name.toLowerCase().includes(hallSearch.toLowerCase())
    );
  }, [resources, hallSearch]);

  const totalSelectedCapacity = useMemo(() => {
    return selectedHalls.reduce((total, hall) => total + hall.capacity, 0);
  }, [selectedHalls]);

  const handleHallSelection = (hall: Resource, checked: boolean | 'indeterminate') => {
    setSelectedHalls(prev => {
      if (checked) {
        return [...prev, hall];
      } else {
        return prev.filter(h => h.id !== hall.id);
      }
    });
  };

  const handleGeneratePlan = async () => {
    if (!selectedExamId) {
        toast({ variant: "destructive", title: "Error", description: "Please select an examination." });
        return;
    }
     if (selectedHalls.length === 0) {
        toast({ variant: "destructive", title: "Error", description: "Please select at least one examination hall." });
        return;
    }

    setIsLoading(true);
    setSeatingPlan(null);

    try {
        const selectedExam = upcomingExams.find(e => e.id === selectedExamId);
        if (!selectedExam) throw new Error("Selected exam not found.");

        const relevantStudents = students
            .filter(s => s.grade === parseInt(selectedExam.grade) && s.status === 'Active')
            .map(s => ({ id: s.id, name: `${s.firstName} ${s.lastName}`, class: `${s.grade}${s.section}` }));
        
        if (relevantStudents.length === 0) {
            toast({ variant: "destructive", title: "No Students", description: `No active students found for Grade ${selectedExam.grade}.` });
            setIsLoading(false);
            return;
        }

        const plan = await generateSeatingPlan({
            examName: selectedExam.name,
            students: relevantStudents,
            halls: selectedHalls.map(h => ({ id: h.id, name: h.name, capacity: h.capacity })),
            rules: {
                randomize,
                leaveEmpty,
                separateClasses,
            },
        });
        setSeatingPlan(plan);
        toast({ title: "Success", description: "Seating plan generated successfully." });
    } catch (error) {
        console.error("Failed to generate seating plan:", error);
        toast({ variant: "destructive", title: "Generation Failed", description: "Could not generate seating plan." });
    } finally {
        setIsLoading(false);
    }
  };
  
  const handlePrintPlan = () => {
    if (!seatingPlan) {
      toast({ variant: "destructive", title: "No Plan", description: "Please generate a seating plan first." });
      return;
    }
    const selectedExam = upcomingExams.find(e => e.id === selectedExamId);
    if (!selectedExam) return;
    
    generateSeatingPlanDocument(seatingPlan, selectedExam.name);
  };
  
  const handleExport = () => {
    if (!seatingPlan) {
        toast({ variant: "destructive", title: "No Plan", description: "Please generate a seating plan first." });
        return;
    }

    const exportData = seatingPlan.halls.flatMap(hall => 
        hall.seats.map(seat => ({
            "Hall Name": hall.hallName,
            "Seat Number": seat.seatNumber,
            "Student ID": seat.studentId,
            "Student Name": seat.studentName,
        }))
    );

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Seating Plan");
    XLSX.writeFile(workbook, "seating_plan.xlsx");
  };


  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="w-full">Launch Seating Plan Generator</Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Bot className="h-6 w-6" />
            AI Seating Plan Generator
          </DialogTitle>
          <DialogDescription>
            Configure and generate optimized seating arrangements for your examinations.
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-4">
          <div className="space-y-6">
            {/* Step 1 */}
            <div className="space-y-2">
              <h3 className="font-semibold">Step 1: Select Examination</h3>
              <Select value={selectedExamId} onValueChange={setSelectedExamId}>
                <SelectTrigger>
                  <SelectValue placeholder="Select an exam..." />
                </SelectTrigger>
                <SelectContent>
                  {upcomingExams.map(exam => (
                    <SelectItem key={exam.id} value={exam.id}>
                      {exam.name} (Class {exam.grade} {exam.section})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            {/* Step 2 */}
            <div className="space-y-2">
              <h3 className="font-semibold">Step 2: Select Examination Halls</h3>
               <div className="relative mb-2">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                    placeholder="Search halls..."
                    value={hallSearch}
                    onChange={(e) => setHallSearch(e.target.value)}
                    className="pl-8"
                />
              </div>
              <div className="space-y-3 rounded-md border p-4 h-48 overflow-y-auto">
                {examHalls.map(hall => (
                  <div key={hall.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Checkbox 
                        id={`hall-${hall.id}`} 
                        onCheckedChange={(checked) => handleHallSelection(hall, checked)}
                        checked={selectedHalls.some(h => h.id === hall.id)}
                      />
                      <Label htmlFor={`hall-${hall.id}`}>{hall.name}</Label>
                    </div>
                    <span className="text-sm text-muted-foreground">Capacity: {hall.capacity}</span>
                  </div>
                ))}
                 {examHalls.length === 0 && (
                  <p className="text-center text-sm text-muted-foreground">No halls found matching your search.</p>
                )}
              </div>
              <p className="text-sm font-medium">Total Selected Capacity: {totalSelectedCapacity}</p>
            </div>
            
            {/* Step 3 */}
            <div className="space-y-4">
              <h3 className="font-semibold">Step 3: Configure AI Arrangement Rules</h3>
              <div className="space-y-3 rounded-md border p-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="randomize">Randomize student seating</Label>
                  <Switch id="randomize" checked={randomize} onCheckedChange={setRandomize} />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="leave-empty">Leave one seat empty between students</Label>
                  <Switch id="leave-empty" checked={leaveEmpty} onCheckedChange={setLeaveEmpty} />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="separate-classes">Separate students from the same class</Label>
                  <Switch id="separate-classes" checked={separateClasses} onCheckedChange={setSeparateClasses}/>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col space-y-4">
            <h3 className="font-semibold">Step 4: Preview & Export</h3>
            <div className="flex-grow flex flex-col rounded-lg border-2 border-dashed bg-muted/50 p-4">
                {isLoading ? (
                    <div className="flex flex-col items-center justify-center h-full">
                        <Loader2 className="h-12 w-12 text-primary animate-spin" />
                        <p className="mt-4 text-muted-foreground">Generating optimized seating plan...</p>
                    </div>
                ) : seatingPlan ? (
                     <div className="space-y-4 overflow-y-auto">
                        {seatingPlan.halls.map((hall, index) => (
                            <div key={index}>
                                <h4 className="font-bold border-b pb-1 mb-2">{hall.hallName} (Capacity: {hall.capacity})</h4>
                                <ul className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-1 text-sm">
                                    {hall.seats.map((seat, seatIndex) => (
                                        <li key={seatIndex} className="truncate">
                                            <span className="font-mono text-muted-foreground mr-2">{seat.seatNumber}:</span>
                                            {seat.studentName}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center h-full">
                        <Sofa className="h-12 w-12 text-muted-foreground" />
                        <p className="mt-4 text-muted-foreground text-center">Generated plan will be previewed here.</p>
                    </div>
                )}
            </div>
             <div className="grid grid-cols-3 gap-2">
                <Button variant="outline" onClick={handleGeneratePlan} disabled={isLoading}><RefreshCw className="mr-2 h-4 w-4" /> Regenerate</Button>
                <Button variant="outline" onClick={handlePrintPlan}><Printer className="mr-2 h-4 w-4" /> Print Plan</Button>
                <Button variant="outline" onClick={handleExport}><Download className="mr-2 h-4 w-4" /> Export</Button>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button className="w-full md:w-auto" onClick={handleGeneratePlan} disabled={isLoading}>
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Bot className="mr-2 h-4 w-4" />}
            {isLoading ? "Generating..." : "Generate Seating Plan"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
