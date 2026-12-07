import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policyStatusSchema, type PolicyStatus } from "./policy-status.js";
import { securityServiceTypeSchema, type SecurityServiceType } from "./security-service-type.js";

export type PolicySummary = {
  /** The Amazon Resource Name (ARN) of the specified policy. */
  policyArn?: string;
  /** The ID of the specified policy. */
  policyId?: string;
  /** The name of the specified policy. */
  policyName?: string;
  /**
   * The type of resource protected by or in scope of the policy. This is in the format shown in the
   * Amazon Web Services Resource Types Reference.
   */
  resourceType?: string;
  /**
   * The service that the policy is using to protect the resources. This specifies the type of
   * policy that is created, either an WAF policy, a Shield Advanced policy, or a security group
   * policy.
   */
  securityServiceType?: SecurityServiceType;
  /** Indicates if the policy should be automatically applied to new resources. */
  remediationEnabled?: boolean;
  /**
   * Indicates whether Firewall Manager should automatically remove protections from resources that
   * leave the policy scope and clean up resources that Firewall Manager is managing for accounts
   * when those accounts leave policy scope. For example, Firewall Manager will disassociate a
   * Firewall Manager managed web ACL from a protected customer resource when the customer resource
   * leaves policy scope. By default, Firewall Manager doesn't remove protections or delete Firewall
   * Manager managed resources. This option is not available for Shield Advanced or WAF Classic
   * policies.
   */
  deleteUnusedFmManagedResources?: boolean;
  /**
   * Indicates whether the policy is in or out of an admin's policy or Region scope. ACTIVE - The
   * administrator can manage and delete the policy. OUT_OF_ADMIN_SCOPE - The administrator can view
   * the policy, but they can't edit or delete the policy. Existing policy protections stay in
   * place. Any new resources that come into scope of the policy won't be protected.
   */
  policyStatus?: PolicyStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policySummarySchema: Schema<PolicySummary> = s.object<PolicySummary>(
  {
    policyArn: s.optional(s.string()),
    policyId: s.optional(s.string()),
    policyName: s.optional(s.string()),
    resourceType: s.optional(s.string()),
    securityServiceType: s.optional(s.lazy(() => securityServiceTypeSchema)),
    remediationEnabled: s.optional(s.boolean()),
    deleteUnusedFmManagedResources: s.optional(s.boolean()),
    policyStatus: s.optional(s.lazy(() => policyStatusSchema)),
    _keysMap: {
      policyArn: "PolicyArn",
      policyId: "PolicyId",
      policyName: "PolicyName",
      resourceType: "ResourceType",
      securityServiceType: "SecurityServiceType",
      remediationEnabled: "RemediationEnabled",
      deleteUnusedFmManagedResources: "DeleteUnusedFMManagedResources",
      policyStatus: "PolicyStatus",
    },
  },
  { additionalProperties: s.json() },
);
