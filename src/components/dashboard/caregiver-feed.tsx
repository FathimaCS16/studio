"use client";

import { Send, CheckCircle2, XCircle } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { CaregiverMessage } from "@/lib/types";
import { Badge } from "../ui/badge";
import { cn } from "@/lib/utils";

type CaregiverFeedProps = {
  messages: CaregiverMessage[];
};

export function CaregiverFeed({ messages }: CaregiverFeedProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Send className="h-6 w-6 text-primary" />
          <CardTitle>Caregiver Feed</CardTitle>
        </div>
        <CardDescription>Simulated SMS notifications</CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-72">
          {messages.length > 0 ? (
            <div className="space-y-4 pr-4">
              {messages.map((msg) => (
                <div key={msg.id} className="flex items-start gap-3">
                  {msg.status === 'Taken' ? 
                    <CheckCircle2 className="h-5 w-5 text-green-500 mt-1" /> : 
                    <XCircle className="h-5 w-5 text-destructive mt-1" />
                  }
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                        <Badge variant={msg.status === 'Taken' ? 'default' : 'destructive'} className={cn(msg.status === 'Taken' && 'bg-green-500 hover:bg-green-500/90')}>{msg.status}</Badge>
                        <time className="text-xs text-muted-foreground">{msg.timestamp}</time>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{msg.message}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 py-12 text-center">
              <Send className="h-12 w-12 text-muted-foreground/50" />
              <h3 className="mt-4 text-lg font-semibold">No Notifications Yet</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Pill reminders will trigger notifications here.
              </p>
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
