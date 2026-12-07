import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { partialMatchSchema, type PartialMatch } from "./partial-match.js";
import {
  securityGroupRemediationActionSchema,
  type SecurityGroupRemediationAction,
} from "./security-group-remediation-action.js";

export type AwsVpcSecurityGroupViolation = {
  /** The security group rule that is being evaluated. */
  violationTarget?: string;
  /** A description of the security group that violates the policy. */
  violationTargetDescription?: string;
  /**
   * List of rules specified in the security group of the Firewall Manager policy that partially
   * match the ViolationTarget rule.
   */
  partialMatches?: PartialMatch[];
  /** Remediation options for the rule specified in the ViolationTarget. */
  possibleSecurityGroupRemediationActions?: SecurityGroupRemediationAction[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const awsVpcSecurityGroupViolationSchema: Schema<AwsVpcSecurityGroupViolation> =
  s.object<AwsVpcSecurityGroupViolation>(
    {
      violationTarget: s.optional(s.string()),
      violationTargetDescription: s.optional(s.string()),
      partialMatches: s.optional(s.array(s.lazy(() => partialMatchSchema))),
      possibleSecurityGroupRemediationActions: s.optional(
        s.array(s.lazy(() => securityGroupRemediationActionSchema)),
      ),
      _keysMap: {
        violationTarget: "ViolationTarget",
        violationTargetDescription: "ViolationTargetDescription",
        partialMatches: "PartialMatches",
        possibleSecurityGroupRemediationActions: "PossibleSecurityGroupRemediationActions",
      },
    },
    { additionalProperties: s.json() },
  );
