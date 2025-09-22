import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { timetable } from "@/lib/placeholder-data";

export default function TimetablePage() {
  return (
    <div>
        <PageHeader 
            title="School Timetable"
            description="Weekly schedule for all classes and activities."
        />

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
    </div>
  );
}
