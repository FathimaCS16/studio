"use client";

import { useState } from "react";
import { useFormState, useFormStatus } from "react-dom";

import { getRelationshipSuggestions } from "@/lib/actions";
import type { GenerateRelationshipSuggestionsOutput } from "@/ai/flows/generate-relationship-suggestions";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Wand2, Loader2, Lightbulb, MessageSquare, Gift } from "lucide-react";

type FormState = {
  data: GenerateRelationshipSuggestionsOutput | null;
  error: string | null;
};

const initialState: FormState = {
  data: null,
  error: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <Wand2 className="mr-2 h-4 w-4" />
      )}
      Generate Suggestions
    </Button>
  );
}

export function SuggestionForm() {
  const [formKey, setFormKey] = useState(0);

  const formAction = async (
    prevState: FormState,
    formData: FormData
  ): Promise<FormState> => {
    const pastConversations = formData.get("pastConversations") as string;
    const currentEmotions = formData.get("currentEmotions") as string;
    const relationshipType = formData.get("relationshipType") as string;
    const personName = formData.get("personName") as string;
    
    if (!pastConversations || !currentEmotions || !relationshipType || !personName) {
        return { data: null, error: "Please fill out all fields." };
    }

    try {
      const result = await getRelationshipSuggestions({
        pastConversations,
        currentEmotions,
        relationshipType,
        personName,
      });
      return { data: result, error: null };
    } catch (e) {
      const error = e instanceof Error ? e.message : "An unknown error occurred.";
      return { data: null, error };
    }
  };

  const [state, dispatch] = useFormState(formAction, initialState);

  return (
    <>
      <Card>
        <form action={dispatch} key={formKey}>
          <CardHeader>
            <CardTitle>Nurture Your Bond</CardTitle>
            <CardDescription>
              Tell us a bit about your relationship to get personalized ideas.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="personName">Person's Name</Label>
                    <Input id="personName" name="personName" placeholder="e.g., Jane Doe" required />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="relationshipType">Relationship Type</Label>
                    <Select name="relationshipType" required>
                        <SelectTrigger id="relationshipType">
                        <SelectValue placeholder="Select a type" />
                        </SelectTrigger>
                        <SelectContent>
                        <SelectItem value="partner">Partner</SelectItem>
                        <SelectItem value="family member">Family Member</SelectItem>
                        <SelectItem value="friend">Friend</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="currentEmotions">Your Current Emotions</Label>
              <Input id="currentEmotions" name="currentEmotions" placeholder="e.g., Happy, stressed, excited" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="pastConversations">
                Recent Conversation Topics
              </Label>
              <Textarea
                id="pastConversations"
                name="pastConversations"
                placeholder="e.g., We talked about planning a vacation, a tough day at work, and a funny movie we watched."
                required
              />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col items-stretch">
            <SubmitButton />
            {state.error && <p className="mt-4 text-sm text-center text-destructive">{state.error}</p>}
          </CardFooter>
        </form>
      </Card>
      
      {state.data && (
        <div className="mt-8 space-y-6 animate-in fade-in-50 duration-500">
            <h2 className="text-2xl font-bold text-center font-headline">Here are some ideas for you and {state.data && document.querySelector<HTMLInputElement>('input[name="personName"]')?.value || ''}</h2>
            <div className="grid md:grid-cols-3 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Lightbulb className="text-accent" /> Date Ideas</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-2 list-disc list-inside text-muted-foreground">
                            {state.data.dateIdeas.map((idea, i) => <li key={i}>{idea}</li>)}
                        </ul>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><MessageSquare className="text-accent" /> Conversation Topics</CardTitle>
                    </CardHeader>
                    <CardContent>
                         <ul className="space-y-2 list-disc list-inside text-muted-foreground">
                            {state.data.conversationTopics.map((topic, i) => <li key={i}>{topic}</li>)}
                        </ul>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Gift className="text-accent" /> Expressing Affection</CardTitle>
                    </CardHeader>
                    <CardContent>
                         <ul className="space-y-2 list-disc list-inside text-muted-foreground">
                            {state.data.affectionExpressions.map((expression, i) => <li key={i}>{expression}</li>)}
                        </ul>
                    </CardContent>
                </Card>
            </div>
        </div>
      )}
    </>
  );
}
