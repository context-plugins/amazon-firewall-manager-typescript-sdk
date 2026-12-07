import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statefulEngineOptionsSchema, type StatefulEngineOptions } from "./stateful-engine-options.js";
import { statefulRuleGroupSchema, type StatefulRuleGroup } from "./stateful-rule-group.js";
import { statelessRuleGroupSchema, type StatelessRuleGroup } from "./stateless-rule-group.js";

export type NetworkFirewallPolicyDescription = {
  /** The stateless rule groups that are used in the Network Firewall firewall policy. */
  statelessRuleGroups?: StatelessRuleGroup[];
  /** The actions to take on packets that don't match any of the stateless rule groups. */
  statelessDefaultActions?: string[];
  /** The actions to take on packet fragments that don't match any of the stateless rule groups. */
  statelessFragmentDefaultActions?: string[];
  /**
   * Names of custom actions that are available for use in the stateless default actions settings.
   */
  statelessCustomActions?: string[];
  /** The stateful rule groups that are used in the Network Firewall firewall policy. */
  statefulRuleGroups?: StatefulRuleGroup[];
  /**
   * The default actions to take on a packet that doesn't match any stateful rules. The stateful
   * default action is optional, and is only valid when using the strict rule order. Valid values of
   * the stateful default action: aws:drop_strict aws:drop_established aws:alert_strict
   * aws:alert_established
   */
  statefulDefaultActions?: string[];
  statefulEngineOptions?: StatefulEngineOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkFirewallPolicyDescriptionSchema: Schema<NetworkFirewallPolicyDescription> =
  s.object<NetworkFirewallPolicyDescription>(
    {
      statelessRuleGroups: s.optional(s.array(s.lazy(() => statelessRuleGroupSchema))),
      statelessDefaultActions: s.optional(s.array(s.string())),
      statelessFragmentDefaultActions: s.optional(s.array(s.string())),
      statelessCustomActions: s.optional(s.array(s.string())),
      statefulRuleGroups: s.optional(s.array(s.lazy(() => statefulRuleGroupSchema))),
      statefulDefaultActions: s.optional(s.array(s.string())),
      statefulEngineOptions: s.optional(s.lazy(() => statefulEngineOptionsSchema)),
      _keysMap: {
        statelessRuleGroups: "StatelessRuleGroups",
        statelessDefaultActions: "StatelessDefaultActions",
        statelessFragmentDefaultActions: "StatelessFragmentDefaultActions",
        statelessCustomActions: "StatelessCustomActions",
        statefulRuleGroups: "StatefulRuleGroups",
        statefulDefaultActions: "StatefulDefaultActions",
        statefulEngineOptions: "StatefulEngineOptions",
      },
    },
    { additionalProperties: s.json() },
  );
