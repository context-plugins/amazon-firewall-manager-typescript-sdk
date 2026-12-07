import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { remediationActionSchema, type RemediationAction } from "./remediation-action.js";

export type RemediationActionWithOrder = {
  remediationAction?: RemediationAction;
  /** The order of the remediation actions in the list. */
  order?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const remediationActionWithOrderSchema: Schema<RemediationActionWithOrder> =
  s.object<RemediationActionWithOrder>(
    {
      remediationAction: s.optional(s.lazy(() => remediationActionSchema)),
      order: s.optional(s.int()),
      _keysMap: {
        remediationAction: "RemediationAction",
        order: "Order",
      },
    },
    { additionalProperties: s.json() },
  );
