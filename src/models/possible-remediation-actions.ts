import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  possibleRemediationActionSchema,
  type PossibleRemediationAction,
} from "./possible-remediation-action.js";

export type PossibleRemediationActions = {
  /** A description of the possible remediation actions list. */
  description?: string;
  /** Information about the actions. */
  actions?: PossibleRemediationAction[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const possibleRemediationActionsSchema: Schema<PossibleRemediationActions> =
  s.object<PossibleRemediationActions>(
    {
      description: s.optional(s.string()),
      actions: s.optional(s.array(s.lazy(() => possibleRemediationActionSchema))),
      _keysMap: {
        description: "Description",
        actions: "Actions",
      },
    },
    { additionalProperties: s.json() },
  );
