import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NetworkAclIcmpTypeCode = {
  /** ICMP code. */
  code?: number;
  /** ICMP type. */
  type?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkAclIcmpTypeCodeSchema: Schema<NetworkAclIcmpTypeCode> = s.object<NetworkAclIcmpTypeCode>(
  {
    code: s.optional(s.int()),
    type: s.optional(s.int()),
    _keysMap: {
      code: "Code",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
