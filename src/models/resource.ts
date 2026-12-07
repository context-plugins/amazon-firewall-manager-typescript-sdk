import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Resource = {
  /** The resource's universal resource indicator (URI). */
  uri: string;
  /** The Amazon Web Services account ID that the associated resource belongs to. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceSchema: Schema<Resource> = s.object<Resource>(
  {
    uri: s.string(),
    accountId: s.optional(s.string()),
    _keysMap: {
      uri: "URI",
      accountId: "AccountId",
    },
  },
  { additionalProperties: s.json() },
);
