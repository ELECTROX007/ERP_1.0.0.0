"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type AssessmentToggleGroupProps = {
  value: string;
  onValueChange: (value: string) => void;
  options: string[];
};

export function AssessmentToggleGroup({ value, onValueChange, options }: AssessmentToggleGroupProps) {
  return (
    <div className="flex gap-1">
      {options.map((option) => (
        <Button
          key={option}
          variant={value === option ? "default" : "outline"}
          size="sm"
          onClick={() => onValueChange(option)}
          className={cn("h-8 px-2 text-xs", {
            "bg-green-600 hover:bg-green-700": value === option && (option === 'A' || option === 'Excellent'),
            "bg-blue-600 hover:bg-blue-700": value === option && (option === 'B' || option === 'Good'),
            "bg-yellow-500 hover:bg-yellow-600": value === option && (option === 'C' || option === 'Fair'),
            "bg-orange-500 hover:bg-orange-600": value === option && (option === 'D' || option === 'Poor'),
            "bg-red-600 hover:bg-red-700": value === option && option === 'F',
          })}
        >
          {option}
        </Button>
      ))}
    </div>
  );
}
