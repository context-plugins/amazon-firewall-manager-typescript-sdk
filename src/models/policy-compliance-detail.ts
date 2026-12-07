import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { complianceViolatorSchema, type ComplianceViolator } from "./compliance-violator.js";

export type PolicyComplianceDetail = {
  /** The Amazon Web Services account that created the Firewall Manager policy. */
  policyOwner?: string;
  /** The ID of the Firewall Manager policy. */
  policyId?: string;
  /** The Amazon Web Services account ID. */
  memberAccount?: string;
  /**
   * An array of resources that aren't protected by the WAF or Shield Advanced policy or that aren't
   * in compliance with the security group policy.
   */
  violators?: ComplianceViolator[];
  /** Indicates if over 100 resources are noncompliant with the Firewall Manager policy. */
  evaluationLimitExceeded?: boolean;
  /** A timestamp that indicates when the returned information should be considered out of date. */
  expiredAt?: Date;
  /**
   * Details about problems with dependent services, such as WAF or Config, and the error message
   * received that indicates the problem with the service.
   */
  issueInfoMap?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policyComplianceDetailSchema: Schema<PolicyComplianceDetail> = s.object<PolicyComplianceDetail>(
  {
    policyOwner: s.optional(s.string()),
    policyId: s.optional(s.string()),
    memberAccount: s.optional(s.string()),
    violators: s.optional(s.array(s.lazy(() => complianceViolatorSchema))),
    evaluationLimitExceeded: s.optional(s.boolean()),
    expiredAt: s.optional(s.dateTime()),
    issueInfoMap: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      policyOwner: "PolicyOwner",
      policyId: "PolicyId",
      memberAccount: "MemberAccount",
      violators: "Violators",
      evaluationLimitExceeded: "EvaluationLimitExceeded",
      expiredAt: "ExpiredAt",
      issueInfoMap: "IssueInfoMap",
    },
  },
  { additionalProperties: s.json() },
);
