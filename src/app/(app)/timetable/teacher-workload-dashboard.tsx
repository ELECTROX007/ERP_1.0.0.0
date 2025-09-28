
"use client";

import { useMemo, useState } from 'react';
import { useApp } from '@/context/app-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Settings } from 'lucide-react';
import { cn } from '@/lib/utils';
import { WorkloadPolicyDialog } from './workload-policy-dialog';
import Link from 'next/link';

export function TeacherWorkloadDashboard() {
  const { staff, timetables } = useApp();
  const [isPolicyDialogOpen, setIsPolicyDialogOpen] = useState(false);

  // Dummy save function for now.
  const handleSavePolicies = async (data: any) => {
    console.log("Saving policies:", data);
    // In a real app, you'd update the context/DB here.
  };

  const workloadData = useMemo(() => {
    return staff.map(teacher => {
      let weeklyPeriods = 0;
      const dailyPeriods: { [key: string]: number } = { Monday: 0, Tuesday: 0, Wednesday: 0, Thursday: 0, Friday: 0 };
      const subjects: Set<string> = new Set();

      timetables.forEach(timetable => {
        Object.keys(timetable.schedule).forEach(day => {
          Object.values(timetable.schedule[day]).forEach(slot => {
            if ('teacher' in slot && slot.teacher === teacher.name) {
              weeklyPeriods++;
              dailyPeriods[day]++;
              subjects.add(slot.subject);
            }
          });
        });
      });
      
      const dailyMax = Math.max(...Object.values(dailyPeriods));
      
      let workloadStatus: 'Overloaded' | 'Optimal' | 'Underloaded' = 'Optimal';
      if (weeklyPeriods > 22 || dailyMax > 4) {
          workloadStatus = 'Overloaded';
      } else if (weeklyPeriods < 15) {
          workloadStatus = 'Underloaded';
      }

      return {
        ...teacher,
        subjects: Array.from(subjects).join(', '),
        weeklyPeriods,
        dailyMax,
        workloadStatus,
      };
    });
  }, [staff, timetables]);

  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
              <CardTitle>Teacher Workload Dashboard</CardTitle>
              <CardDescription>Monitor and balance teaching load across all staff.</CardDescription>
          </div>
          <Button variant="outline" onClick={() => setIsPolicyDialogOpen(true)}><Settings className="mr-2 h-4 w-4"/> Manage Workload Policies</Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Teacher</TableHead>
                <TableHead>Subjects</TableHead>
                <TableHead>Weekly Periods</TableHead>
                <TableHead>Daily Max</TableHead>
                <TableHead>Workload Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {workloadData.map(teacher => (
                <TableRow key={teacher.id}>
                  <TableCell className="font-medium">{teacher.name}</TableCell>
                  <TableCell>{teacher.subjects}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span>{teacher.weeklyPeriods} / 24</span>
                      <Progress value={(teacher.weeklyPeriods / 24) * 100} className="w-24" />
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span>{teacher.dailyMax} / 5</span>
                      <Progress value={(teacher.dailyMax / 5) * 100} className="w-20" />
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={
                      teacher.workloadStatus === 'Optimal' ? 'default' : 
                      teacher.workloadStatus === 'Overloaded' ? 'destructive' : 'secondary'
                    } className={cn({
                      'bg-green-100 text-green-800': teacher.workloadStatus === 'Optimal',
                      'bg-yellow-100 text-yellow-800': teacher.workloadStatus === 'Underloaded',
                    })}>
                      {teacher.workloadStatus}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" asChild>
                      <Link href="/timetable">Adjust</Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <WorkloadPolicyDialog 
        isOpen={isPolicyDialogOpen}
        onOpenChange={setIsPolicyDialogOpen}
        onSave={handleSavePolicies}
      />
    </>
  );
}
