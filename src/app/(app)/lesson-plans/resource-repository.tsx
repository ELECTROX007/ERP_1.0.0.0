
"use client";

import { useApp } from "@/context/app-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Upload } from "lucide-react";
import { ResourceExplorer } from "./resource-explorer";
import { ResourceTable } from "./resource-table";


export function ResourceRepository() {
  const { digitalResources, subjects } = useApp();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Digital Resource Repository</CardTitle>
        <CardDescription>
          A centralized, enterprise-grade library for all teaching and learning materials.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="explorer">
            <TabsList>
                <TabsTrigger value="explorer">Explorer</TabsTrigger>
                <TabsTrigger value="analytics">Analytics Dashboard</TabsTrigger>
            </TabsList>
            <TabsContent value="explorer" className="mt-4">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    <div className="col-span-1">
                       <ResourceExplorer />
                    </div>
                    <div className="col-span-3 space-y-4">
                        <div className="flex gap-2">
                           <div className="relative flex-1">
                             <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                             <Input placeholder="Natural language search or advanced search (e.g., 'title:alg')" className="pl-10" />
                           </div>
                           <Button>Search</Button>
                           <Button variant="outline"><Upload className="mr-2 h-4 w-4"/> Upload Resource</Button>
                        </div>

                        <Tabs defaultValue="academic">
                            <TabsList>
                                <TabsTrigger value="academic">Academic Filters</TabsTrigger>
                                <TabsTrigger value="technical">Technical Filters</TabsTrigger>
                                <TabsTrigger value="pedagogical">Pedagogical & Accessibility</TabsTrigger>
                            </TabsList>
                            <TabsContent value="academic" className="mt-4">
                               <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    <Select>
                                        <SelectTrigger><SelectValue placeholder="All Subjects" /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="all">All Subjects</SelectItem>
                                            {subjects.map(s => <SelectItem key={s.id} value={s.name}>{s.name}</SelectItem>)}
                                        </SelectContent>
                                    </Select>
                                    <Select>
                                        <SelectTrigger><SelectValue placeholder="All Grades" /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="all">All Grades</SelectItem>
                                            {Array.from({length: 12}, (_,i) => i+1).map(g => <SelectItem key={g} value={String(g)}>Grade {g}</SelectItem>)}
                                        </SelectContent>
                                    </Select>
                                    <Input placeholder="e.g. Chemical Bondin" />
                                    <Input placeholder="e.g. LO-CHEM-11-01" />
                               </div>
                            </TabsContent>
                        </Tabs>

                        <ResourceTable resources={digitalResources} />
                    </div>
                </div>
            </TabsContent>
            <TabsContent value="analytics" className="mt-4">
                <div className="text-center py-12 border-2 border-dashed rounded-lg">
                    <p className="text-muted-foreground">Analytics Dashboard will be implemented here.</p>
                </div>
            </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}

    