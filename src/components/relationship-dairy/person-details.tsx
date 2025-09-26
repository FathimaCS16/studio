"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Phone, Home, Trash2, Edit, Save, X, Lightbulb, Upload, Mail } from "lucide-react";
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
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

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

  useEffect(() => {
    setEditedPerson(person);
    setIsEditing(false);
  }, [person]);


  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setEditedPerson({ ...editedPerson, [name]: value });
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditedPerson({ ...editedPerson, photoUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSelectChange = (value: Person["relationshipType"]) => {
    setEditedPerson({ ...editedPerson, relationshipType: value });
  };

  const handleSave = () => {
    onUpdatePerson(editedPerson);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedPerson(person);
    setIsEditing(false);
  }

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
            <div className="relative">
                <Image
                src={editedPerson.photoUrl}
                alt={editedPerson.name}
                width={80}
                height={80}
                className="rounded-full object-cover w-20 h-20"
                />
                {isEditing && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full">
                        <Button asChild variant="ghost" size="icon" className="text-white hover:bg-black/50">
                            <label htmlFor="photo-upload">
                                <Upload className="h-6 w-6" />
                                <span className="sr-only">Upload photo</span>
                            </label>
                        </Button>
                        <Input id="photo-upload" type="file" className="hidden" accept="image/*" onChange={handlePhotoChange}/>
                    </div>
                )}
            </div>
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
                <CardDescription className="capitalize">{person.relationshipType}</CardDescription>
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
                  onClick={handleCancel}
                >
                  <X className="h-4 w-4" />
                </Button>
              </>
            ) : (
              <>
                <Button size="icon" variant="outline" onClick={handleCall}>
                  <Phone className="h-4 w-4" />
                </Button>
                <Button
                  size="icon"
                  variant="outline"
                  onClick={() => setIsEditing(true)}
                >
                  <Edit className="h-4 w-4" />
                </Button>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button
                      size="icon"
                      variant="destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete {person.name} from your contacts.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={() => onDeletePerson(person.id)}>Delete</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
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
          <TabsContent value="details" className="pt-6">
            {isEditing ? (
                 <div className="space-y-4">
                    <div className="space-y-2">
                        <Label>Phone Number</Label>
                        <Input name="number" value={editedPerson.number} onChange={handleInputChange} placeholder="e.g. 555-123-4567" />
                    </div>
                     <div className="space-y-2">
                        <Label>Email</Label>
                        <Input name="email" type="email" value={editedPerson.email} onChange={handleInputChange} placeholder="e.g. contact@example.com" />
                    </div>
                    <div className="space-y-2">
                        <Label>Address</Label>
                        <Input name="address" value={editedPerson.address} onChange={handleInputChange} placeholder="e.g. 123 Main St, Anytown, USA" />
                    </div>
                 </div>
            ) : (
                <div className="space-y-4 text-sm">
                    <div className="flex items-center gap-4">
                        <Phone className="h-5 w-5 text-muted-foreground" />
                        <a href={`tel:${person.number}`} className="text-primary hover:underline">{person.number || "Not available"}</a>
                    </div>
                     <div className="flex items-center gap-4">
                        <Mail className="h-5 w-5 text-muted-foreground" />
                        <a href={`mailto:${person.email}`} className="text-primary hover:underline">{person.email || "Not available"}</a>
                    </div>
                    <div className="flex items-center gap-4">
                        <Home className="h-5 w-5 text-muted-foreground" />
                        <span>{person.address || "Not available"}</span>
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
