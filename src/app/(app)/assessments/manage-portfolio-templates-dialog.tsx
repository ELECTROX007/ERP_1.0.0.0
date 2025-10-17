
"use client";

import { useState } from "react";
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
import { 
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { PortfolioTemplate } from "@/lib/placeholder-data";
import { AssignPortfolioDialog } from "./assign-portfolio-dialog";

type ManagePortfolioTemplatesDialogProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
};

export function ManagePortfolioTemplatesDialog({ isOpen, onOpenChange }: ManagePortfolioTemplatesDialogProps) {
  const { portfolioTemplates } = useApp();
  const [selectedTemplate, setSelectedTemplate] = useState<PortfolioTemplate | null>(null);
  const [isAssignDialogOpen, setIsAssignDialogOpen] = useState(false);
  
  const handleAssign = (template: PortfolioTemplate) => {
    setSelectedTemplate(template);
    setIsAssignDialogOpen(true);
  }

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Manage Portfolio Templates</DialogTitle>
            <DialogDescription>
              View, edit, or assign your saved portfolio templates.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Title</TableHead>
                        <TableHead>Grade</TableHead>
                        <TableHead>Sections</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {portfolioTemplates.map((template) => (
                        <TableRow key={template.id}>
                            <TableCell className="font-medium">{template.title}</TableCell>
                            <TableCell>{template.grade}</TableCell>
                            <TableCell>{template.sections.length}</TableCell>
                            <TableCell className="text-right">
                                <Button size="sm" onClick={() => handleAssign(template)}>Assign</Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="secondary">Close</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      {selectedTemplate && (
        <AssignPortfolioDialog
            isOpen={isAssignDialogOpen}
            onOpenChange={setIsAssignDialogOpen}
            template={selectedTemplate}
        />
      )}
    </>
  );
}
