
"use client";

import { useState } from "react";
import { FileText, Files, Calendar, Plus, Search, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { MedicalReport } from "@/lib/types";
import { AddReportDialog } from "@/components/medical-report/add-report-dialog";

export default function MedicalReportPage() {
  const [reports, setReports] = useState<MedicalReport[]>([]);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const totalReports = reports.length;
  const totalFiles = reports.reduce((acc, report) => acc + report.fileCount, 0);
  const thisMonthReports = reports.filter(report => {
    const reportDate = new Date(report.date);
    const today = new Date();
    return reportDate.getMonth() === today.getMonth() && reportDate.getFullYear() === today.getFullYear();
  }).length;

  const handleAddReport = (report: Omit<MedicalReport, "id">) => {
    const newReport: MedicalReport = { ...report, id: new Date().toISOString() };
    setReports(prev => [...prev, newReport]);
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-[#ff9551] text-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Reports</CardTitle>
            <FileText className="h-4 w-4 text-white/80" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalReports}</div>
          </CardContent>
        </Card>
        <Card className="bg-[#0095ff] text-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Files</CardTitle>
            <Files className="h-4 w-4 text-white/80" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalFiles}</div>
          </CardContent>
        </Card>
        <Card className="bg-[#26c485] text-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Month</CardTitle>
            <Calendar className="h-4 w-4 text-white/80" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{thisMonthReports}</div>
          </CardContent>
        </Card>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search reports..." className="pl-10" />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <Select>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="lab-results">Lab Results</SelectItem>
              <SelectItem value="prescriptions">Prescriptions</SelectItem>
              <SelectItem value="imaging">Imaging</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <FileText className="h-5 w-5" />
          Your Medical Reports ({totalReports} found)
        </h2>
        
        {reports.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 py-20 mt-4 text-center">
            <FileText className="h-16 w-16 text-muted-foreground/30" />
            <h3 className="mt-4 text-lg font-semibold">No medical reports added yet</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Start organizing your medical documents by uploading your first report
            </p>
            <Button className="mt-6 bg-[#ff9551] hover:bg-[#ff9551]/90" onClick={() => setIsAddDialogOpen(true)}>
              <Plus className="mr-2 h-4 w-4" /> Add Your First Report
            </Button>
          </div>
        ) : (
          <div className="mt-4">
            {/* Report list will go here */}
             <p>Your reports would be listed here.</p>
             <Button className="mt-6" onClick={() => setIsAddDialogOpen(true)}>
              <Plus className="mr-2 h-4 w-4" /> Add Another Report
            </Button>
          </div>
        )}
      </div>
      <AddReportDialog isOpen={isAddDialogOpen} onClose={() => setIsAddDialogOpen(false)} onAddReport={handleAddReport} />
    </div>
  );
}
