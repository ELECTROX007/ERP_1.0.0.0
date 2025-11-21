
"use client";

import { useMemo, useState } from 'react';
import { useApp } from '@/context/app-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { Bar, BarChart, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Student } from '@/lib/placeholder-data';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';


const performanceData = [
    { month: 'Jan', score: 82 },
    { month: 'Feb', score: 85 },
    { month: 'Mar', score: 88 },
    { month: 'Apr', score: 84 },
    { month: 'May', score: 78 },
    { month: 'Jun', score: 90 },
];

const skillData = [
  { name: 'Critical Thinking', value: 90 },
  { name: 'Collaboration', value: 75 },
  { name: 'Creativity', value: 80 },
  { name: 'Communication', value: 85 },
];
const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

export function IndividualStudentProfile() {
  const { students } = useApp();
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(students[0] || null);

  const getInitials = (name: string = '') => {
    const names = name.split(' ');
    return names.length > 1 ? `${names[0][0]}${names[names.length - 1][0]}` : name.substring(0, 2);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Individual Student Profile</CardTitle>
          <CardDescription>Search for a student to view their holistic performance profile.</CardDescription>
        </CardHeader>
        <CardContent>
            <Popover>
                <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    role="combobox"
                    className={cn("w-[300px] justify-between", !selectedStudent && "text-muted-foreground")}
                >
                    {selectedStudent
                    ? `${selectedStudent.firstName} ${selectedStudent.lastName}`
                    : "Select student..."}
                    <Search className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
                </PopoverTrigger>
                <PopoverContent className="w-[300px] p-0">
                <Command>
                    <CommandInput placeholder="Search student..." />
                    <CommandEmpty>No student found.</CommandEmpty>
                    <CommandGroup>
                    {students.map((student) => (
                        <CommandItem
                        value={student.firstName + " " + student.lastName}
                        key={student.id}
                        onSelect={() => {
                            setSelectedStudent(student);
                        }}
                        >
                        <Check
                            className={cn("mr-2 h-4 w-4",
                                selectedStudent?.id === student.id ? "opacity-100" : "opacity-0"
                            )}
                        />
                        {student.firstName} {student.lastName}
                        </CommandItem>
                    ))}
                    </CommandGroup>
                </Command>
                </PopoverContent>
            </Popover>
        </CardContent>
      </Card>
      
      {selectedStudent && (
        <div className="grid lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-1">
                <CardHeader className="items-center text-center">
                    <Avatar className="w-24 h-24 mb-4">
                        <AvatarImage src={selectedStudent.avatar} />
                        <AvatarFallback>{getInitials(`${selectedStudent.firstName} ${selectedStudent.lastName}`)}</AvatarFallback>
                    </Avatar>
                    <CardTitle>{selectedStudent.firstName} {selectedStudent.lastName}</CardTitle>
                    <CardDescription>ID: {selectedStudent.id} | Class {selectedStudent.grade}{selectedStudent.section}</CardDescription>
                </CardHeader>
                <CardContent>
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">Skill Mastery</CardTitle>
                        </CardHeader>
                         <CardContent>
                            <ResponsiveContainer width="100%" height={200}>
                                <PieChart>
                                    <Pie data={skillData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                                         {skillData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </CardContent>
            </Card>
            <Card className="lg:col-span-2">
                <CardHeader>
                    <CardTitle>Longitudinal Performance</CardTitle>
                    <CardDescription>Student's academic performance trend over the last 6 months.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ResponsiveContainer width="100%" height={400}>
                        <BarChart data={performanceData}>
                            <XAxis dataKey="month" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                            <Tooltip cursor={{ fill: 'hsl(var(--muted))' }} />
                            <Bar dataKey="score" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>
        </div>
      )}
    </div>
  );
}
