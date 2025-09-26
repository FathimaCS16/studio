"use server";

import { generateRelationshipSuggestions, GenerateRelationshipSuggestionsInput, GenerateRelationshipSuggestionsOutput } from "@/ai/flows/generate-relationship-suggestions";
import { generateHealthSummary, GenerateHealthSummaryInput, GenerateHealthSummaryOutput } from "@/ai/flows/generate-health-summary";

export async function getRelationshipSuggestions(
  input: GenerateRelationshipSuggestionsInput
): Promise<GenerateRelationshipSuggestionsOutput> {
  try {
    const suggestions = await generateRelationshipSuggestions(input);
    return suggestions;
  } catch (error) {
    console.error("Error generating relationship suggestions:", error);
    throw new Error("Failed to generate relationship suggestions.");
  }
}

export async function getHealthSummary(
  input: GenerateHealthSummaryInput
): Promise<GenerateHealthSummaryOutput> {
  try {
    const summary = await generateHealthSummary(input);
    return summary;
  } catch (error) {
    console.error("Error generating health summary:", error);
    throw new Error("Failed to generate health summary.");
  }
}
