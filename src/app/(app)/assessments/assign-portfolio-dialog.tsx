
"use client";

import { useMemo, useState } from "react";
import { useApp } from "@/context/app-context";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { PortfolioTemplate, Student } from "@/lib/placeholder-data";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

type AssignPortfolioDialogProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  template: PortfolioTemplate;
};

export function AssignPortfolioDialog({ isOpen, onOpenChange, template }: AssignPortfolioDialogProps) {
  const { students, assignPortfolioToStudents } = useApp();
  const { toast } = useToast();
  const [selectedGrade, setSelectedGrade] = useState<string>(String(template.grade));
  const [selectedStudentIds, setSelectedStudentIds] = useState<string[]>([]);
  const [isAssigning, setIsAssigning] = useState(false);

  const studentsInGrade = useMemo(() => {
    return students.filter(s => String(s.grade) === selectedGrade && s.status === 'Active');
  }, [students, selectedGrade]);

  const handleSelectAll = (checked: boolean | "indeterminate") => {
    if (checked) {
      setSelectedStudentIds(studentsInGrade.map(s => s.id));
    } else {
      setSelectedStudentIds([]);
    }
  };

  const handleStudentSelect = (studentId: string, checked: boolean | "indeterminate") => {
    setSelectedStudentIds(prev => {
      if (checked) {
        return [...prev, studentId];
      } else {
        return prev.filter(id => id !== studentId);
      }
    });
  };

  const handleAssign = async () => {
    if (selectedStudentIds.length === 0) {
      toast({ variant: 'destructive', title: "No students selected", description: "Please select at least one student." });
      return;
    }
    setIsAssigning(true);
    try {
        await assignPortfolioToStudents(template, selectedStudentIds);
        toast({ title: "Success", description: `Portfolio assigned to ${selectedStudentIds.length} student(s).` });
        onOpenChange(false);
        setSelectedStudentIds([]);
    } catch(error) {
        toast({ variant: 'destructive', title: "Error", description: "Failed to assign portfolio." });
    } finally {
        setIsAssigning(false);
    }
  };

  const allSelected = studentsInGrade.length > 0 && selectedStudentIds.length === studentsInGrade.length;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Assign Portfolio: {template.title}</DialogTitle>
          <DialogDescription>
            Select students to assign this portfolio template to.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 space-y-4">
            <Select value={selectedGrade} onValueChange={setSelectedGrade}>
                <SelectTrigger>
                    <SelectValue placeholder="Select a grade" />
                </SelectTrigger>
                <SelectContent>
                    {Array.from({length: 12}, (_, i) => String(i+1)).map(grade => (
                        <SelectItem key={grade} value={grade}>Grade {grade}</SelectItem>
                    ))}
                </SelectContent>
            </Select>

            <div className="border rounded-md max-h-60 overflow-y-auto p-4 space-y-2">
                <div className="flex items-center space-x-2">
                    <Checkbox id="select-all" checked={allSelected} onCheckedChange={handleSelectAll} />
                    <Label htmlFor="select-all" className="font-semibold">Select All</Label>
                </div>
                <hr />
                {studentsInGrade.map(student => (
                    <div key={student.id} className="flex items-center space-x-2">
                        <Checkbox 
                            id={`student-${student.id}`} 
                            checked={selectedStudentIds.includes(student.id)}
                            onCheckedChange={(checked) => handleStudentSelect(student.id, checked)}
                        />
                        <Label htmlFor={`student-${student.id}`}>{student.firstName} {student.lastName}</Label>
                    </div>
                ))}
            </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="secondary">Cancel</Button>
          </DialogClose>
          <Button onClick={handleAssign} disabled={isAssigning}>
            {isAssigning && <Loader2 className="mr-2 h-4 w-4 animate-spin"/>}
            Assign Portfolio
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
