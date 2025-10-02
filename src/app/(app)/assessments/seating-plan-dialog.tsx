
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
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Bot, Sofa, Printer, Download, RefreshCw } from "lucide-react";
import { useState, useMemo } from "react";
import { Resource } from "@/lib/placeholder-data";

export function SeatingPlanDialog() {
  const { exams, resources } = useApp();
  const [selectedExamId, setSelectedExamId] = useState<string>('');
  const [selectedHalls, setSelectedHalls] = useState<Resource[]>([]);
  const [randomize, setRandomize] = useState(true);
  const [leaveEmpty, setLeaveEmpty] = useState(false);
  const [separateClasses, setSeparateClasses] = useState(true);

  const upcomingExams = useMemo(() => {
    return exams.filter(exam => exam.status === 'Upcoming');
  }, [exams]);

  const examHalls = useMemo(() => {
    return resources.filter(res => res.type === 'Hall');
  }, [resources]);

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
              <div className="space-y-3 rounded-md border p-4">
                {examHalls.map(hall => (
                  <div key={hall.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Checkbox 
                        id={`hall-${hall.id}`} 
                        onCheckedChange={(checked) => handleHallSelection(hall, checked)}
                      />
                      <Label htmlFor={`hall-${hall.id}`}>{hall.name}</Label>
                    </div>
                    <span className="text-sm text-muted-foreground">Capacity: {hall.capacity}</span>
                  </div>
                ))}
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
            <div className="flex-grow flex flex-col items-center justify-center rounded-lg border-2 border-dashed bg-muted/50 p-4 text-center">
                <Sofa className="h-12 w-12 text-muted-foreground" />
                <p className="mt-4 text-muted-foreground">Generated plan will be previewed here.</p>
            </div>
             <div className="grid grid-cols-3 gap-2">
                <Button variant="outline"><RefreshCw className="mr-2 h-4 w-4" /> Regenerate</Button>
                <Button variant="outline"><Printer className="mr-2 h-4 w-4" /> Print Plan</Button>
                <Button variant="outline"><Download className="mr-2 h-4 w-4" /> Export</Button>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button className="w-full md:w-auto">
            <Bot className="mr-2 h-4 w-4" />
            Generate Seating Plan
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
