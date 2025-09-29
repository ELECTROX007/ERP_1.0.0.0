

"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { Calendar as CalendarIcon, Loader2, Download, Search } from "lucide-react";
import { useState, useMemo } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { useApp } from "@/context/app-context";
import { AddResourceDialog } from "./add-resource-dialog";
import { AddBookingDialog } from "./add-booking-dialog";
import { UtilizationReportDialog } from "./utilization-report-dialog";
import { useToast } from "@/hooks/use-toast";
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
} from "@/components/ui/alert-dialog"
import { Input } from "@/components/ui/input";

export function ResourceManagement() {
  const { resources, resourceBookings, loading, addResource, addBooking, deleteBooking } = useApp();
  const [date, setDate] = useState<Date | undefined>(new Date('2025-09-28'));
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [filter, setFilter] = useState('');
  const { toast } = useToast();

  const formattedDate = date ? format(date, 'yyyy-MM-dd') : '';

  const bookingsForDate = useMemo(() => {
    return resourceBookings.filter(booking => booking.date === formattedDate);
  }, [resourceBookings, formattedDate]);

  const resourceStatus = useMemo(() => {
    return resources
    .filter(resource => resource.name.toLowerCase().includes(filter.toLowerCase()) || resource.type.toLowerCase().includes(filter.toLowerCase()))
    .map(resource => {
      const booking = bookingsForDate.find(b => b.resourceId === resource.id);
      let status: "Available" | "Booked" | "In Use" = "Available";
      let currentUser = "-";
      let bookingId: string | undefined = undefined;

      if (booking) {
        status = "Booked";
        currentUser = `${booking.description} (${booking.duration})`;
        bookingId = booking.id;
      }
      // Note: "In Use" status would require timetable data integration.
      // For now, we'll just show "Booked" or "Available".

      return {
        ...resource,
        status,
        currentUser,
        bookingId
      };
    });
  }, [resources, bookingsForDate, filter]);

  const handleCancelBooking = async (bookingId: string | undefined) => {
    if (!bookingId) return;
    try {
      await deleteBooking(bookingId);
      toast({
        title: "Booking Cancelled",
        description: "The resource booking has been successfully cancelled.",
      });
    } catch (error) {
      console.error("Failed to cancel booking:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to cancel the booking.",
      });
    }
  };

  const handleExport = async () => {
    const XLSX = await import('xlsx');
    const worksheet = XLSX.utils.json_to_sheet(resourceStatus.map(r => ({
      'Resource Name': r.name,
      'Type': r.type,
      'Capacity': r.capacity,
      'Status': r.status,
      'Current User / Booking': r.currentUser,
    })));
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Resource Status");
    XLSX.writeFile(workbook, `Resource_Status_${formattedDate}.xlsx`);
  };

  return (
    <>
        <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-2">
            <CardHeader>
                <CardTitle>Resource Allocation & Status</CardTitle>
                <CardDescription>
                    Manage classrooms, labs, and other school facilities.
                </CardDescription>
            </CardHeader>
            <CardContent>
             <div className="flex items-center py-4">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search resources..."
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="max-w-sm pl-10"
                    />
                </div>
            </div>
            {loading.resources ? <div className="flex justify-center items-center h-48"><Loader2 className="h-8 w-8 animate-spin" /></div> : (
                <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>Resource</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Capacity</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Current User / Booking</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {resourceStatus.map((resource) => (
                    <TableRow key={resource.id}>
                        <TableCell className="font-medium">{resource.name}</TableCell>
                        <TableCell>{resource.type}</TableCell>
                        <TableCell>{resource.capacity}</TableCell>
                        <TableCell>
                        <Badge
                            variant={resource.status === "Available" ? "default" : "secondary"}
                            className={cn({
                            "bg-green-100 text-green-800": resource.status === "Available",
                            "bg-yellow-100 text-yellow-800": resource.status === "In Use",
                            "bg-blue-100 text-blue-800": resource.status === "Booked",
                            })}
                        >
                            {resource.status}
                        </Badge>
                        </TableCell>
                        <TableCell>{resource.currentUser}</TableCell>
                        <TableCell className="text-right">
                            {resource.status === 'Booked' && (
                                <AlertDialog>
                                    <AlertDialogTrigger asChild>
                                        <Button variant="ghost" size="sm" className="text-destructive hover:bg-destructive/10 hover:text-destructive">
                                            Cancel
                                        </Button>
                                    </AlertDialogTrigger>
                                    <AlertDialogContent>
                                        <AlertDialogHeader>
                                            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                            <AlertDialogDescription>
                                                This will cancel the booking for "{resource.name}". This action cannot be undone.
                                            </AlertDialogDescription>
                                        </AlertDialogHeader>
                                        <AlertDialogFooter>
                                            <AlertDialogCancel>Close</AlertDialogCancel>
                                            <AlertDialogAction onClick={() => handleCancelBooking(resource.bookingId)} className={cn("bg-destructive text-destructive-foreground hover:bg-destructive/90")}>
                                                Confirm Cancel
                                            </AlertDialogAction>
                                        </AlertDialogFooter>
                                    </AlertDialogContent>
                                </AlertDialog>
                            )}
                        </TableCell>
                    </TableRow>
                    ))}
                </TableBody>
                </Table>
            )}
            </CardContent>
            <CardFooter className="justify-between">
              <div className="flex gap-2">
                <AddResourceDialog onSave={addResource} />
                <Button variant="outline" onClick={handleExport}><Download className="mr-2 h-4 w-4"/> Export</Button>
              </div>
              <Button variant="outline" onClick={() => setIsReportOpen(true)}>View Utilization Reports</Button>
            </CardFooter>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Resource Booking</CardTitle>
                <CardDescription>Book resources for special events or classes.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div>
                    <p className="text-sm font-medium mb-2">View Bookings For:</p>
                    <Popover>
                        <PopoverTrigger asChild>
                        <Button
                            variant={"outline"}
                            className={cn(
                            "w-full justify-start text-left font-normal",
                            !date && "text-muted-foreground"
                            )}
                        >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {date ? format(date, "PPP") : <span>Pick a date</span>}
                        </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                        <Calendar
                            mode="single"
                            selected={date}
                            onSelect={setDate}
                            initialFocus
                        />
                        </PopoverContent>
                    </Popover>
                </div>
                
                <div className="space-y-4">
                    {loading.bookings ? <div className="flex justify-center items-center h-24"><Loader2 className="h-6 w-6 animate-spin" /></div> : bookingsForDate.length > 0 ? (
                        bookingsForDate.map(booking => (
                            <div key={booking.id} className="p-4 border rounded-lg">
                                <h4 className="font-semibold">{booking.resourceName}</h4>
                                <p className="text-sm text-muted-foreground">{booking.description} ({booking.duration})</p>
                            </div>
                        ))
                    ) : (
                        <div className="p-4 text-center text-sm text-muted-foreground border rounded-lg">
                            No bookings for this date.
                        </div>
                    )}
                </div>

            </CardContent>
            <CardFooter>
            <AddBookingDialog onSave={(data) => addBooking({...data, date: formattedDate})} defaultDate={formattedDate} />
            </CardFooter>
        </Card>
        </div>
        <UtilizationReportDialog isOpen={isReportOpen} onOpenChange={setIsReportOpen} />
    </>
  );
}
