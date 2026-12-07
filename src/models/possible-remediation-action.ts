import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  remediationActionWithOrderSchema,
  type RemediationActionWithOrder,
} from "./remediation-action-with-order.js";

export type PossibleRemediationAction = {
  /** A description of the list of remediation actions. */
  description?: string;
  /** The ordered list of remediation actions. */
  orderedRemediationActions: RemediationActionWithOrder[];
  /** Information about whether an action is taken by default. */
  isDefaultAction?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const possibleRemediationActionSchema: Schema<PossibleRemediationAction> =
  s.object<PossibleRemediationAction>(
    {
      description: s.optional(s.string()),
      orderedRemediationActions: s.array(s.lazy(() => remediationActionWithOrderSchema)),
      isDefaultAction: s.optional(s.boolean()),
      _keysMap: {
        description: "Description",
        orderedRemediationActions: "OrderedRemediationActions",
        isDefaultAction: "IsDefaultAction",
      },
    },
    { additionalProperties: s.json() },
  );
