import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DnsRuleGroupPriorityConflictViolation = {
  /** Information about the VPC ID. */
  violationTarget?: string;
  /**
   * A description of the violation that specifies the VPC and the rule group that's already
   * associated with it.
   */
  violationTargetDescription?: string;
  /** The priority setting of the two conflicting rule groups. */
  conflictingPriority?: number;
  /**
   * The ID of the Firewall Manager DNS Firewall policy that was already applied to the VPC. This
   * policy contains the rule group that's already associated with the VPC.
   */
  conflictingPolicyId?: string;
  /**
   * The priorities of rule groups that are already associated with the VPC. To retry your
   * operation, choose priority settings that aren't in this list for the rule groups in your new
   * DNS Firewall policy.
   */
  unavailablePriorities?: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dnsRuleGroupPriorityConflictViolationSchema: Schema<DnsRuleGroupPriorityConflictViolation> =
  s.object<DnsRuleGroupPriorityConflictViolation>(
    {
      violationTarget: s.optional(s.string()),
      violationTargetDescription: s.optional(s.string()),
      conflictingPriority: s.optional(s.int()),
      conflictingPolicyId: s.optional(s.string()),
      unavailablePriorities: s.optional(s.array(s.int())),
      _keysMap: {
        violationTarget: "ViolationTarget",
        violationTargetDescription: "ViolationTargetDescription",
        conflictingPriority: "ConflictingPriority",
        conflictingPolicyId: "ConflictingPolicyId",
        unavailablePriorities: "UnavailablePriorities",
      },
    },
    { additionalProperties: s.json() },
  );
