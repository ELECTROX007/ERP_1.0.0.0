
"use client";

import { useRef, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { StudentPortfolio, Student, PortfolioSection, PortfolioSubmission } from "@/lib/placeholder-data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Upload, Download, Trash2 } from "lucide-react";
import Link from "next/link";
import { useApp } from "@/context/app-context";
import { useToast } from "@/hooks/use-toast";
import { FileIcon } from "@/components/file-icon";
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


type ViewPortfolioDialogProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  portfolio: StudentPortfolio;
  student: Student;
};

const getInitials = (name: string = '') => {
    const names = name.split(' ');
    if (names.length > 1) {
        return `${names[0][0]}${names[names.length - 1][0]}`;
    }
    return name.substring(0, 2);
};


export function ViewPortfolioDialog({ isOpen, onOpenChange, portfolio, student }: ViewPortfolioDialogProps) {
  const { addSubmissionToPortfolio, deleteSubmissionFromPortfolio } = useApp();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const currentSectionId = useRef<string | null>(null);

  if (!isOpen) return null;

  const triggerFileUpload = (sectionId: string) => {
    currentSectionId.current = sectionId;
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && currentSectionId.current) {
        const sectionId = currentSectionId.current;
        const reader = new FileReader();
        reader.onload = async (e) => {
            try {
                if (file.size > 1 * 1024 * 1024) { // 1MB limit for Firestore
                     toast({
                        variant: "destructive",
                        title: "File too large",
                        description: "Please upload files smaller than 1MB for direct database storage.",
                    });
                    return;
                }
                const dataUrl = e.target?.result as string;
                const newSubmission = {
                    name: file.name,
                    dataUrl: dataUrl,
                    fileType: file.name.split('.').pop() || 'file',
                    submittedOn: new Date().toISOString(),
                };
                await addSubmissionToPortfolio(portfolio.id, sectionId, newSubmission);
                toast({
                    title: "File Uploaded",
                    description: `"${file.name}" has been added to the portfolio.`,
                });
            } catch (error) {
                 toast({
                    variant: "destructive",
                    title: "Upload Failed",
                    description: "There was an error saving the file. It may be too large.",
                });
            }
        };
        reader.readAsDataURL(file);
    }
    // Reset file input for next upload
    if(event.target) {
        event.target.value = '';
    }
  };

  const handleDelete = async (sectionId: string, submission: PortfolioSubmission) => {
    try {
        await deleteSubmissionFromPortfolio(portfolio.id, sectionId, submission);
        toast({
            title: "File Deleted",
            description: `"${submission.name}" has been removed from the portfolio.`,
        });
    } catch (error) {
        toast({
            variant: "destructive",
            title: "Deletion Failed",
            description: "There was an error deleting the file.",
        });
    }
  }


  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <div className="flex items-center gap-4">
            <Avatar className="h-12 w-12">
              <AvatarImage src={student.avatar} />
              <AvatarFallback>{getInitials(`${student.firstName} ${student.lastName}`)}</AvatarFallback>
            </Avatar>
            <div>
              <DialogTitle className="text-xl">{portfolio.title}</DialogTitle>
              <DialogDescription>
                Viewing portfolio for {student.firstName} {student.lastName}. Due on {portfolio.dueDate}.
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>
        <div className="py-4 max-h-[60vh] overflow-y-auto">
            <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                onChange={handleFileChange}
                accept="image/*,video/*,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation"
            />
            <Accordion type="multiple" defaultValue={portfolio.sections.map(s => s.id)} className="w-full">
                {portfolio.sections.map(section => (
                    <AccordionItem key={section.id} value={section.id}>
                        <AccordionTrigger>{section.name}</AccordionTrigger>
                        <AccordionContent>
                           {section.submissions && section.submissions.length > 0 ? (
                               <div className="space-y-2">
                                   {section.submissions.map((submission, index) => (
                                        <div key={index} className="flex items-center justify-between p-2 rounded-md border bg-muted/50">
                                            <div className="flex items-center gap-3">
                                                <FileIcon fileType={submission.fileType} />
                                                <span className="font-medium truncate max-w-xs">{submission.name}</span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <Button variant="ghost" size="icon" asChild>
                                                    <a href={submission.dataUrl} download={submission.name}>
                                                        <Download className="h-4 w-4" />
                                                    </a>
                                                </Button>
                                                <AlertDialog>
                                                    <AlertDialogTrigger asChild>
                                                        <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                                                            <Trash2 className="h-4 w-4" />
                                                        </Button>
                                                    </AlertDialogTrigger>
                                                    <AlertDialogContent>
                                                        <AlertDialogHeader>
                                                            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                                            <AlertDialogDescription>
                                                                This action cannot be undone. This will permanently delete the file "{submission.name}".
                                                            </AlertDialogDescription>
                                                        </AlertDialogHeader>
                                                        <AlertDialogFooter>
                                                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                            <AlertDialogAction onClick={() => handleDelete(section.id, submission)} className={cn("bg-destructive text-destructive-foreground hover:bg-destructive/90")}>
                                                                Delete
                                                            </AlertDialogAction>
                                                        </AlertDialogFooter>
                                                    </AlertDialogContent>
                                                </AlertDialog>
                                            </div>
                                        </div>
                                   ))}
                                    <Button variant="outline" className="w-full mt-2" onClick={() => triggerFileUpload(section.id)}>
                                        <Upload className="mr-2 h-4 w-4" />
                                        Upload Another File
                                    </Button>
                               </div>
                           ) : (
                               <div className="text-center p-4">
                                   <p className="text-sm text-muted-foreground mb-4">No submissions for this section yet.</p>
                                   <Button variant="outline" onClick={() => triggerFileUpload(section.id)}>
                                       <Upload className="mr-2 h-4 w-4" />
                                       Upload File
                                   </Button>
                               </div>
                           )}
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </div>
        <DialogFooter>
          <Button onClick={() => onOpenChange(false)}>Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
