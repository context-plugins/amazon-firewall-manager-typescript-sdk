import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { networkAclEntrySetSchema, type NetworkAclEntrySet } from "./network-acl-entry-set.js";

export type NetworkAclCommonPolicy = {
  networkAclEntrySet: NetworkAclEntrySet;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkAclCommonPolicySchema: Schema<NetworkAclCommonPolicy> = s.object<NetworkAclCommonPolicy>(
  {
    networkAclEntrySet: networkAclEntrySetSchema,
    _keysMap: {
      networkAclEntrySet: "NetworkAclEntrySet",
    },
  },
  { additionalProperties: s.json() },
);
