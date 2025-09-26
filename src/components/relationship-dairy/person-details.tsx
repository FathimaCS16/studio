"use client";

import { useState } from "react";
import Image from "next/image";
import { Phone, Home, Trash2, Edit, Save, X, Lightbulb } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Person, VoiceNote } from "@/lib/types";
import { SuggestionForm } from "./suggestion-form";
import { VoiceRecorder } from "./voice-recorder";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type PersonDetailsProps = {
  person: Person;
  onUpdatePerson: (person: Person) => void;
  onDeletePerson: (id: string) => void;
};

export function PersonDetails({
  person,
  onUpdatePerson,
  onDeletePerson,
}: PersonDetailsProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedPerson, setEditedPerson] = useState(person);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setEditedPerson({ ...editedPerson, [name]: value });
  };

  const handleSelectChange = (value: Person["relationshipType"]) => {
    setEditedPerson({ ...editedPerson, relationshipType: value });
  };

  const handleSave = () => {
    onUpdatePerson(editedPerson);
    setIsEditing(false);
  };

  const handleCall = () => {
    alert(`Calling ${person.name} at ${person.number}... (simulation)`);
  };

  const handleAddVoiceNote = (note: Omit<VoiceNote, "id" | "createdAt">) => {
    const newNote: VoiceNote = {
      ...note,
      id: new Date().toISOString(),
      createdAt: new Date().toISOString(),
    };
    const updatedPerson = { ...person, voiceNotes: [...person.voiceNotes, newNote] };
    onUpdatePerson(updatedPerson);
    setEditedPerson(updatedPerson);
  };

  const handleDeleteVoiceNote = (id: string) => {
    const updatedNotes = person.voiceNotes.filter(note => note.id !== id);
    const updatedPerson = { ...person, voiceNotes: updatedNotes };
    onUpdatePerson(updatedPerson);
    setEditedPerson(updatedPerson);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-4">
            <Image
              src={editedPerson.photoUrl}
              alt={editedPerson.name}
              width={80}
              height={80}
              className="rounded-full"
            />
            <div>
              {isEditing ? (
                <Input
                  name="name"
                  value={editedPerson.name}
                  onChange={handleInputChange}
                  className="text-2xl font-bold"
                />
              ) : (
                <CardTitle className="font-headline text-3xl">{person.name}</CardTitle>
              )}
              {isEditing ? (
                 <Select onValueChange={handleSelectChange} defaultValue={editedPerson.relationshipType}>
                    <SelectTrigger className="w-[180px] mt-2">
                        <SelectValue placeholder="Relationship type" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="partner">Partner</SelectItem>
                        <SelectItem value="family member">Family Member</SelectItem>
                        <SelectItem value="friend">Friend</SelectItem>
                    </SelectContent>
                </Select>
              ) : (
                <CardDescription>{person.relationshipType}</CardDescription>
              )}
            </div>
          </div>
          <div className="flex gap-2">
            {isEditing ? (
              <>
                <Button size="icon" variant="outline" onClick={handleSave}>
                  <Save className="h-4 w-4" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => setIsEditing(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </>
            ) : (
              <>
                <Button
                  size="icon"
                  variant="outline"
                  onClick={() => setIsEditing(true)}
                >
                  <Edit className="h-4 w-4" />
                </Button>
                <Button
                  size="icon"
                  variant="destructive"
                  onClick={() => onDeletePerson(person.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="details">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="details">Contact Details</TabsTrigger>
            <TabsTrigger value="voice-notes">Voice Notes</TabsTrigger>
            <TabsTrigger value="suggestions">AI Suggestions</TabsTrigger>
          </TabsList>
          <TabsContent value="details" className="pt-4">
            {isEditing ? (
                 <div className="space-y-4">
                    <div className="space-y-2">
                        <Label>Photo URL</Label>
                        <Input name="photoUrl" value={editedPerson.photoUrl} onChange={handleInputChange} />
                    </div>
                    <div className="space-y-2">
                        <Label>Phone Number</Label>
                        <Input name="number" value={editedPerson.number} onChange={handleInputChange} />
                    </div>
                    <div className="space-y-2">
                        <Label>Address</Label>
                        <Input name="address" value={editedPerson.address} onChange={handleInputChange} />
                    </div>
                 </div>
            ) : (
                <div className="space-y-4">
                    <div className="flex items-center gap-4">
                        <Phone className="h-5 w-5 text-muted-foreground" />
                        <span>{person.number}</span>
                        <Button variant="outline" size="sm" onClick={handleCall}>Call</Button>
                    </div>
                    <div className="flex items-center gap-4">
                        <Home className="h-5 w-5 text-muted-foreground" />
                        <span>{person.address}</span>
                    </div>
                </div>
            )}
          </TabsContent>
          <TabsContent value="voice-notes" className="pt-4">
             <VoiceRecorder onAddVoiceNote={handleAddVoiceNote} voiceNotes={person.voiceNotes} onDeleteVoiceNote={handleDeleteVoiceNote} />
          </TabsContent>
          <TabsContent value="suggestions" className="pt-4">
            <SuggestionForm person={person} />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
