
"use client";

import { useStudents } from "@/context/student-context";
import { columns } from "./columns";
import { DataTable } from "./data-table";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { PlusCircle } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function StudentsPage() {
  const { students, loading } = useStudents();

  return (
    <div>
      <PageHeader
        title="Student Management"
        description="View, add, and manage student profiles across the institution."
      >
        <Button asChild>
          <Link href="/students/add">
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Student
          </Link>
        </Button>
      </PageHeader>

      <Tabs defaultValue="directory">
        <TabsList>
          <TabsTrigger value="directory">Student Directory</TabsTrigger>
          <TabsTrigger value="admission">Admission Management</TabsTrigger>
          <TabsTrigger value="lifecycle">Student Lifecycle</TabsTrigger>
        </TabsList>
        <TabsContent value="directory" className="mt-6">
            <Card>
                <CardHeader>
                    <CardTitle>Student Database</CardTitle>
                    <CardDescription>Search, filter, and manage all student records.</CardDescription>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <div className="space-y-4">
                            <Skeleton className="h-10 w-full" />
                            <Skeleton className="h-10 w-full" />
                            <Skeleton className="h-10 w-full" />
                            <Skeleton className="h-10 w-full" />
                        </div>
                    ) : (
                        <DataTable columns={columns} data={students} />
                    )}
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="admission">
          <Card>
            <CardHeader>
              <CardTitle>Admission Management</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Admission management features are coming soon.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="lifecycle">
          <Card>
            <CardHeader>
              <CardTitle>Student Lifecycle</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Student lifecycle management features are coming soon.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
