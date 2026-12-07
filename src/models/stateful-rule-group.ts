import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  networkFirewallStatefulRuleGroupOverrideSchema,
  type NetworkFirewallStatefulRuleGroupOverride,
} from "./network-firewall-stateful-rule-group-override.js";

export type StatefulRuleGroup = {
  /** The name of the rule group. */
  ruleGroupName?: string;
  /** The resource ID of the rule group. */
  resourceId?: string;
  /**
   * An integer setting that indicates the order in which to run the stateful rule groups in a
   * single Network Firewall firewall policy. This setting only applies to firewall policies that
   * specify the STRICT_ORDER rule order in the stateful engine options settings. Network Firewall
   * evalutes each stateful rule group against a packet starting with the group that has the lowest
   * priority setting. You must ensure that the priority settings are unique within each policy. For
   * information about You can change the priority settings of your rule groups at any time. To make
   * it easier to insert rule groups late
   */
  priority?: number;
  override?: NetworkFirewallStatefulRuleGroupOverride;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const statefulRuleGroupSchema: Schema<StatefulRuleGroup> = s.object<StatefulRuleGroup>(
  {
    ruleGroupName: s.optional(s.string()),
    resourceId: s.optional(s.string()),
    priority: s.optional(s.int()),
    override: s.optional(s.lazy(() => networkFirewallStatefulRuleGroupOverrideSchema)),
    _keysMap: {
      ruleGroupName: "RuleGroupName",
      resourceId: "ResourceId",
      priority: "Priority",
      override: "Override",
    },
  },
  { additionalProperties: s.json() },
);
