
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
import { Edit, MoreHorizontal, Trash2 } from "lucide-react";
import { useApp } from "@/context/app-context";
import { AddSubjectDialog } from "./add-subject-dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { AddStreamDialog } from "./add-stream-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";


export function SubjectStreamManagement() {
  const { subjects, streams, loading, addSubject, updateSubject, deleteSubject, addStream, updateStream, deleteStream } = useApp();
  const { toast } = useToast();

  const handleDeleteSubject = async (id: string, name: string) => {
    try {
      await deleteSubject(id);
      toast({ title: "Success", description: `Subject "${name}" has been deleted.` });
    } catch (error) {
      toast({ variant: "destructive", title: "Error", description: `Failed to delete subject "${name}".` });
    }
  };

  const handleDeleteStream = async (id: string, name: string) => {
    try {
      await deleteStream(id);
      toast({ title: "Success", description: `Stream "${name}" has been deleted.` });
    } catch (error) {
      toast({ variant: "destructive", title: "Error", description: `Failed to delete stream "${name}".` });
    }
  }
  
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
                          <TableHead className="text-right w-[100px]">Action</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {subjects.map((subject) => (
                          <TableRow key={subject.id}>
                            <TableCell className="font-medium">{subject.code}</TableCell>
                            <TableCell>{subject.name}</TableCell>
                            <TableCell>{subject.type}</TableCell>
                            <TableCell className="text-right">
                               <AlertDialog>
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" className="h-8 w-8 p-0">
                                      <span className="sr-only">Open menu</span>
                                      <MoreHorizontal className="h-4 w-4" />
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent align="end">
                                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                    <DropdownMenuItem asChild>
                                        <AddSubjectDialog
                                            trigger={<div className="w-full">Edit</div>}
                                            onSave={(data) => updateSubject(subject.id, data)}
                                            subject={subject}
                                        />
                                    </DropdownMenuItem>
                                    <AlertDialogTrigger asChild>
                                      <DropdownMenuItem className="text-destructive focus:bg-destructive/10 focus:text-destructive">
                                          <Trash2 className="mr-2 h-4 w-4" /> Delete
                                      </DropdownMenuItem>
                                    </AlertDialogTrigger>
                                  </DropdownMenuContent>
                                </DropdownMenu>
                                <AlertDialogContent>
                                  <AlertDialogHeader>
                                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                      This will permanently delete the subject "{subject.name}".
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction onClick={() => handleDeleteSubject(subject.id, subject.name)} className={cn("bg-destructive text-destructive-foreground hover:bg-destructive/90")}>
                                      Delete
                                    </AlertDialogAction>
                                  </AlertDialogFooter>
                                </AlertDialogContent>
                              </AlertDialog>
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
                          <TableHead className="text-right w-[100px]">Action</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {streams.map((stream) => (
                          <TableRow key={stream.id}>
                            <TableCell className="font-medium">{stream.name}</TableCell>
                            <TableCell>{stream.subjects}</TableCell>
                            <TableCell className="text-right">
                               <AlertDialog>
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" className="h-8 w-8 p-0">
                                      <span className="sr-only">Open menu</span>
                                      <MoreHorizontal className="h-4 w-4" />
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent align="end">
                                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                     <DropdownMenuItem asChild>
                                        <AddStreamDialog
                                            trigger={<div className="w-full">Edit</div>}
                                            onSave={(data) => updateStream(stream.id, data)}
                                            stream={stream}
                                        />
                                    </DropdownMenuItem>
                                    <AlertDialogTrigger asChild>
                                      <DropdownMenuItem className="text-destructive focus:bg-destructive/10 focus:text-destructive">
                                          <Trash2 className="mr-2 h-4 w-4" /> Delete
                                      </DropdownMenuItem>
                                    </AlertDialogTrigger>
                                  </DropdownMenuContent>
                                </DropdownMenu>
                                <AlertDialogContent>
                                    <AlertDialogHeader>
                                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                        <AlertDialogDescription>
                                            This will permanently delete the stream "{stream.name}".
                                        </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                                        <AlertDialogAction onClick={() => handleDeleteStream(stream.id, stream.name)} className={cn("bg-destructive text-destructive-foreground hover:bg-destructive/90")}>
                                            Delete
                                        </AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                               </AlertDialog>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                 )}
              </CardContent>
              <CardHeader>
                <AddStreamDialog onSave={(data) => addStream(data)} />
              </CardHeader>
            </Card>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
