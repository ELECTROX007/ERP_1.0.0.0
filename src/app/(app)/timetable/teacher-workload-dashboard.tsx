

"use client";

import { useMemo, useState } from 'react';
import { useApp } from '@/context/app-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Settings, Loader2, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { WorkloadPolicyDialog } from './workload-policy-dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Staff } from '@/lib/placeholder-data';
import { AdjustWorkloadDialog } from './adjust-workload-dialog';
import { Input } from '@/components/ui/input';
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
  ColumnDef,
} from "@tanstack/react-table";
import { useTeacherWorkload } from '@/hooks/use-teacher-workload';


type EnrichedWorkloadData = Staff & {
    subjects: string;
    weeklyPeriods: number;
    dailyMax: number;
    workloadStatus: 'Overloaded' | 'Optimal' | 'Underloaded';
};

export function TeacherWorkloadDashboard() {
  const { staff, timetables, workloadPolicies, loading, updateWorkloadPolicies } = useApp();
  const [isPolicyDialogOpen, setIsPolicyDialogOpen] = useState(false);
  const [isAdjustDialogOpen, setIsAdjustDialogOpen] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState<Staff | null>(null);
  const [selectedAcademicSeason, setSelectedAcademicSeason] = useState("2024-25");
  const [selectedTerm, setSelectedTerm] = useState("1");
  const [sorting, setSorting] = useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = useState('');

  const workloadData = useTeacherWorkload(selectedAcademicSeason, selectedTerm);

  const enrichedWorkloadData = useMemo(() => {
    if (!workloadPolicies) return [];
    
    return workloadData.map(teacher => {
      const dailyPeriods: { [key: string]: number } = { Monday: 0, Tuesday: 0, Wednesday: 0, Thursday: 0, Friday: 0 };
      const subjects: Set<string> = new Set();
      const filteredTimetables = timetables.filter(tt => tt.id.startsWith(`${selectedAcademicSeason}_${selectedTerm}_`));

      filteredTimetables.forEach(timetable => {
        Object.keys(timetable.schedule).forEach(day => {
          if (dailyPeriods.hasOwnProperty(day)) {
            Object.values(timetable.schedule[day]).forEach(slot => {
              if ('teacher' in slot && slot.teacher === teacher.name) {
                dailyPeriods[day]++;
                subjects.add(slot.subject);
              }
            });
          }
        });
      });
      
      const dailyMax = Math.max(0, ...Object.values(dailyPeriods));
      
      let workloadStatus: 'Overloaded' | 'Optimal' | 'Underloaded' = 'Optimal';
      if (teacher.weeklyPeriods > workloadPolicies.maxPeriodsWeek || dailyMax > workloadPolicies.maxPeriodsDay) {
          workloadStatus = 'Overloaded';
      } else if (teacher.weeklyPeriods < 15) { // Assuming a static lower bound for now
          workloadStatus = 'Underloaded';
      }

      return {
        ...teacher,
        subjects: Array.from(subjects).join(', '),
        dailyMax,
        workloadStatus,
      };
    });
  }, [workloadData, workloadPolicies, timetables, selectedAcademicSeason, selectedTerm]);
  
  const handleAdjustClick = (teacher: Staff) => {
    setSelectedTeacher(teacher);
    setIsAdjustDialogOpen(true);
  };
  
  const columns: ColumnDef<EnrichedWorkloadData>[] = [
    {
        header: 'Sr. No.',
        cell: ({ row }) => row.index + 1,
    },
    {
        accessorKey: 'name',
        header: 'Teacher',
        cell: ({ row }) => <div className="font-medium">{row.original.name}</div>
    },
    {
        accessorKey: 'subjects',
        header: 'Subjects'
    },
    {
        accessorKey: 'weeklyPeriods',
        header: 'Weekly Periods',
        cell: ({ row }) => {
            const teacher = row.original;
            return (
                <div className="flex items-center gap-2">
                    <span>{teacher.weeklyPeriods} / {workloadPolicies?.maxPeriodsWeek}</span>
                    <Progress value={(teacher.weeklyPeriods / (workloadPolicies?.maxPeriodsWeek || 24)) * 100} className="w-24" />
                </div>
            )
        }
    },
    {
        accessorKey: 'dailyMax',
        header: 'Daily Max',
        cell: ({ row }) => {
            const teacher = row.original;
            return (
                 <div className="flex items-center gap-2">
                    <span>{teacher.dailyMax} / {workloadPolicies?.maxPeriodsDay}</span>
                    <Progress value={(teacher.dailyMax / (workloadPolicies?.maxPeriodsDay || 5)) * 100} className="w-20" />
                </div>
            )
        }
    },
    {
        accessorKey: 'workloadStatus',
        header: 'Workload Status',
        cell: ({ row }) => {
            const teacher = row.original;
            return (
                <Badge variant={
                  teacher.workloadStatus === 'Optimal' ? 'default' : 
                  teacher.workloadStatus === 'Overloaded' ? 'destructive' : 'secondary'
                } className={cn({
                  'bg-green-100 text-green-800': teacher.workloadStatus === 'Optimal',
                  'bg-yellow-100 text-yellow-800': teacher.workloadStatus === 'Underloaded',
                })}>
                  {teacher.workloadStatus}
                </Badge>
            )
        }
    },
    {
        id: 'actions',
        header: () => <div className="text-right">Action</div>,
        cell: ({ row }) => {
            const teacher = row.original;
            return (
                <div className="text-right">
                    <Button variant="ghost" size="sm" onClick={() => handleAdjustClick(teacher)}>
                      Adjust
                    </Button>
                </div>
            )
        }
    }
  ];

  const table = useReactTable({
    data: enrichedWorkloadData,
    columns,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onGlobalFilterChange: setGlobalFilter,
    state: {
        sorting,
        globalFilter,
    },
  });

  if (loading.staff || loading.timetables || loading.workloadPolicies) {
      return (
          <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Teacher Workload Dashboard</CardTitle>
                <Button variant="outline" disabled><Settings className="mr-2 h-4 w-4"/> Manage Workload Policies</Button>
              </CardHeader>
              <CardContent className="flex justify-center items-center h-64">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </CardContent>
          </Card>
      )
  }

  return (
    <>
      <Card>
        <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
              <CardTitle>Teacher Workload Dashboard</CardTitle>
              <CardDescription>Monitor and balance teaching load across all staff.</CardDescription>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Select value={selectedAcademicSeason} onValueChange={setSelectedAcademicSeason}>
                <SelectTrigger className="w-[120px]">
                    <SelectValue placeholder="Season" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="2024-25">2024-25</SelectItem>
                    <SelectItem value="2025-26">2025-26</SelectItem>
                    <SelectItem value="2026-27">2026-27</SelectItem>
                </SelectContent>
            </Select>
            <Select value={selectedTerm} onValueChange={setSelectedTerm}>
                <SelectTrigger className="w-[120px]">
                    <SelectValue placeholder="Term" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="1">Term 1</SelectItem>
                    <SelectItem value="2">Term 2</SelectItem>
                </SelectContent>
            </Select>
            <Button variant="outline" onClick={() => setIsPolicyDialogOpen(true)}><Settings className="mr-2 h-4 w-4"/> Policies</Button>
          </div>
        </CardHeader>
        <CardContent>
            <div className="flex items-center py-4">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search teachers..."
                        value={globalFilter}
                        onChange={(e) => setGlobalFilter(e.target.value)}
                        className="max-w-sm pl-10"
                    />
                </div>
            </div>
            <div className="rounded-md border">
                <Table>
                    <TableHeader>
                    {table.getHeaderGroups().map((headerGroup) => (
                        <TableRow key={headerGroup.id}>
                        {headerGroup.headers.map((header) => (
                            <TableHead key={header.id}>
                            {flexRender(header.column.columnDef.header, header.getContext())}
                            </TableHead>
                        ))}
                        </TableRow>
                    ))}
                    </TableHeader>
                    <TableBody>
                    {table.getRowModel().rows?.length ? (
                        table.getRowModel().rows.map((row) => (
                        <TableRow key={row.id}>
                            {row.getVisibleCells().map((cell) => (
                            <TableCell key={cell.id}>
                                {flexRender(cell.column.columnDef.cell, cell.getContext())}
                            </TableCell>
                            ))}
                        </TableRow>
                        ))
                    ) : (
                        <TableRow>
                        <TableCell colSpan={columns.length} className="h-24 text-center">
                            No results.
                        </TableCell>
                        </TableRow>
                    )}
                    </TableBody>
                </Table>
          </div>
        </CardContent>
      </Card>
      <WorkloadPolicyDialog 
        isOpen={isPolicyDialogOpen}
        onOpenChange={setIsPolicyDialogOpen}
        onSave={updateWorkloadPolicies}
        existingPolicies={workloadPolicies}
      />
      {selectedTeacher && (
        <AdjustWorkloadDialog
          isOpen={isAdjustDialogOpen}
          onOpenChange={setIsAdjustDialogOpen}
          teacher={selectedTeacher}
          academicSeason={selectedAcademicSeason}
          term={selectedTerm}
        />
      )}
    </>
  );
}
