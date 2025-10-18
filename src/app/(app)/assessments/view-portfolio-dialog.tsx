
"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { StudentPortfolio, Student, PortfolioSubmission } from "@/lib/placeholder-data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Link as LinkIcon, Trash2 } from "lucide-react";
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
import { AddLinkDialog } from "./add-link-dialog";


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
  const [isLinkDialogOpen, setIsLinkDialogOpen] = useState(false);
  const [currentSectionId, setCurrentSectionId] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleOpenLinkDialog = (sectionId: string) => {
    setCurrentSectionId(sectionId);
    setIsLinkDialogOpen(true);
  };
  
  const handleAddLink = async (name: string, url: string) => {
    if (currentSectionId) {
        const newSubmission: PortfolioSubmission = {
            name,
            url,
            submittedOn: new Date().toISOString(),
            fileType: 'link' // We can use 'link' as a generic type
        };
        await addSubmissionToPortfolio(portfolio.id, currentSectionId, newSubmission);
        toast({ title: "Link Added", description: `"${name}" has been added to the portfolio.`});
    }
  };

  const handleDelete = async (sectionId: string, submission: PortfolioSubmission) => {
    try {
        await deleteSubmissionFromPortfolio(portfolio.id, sectionId, submission);
        toast({
            title: "Submission Deleted",
            description: `"${submission.name}" has been removed from the portfolio.`,
        });
    } catch (error) {
        toast({
            variant: "destructive",
            title: "Deletion Failed",
            description: "There was an error deleting the submission.",
        });
    }
  }


  return (
    <>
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
            <Accordion type="multiple" defaultValue={portfolio.sections.map(s => s.id)} className="w-full">
                {portfolio.sections.map(section => (
                    <AccordionItem key={section.id} value={section.id}>
                        <AccordionTrigger>{section.name}</AccordionTrigger>
                        <AccordionContent>
                           {section.submissions && section.submissions.length > 0 ? (
                               <div className="space-y-2">
                                   {section.submissions.map((submission, index) => (
                                        <div key={index} className="flex items-center justify-between p-2 rounded-md border bg-muted/50">
                                            <a href={submission.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:underline">
                                                <FileIcon fileType={submission.fileType} />
                                                <span className="font-medium truncate max-w-xs">{submission.name}</span>
                                            </a>
                                            <div className="flex items-center gap-1">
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
                                                                This action cannot be undone. This will permanently delete the submission "{submission.name}".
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
                                    <Button variant="outline" className="w-full mt-2" onClick={() => handleOpenLinkDialog(section.id)}>
                                        <LinkIcon className="mr-2 h-4 w-4" />
                                        Add Another Link
                                    </Button>
                               </div>
                           ) : (
                               <div className="text-center p-4">
                                   <p className="text-sm text-muted-foreground mb-4">No submissions for this section yet.</p>
                                   <Button variant="outline" onClick={() => handleOpenLinkDialog(section.id)}>
                                       <LinkIcon className="mr-2 h-4 w-4" />
                                       Add Link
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
    <AddLinkDialog 
        isOpen={isLinkDialogOpen}
        onOpenChange={setIsLinkDialogOpen}
        onSave={handleAddLink}
    />
    </>
  );
}

