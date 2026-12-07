import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DiscoveredResource = {
  /** The universal resource identifier (URI) of the discovered resource. */
  uri?: string;
  /** The Amazon Web Services account ID associated with the discovered resource. */
  accountId?: string;
  /** The type of the discovered resource. */
  type?: string;
  /** The name of the discovered resource. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const discoveredResourceSchema: Schema<DiscoveredResource> = s.object<DiscoveredResource>(
  {
    uri: s.optional(s.string()),
    accountId: s.optional(s.string()),
    type: s.optional(s.string()),
    name: s.optional(s.string()),
    _keysMap: {
      uri: "URI",
      accountId: "AccountId",
      type: "Type",
      name: "Name",
    },
  },
  { additionalProperties: s.json() },
);
