import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NetworkAclPortRange = {
  /** The beginning port number of the range. */
  from?: number;
  /** The ending port number of the range. */
  to?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkAclPortRangeSchema: Schema<NetworkAclPortRange> = s.object<NetworkAclPortRange>(
  {
    from: s.optional(s.int()),
    to: s.optional(s.int()),
    _keysMap: {
      from: "From",
      to: "To",
    },
  },
  { additionalProperties: s.json() },
);
