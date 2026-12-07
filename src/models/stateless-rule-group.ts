import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StatelessRuleGroup = {
  /** The name of the rule group. */
  ruleGroupName?: string;
  /** The resource ID of the rule group. */
  resourceId?: string;
  /**
   * The priority of the rule group. Network Firewall evaluates the stateless rule groups in a
   * firewall policy starting from the lowest priority setting.
   */
  priority?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const statelessRuleGroupSchema: Schema<StatelessRuleGroup> = s.object<StatelessRuleGroup>(
  {
    ruleGroupName: s.optional(s.string()),
    resourceId: s.optional(s.string()),
    priority: s.optional(s.int()),
    _keysMap: {
      ruleGroupName: "RuleGroupName",
      resourceId: "ResourceId",
      priority: "Priority",
    },
  },
  { additionalProperties: s.json() },
);
