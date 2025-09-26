"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import * as Tone from "tone";
import { Bell, Pill as PillIcon, Plus, Send, Clock } from "lucide-react";

import type { Pill, CaregiverMessage } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AddPillDialog } from "./add-pill-dialog";
import { PillListItem } from "./pill-list-item";
import { CaregiverFeed } from "./caregiver-feed";
import { PillTimeDialog } from "./pill-time-dialog";
import { ScrollArea } from "../ui/scroll-area";

const initialPills: Pill[] = [
  { id: "1", name: "Lisinopril", dosage: "10mg", time: "09:00" },
  { id: "2", name: "Metformin", dosage: "500mg", time: "21:00" },
];

// A simple user object for the demo
const user = { name: "Alex" };

export function PillSchedule() {
  const [pills, setPills] = useState<Pill[]>(initialPills);
  const [caregiverFeed, setCaregiverFeed] = useState<CaregiverMessage[]>([]);
  const [activePill, setActivePill] = useState<Pill | null>(null);
  const [isPillTimeDialogOpen, setIsPillTimeDialogOpen] = useState(false);
  const [isAddPillDialogOpen, setIsAddPillDialogOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState("");

  const synth = useMemo(() => {
    if (typeof window !== 'undefined') {
      return new Tone.Synth().toDestination();
    }
    return null;
  }, []);

  const soundLoop = useMemo(() => {
    if (typeof window !== 'undefined' && synth) {
      return new Tone.Loop((time) => {
        synth.triggerAttackRelease("C4", "8n", time);
      }, "2n");
    }
    return null;
  }, [synth]);


  const startSound = useCallback(async () => {
    if (!soundLoop) return;
    await Tone.start();
    soundLoop.start(0);
    Tone.Transport.start();
  }, [soundLoop]);

  const stopSound = useCallback(() => {
    if (!soundLoop) return;
    soundLoop.stop();
    Tone.Transport.stop();
  }, [soundLoop]);

  const addCaregiverMessage = useCallback((pill: Pill, status: "Taken" | "Missed") => {
    const action = status === "Taken" ? "taken" : "missed";
    const newMessage: CaregiverMessage = {
      id: new Date().toISOString(),
      pillName: pill.name,
      status,
      timestamp: new Date().toLocaleString(),
      message: `SMS to Caregiver: ${user.name} has ${action} their ${pill.dosage} of ${pill.name}.`,
    };
    setCaregiverFeed((prev) => [newMessage, ...prev]);
  }, []);

  const triggerMissedDoseAlert = useCallback((pill: Pill) => {
    stopSound();
    addCaregiverMessage(pill, "Missed");
    setActivePill(null);
    setIsPillTimeDialogOpen(false);
  }, [addCaregiverMessage, stopSound]);

  const handleAcknowledge = useCallback((pill: Pill, confirmationName: string) => {
    if (confirmationName.toLowerCase() !== user.name.toLowerCase()) {
      alert("Name does not match. Please try again.");
      return false;
    }
    stopSound();
    addCaregiverMessage(pill, "Taken");
    setActivePill(null);
    setIsPillTimeDialogOpen(false);
    return true;
  }, [addCaregiverMessage, stopSound]);
  
  const requestNotificationPermission = useCallback(() => {
    if ("Notification" in window && Notification.permission !== "granted") {
      Notification.requestPermission();
    }
  }, []);

  useEffect(() => {
    requestNotificationPermission();

    const intervalId = setInterval(() => {
      const now = new Date();
      const timeString = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      setCurrentTime(`${timeString}:${String(now.getSeconds()).padStart(2, '0')}`);
      
      if (activePill) return;

      const duePill = pills.find((p) => p.time === timeString);
      if (duePill) {
        setActivePill(duePill);
        setIsPillTimeDialogOpen(true);
        startSound();
        
        if (Notification.permission === "granted") {
          new Notification("Pill Time!", {
            body: `It's time to take your ${duePill.name} (${duePill.dosage}).`,
            icon: "/pill-icon.png", // This is a placeholder, no icon is generated.
          });
        }
      }
    }, 1000);

    return () => clearInterval(intervalId);
  }, [pills, activePill, startSound, requestNotificationPermission]);


  const addPill = (pill: Omit<Pill, "id">) => {
    const newPill = { ...pill, id: new Date().toISOString() };
    setPills((prev) => [...prev, newPill].sort((a,b) => a.time.localeCompare(b.time)));
  };

  const removePill = (id: string) => {
    setPills((prev) => prev.filter(p => p.id !== id));
  };

  const sortedPills = useMemo(() => pills.slice().sort((a, b) => a.time.localeCompare(b.time)), [pills]);

  return (
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader className="flex flex-row items-center justify-between">
          <div className="flex items-center gap-2">
            <PillIcon className="h-6 w-6 text-primary" />
            <CardTitle>Your Medication Schedule</CardTitle>
          </div>
          <Button size="sm" onClick={() => setIsAddPillDialogOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add Pill
          </Button>
        </CardHeader>
        <CardContent>
          {sortedPills.length > 0 ? (
            <ScrollArea className="h-72">
                <div className="space-y-4 pr-4">
                {sortedPills.map((pill) => (
                    <PillListItem key={pill.id} pill={pill} onRemove={removePill} />
                ))}
                </div>
            </ScrollArea>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 py-12 text-center">
              <Bell className="h-12 w-12 text-muted-foreground/50" />
              <h3 className="mt-4 text-lg font-semibold">No Pills Scheduled</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Add your first medication to get started.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      <CaregiverFeed messages={caregiverFeed} />
      
      {activePill && (
        <PillTimeDialog
          isOpen={isPillTimeDialogOpen}
          pill={activePill}
          userName={user.name}
          onAcknowledge={handleAcknowledge}
          onClose={() => setIsPillTimeDialogOpen(false)}
          onMissed={triggerMissedDoseAlert}
        />
      )}
      <AddPillDialog
        isOpen={isAddPillDialogOpen}
        onClose={() => setIsAddPillDialogOpen(false)}
        onAddPill={addPill}
      />
    </div>
  );
}
