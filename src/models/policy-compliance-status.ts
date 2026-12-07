import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evaluationResultSchema, type EvaluationResult } from "./evaluation-result.js";

export type PolicyComplianceStatus = {
  /** The Amazon Web Services account that created the Firewall Manager policy. */
  policyOwner?: string;
  /** The ID of the Firewall Manager policy. */
  policyId?: string;
  /** The name of the Firewall Manager policy. */
  policyName?: string;
  /** The member account ID. */
  memberAccount?: string;
  /** An array of EvaluationResult objects. */
  evaluationResults?: EvaluationResult[];
  /** Timestamp of the last update to the EvaluationResult objects. */
  lastUpdated?: Date;
  /**
   * Details about problems with dependent services, such as WAF or Config, and the error message
   * received that indicates the problem with the service.
   */
  issueInfoMap?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policyComplianceStatusSchema: Schema<PolicyComplianceStatus> = s.object<PolicyComplianceStatus>(
  {
    policyOwner: s.optional(s.string()),
    policyId: s.optional(s.string()),
    policyName: s.optional(s.string()),
    memberAccount: s.optional(s.string()),
    evaluationResults: s.optional(s.array(s.lazy(() => evaluationResultSchema))),
    lastUpdated: s.optional(s.dateTime()),
    issueInfoMap: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      policyOwner: "PolicyOwner",
      policyId: "PolicyId",
      policyName: "PolicyName",
      memberAccount: "MemberAccount",
      evaluationResults: "EvaluationResults",
      lastUpdated: "LastUpdated",
      issueInfoMap: "IssueInfoMap",
    },
  },
  { additionalProperties: s.json() },
);
