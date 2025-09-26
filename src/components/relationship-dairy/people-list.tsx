"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { PersonDetails } from "./person-details";
import { Button } from "@/components/ui/button";
import type { Person } from "@/lib/types";

const initialPeople: Person[] = [
  {
    id: "1",
    name: "Jane Doe",
    photoUrl: "https://picsum.photos/seed/101/200/200",
    number: "555-123-4567",
    address: "123 Main St, Anytown, USA",
    relationshipType: "friend",
    voiceNotes: [],
  },
  {
    id: "2",
    name: "John Smith",
    photoUrl: "https://picsum.photos/seed/102/200/200",
    number: "555-987-6543",
    address: "456 Oak Ave, Anytown, USA",
    relationshipType: "partner",
    voiceNotes: [],
  },
];

export function PeopleList() {
  const [people, setPeople] = useState<Person[]>(initialPeople);
  const [selectedPerson, setSelectedPerson] = useState<Person | null>(
    initialPeople[0] || null
  );

  const handleAddPerson = () => {
    const newPerson: Person = {
      id: new Date().toISOString(),
      name: "New Contact",
      photoUrl: `https://picsum.photos/seed/${Math.random()}/200/200`,
      number: "",
      address: "",
      relationshipType: "friend",
      voiceNotes: [],
    };
    setPeople([...people, newPerson]);
    setSelectedPerson(newPerson);
  };

  const handleUpdatePerson = (updatedPerson: Person) => {
    const newPeople = people.map((p) =>
      p.id === updatedPerson.id ? updatedPerson : p
    );
    setPeople(newPeople);
    if (selectedPerson?.id === updatedPerson.id) {
      setSelectedPerson(updatedPerson);
    }
  };

  const handleDeletePerson = (id: string) => {
    const newPeople = people.filter((p) => p.id !== id);
    setPeople(newPeople);
    if (selectedPerson?.id === id) {
      setSelectedPerson(newPeople[0] || null);
    }
  };

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-1">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Contacts</h2>
          <Button size="sm" onClick={handleAddPerson}>
            <Plus className="mr-2 h-4 w-4" /> Add Person
          </Button>
        </div>
        <div className="space-y-2">
          {people.map((person) => (
            <button
              key={person.id}
              onClick={() => setSelectedPerson(person)}
              className={`w-full text-left p-2 rounded-md ${
                selectedPerson?.id === person.id
                  ? "bg-accent text-accent-foreground"
                  : "hover:bg-muted"
              }`}
            >
              {person.name}
            </button>
          ))}
        </div>
      </div>
      <div className="md:col-span-2">
        {selectedPerson ? (
          <PersonDetails
            person={selectedPerson}
            onUpdatePerson={handleUpdatePerson}
            onDeletePerson={handleDeletePerson}
          />
        ) : (
          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 h-full py-12 text-center">
            <h3 className="text-lg font-semibold">No Contact Selected</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Select a contact from the list or add a new one.
            </p>
         </div>
        )}
      </div>
    </div>
  );
}
