"use client";

import { useState } from "react";
import { useFormState, useFormStatus } from "react-dom";

import { getHealthSummary } from "@/lib/actions";
import type { GenerateHealthSummaryOutput } from "@/ai/flows/generate-health-summary";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Wand2, Loader2, Sparkles } from "lucide-react";

type FormState = {
  data: GenerateHealthSummaryOutput | null;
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
      Generate Summary
    </Button>
  );
}

export function SummaryForm() {
  const [formKey, setFormKey] = useState(0);

  const formAction = async (
    prevState: FormState,
    formData: FormData
  ): Promise<FormState> => {
    const healthEntries = formData.get("healthEntries") as string;
    const diaryEntries = formData.get("diaryEntries") as string;

    if (!healthEntries && !diaryEntries) {
        return { data: null, error: "Please provide at least one entry." };
    }

    try {
      const result = await getHealthSummary({ healthEntries, diaryEntries });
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
            <CardTitle>Your Health & Wellness Entries</CardTitle>
            <CardDescription>
              Input your health data and diary entries to generate a summary.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="healthEntries">Health Entries</Label>
              <Textarea
                id="healthEntries"
                name="healthEntries"
                placeholder="e.g., Blood pressure: 120/80, Weight: 150 lbs, Felt tired today."
                rows={5}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="diaryEntries">Diary Entries</Label>
              <Textarea
                id="diaryEntries"
                name="diaryEntries"
                placeholder="e.g., Had a great walk in the park. Feeling optimistic about the new project at work. A bit stressed about the upcoming deadline."
                rows={5}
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
        <Card className="mt-8 animate-in fade-in-50 duration-500">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Sparkles className="text-primary" />
                    Your AI-Generated Summary
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="prose prose-sm max-w-none text-foreground/90">
                    <p>{state.data.summary}</p>
                </div>
            </CardContent>
        </Card>
      )}
    </>
  );
}
