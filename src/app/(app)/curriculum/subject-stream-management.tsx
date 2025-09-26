
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Edit, PlusCircle } from "lucide-react";

const subjects = [
  { code: 'ENG', name: 'English', type: 'Core' },
  { code: 'AI', name: 'Artificial Intelligence', type: 'Skill-based' },
  { code: 'ART', name: 'Visual Arts', type: 'Co-Scholastic' },
  { code: 'PHY', name: 'Physics', type: 'Core' },
  { code: 'CHEM', name: 'Chemistry', type: 'Core' },
  { code: 'MATH', name: 'Mathematics', type: 'Core' },
];

const streams = [
  { name: 'Science', subjects: 'English, Physics, Chemistry, Mathematics, Computer Science' },
  { name: 'Commerce', subjects: 'English, Accountancy, Business Studies, Economics, Mathematics' },
  { name: 'Humanities', subjects: 'English, History, Political Science, Psychology, Sociology' },
];

export function SubjectStreamManagement() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Subject & Stream Management</CardTitle>
        <CardDescription>
          Manage all subjects, languages, skill-based courses, and streams for
          higher grades.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="catalog">
          <TabsList>
            <TabsTrigger value="catalog">Subject Catalog</TabsTrigger>
            <TabsTrigger value="streams">Stream Management (11-12)</TabsTrigger>
          </TabsList>
          <TabsContent value="catalog" className="mt-4">
            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[100px]">Code</TableHead>
                      <TableHead>Subject Name</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {subjects.map((subject) => (
                      <TableRow key={subject.code}>
                        <TableCell className="font-medium">{subject.code}</TableCell>
                        <TableCell>{subject.name}</TableCell>
                        <TableCell>{subject.type}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
              <CardHeader>
                  <Button><PlusCircle className="mr-2 h-4 w-4" /> Add New Subject</Button>
              </CardHeader>
            </Card>
          </TabsContent>
          <TabsContent value="streams" className="mt-4">
             <Card>
              <CardContent className="p-0">
                 <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Stream Name</TableHead>
                      <TableHead>Subject Combinations</TableHead>
                      <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {streams.map((stream) => (
                      <TableRow key={stream.name}>
                        <TableCell className="font-medium">{stream.name}</TableCell>
                        <TableCell>{stream.subjects}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
