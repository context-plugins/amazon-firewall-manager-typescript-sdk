import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionTarget = {
  /** The ID of the remediation target. */
  resourceId?: string;
  /** A description of the remediation action target. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionTargetSchema: Schema<ActionTarget> = s.object<ActionTarget>(
  {
    resourceId: s.optional(s.string()),
    description: s.optional(s.string()),
    _keysMap: {
      resourceId: "ResourceId",
      description: "Description",
    },
  },
  { additionalProperties: s.json() },
);
