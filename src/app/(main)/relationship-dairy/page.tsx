import { PeopleList } from "@/components/relationship-dairy/people-list";

export default function RelationshipDairyPage() {
  return (
    <div className="container mx-auto max-w-6xl py-8">
      <div className="flex flex-col items-center text-center mb-8">
        <h1 className="text-4xl font-bold font-headline">Relationship Dairy</h1>
        <p className="mt-2 text-lg text-muted-foreground max-w-2xl">
          Nurture your connections. Keep track of important people in your life.
        </p>
      </div>

      <PeopleList />
    </div>
  );
}
