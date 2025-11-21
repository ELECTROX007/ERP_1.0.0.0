
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, PlusCircle, Settings, Search, FileType, CheckSquare } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const templates = [
  { name: 'CBSE Compliance Report', category: 'Regulatory', lastGenerated: '2024-06-01' },
  { name: 'Term 1 Student Report Cards', category: 'Academic', lastGenerated: '2024-05-20' },
  { name: 'Quarterly Attendance Summary', category: 'Administrative', lastGenerated: '2024-07-01' },
];

const documents = [
    { name: 'Transfer Certificate Template', type: 'Official', lastModified: '2024-02-15' },
    { name: 'Bonafide Certificate Template', type: 'Official', lastModified: '2024-01-20' },
    { name: 'Character Certificate Template', type: 'Official', lastModified: '2024-03-01' },
]

export function ReportsGenerator() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Comprehensive Reports Generator</CardTitle>
            <CardDescription>
              Generate official reports from pre-defined templates or build your own custom reports.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Template Name</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Last Generated</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {templates.map(template => (
                        <TableRow key={template.name}>
                            <TableCell className="font-medium">{template.name}</TableCell>
                            <TableCell><Badge variant="outline">{template.category}</Badge></TableCell>
                            <TableCell>{template.lastGenerated}</TableCell>
                            <TableCell className="text-right">
                                <Button size="sm">Generate</Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
          </CardContent>
          <CardFooter>
            <Button variant="outline"><PlusCircle className="mr-2"/> Create New Report Template</Button>
          </CardFooter>
        </Card>
        
        <Card>
            <CardHeader>
                <CardTitle>Custom Report Builder</CardTitle>
                <CardDescription>A drag-and-drop interface to build reports from scratch.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center h-56 border-2 border-dashed rounded-lg">
                <FileType className="h-12 w-12 text-muted-foreground mb-4"/>
                <p className="text-muted-foreground mb-4">Drag and drop data sources and filters here.</p>
                <Button>Launch Report Builder</Button>
            </CardContent>
        </Card>
      </div>
      
      <Card>
        <CardHeader>
            <CardTitle>Document Management</CardTitle>
            <CardDescription>Generate and manage official school documents like Transfer Certificates and Bonafide letters.</CardDescription>
        </CardHeader>
        <CardContent>
             <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Document Name</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Last Modified</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {documents.map(doc => (
                        <TableRow key={doc.name}>
                            <TableCell className="font-medium">{doc.name}</TableCell>
                            <TableCell>{doc.type}</TableCell>
                            <TableCell>{doc.lastModified}</TableCell>
                            <TableCell className="text-right">
                                <Button size="sm">Generate Document</Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
      </Card>
    </div>
  );
}
