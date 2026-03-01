import { defineRegistry } from "@json-render/react";
import { petCatalog } from "./catalog";
import * as UI from "./components";


export const { registry } = defineRegistry(petCatalog, {
  components: {
    Container: UI.Container,
    PetGrid: UI.PetGrid,
    PetCard: UI.PetCard,
    PetDetail: UI.PetDetail,
    Text: UI.Text,
    Badge: UI.Badge,
    Button: UI.Button,
  },
  actions: {
    view_details: async (params: { petId: string } | undefined, setState: (path: string, value: any) => void) => {
      if (params && "petId" in params) {
        setState("/state/selectedPet", params.petId);
        setState("/state/view", "detail");
      }
    },
    back_to_grid: async (_params: undefined, setState: (path: string, value: any) => void) => {
      setState("/state/view", "grid");
      setState("/state/selectedPet", null);
    },
    select_pet: async (params: { petId: string } | undefined, setState: (path: string, value: any) => void) => {
      if (params && "petId" in params) {
        setState("/state/selectedPet", params.petId);
      }
    },
    adopt_pet: async (params: { petId: string } | undefined, setState: (path: string, value: any) => void) => {
      if (params && "petId" in params) {
        setState("/state/adoptedPets", (adopted: string[]) => [...adopted, params.petId]);
      }
    },
  }
});
