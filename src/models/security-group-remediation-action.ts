import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { remediationActionTypeSchema, type RemediationActionType } from "./remediation-action-type.js";
import {
  securityGroupRuleDescriptionSchema,
  type SecurityGroupRuleDescription,
} from "./security-group-rule-description.js";

export type SecurityGroupRemediationAction = {
  /** The remediation action that will be performed. */
  remediationActionType?: RemediationActionType;
  /** Brief description of the action that will be performed. */
  description?: string;
  remediationResult?: SecurityGroupRuleDescription;
  /** Indicates if the current action is the default action. */
  isDefaultAction?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const securityGroupRemediationActionSchema: Schema<SecurityGroupRemediationAction> =
  s.object<SecurityGroupRemediationAction>(
    {
      remediationActionType: s.optional(s.lazy(() => remediationActionTypeSchema)),
      description: s.optional(s.string()),
      remediationResult: s.optional(s.lazy(() => securityGroupRuleDescriptionSchema)),
      isDefaultAction: s.optional(s.boolean()),
      _keysMap: {
        remediationActionType: "RemediationActionType",
        description: "Description",
        remediationResult: "RemediationResult",
        isDefaultAction: "IsDefaultAction",
      },
    },
    { additionalProperties: s.json() },
  );
