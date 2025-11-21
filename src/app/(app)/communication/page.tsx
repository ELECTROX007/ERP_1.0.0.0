
"use client";

import { PageHeader } from "@/components/page-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

function NotificationsTab() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardDescription>
          Send announcements, alerts, and updates to different user groups.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="text-center py-12 border-2 border-dashed rounded-lg">
          <p className="text-muted-foreground">Notification creation and management UI will be here.</p>
          <Button className="mt-4">Create New Notification</Button>
        </div>
      </CardContent>
    </Card>
  );
}

function EventsTab() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Events</CardTitle>
        <CardDescription>
          Manage the school's calendar of events, holidays, and activities.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="text-center py-12 border-2 border-dashed rounded-lg">
          <p className="text-muted-foreground">Event calendar and management UI will be here.</p>
           <Button className="mt-4">Create New Event</Button>
        </div>
      </CardContent>
    </Card>
  );
}

function MessagingTab() {
    return (
    <Card>
      <CardHeader>
        <CardTitle>Messaging</CardTitle>
        <CardDescription>
          Engage in direct, secure one-on-one or group conversations.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="text-center py-12 border-2 border-dashed rounded-lg">
          <p className="text-muted-foreground">A chat interface for messaging will be implemented here.</p>
        </div>
      </CardContent>
    </Card>
  );
}

export default function CommunicationPage() {
  return (
    <div>
      <PageHeader
        title="Communication Center"
        description="Manage all school-wide communication, from alerts to direct messaging."
      />
      <Tabs defaultValue="notifications">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="events">Events</TabsTrigger>
          <TabsTrigger value="messaging">Messaging</TabsTrigger>
        </TabsList>
        <TabsContent value="notifications" className="mt-6">
          <NotificationsTab />
        </TabsContent>
        <TabsContent value="events" className="mt-6">
          <EventsTab />
        </TabsContent>
        <TabsContent value="messaging" className="mt-6">
          <MessagingTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
