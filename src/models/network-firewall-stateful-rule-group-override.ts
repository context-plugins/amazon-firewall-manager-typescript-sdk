import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSchema, type Action } from "./action.js";

export type NetworkFirewallStatefulRuleGroupOverride = {
  /**
   * The action that changes the rule group from DROP to ALERT. This only applies to managed rule
   * groups.
   */
  action?: Action;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkFirewallStatefulRuleGroupOverrideSchema: Schema<NetworkFirewallStatefulRuleGroupOverride> =
  s.object<NetworkFirewallStatefulRuleGroupOverride>(
    {
      action: s.optional(s.lazy(() => actionSchema)),
      _keysMap: {
        action: "Action",
      },
    },
    { additionalProperties: s.json() },
  );
