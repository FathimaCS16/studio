"use client";

import { Clock, Pill, Trash2 } from "lucide-react";
import { Button } from "../ui/button";
import type { Pill as PillType } from "@/lib/types";

type PillListItemProps = {
  pill: PillType;
  onRemove: (id: string) => void;
};

export function PillListItem({ pill, onRemove }: PillListItemProps) {
  return (
    <div className="flex items-center justify-between rounded-lg border bg-secondary/50 p-4 shadow-sm">
      <div className="flex items-center gap-4">
        <div className="rounded-full bg-primary/20 p-2">
            <Pill className="h-6 w-6 text-primary" />
        </div>
        <div>
          <p className="font-semibold">{pill.name}</p>
          <p className="text-sm text-muted-foreground">{pill.dosage}</p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span className="font-mono text-lg font-semibold text-foreground">{pill.time}</span>
        </div>
        <Button variant="ghost" size="icon" className="text-destructive/70 hover:text-destructive" onClick={() => onRemove(pill.id)}>
            <Trash2 className="h-5 w-5" />
            <span className="sr-only">Remove {pill.name}</span>
        </Button>
      </div>
    </div>
  );
}
