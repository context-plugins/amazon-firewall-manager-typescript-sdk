import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether the policy is in or out of an admin's policy or Region scope. ACTIVE - The
 * administrator can manage and delete the policy. OUT_OF_ADMIN_SCOPE - The administrator can view
 * the policy, but they can't edit or delete the policy. Existing policy protections stay in place.
 * Any new resources that come into scope of the policy won't be protected.
 */
export const PolicyStatus = {
  Active: "ACTIVE",
  OutOfAdminScope: "OUT_OF_ADMIN_SCOPE",
} as const;
export type PolicyStatus = (typeof PolicyStatus)[keyof typeof PolicyStatus] | (string & {});

export const policyStatusSchema: EnumSchema<PolicyStatus> = s.enumOf<PolicyStatus>(PolicyStatus);
