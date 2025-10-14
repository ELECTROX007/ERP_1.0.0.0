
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
import { StudentPortfolio, Student } from "@/lib/placeholder-data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FileText, Link as LinkIcon } from "lucide-react";
import Link from "next/link";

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
  if (!isOpen) return null;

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
                           {section.submissions.length > 0 ? (
                               <div className="space-y-2">
                                   {section.submissions.map((submission, index) => (
                                        <Button key={index} variant="outline" asChild className="w-full justify-start">
                                            <Link href={submission.url} target="_blank">
                                                <LinkIcon className="mr-2 h-4 w-4" />
                                                {submission.name}
                                            </Link>
                                        </Button>
                                   ))}
                               </div>
                           ) : (
                               <p className="text-sm text-muted-foreground px-4">No submissions for this section yet.</p>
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
