
import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { timetable } from "@/lib/placeholder-data";

export default function TimetablePage() {
  return (
    <div>
      <PageHeader 
          title="Timetable Management"
          description="A centralized system to create, manage, and view school timetables."
      />

      <Tabs defaultValue="master-scheduler">
        <TabsList>
          <TabsTrigger value="master-scheduler">Master Scheduler</TabsTrigger>
          <TabsTrigger value="resource-management">Resource Management</TabsTrigger>
          <TabsTrigger value="teacher-workload">Teacher Workload</TabsTrigger>
          <TabsTrigger value="views-exports">Views & Exports</TabsTrigger>
        </TabsList>
        <TabsContent value="master-scheduler" className="mt-6">
          <Card>
            <CardContent className="p-0">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[150px]">Time</TableHead>
                            <TableHead>Monday</TableHead>
                            <TableHead>Tuesday</TableHead>
                            <TableHead>Wednesday</TableHead>
                            <TableHead>Thursday</TableHead>
                            <TableHead>Friday</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {timetable.map((row) => (
                            <TableRow key={row.time}>
                                <TableCell className="font-medium">{row.time}</TableCell>
                                <TableCell>{row.Monday}</TableCell>
                                <TableCell>{row.Tuesday}</TableCell>
                                <TableCell>{row.Wednesday}</TableCell>
                                <TableCell>{row.Thursday}</TableCell>
                                <TableCell>{row.Friday}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="resource-management" className="mt-6">
          <Card>
            <CardContent className="p-6">
              <p>Resource management functionality will be implemented here.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="teacher-workload" className="mt-6">
          <Card>
            <CardContent className="p-6">
              <p>Teacher workload management functionality will be implemented here.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="views-exports" className="mt-6">
          <Card>
            <CardContent className="p-6">
              <p>Timetable views and export options will be implemented here.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
