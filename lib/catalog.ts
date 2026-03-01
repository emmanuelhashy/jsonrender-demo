import { defineCatalog } from "@json-render/core";
import { schema } from "@json-render/react/schema";
import { z } from "zod";

export const petCatalog = defineCatalog(schema, {
  components: {
    Container: {
      props: z.object({
        className: z.string().optional(),
      }),
      slots: ["default"],
      description: "A container component for grouping elements",
    },
    PetGrid: {
      props: z.object({
        columns: z.number().optional().default(3),
        className: z.string().optional(),
      }),
      slots: ["default"],
      description: "Grid layout for displaying multiple pets",
    },
    PetCard: {
      props: z.object({
        petId: z.string(),
        name: z.string(),
        breed: z.string(),
        age: z.string(),
        personality: z.array(z.string()).optional(),
      }),
      events: ["click"],
      description: "A card displaying pet adoption information. Use 'on: { click: { action: \"view_details\", params: { petId } } }' for interactions.",
    },
    PetDetail: {
      props: z.object({
        petId: z.string(),
        name: z.string(),
        breed: z.string(),
        age: z.string(),
        description: z.string().optional(),
        personality: z.array(z.string()).optional(),
        adoptionStatus: z.enum(["available", "pending", "adopted"]).optional(),
      }),
      events: ["click", "back_to_grid"],
      description: "Detailed view of a single pet",
    },
    Text: {
      props: z.object({
        content: z.string(),
        className: z.string().optional(),
        variant: z.enum(["h1", "h2", "h3", "p", "span", "label"]).optional(),
      }),
      description: "Text content component",
    },
    Badge: {
      props: z.object({
        label: z.string(),
        variant: z.enum(["primary", "secondary", "success", "warning"]).optional(),
        className: z.string().optional(),
      }),
      description: "A badge component for labels and tags",
    },
    Button: {
      props: z.object({
        label: z.string(),
        variant: z.enum(["primary", "secondary", "outline"]).optional(),
        className: z.string().optional(),
      }),
      events: ["click"],
      description: "A clickable button component. Use 'on: { click: { action: \"action_name\" } }' for interactions.",
    },
  },
  actions: {
    select_pet: {
      params: z.object({ petId: z.string() }),
      description: "Select a pet for adoption"
    },
    view_details: {
      params: z.object({ petId: z.string() }),
      description: "View detailed pet information"
    },
    adopt_pet: {
      params: z.object({ petId: z.string() }).optional(),
      description: "Initiate pet adoption"
    },
    filter_pets: {
      params: z.object({ breed: z.string().optional(), age: z.string().optional() }),
      description: "Filter pets by criteria"
    },
    back_to_grid: {
      description: "Return to pet grid view"
    },
  },
});

export type PetCatalog = typeof petCatalog;
