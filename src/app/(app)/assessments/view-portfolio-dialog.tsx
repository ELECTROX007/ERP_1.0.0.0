
"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { StudentPortfolio, Student, PortfolioSection } from "@/lib/placeholder-data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Upload, Download } from "lucide-react";
import Link from "next/link";
import { useApp } from "@/context/app-context";
import { useToast } from "@/hooks/use-toast";
import { simulateUpload } from "@/lib/file-helpers";
import { FileIcon } from "@/components/file-icon";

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
  const { addSubmissionToPortfolio } = useApp();
  const { toast } = useToast();

  if (!isOpen) return null;

  const handleFileUpload = async (sectionId: string) => {
    try {
      const newSubmission = await simulateUpload();
      await addSubmissionToPortfolio(portfolio.id, sectionId, newSubmission);
      toast({
        title: "File Uploaded",
        description: `"${newSubmission.name}" has been added to the portfolio.`,
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Upload Failed",
        description: "There was an error simulating the file upload.",
      });
    }
  };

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
                                                <span className="font-medium">{submission.name}</span>
                                            </div>
                                            <Button variant="ghost" size="icon" asChild>
                                                <Link href={submission.url} target="_blank" download={submission.name}>
                                                    <Download className="h-4 w-4" />
                                                </Link>
                                            </Button>
                                        </div>
                                   ))}
                                    <Button variant="outline" className="w-full mt-2" onClick={() => handleFileUpload(section.id)}>
                                        <Upload className="mr-2 h-4 w-4" />
                                        Upload Another File
                                    </Button>
                               </div>
                           ) : (
                               <div className="text-center p-4">
                                   <p className="text-sm text-muted-foreground mb-4">No submissions for this section yet.</p>
                                   <Button variant="outline" onClick={() => handleFileUpload(section.id)}>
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
