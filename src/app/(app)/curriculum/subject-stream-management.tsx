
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
import { Edit } from "lucide-react";
import { useApp } from "@/context/app-context";
import { AddSubjectDialog } from "./add-subject-dialog";
import { Skeleton } from "@/components/ui/skeleton";


export function SubjectStreamManagement() {
  const { subjects, streams, loading, addSubject, updateSubject } = useApp();
  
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
                {loading.subjects ? (
                    <div className="p-6 space-y-2">
                        <Skeleton className="h-10 w-full" />
                        <Skeleton className="h-10 w-full" />
                    </div>
                ) : (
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
                          <TableRow key={subject.id}>
                            <TableCell className="font-medium">{subject.code}</TableCell>
                            <TableCell>{subject.name}</TableCell>
                            <TableCell>{subject.type}</TableCell>
                            <TableCell className="text-right">
                              <AddSubjectDialog
                                trigger={
                                  <Button variant="ghost" size="icon">
                                    <Edit className="h-4 w-4" />
                                  </Button>
                                }
                                onSave={(data) => updateSubject(subject.id, data)}
                                subject={subject}
                              />
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                )}
              </CardContent>
              <CardHeader>
                  <AddSubjectDialog onSave={(data) => addSubject(data)} />
              </CardHeader>
            </Card>
          </TabsContent>
          <TabsContent value="streams" className="mt-4">
             <Card>
              <CardContent className="p-0">
                 {loading.streams ? (
                    <div className="p-6 space-y-2">
                        <Skeleton className="h-10 w-full" />
                        <Skeleton className="h-10 w-full" />
                    </div>
                 ) : (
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
                          <TableRow key={stream.id}>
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
                 )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
