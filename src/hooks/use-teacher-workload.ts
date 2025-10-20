
"use client";

import { useMemo } from 'react';
import { useApp } from '@/context/app-context';
import { Staff } from '@/lib/placeholder-data';

export type WorkloadData = Staff & {
    weeklyPeriods: number;
};

export function useTeacherWorkload(academicSeason: string, term: string): WorkloadData[] {
  const { staff, timetables, loading } = useApp();

  const workloadData = useMemo(() => {
    if (loading.staff || loading.timetables) {
        return [];
    }
    
    const filteredTimetables = timetables.filter(tt => tt.id.startsWith(`${academicSeason}_${term}_`));
    
    const academicStaff = staff.filter(s => s.department === 'Academics');

    return academicStaff.map(teacher => {
      let weeklyPeriods = 0;

      filteredTimetables.forEach(timetable => {
        Object.values(timetable.schedule).forEach(daySchedule => {
          Object.values(daySchedule).forEach(slot => {
            if ('teacher' in slot && slot.teacher === teacher.name) {
              weeklyPeriods++;
            }
          });
        });
      });
      
      return {
        ...teacher,
        weeklyPeriods,
      };
    });
  }, [staff, timetables, academicSeason, term, loading]);

  return workloadData;
}
