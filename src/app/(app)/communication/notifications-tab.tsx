
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Bot, Sparkles, Languages, Calendar as CalendarIcon, History, BarChart3, MoreHorizontal } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const sentNotifications = [
    { id: 1, title: "Parent-Teacher Meeting Schedule", target: "Parents, Teachers", date: "2023-11-20", status: "Sent", approvedBy: "Principal", delivered: "98%", read: "85%" },
    { id: 2, title: "Annual Sports Day Postponed", target: "All", date: "2023-11-18", status: "Sent", approvedBy: "Admin", delivered: "99%", read: "92%" },
    { id: 3, title: "Fee Payment Reminder", target: "Parents (Defaulters)", date: "2023-11-15", status: "Sent", approvedBy: "Finance Head", delivered: "100%", read: "95%" },
    { id: 4, title: "Staff Meeting Tomorrow", target: "Staff", date: "2023-11-12", status: "Sent", approvedBy: "Principal", delivered: "100%", read: "100%" },
    { id: 5, title: "Diwali Holiday Circular", target: "All", date: "2023-11-10", status: "Pending Approval", approvedBy: "-", delivered: "-", read: "-" },
];


export function NotificationsTab() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Create Notification</CardTitle>
              <CardDescription>
                Compose and configure notifications for multi-channel delivery.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="title">Notification Title</Label>
                    <Input id="title" placeholder="e.g., Parent-Teacher Meeting Schedule" />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="template">Load From Template</Label>
                    <Select>
                        <SelectTrigger id="template"><SelectValue placeholder="Event Announcement" /></SelectTrigger>
                        <SelectContent><SelectItem value="event">Event Announcement</SelectItem></SelectContent>
                    </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="body">Message Body</Label>
                <Textarea id="body" placeholder="Use rich text editor for formatting. AI generation is available below." rows={6}/>
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <Button variant="outline" className="w-full sm:w-auto"><Bot className="mr-2 h-4 w-4"/> Generate with AI</Button>
                    <div className="flex gap-2">
                        <Select>
                            <SelectTrigger className="w-[120px]"><SelectValue placeholder="Translate" /></SelectTrigger>
                            <SelectContent><SelectItem value="hindi">Hindi</SelectItem></SelectContent>
                        </Select>
                        <Button variant="ghost" size="icon"><Languages className="h-5 w-5 text-muted-foreground"/></Button>
                        <Button variant="ghost" size="icon"><Sparkles className="h-5 w-5 text-muted-foreground"/></Button>
                    </div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                    <div className="space-y-2">
                        <Label>Target Audience</Label>
                        <Select><SelectTrigger><SelectValue placeholder="Select Target Audience"/></SelectTrigger></Select>
                    </div>
                     <div className="space-y-2">
                        <Label>Delivery Channels</Label>
                        <div className="flex items-center gap-4 pt-2">
                            <div className="flex items-center gap-2"><Checkbox id="email"/> <Label htmlFor="email">Email</Label></div>
                            <div className="flex items-center gap-2"><Checkbox id="sms"/> <Label htmlFor="sms">SMS</Label></div>
                            <div className="flex items-center gap-2"><Checkbox id="push"/> <Label htmlFor="push">Push Notification</Label></div>
                        </div>
                    </div>
                </div>
                <div className="space-y-4">
                     <div className="space-y-2">
                        <Label htmlFor="file">Attach File</Label>
                        <Input id="file" type="file" />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="schedule">Schedule Send</Label>
                         <div className="relative">
                            <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input id="schedule" type="text" placeholder="dd/mm/yyyy --:--" className="pl-10" />
                        </div>
                    </div>
                    <div className="flex items-center gap-2 pt-2"><Checkbox id="recurring"/> <Label htmlFor="recurring">Make this a recurring notification</Label></div>
                </div>
              </div>
               <div className="flex justify-end gap-2 pt-4">
                 <Button variant="outline">Save as Template</Button>
                 <Button>Submit for Approval</Button>
               </div>
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-1">
            <Card>
                <CardHeader>
                    <CardTitle>Live Preview</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="rounded-lg border p-4">
                        <p className="text-sm font-medium mb-2">Email Preview</p>
                        <div className="p-4 bg-muted/50 rounded-md">
                            <p className="font-bold">Your Title Here</p>
                            <p className="text-xs text-muted-foreground">Your message will appear here...</p>
                        </div>
                    </div>
                     <div className="rounded-lg border p-4">
                        <p className="text-sm font-medium mb-2">Push Notification Preview</p>
                        <div className="p-4 bg-muted/50 rounded-md">
                            <p className="text-sm font-semibold">EduCentral</p>
                            <p className="font-bold">Your Title Here</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
      <Card>
        <CardHeader>
            <CardTitle>Sent & Scheduled Notifications</CardTitle>
            <CardDescription>Track the status, delivery analytics, and approval history of all communications.</CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Title</TableHead>
                        <TableHead>Target</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Approved By</TableHead>
                        <TableHead>Delivered</TableHead>
                        <TableHead>Read</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {sentNotifications.map(n => (
                        <TableRow key={n.id}>
                            <TableCell className="font-medium">{n.title}</TableCell>
                            <TableCell>{n.target}</TableCell>
                            <TableCell>{n.date}</TableCell>
                            <TableCell><Badge variant={n.status === 'Sent' ? 'default' : 'secondary'}>{n.status}</Badge></TableCell>
                            <TableCell>{n.approvedBy}</TableCell>
                            <TableCell>{n.delivered}</TableCell>
                            <TableCell>{n.read}</TableCell>
                            <TableCell className="text-right">
                                <Button variant="ghost" size="icon"><History className="h-4 w-4" /></Button>
                                <Button variant="ghost" size="icon"><BarChart3 className="h-4 w-4" /></Button>
                                <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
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
