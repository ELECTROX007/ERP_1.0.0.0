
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

export function SeatingPlanDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="w-full">Launch Seating Plan Generator</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Seating Plan Generator</DialogTitle>
          <DialogDescription>
            Configure and generate seating arrangements for your exam halls.
          </DialogDescription>
        </DialogHeader>
        <div className="py-8 text-center text-muted-foreground border-2 border-dashed rounded-lg">
          <p>Seating Plan Generator UI will be implemented here.</p>
        </div>
        <DialogFooter>
          <Button variant="secondary">Close</Button>
          <Button>Generate & Download</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
