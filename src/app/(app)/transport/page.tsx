"use client";

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Bus, Car, CircleDollarSign, Cog, User, Users } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FleetManagement } from "./fleet-management";
import { OperationsSafety } from "./operations-safety";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const kpiData = [
  { title: 'Total Vehicles', value: '24', description: 'Buses and vans', icon: <Bus /> },
  { title: 'Total Routes', value: '18', description: 'Covering entire city', icon: <Map /> },
  { title: 'Students Using Transport', value: '782', description: '~32% of total students', icon: <Users /> },
  { title: 'In Maintenance', value: '2', description: 'Vehicles under repair', icon: <Cog /> },
]

export default function TransportPage() {
  return (
    <div>
      <PageHeader
        title="Transport Management"
        description="Manage bus routes, student transport allocation, and vehicle tracking."
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-6">
        {kpiData.map((kpi) => (
          <Card key={kpi.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
              <div className="text-muted-foreground">{kpi.icon}</div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{kpi.value}</div>
              <p className="text-xs text-muted-foreground">{kpi.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <Tabs defaultValue="fleet">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="fleet">Fleet Management</TabsTrigger>
          <TabsTrigger value="operations">Operations & Safety Management</TabsTrigger>
        </TabsList>
        <TabsContent value="fleet" className="mt-6">
          <FleetManagement />
        </TabsContent>
        <TabsContent value="operations" className="mt-6">
          <OperationsSafety />
        </TabsContent>
      </Tabs>
    </div>
  );
}
