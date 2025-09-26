import Image from "next/image";
import { PillSchedule } from "@/components/dashboard/pill-schedule";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const dashboardHeroImage = PlaceHolderImages.find(
  (img) => img.id === "dashboard-hero"
);

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <Card className="overflow-hidden">
        <div className="relative h-48 w-full md:h-64">
          {dashboardHeroImage && (
            <Image
              src={dashboardHeroImage.imageUrl}
              alt={dashboardHeroImage.description}
              fill
              className="object-cover"
              data-ai-hint={dashboardHeroImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <div className="absolute bottom-0 left-0 p-6">
            <h1 className="text-3xl font-bold text-white md:text-4xl font-headline">
              Welcome to PillPal
            </h1>
            <p className="mt-2 text-lg text-primary-foreground/90">
              Your friendly pill reminder and wellness companion.
            </p>
          </div>
        </div>
      </Card>
      
      <PillSchedule />
    </div>
  );
}
