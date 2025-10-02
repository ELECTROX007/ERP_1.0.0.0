
"use client";

import { useState } from "react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronRight, Folder, FolderOpen } from "lucide-react";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";

const subjectStructure = {
  Science: {
    "Grade 9": ["The Fundamental Unit of Life", "Motion"],
    "Grade 10": ["Chemical Reactions", "Life Processes"],
  },
  Mathematics: {
    "Grade 9": ["Number Systems", "Polynomials"],
    "Grade 10": ["Real Numbers", "Trigonometry", "Geometry", "Algebra"],
  },
};

type ExplorerItemProps = {
  label: string;
  isFolder?: boolean;
  children?: React.ReactNode;
  level?: number;
  isOpen?: boolean;
  onClick?: () => void;
  isSelected?: boolean;
};

const ExplorerItem = ({
  label,
  isFolder,
  children,
  level = 0,
  isOpen,
  onClick,
  isSelected,
}: ExplorerItemProps) => {
  const Icon = isFolder ? (isOpen ? FolderOpen : Folder) : ChevronRight;
  return (
    <div style={{ paddingLeft: `${level * 1}rem` }}>
      <div
        onClick={onClick}
        className={cn(
          "flex items-center gap-2 py-1.5 px-2 rounded-md cursor-pointer text-sm",
          isSelected ? "bg-accent text-accent-foreground" : "hover:bg-muted"
        )}
      >
        <Icon
          className={cn(
            "h-4 w-4 shrink-0 transition-transform duration-200",
            isFolder ? "" : isOpen ? "rotate-90" : "",
          )}
        />
        <span>{label}</span>
      </div>
      {children && <div>{children}</div>}
    </div>
  );
};

export function ResourceExplorer() {
  const [openSubjects, setOpenSubjects] = useState<string[]>(["Mathematics"]);
  const [openGrades, setOpenGrades] = useState<string[]>(["Mathematics-Grade 10"]);
  const [selectedTopic, setSelectedTopic] = useState<string>("Mathematics-Grade 10-Trigonometry");

  const toggleSubject = (subject: string) => {
    setOpenSubjects((prev) =>
      prev.includes(subject) ? prev.filter((s) => s !== subject) : [...prev, subject]
    );
  };

  const toggleGrade = (subject: string, grade: string) => {
    const key = `${subject}-${grade}`;
    setOpenGrades((prev) =>
      prev.includes(key) ? prev.filter((g) => g !== key) : [...prev, key]
    );
  };
  
  const selectTopic = (subject: string, grade: string, topic: string) => {
      const key = `${subject}-${grade}-${topic}`;
      setSelectedTopic(key);
  }

  return (
    <div className="space-y-6">
        <Card>
            <CardHeader className="pb-2">
                <CardTitle className="text-base">Repository Explorer</CardTitle>
            </CardHeader>
            <CardContent>
            <div className="space-y-1">
                {Object.entries(subjectStructure).map(([subject, grades]) => (
                <Collapsible
                    key={subject}
                    open={openSubjects.includes(subject)}
                    onOpenChange={() => toggleSubject(subject)}
                >
                    <CollapsibleTrigger asChild>
                        <ExplorerItem label={subject} isFolder={false} isOpen={openSubjects.includes(subject)} />
                    </CollapsibleTrigger>
                    <CollapsibleContent className="space-y-1 mt-1">
                    {Object.entries(grades).map(([grade, topics]) => (
                        <Collapsible
                            key={`${subject}-${grade}`}
                            open={openGrades.includes(`${subject}-${grade}`)}
                            onOpenChange={() => toggleGrade(subject, grade)}
                        >
                            <CollapsibleTrigger asChild>
                                <ExplorerItem label={grade} isFolder={false} isOpen={openGrades.includes(`${subject}-${grade}`)} level={1} />
                            </CollapsibleTrigger>
                            <CollapsibleContent className="space-y-1 mt-1">
                                {topics.map(topic => (
                                    <ExplorerItem
                                        key={`${subject}-${grade}-${topic}`}
                                        label={topic}
                                        level={2}
                                        isSelected={selectedTopic === `${subject}-${grade}-${topic}`}
                                        onClick={() => selectTopic(subject, grade, topic)}
                                    />
                                ))}
                            </CollapsibleContent>
                        </Collapsible>
                    ))}
                    </CollapsibleContent>
                </Collapsible>
                ))}
            </div>
            </CardContent>
        </Card>
        <Card>
             <CardHeader className="pb-2">
                <CardTitle className="text-base">Storage</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
                <p className="text-sm">My Storage: 25.2 GB / 100 GB</p>
                <Progress value={25.2} />
                <p className="text-xs text-muted-foreground">Automatic cleanup for unused resources enabled.</p>
            </CardContent>
        </Card>
    </div>
  );
}

    