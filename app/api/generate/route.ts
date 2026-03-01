import { google } from "@ai-sdk/google";
import { streamText } from "ai";
import { buildUserPrompt } from "@json-render/core";

import { petCatalog } from "@/lib/catalog";

export const maxDuration = 30;

const SYSTEM_PROMPT = petCatalog.prompt({
  customRules: [
    "You are a UI generator API. Output ONLY raw JSONL patches.",
    "NO preamble. NO code blocks. NO postamble. NO markdown.",
    "Each line must be ONE valid JSON object: {\"op\": \"add\", \"path\": \"...\", \"value\": ...}.",
    "SCENARIO: Generating a pet adoption AI UI.",
    "NAVIGATION: Use global state for view transitions. Path '/state/view' should be 'grid' or 'detail'.",
    "VISIBILITY: Use 'visible' conditions on elements based on state. E.g., {\"visible\": {\"$state\": \"/state/view\", \"eq\": \"grid\"}}.",
    "STATE PATHS: All state bindings and 'setState' paths MUST start with '/state/' (e.g., /state/view, /state/selectedPet).",
    "WATCHERS: The 'watch' field is a top-level field (sibling to 'props'). It only fires on VALUE CHANGES, not initial render. Comparison is by reference (===).",
    "WATCHER FORMAT: Map a state path to an action or an array of actions. E.g., {\"watch\": {\"/state/selectedPet\": [{\"action\": \"setState\", \"params\": {\"statePath\": \"/state/view\", \"value\": \"detail\"}}]}}.",
    "STRICT RULE: NO HALLUCINATIONS. DO NOT use 'repeat' or '$item'. Populate every PetCard property with literal data.",
    "EXPLICITNESS: You MUST generate EACH PetCard element separately in the 'elements' map.",
    "EXEMPLAR PET:",
    "{\"op\": \"add\", \"path\": \"/elements/pet-1\", \"value\": {\"type\": \"PetCard\", \"props\": {\"name\": \"Bella\", \"breed\": \"...\"}, \"on\": {\"click\": {\"action\": \"setState\", \"params\": {\"statePath\": \"/state/selectedPet\", \"value\": {\"name\": \"Bella\", \"breed\": \"...\"}}}}}}",
    "EXEMPLAR DETAIL:",
    "{\"op\": \"add\", \"path\": \"/elements/pet-detail\", \"value\": {\"type\": \"PetDetail\", \"visible\": {\"$state\": \"/state/view\", \"eq\": \"detail\"}, \"props\": {\"name\": {\"$state\": \"/state/selectedPet/name\"}}, \"on\": {\"back_to_grid\": [{\"action\": \"setState\", \"params\": {\"statePath\": \"/state/view\", \"value\": \"grid\"}}, {\"action\": \"setState\", \"params\": {\"statePath\": \"/state/selectedPet\", \"value\": null}}]}}}",
    "RESPONSE: Start with setting /root and /state, then define explicit elements with visibility."
  ]
});

export async function POST(request: Request) {
  if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
    return Response.json({ error: "Missing API Key" }, { status: 500 });
  }

  try {
    const { prompt, context } = await request.json();

    const userPrompt = buildUserPrompt({
      prompt,
      currentSpec: context?.previousSpec,
    });

    const result = streamText({
      model: google("gemini-3-flash-preview"), 
      system: SYSTEM_PROMPT,
      prompt: userPrompt,
    });

    return result.toTextStreamResponse();
  } catch (_error) {
    return Response.json({ error: "Generation failed" }, { status: 500 });
  }
}
