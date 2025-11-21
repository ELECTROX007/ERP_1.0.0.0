
"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { CheckCheck, MoreHorizontal, Paperclip, Phone, Search, Send, Video } from "lucide-react";

const conversations = [
  { id: 1, name: "Anjali Gupta", role: "Maths Teacher", unread: 2, online: false, avatar: "https://picsum.photos/seed/user-ag/100/100" },
  { id: 2, name: "Admin Group", role: "5 Members", unread: 0, online: true, avatar: "https://picsum.photos/seed/group-admin/100/100" },
  { id: 3, name: "Sunita Sharma", role: "Science Teacher", unread: 0, online: true, avatar: "https://picsum.photos/seed/user-ss/100/100" },
  { id: 4, name: "Rakesh Mehra", role: "History Teacher", unread: 5, online: false, avatar: "https://picsum.photos/seed/user-rm/100/100" },
  { id: 5, name: "Priya Patel (Parent)", role: "Class 8", unread: 0, online: false, avatar: "https://picsum.photos/seed/user-pp/100/100" },
];

const messages = [
    { type: 'system', text: "You created this group on 20th Nov 2023" },
    { type: 'message', from: 'Anjali Gupta', avatar: 'https://picsum.photos/seed/user-ag/100/100', text: "Hi team, just a reminder about the staff meeting tomorrow at 10 AM.", time: '10:00 AM' },
    { type: 'message', from: 'me', text: "Thanks for the reminder! Will be there.", time: '10:01 AM', status: 'read' },
    { type: 'message', from: 'Rakesh Mehra', avatar: 'https://picsum.photos/seed/user-rm/100/100', text: "Please come prepared with your department updates.", time: '10:02 AM' },
    { type: 'system', text: "Today" },
    { type: 'message', from: 'me', text: "Can we also discuss the annual day preparations?", time: '09:15 AM', status: 'delivered' },
];


export function MessagingTab() {
  return (
    <Card className="h-[75vh]">
        <CardContent className="p-0 h-full">
            <div className="grid grid-cols-1 lg:grid-cols-4 h-full">
                <div className="lg:col-span-1 border-r bg-muted/20">
                    <div className="flex flex-col h-full">
                        <div className="p-4 border-b">
                            <h2 className="text-xl font-bold font-headline">Conversations</h2>
                            <div className="relative mt-4">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input placeholder="Search contacts or groups..." className="pl-10" />
                            </div>
                        </div>
                        <ScrollArea className="flex-1">
                            {conversations.map((conv) => (
                                <div
                                    key={conv.id}
                                    className={cn(
                                        "flex items-center gap-3 p-3 cursor-pointer hover:bg-muted",
                                        conv.id === 2 && "bg-muted"
                                    )}
                                >
                                    <div className="relative">
                                        <Avatar>
                                            <AvatarImage src={conv.avatar} />
                                            <AvatarFallback>{conv.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        {conv.online && <div className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-green-500 border-2 border-background"></div>}
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-semibold">{conv.name}</p>
                                        <p className="text-sm text-muted-foreground">{conv.role}</p>
                                    </div>
                                    {conv.unread > 0 && <Badge className="bg-primary text-primary-foreground">{conv.unread}</Badge>}
                                </div>
                            ))}
                        </ScrollArea>
                    </div>
                </div>
                <div className="lg:col-span-3 flex flex-col h-full">
                    <div className="flex items-center gap-3 p-3 border-b">
                        <Avatar>
                            <AvatarImage src="https://picsum.photos/seed/group-admin/100/100" />
                            <AvatarFallback>AG</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="font-semibold text-lg">Admin Group</p>
                            <div className="flex items-center gap-2">
                                <div className="h-2 w-2 rounded-full bg-green-500"></div>
                                <p className="text-sm text-muted-foreground">5 Members</p>
                            </div>
                        </div>
                        <div className="ml-auto flex items-center gap-2">
                            <Button variant="ghost" size="icon"><Phone /></Button>
                            <Button variant="ghost" size="icon"><Video /></Button>
                            <Button variant="ghost" size="icon"><MoreHorizontal /></Button>
                        </div>
                    </div>
                    <ScrollArea className="flex-1 p-6">
                        <div className="space-y-6">
                            {messages.map((msg, index) => {
                                if (msg.type === 'system') {
                                    return <div key={index} className="text-center text-xs text-muted-foreground">{msg.text}</div>
                                }
                                const isMe = msg.from === 'me';
                                return (
                                    <div key={index} className={cn("flex items-end gap-3", isMe ? 'justify-end' : 'justify-start')}>
                                        {!isMe && (
                                            <Avatar className="h-8 w-8">
                                                <AvatarImage src={msg.avatar} />
                                                <AvatarFallback>{msg.from.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                        )}
                                        <div className={cn(
                                                "max-w-xs md:max-w-md rounded-xl p-3",
                                                isMe ? "bg-primary text-primary-foreground rounded-br-none" : "bg-muted rounded-bl-none"
                                            )}
                                        >
                                            {!isMe && <p className="text-xs font-semibold mb-1">{msg.from}</p>}
                                            <p className="text-sm">{msg.text}</p>
                                            <div className={cn("flex items-center gap-1 mt-1", isMe ? "justify-end" : "justify-start")}>
                                                <p className="text-xs opacity-70">{msg.time}</p>
                                                {isMe && <CheckCheck className={cn("h-4 w-4", msg.status === 'read' ? 'text-blue-500' : 'opacity-50')} />}
                                            </div>
                                        </div>
                                         {isMe && (
                                            <Avatar className="h-8 w-8">
                                                <AvatarImage src={"https://picsum.photos/seed/user-me/100/100"} />
                                                <AvatarFallback>ME</AvatarFallback>
                                            </Avatar>
                                        )}
                                    </div>
                                )
                            })}
                        </div>
                    </ScrollArea>
                    <div className="p-4 border-t bg-muted/20">
                        <div className="relative">
                            <Input placeholder="Type a message..." className="pr-24" />
                            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                                <Button variant="ghost" size="icon"><Paperclip /></Button>
                                <Button size="icon"><Send /></Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </CardContent>
    </Card>
  )
}
