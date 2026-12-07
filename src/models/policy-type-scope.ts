import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policyTypeSchema, type PolicyType } from "./policy-type.js";

export type PolicyTypeScope = {
  /** The list of policy types that the specified Firewall Manager administrator can manage. */
  policyTypes?: PolicyType[];
  /**
   * Allows the specified Firewall Manager administrator to manage all Firewall Manager policy
   * types, except for third-party policy types. Third-party policy types can only be managed by the
   * Firewall Manager default administrator.
   */
  allPolicyTypesEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policyTypeScopeSchema: Schema<PolicyTypeScope> = s.object<PolicyTypeScope>(
  {
    policyTypes: s.optional(s.array(s.lazy(() => policyTypeSchema))),
    allPolicyTypesEnabled: s.optional(s.boolean()),
    _keysMap: {
      policyTypes: "PolicyTypes",
      allPolicyTypesEnabled: "AllPolicyTypesEnabled",
    },
  },
  { additionalProperties: s.json() },
);
