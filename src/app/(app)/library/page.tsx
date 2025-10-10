
"use client";

import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Book,
  BookCheck,
  BookCopy,
  BookX,
  Library,
  Users,
} from "lucide-react";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { CirculationDesk } from "./circulation-desk";
import { CatalogManagement } from "./catalog-management";

const kpiData = [
  {
    title: "Total Books",
    value: "12,540",
    description: "Unique titles and copies",
    icon: <BookCopy className="h-4 w-4 text-muted-foreground" />,
  },
  {
    title: "Books Issued",
    value: "780",
    description: "Currently on loan",
    icon: <BookCheck className="h-4 w-4 text-muted-foreground" />,
  },
  {
    title: "Books Available",
    value: "11,760",
    description: "Ready to be issued",
    icon: <Book className="h-4 w-4 text-muted-foreground" />,
  },
  {
    title: "Overdue Books",
    value: "45",
    description: "Fines to be collected",
    icon: <BookX className="h-4 w-4 text-muted-foreground" />,
    isDestructive: true,
  },
];

const PlaceholderContent = ({ title }: { title: string }) => (
  <Card>
    <CardHeader>
      <CardTitle>{title}</CardTitle>
    </CardHeader>
    <CardContent>
      <div className="flex items-center justify-center h-64 border-2 border-dashed rounded-lg">
        <p className="text-muted-foreground">{title} will be implemented here.</p>
      </div>
    </CardContent>
  </Card>
);

export default function LibraryPage() {
  return (
    <div>
      <PageHeader
        title="Library Management System"
        description="A complete solution to digitize and automate all library operations."
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-6">
        {kpiData.map((kpi) => (
          <Card key={kpi.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
              {kpi.icon}
            </CardHeader>
            <CardContent>
              <div
                className={`text-2xl font-bold ${
                  kpi.isDestructive ? "text-destructive" : ""
                }`}
              >
                {kpi.value}
              </div>
              <p className="text-xs text-muted-foreground">
                {kpi.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="circulation">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="circulation">Circulation</TabsTrigger>
          <TabsTrigger value="catalog">Catalog Management</TabsTrigger>
          <TabsTrigger value="opac">OPAC</TabsTrigger>
          <TabsTrigger value="acquisition">Acquisition</TabsTrigger>
          <TabsTrigger value="inventory">Inventory & Audit</TabsTrigger>
          <TabsTrigger value="reports">Reports & Settings</TabsTrigger>
        </TabsList>
        <TabsContent value="circulation" className="mt-6">
          <CirculationDesk />
        </TabsContent>
        <TabsContent value="catalog" className="mt-6">
          <CatalogManagement />
        </TabsContent>
        <TabsContent value="opac" className="mt-6">
          <PlaceholderContent title="Online Public Access Catalog (OPAC)" />
        </TabsContent>
        <TabsContent value="acquisition" className="mt-6">
          <PlaceholderContent title="Acquisition" />
        </TabsContent>
        <TabsContent value="inventory" className="mt-6">
          <PlaceholderContent title="Inventory & Audit" />
        </TabsContent>
        <TabsContent value="reports" className="mt-6">
          <PlaceholderContent title="Reports & Settings" />
        </TabsContent>
      </Tabs>
    </div>
  );
}
