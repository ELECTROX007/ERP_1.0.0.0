
"use client";

import { useState } from "react";
import { format } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, Edit, Trash2, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { EventFormDialog } from "./event-form-dialog";
import { cn } from "@/lib/utils";

type Event = {
  id: string;
  title: string;
  date: Date;
  location: string;
  type: "Meeting" | "Holiday" | "Exam" | "Celebration";
};

const initialEvents: Event[] = [
    { id: '1', title: 'Republic Day Celebration Rehearsal', date: new Date(2025, 10, 21), location: 'School Ground', type: 'Celebration' },
    { id: '2', title: 'Parent-Teacher Meeting', date: new Date(2025, 10, 23), location: 'Main Auditorium', type: 'Meeting' },
    { id: '3', title: 'Mid-Term Physics Exam', date: new Date(2025, 10, 23), location: 'Exam Hall A', type: 'Exam' },
];

export function EventsTab() {
  const [events, setEvents] = useState<Event[]>(initialEvents);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    new Date(2025, 10, 21)
  );
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<Event | undefined>(undefined);

  const eventsForSelectedDate = selectedDate
    ? events.filter(
        (event) => format(event.date, "yyyy-MM-dd") === format(selectedDate, "yyyy-MM-dd")
      )
    : [];
    
  const eventDates = new Set(events.map(e => format(e.date, "yyyy-MM-dd")));

  const handleCreateNew = () => {
    setSelectedEvent(undefined);
    setIsFormOpen(true);
  };

  const handleEdit = (event: Event) => {
    setSelectedEvent(event);
    setIsFormOpen(true);
  };
  
  const handleDelete = (eventId: string) => {
      setEvents(prev => prev.filter(e => e.id !== eventId));
  }

  const handleSave = (eventData: Omit<Event, 'id'>, id?: string) => {
    if (id) {
        setEvents(prev => prev.map(e => e.id === id ? { ...eventData, id } : e));
    } else {
        setEvents(prev => [...prev, { ...eventData, id: String(Date.now()) }]);
    }
  };
  
  const getTypeBadgeColor = (type: Event['type']) => {
    switch(type) {
        case 'Meeting': return 'bg-blue-100 text-blue-800 hover:bg-blue-100';
        case 'Holiday': return 'bg-green-100 text-green-800 hover:bg-green-100';
        case 'Exam': return 'bg-red-100 text-red-800 hover:bg-red-100';
        case 'Celebration': return 'bg-purple-100 text-purple-800 hover:bg-purple-100';
        default: return 'bg-gray-100 text-gray-800 hover:bg-gray-100';
    }
  }

  return (
    <>
      <Card>
        <CardHeader className="flex flex-row justify-between items-center">
            <div>
                <CardTitle>Event Calendar</CardTitle>
                <CardDescription>Manage the school's calendar of events, holidays, and activities.</CardDescription>
            </div>
            <Button onClick={handleCreateNew}>
                <PlusCircle className="mr-2 h-4 w-4"/>
                Create New Event
            </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex justify-center">
                <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    className="rounded-md border"
                    modifiers={{
                        hasEvent: (date) => eventDates.has(format(date, "yyyy-MM-dd")),
                    }}
                    modifiersClassNames={{
                        hasEvent: 'border-2 border-primary/50 rounded-md',
                    }}
                />
            </div>
            <div>
                <h3 className="text-lg font-semibold mb-4">
                    Events on {selectedDate ? format(selectedDate, "MMMM d") : "N/A"}
                </h3>
                {eventsForSelectedDate.length > 0 ? (
                    <div className="space-y-4">
                        {eventsForSelectedDate.map(event => (
                            <div key={event.id} className="p-4 border rounded-lg bg-background">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <p className="font-semibold">{event.title}</p>
                                        <p className="text-sm text-muted-foreground flex items-center gap-2 mt-1">
                                            <MapPin className="h-4 w-4"/>
                                            {event.location}
                                        </p>
                                    </div>
                                    <div className="flex gap-1">
                                        <Button variant="ghost" size="icon" onClick={() => handleEdit(event)}><Edit className="h-4 w-4"/></Button>
                                        <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={() => handleDelete(event.id)}><Trash2 className="h-4 w-4"/></Button>
                                    </div>
                                </div>
                                <Badge className={cn("mt-2", getTypeBadgeColor(event.type))}>{event.type}</Badge>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-muted-foreground text-center pt-8">No events scheduled for this day.</p>
                )}
            </div>
          </div>
        </CardContent>
      </Card>
      <EventFormDialog 
        isOpen={isFormOpen}
        onOpenChange={setIsFormOpen}
        event={selectedEvent}
        onSave={handleSave}
      />
    </>
  );
}
