import { FileText } from "lucide-react";
import { SummaryForm } from "@/components/medical-report/summary-form";

export default function MedicalReportPage() {
  return (
    <div className="container mx-auto max-w-4xl py-8">
      <div className="flex flex-col items-center text-center mb-8">
        <FileText className="w-16 h-16 text-primary mb-4" />
        <h1 className="text-4xl font-bold font-headline">Generative Report Summary</h1>
        <p className="mt-2 text-lg text-muted-foreground max-w-2xl">
          Let AI help you understand your health journey. Summarize your health and diary entries for a clear overview of your well-being.
        </p>
      </div>
      
      <SummaryForm />
    </div>
  );
}
