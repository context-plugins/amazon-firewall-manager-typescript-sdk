import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeletePolicyRequest = {
  /**
   * The ID of the policy that you want to delete. You can retrieve this ID from PutPolicy and
   * ListPolicies.
   */
  policyId: string;
  /**
   * If True, the request performs cleanup according to the policy type. For WAF and Shield Advanced
   * policies, the cleanup does the following: Deletes rule groups created by Firewall Manager
   * Removes web ACLs from in-scope resources Deletes web ACLs that contain no rules or rule groups
   * For security group policies, the cleanup does the following for each security group in the
   * policy: Disassociates the security group from in-scope resources Deletes the security group if
   * it was created through Firewall Manager and if it's no longer associated with any resources
   * through another policy For security group
   */
  deleteAllPolicyResources?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deletePolicyRequestSchema: Schema<DeletePolicyRequest> = s.object<DeletePolicyRequest>(
  {
    policyId: s.string(),
    deleteAllPolicyResources: s.optional(s.boolean()),
    _keysMap: {
      policyId: "PolicyId",
      deleteAllPolicyResources: "DeleteAllPolicyResources",
    },
  },
  { additionalProperties: s.json() },
);
