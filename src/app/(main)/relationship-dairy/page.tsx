import { PeopleList } from "@/components/relationship-dairy/people-list";

export default function RelationshipDairyPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col items-start text-left mb-2">
        <h1 className="text-3xl font-bold font-headline">Relationship Diary</h1>
        <p className="mt-1 text-muted-foreground">
          Nurture your connections. Keep track of important people in your life.
        </p>
      </div>

      <PeopleList />
    </div>
  );
}
