"use client";

import React from "react";
import {
  Renderer,
  StateProvider,
  VisibilityProvider,
  ActionProvider,
  ValidationProvider,
} from "@json-render/react";
import { registry } from "./registry";
import type { SpecType } from "./types";

export { type SpecType };

export function SpecRenderer({
  spec,
  loading,
}: {
  spec: SpecType;
  loading?: boolean;
}) {
  const sanitizedSpec = React.useMemo(() => sanitizeSpecProps(spec), [spec]);
  const initialState = (spec as any).state || {};

  return (
    <StateProvider initialState={initialState}>
      <VisibilityProvider>
        <ActionProvider>
          <ValidationProvider>
            <Renderer spec={sanitizedSpec} registry={registry} loading={loading} />
          </ValidationProvider>
        </ActionProvider>
      </VisibilityProvider>
    </StateProvider>
  );
}

function sanitizeSpecProps(spec: SpecType): SpecType {
  const newElements: SpecType['elements'] = {};
  for (const key in spec.elements) {
    if (Object.prototype.hasOwnProperty.call(spec.elements, key)) {
      const element = spec.elements[key];
      newElements[key] = {
        ...element,
        props: element.props ?? {},
      };
    }
  }
  return {
    ...spec,
    elements: newElements,
  };
}
