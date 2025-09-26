"use client";

import { useState } from "react";
import Image from "next/image";
import { UserPlus, Users, Search } from "lucide-react";
import { PersonDetails } from "./person-details";
import { Button } from "@/components/ui/button";
import type { Person } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";

const initialPeople: Person[] = [
  {
    id: "1",
    name: "Jane Doe",
    photoUrl: "https://picsum.photos/seed/101/200/200",
    number: "555-123-4567",
    address: "123 Main St, Anytown, USA",
    email: "jane.doe@example.com",
    relationshipType: "friend",
    voiceNotes: [],
  },
  {
    id: "2",
    name: "John Smith",
    photoUrl: "https://picsum.photos/seed/102/200/200",
    number: "555-987-6543",
    address: "456 Oak Ave, Anytown, USA",
    email: "john.smith@example.com",
    relationshipType: "partner",
    voiceNotes: [],
  },
];

export function PeopleList() {
  const [people, setPeople] = useState<Person[]>(initialPeople);
  const [selectedPerson, setSelectedPerson] = useState<Person | null>(
    initialPeople[0] || null
  );
  const [searchQuery, setSearchQuery] = useState("");

  const handleAddPerson = () => {
    const newPerson: Person = {
      id: new Date().toISOString(),
      name: "New Contact",
      photoUrl: `https://picsum.photos/seed/${Math.random()}/200/200`,
      number: "",
      address: "",
      email: "",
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

  const filteredPeople = people.filter((person) =>
    person.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="grid md:grid-cols-3 gap-8 items-start">
      <div className="md:col-span-1">
        <Card className="h-full">
            <CardContent className="p-4 flex flex-col h-full">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold flex items-center gap-2"><Users className="h-5 w-5"/> Contacts</h2>
                    <Button size="icon" variant="ghost" onClick={handleAddPerson}>
                        <UserPlus className="h-5 w-5" />
                    </Button>
                </div>
                <div className="relative mb-4">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input 
                        placeholder="Search contacts..." 
                        className="pl-8" 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <ScrollArea className="flex-1">
                  <div className="space-y-2 pr-4">
                    {filteredPeople.map((person) => (
                        <button
                        key={person.id}
                        onClick={() => setSelectedPerson(person)}
                        className={`w-full text-left p-2 rounded-md flex items-center gap-3 transition-colors ${
                            selectedPerson?.id === person.id
                            ? "bg-primary text-primary-foreground"
                            : "hover:bg-muted"
                        }`}
                        >
                            <Image src={person.photoUrl} alt={person.name} width={40} height={40} className="rounded-full h-10 w-10 object-cover" />
                            <div>
                                <p className="font-semibold">{person.name}</p>
                                <p className={`text-xs capitalize ${selectedPerson?.id === person.id ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>{person.relationshipType}</p>
                            </div>
                        </button>
                    ))}
                  </div>
                </ScrollArea>
            </CardContent>
        </Card>
      </div>
      <div className="md:col-span-2">
        {selectedPerson ? (
          <PersonDetails
            person={selectedPerson}
            onUpdatePerson={handleUpdatePerson}
            onDeletePerson={handleDeletePerson}
          />
        ) : (
          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 h-full py-12 text-center min-h-[400px]">
            <Users className="h-16 w-16 text-muted-foreground/30" />
            <h3 className="mt-4 text-lg font-semibold">No Contact Selected</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Select a contact from the list or add a new one.
            </p>
         </div>
        )}
      </div>
    </div>
  );
}
