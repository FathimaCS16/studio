"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { MedicalReport } from "@/lib/types";

type AddReportDialogProps = {
  isOpen: boolean;
  onClose: () => void;
  onAddReport: (report: Omit<MedicalReport, "id">) => void;
};

export function AddReportDialog({
  isOpen,
  onClose,
  onAddReport,
}: AddReportDialogProps) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<MedicalReport["category"]>("other");
  const [date, setDate] = useState("");
  const [fileCount, setFileCount] = useState(1);

  const handleAdd = () => {
    if (title && category && date) {
      onAddReport({ title, category, date, fileCount: Number(fileCount) || 0 });
      setTitle("");
      setCategory("other");
      setDate("");
      setFileCount(1);
      onClose();
    } else {
      alert("Please fill in all required fields.");
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add New Report</DialogTitle>
          <DialogDescription>
            Enter the details for your new medical report.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="title" className="text-right">
              Title
            </Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="col-span-3"
              placeholder="e.g., Annual Check-up"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="category" className="text-right">
              Category
            </Label>
             <Select onValueChange={(value: MedicalReport["category"]) => setCategory(value)} defaultValue={category}>
                <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="lab-results">Lab Results</SelectItem>
                    <SelectItem value="prescriptions">Prescriptions</SelectItem>
                    <SelectItem value="imaging">Imaging</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="date" className="text-right">
              Date
            </Label>
            <Input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="col-span-3"
            />
          </div>
           <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="fileCount" className="text-right">
              Files
            </Label>
            <Input
              id="fileCount"
              type="number"
              value={fileCount}
              onChange={(e) => setFileCount(Number(e.target.value))}
              className="col-span-3"
              min="0"
            />
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="secondary">
              Cancel
            </Button>
          </DialogClose>
          <Button type="button" onClick={handleAdd}>
            Add Report
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
