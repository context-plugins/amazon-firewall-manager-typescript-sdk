import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DnsRuleGroupLimitExceededViolation = {
  /** Information about the VPC ID. */
  violationTarget?: string;
  /** A description of the violation that specifies the rule group and VPC. */
  violationTargetDescription?: string;
  /** The number of rule groups currently associated with the VPC. */
  numberOfRuleGroupsAlreadyAssociated?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dnsRuleGroupLimitExceededViolationSchema: Schema<DnsRuleGroupLimitExceededViolation> =
  s.object<DnsRuleGroupLimitExceededViolation>(
    {
      violationTarget: s.optional(s.string()),
      violationTargetDescription: s.optional(s.string()),
      numberOfRuleGroupsAlreadyAssociated: s.optional(s.int()),
      _keysMap: {
        violationTarget: "ViolationTarget",
        violationTargetDescription: "ViolationTargetDescription",
        numberOfRuleGroupsAlreadyAssociated: "NumberOfRuleGroupsAlreadyAssociated",
      },
    },
    { additionalProperties: s.json() },
  );
