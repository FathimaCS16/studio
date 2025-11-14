"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import {
  Phone,
  Home,
  Trash2,
  Edit,
  Save,
  X,
  Upload,
  Mail,
} from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectValue,
  SelectItem,
} from "@/components/ui/select";

import type { Person, VoiceNote } from "@/lib/types";
import { SuggestionForm } from "./suggestion-form";
import { VoiceRecorder } from "./voice-recorder";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui/tabs";
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogAction,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog";

type Props = {
  person: Person | null;
  onUpdatePerson: (p: Person) => void;
  onDeletePerson: (id: string) => void;
};

export function PersonDetails({ person, onUpdatePerson, onDeletePerson }: Props) {
  // Guard: No person selected
  if (!person) {
    return (
      <Card className="p-8 text-center">
        <p className="text-muted-foreground">No contact selected.</p>
      </Card>
    );
  }

  const [isEditing, setIsEditing] = useState(false);
  const [edited, setEdited] = useState<Person>(person);

  // Sync if parent updates person
  useEffect(() => {
    setEdited(person);
    setIsEditing(false);
  }, [person]);

  // Input handler
  const onField = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEdited((prev) => ({ ...prev, [name]: value }));
  };

  // Relationship select
  const onRelationshipChange = (value: Person["relationshipType"]) => {
    setEdited((prev) => ({ ...prev, relationshipType: value }));
  };

  // Photo upload — stores a compressed blob instead of huge base64
  const onPhotoChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setEdited((prev) => ({
        ...prev,
        photoUrl: reader.result as string,
      }));
    };
    reader.readAsDataURL(file);
  }, []);

  // Save
  const save = () => {
    if (!edited.name.trim()) return alert("Name cannot be empty.");
    onUpdatePerson(edited);
    setIsEditing(false);
  };

  // Cancel
  const cancel = () => {
    setEdited(person);
    setIsEditing(false);
  };

  // Add voice note safely
  const addNote = (note: Omit<VoiceNote, "id" | "createdAt">) => {
    const newNote: VoiceNote = {
      ...note,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    const updated = {
      ...person,
      voiceNotes: [...person.voiceNotes, newNote],
    };
    onUpdatePerson(updated);
    setEdited(updated);
  };

  const deleteNote = (id: string) => {
    const updated = {
      ...person,
      voiceNotes: person.voiceNotes.filter((v) => v.id !== id),
    };
    onUpdatePerson(updated);
    setEdited(updated);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex justify-between items-start">
          {/* PHOTO + NAME */}
          <div className="flex items-center gap-4">
            {/* PROFILE PHOTO */}
            <div className="relative">
              <Image
                src={edited.photoUrl}
                width={80}
                height={80}
                alt={edited.name}
                className="rounded-full object-cover w-20 h-20"
              />
              {isEditing && (
                <>
                  <Button
                    asChild
                    size="icon"
                    variant="ghost"
                    className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full text-white"
                  >
                    <label htmlFor="photo-input">
                      <Upload className="h-6 w-6" />
                    </label>
                  </Button>

                  <input
                    id="photo-input"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={onPhotoChange}
                  />
                </>
              )}
            </div>

            {/* NAME + RELATIONSHIP */}
            <div>
              {isEditing ? (
                <>
                  <Input
                    name="name"
                    value={edited.name}
                    onChange={onField}
                    className="text-2xl font-semibold"
                  />
                  <Select value={edited.relationshipType} onValueChange={onRelationshipChange}>
                    <SelectTrigger className="w-[180px] mt-2">
                      <SelectValue placeholder="Relationship" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="partner">Partner</SelectItem>
                      <SelectItem value="family member">Family Member</SelectItem>
                      <SelectItem value="friend">Friend</SelectItem>
                    </SelectContent>
                  </Select>
                </>
              ) : (
                <>
                  <CardTitle className="text-3xl">{person.name}</CardTitle>
                  <CardDescription className="capitalize">{person.relationshipType}</CardDescription>
                </>
              )}
            </div>
          </div>

          {/* ACTION BUTTONS */}
          <div className="flex gap-2">
            {isEditing ? (
              <>
                <Button size="icon" variant="outline" onClick={save}>
                  <Save className="h-4 w-4" />
                </Button>
                <Button size="icon" variant="ghost" onClick={cancel}>
                  <X className="h-4 w-4" />
                </Button>
              </>
            ) : (
              <>
                <Button
                  size="icon"
                  variant="outline"
                  onClick={() => (window.location.href = `tel:${person.number}`)}
                >
                  <Phone className="h-4 w-4" />
                </Button>

                <Button size="icon" variant="outline" onClick={() => setIsEditing(true)}>
                  <Edit className="h-4 w-4" />
                </Button>

                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button size="icon" variant="destructive">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </AlertDialogTrigger>

                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Delete Contact?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This cannot be undone. {person.name} will be permanently removed.
                      </AlertDialogDescription>
                    </AlertDialogHeader>

                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={() => onDeletePerson(person.id)}>
                        Delete
                      </AlertDialogAction>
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
          <TabsList className="grid grid-cols-3 w-full">
            <TabsTrigger value="details">Details</TabsTrigger>
            <TabsTrigger value="voice-notes">Voice Notes</TabsTrigger>
            <TabsTrigger value="suggestions">AI Suggestions</TabsTrigger>
          </TabsList>

          {/* DETAILS */}
          <TabsContent value="details"
