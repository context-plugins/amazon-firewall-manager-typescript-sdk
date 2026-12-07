import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DnsDuplicateRuleGroupViolation = {
  /** Information about the VPC ID. */
  violationTarget?: string;
  /** A description of the violation that specifies the rule group and VPC. */
  violationTargetDescription?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dnsDuplicateRuleGroupViolationSchema: Schema<DnsDuplicateRuleGroupViolation> =
  s.object<DnsDuplicateRuleGroupViolation>(
    {
      violationTarget: s.optional(s.string()),
      violationTargetDescription: s.optional(s.string()),
      _keysMap: {
        violationTarget: "ViolationTarget",
        violationTargetDescription: "ViolationTargetDescription",
      },
    },
    { additionalProperties: s.json() },
  );
