
"use client";

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { PlusCircle, Building2, Workflow } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { StaffDirectory } from "./staff-directory";

export default function StaffPage() {
  return (
    <div>
      <PageHeader
        title="Staff Management"
        description="Manage staff profiles, roles, and administrative operations."
      >
        <Button asChild>
          <Link href="/staff/add">
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Staff Member
          </Link>
        </Button>
      </PageHeader>

      <Tabs defaultValue="database">
        <TabsList>
          <TabsTrigger value="database">Staff Database</TabsTrigger>
          <TabsTrigger value="operations">Staff Operations Management</TabsTrigger>
        </TabsList>
        <TabsContent value="database" className="mt-6">
          <StaffDirectory />
        </TabsContent>
        <TabsContent value="operations" className="mt-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Building2 className="h-5 w-5" />
                        Organization Structure
                    </CardTitle>
                    <CardDescription>Manage departments, teams, and reporting hierarchies.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-2">
                    <Button variant="outline" className="justify-start">Visual Organization Chart</Button>
                    <Button variant="outline" className="justify-start">Department Management</Button>
                    <Button variant="outline" className="justify-start">Team & Committee Management</Button>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Workflow className="h-5 w-5" />
                        Position Management
                    </CardTitle>
                    <CardDescription>Configure roles, permissions, and succession plans.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-2">
                    <Button variant="outline" className="justify-start">Role-Based Access Control (RBAC)</Button>
                    <Button variant="outline" className="justify-start">Succession Planning Toolkit</Button>
                    <Button variant="outline" className="justify-start">Vacancy Management</Button>
                </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
