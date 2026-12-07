import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reasonSchema, type Reason } from "./reason.js";

export type FailedItem = {
  /** The univeral resource indicator (URI) of the resource that failed. */
  uri?: string;
  /** The reason the resource's association could not be updated. */
  reason?: Reason;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failedItemSchema: Schema<FailedItem> = s.object<FailedItem>(
  {
    uri: s.optional(s.string()),
    reason: s.optional(s.lazy(() => reasonSchema)),
    _keysMap: {
      uri: "URI",
      reason: "Reason",
    },
  },
  { additionalProperties: s.json() },
);
