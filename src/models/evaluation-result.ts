import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { complianceStatusSchema, type ComplianceStatus } from "./compliance-status.js";

export type EvaluationResult = {
  /** Describes an Amazon Web Services account's compliance with the Firewall Manager policy. */
  complianceStatus?: ComplianceStatus;
  /**
   * The number of resources that are noncompliant with the specified policy. For WAF and Shield
   * Advanced policies, a resource is considered noncompliant if it is not associated with the
   * policy. For security group policies, a resource is considered noncompliant if it doesn't comply
   * with the rules of the policy and remediation is disabled or not possible.
   */
  violatorCount?: number;
  /** Indicates that over 100 resources are noncompliant with the Firewall Manager policy. */
  evaluationLimitExceeded?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationResultSchema: Schema<EvaluationResult> = s.object<EvaluationResult>(
  {
    complianceStatus: s.optional(s.lazy(() => complianceStatusSchema)),
    violatorCount: s.optional(s.int()),
    evaluationLimitExceeded: s.optional(s.boolean()),
    _keysMap: {
      complianceStatus: "ComplianceStatus",
      violatorCount: "ViolatorCount",
      evaluationLimitExceeded: "EvaluationLimitExceeded",
    },
  },
  { additionalProperties: s.json() },
);
