import type { ActionBinding } from "@json-render/core";

export interface SpecType {
  root: string;
  elements: Record<
    string,
    {
      type: string;
      props: Record<string, unknown>;
      children?: string[];
      on?: Record<string, ActionBinding | ActionBinding[]>;
    }
  >;
  [key: string]: unknown;
}
