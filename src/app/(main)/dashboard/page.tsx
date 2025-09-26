import Link from "next/link";
import {
  Activity,
  ArrowRight,
  FileText,
  Heart,
  Pill,
  Users,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const greeting = "Good Afternoon";
const user = "Alex";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">
          {greeting}, {user} 👋
        </h1>
        <p className="text-muted-foreground">
          Ready to take care of your health today?
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-[#0095ff] text-white">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Next Medication</span>
              <Activity />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">No medications</p>
          </CardContent>
        </Card>
        <Card className="bg-[#26c485] text-white">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Health Score</span>
              <Heart />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">0%</p>
          </CardContent>
        </Card>
        <Card className="bg-[#ff9551] text-white">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Reports Added</span>
              <FileText />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">0 this week</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <div className="bg-[#e5f4ff] p-3 rounded-md w-fit">
              <Pill className="h-6 w-6 text-[#0095ff]" />
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            <h2 className="font-bold">Pills Reminder</h2>
            <CardDescription>
              Never miss your medication with smart reminders
            </CardDescription>
            <div className="flex justify-between items-center">
              <Badge variant="secondary">0 medications</Badge>
              <Link
                href="/dashboard/pills"
                className="text-sm font-semibold flex items-center gap-1"
              >
                Open <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <div className="bg-[#e9f9f3] p-3 rounded-md w-fit">
              <Users className="h-6 w-6 text-[#26c485]" />
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            <h2 className="font-bold">Relationship Diary</h2>
            <CardDescription>
              Keep track of important people in your life
            </CardDescription>
            <div className="flex justify-between items-center">
              <Badge variant="secondary">0 contacts saved</Badge>
              <Link
                href="/relationship-dairy"
                className="text-sm font-semibold flex items-center gap-1"
              >
                Open <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <div className="bg-[#fff4ee] p-3 rounded-md w-fit">
              <FileText className="h-6 w-6 text-[#ff9551]" />
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            <h2 className="font-bold">Medical Reports</h2>
            <CardDescription>
              Store and manage your medical documents
            </CardDescription>
            <div className="flex justify-between items-center">
              <Badge variant="secondary">0 reports stored</Badge>
              <Link
                href="/medical-report"
                className="text-sm font-semibold flex items-center gap-1"
              >
                Open <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      <div>
        <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Button variant="outline" className="h-20 flex-col gap-2">
            <Pill /> Add a Pill
          </Button>
          <Button variant="outline" className="h-20 flex-col gap-2">
            <Users /> Add a Contact
          </Button>
          <Button variant="outline" className="h-20 flex-col gap-2">
            <FileText /> Add a Report
          </Button>
          <Button variant="outline" className="h-20 flex-col gap-2">
            <Heart /> Track a Symptom
          </Button>
        </div>
      </div>
    </div>
  );
}
