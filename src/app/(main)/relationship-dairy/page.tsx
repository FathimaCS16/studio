import { Heart } from "lucide-react";
import { SuggestionForm } from "@/components/relationship-dairy/suggestion-form";

export default function RelationshipDairyPage() {
  return (
    <div className="container mx-auto max-w-4xl py-8">
      <div className="flex flex-col items-center text-center mb-8">
        <Heart className="w-16 h-16 text-accent mb-4" />
        <h1 className="text-4xl font-bold font-headline">Relationship Dairy</h1>
        <p className="mt-2 text-lg text-muted-foreground max-w-2xl">
          Nurture your connections. Get AI-powered suggestions for dates, conversation topics, and expressing affection.
        </p>
      </div>

      <SuggestionForm />
    </div>
  );
}
