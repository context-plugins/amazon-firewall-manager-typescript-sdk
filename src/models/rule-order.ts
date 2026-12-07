import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates how to manage the order of stateful rule evaluation for the policy. Stateful rules are
 * provided to the rule engine as Suricata compatible strings, and Suricata evaluates them based on
 * certain settings. For more information, see Evaluation order for stateful rules in the Network
 * Firewall Developer Guide. Default: DEFAULT_ACTION_ORDER
 */
export const RuleOrder = {
  StrictOrder: "STRICT_ORDER",
  DefaultActionOrder: "DEFAULT_ACTION_ORDER",
} as const;
export type RuleOrder = (typeof RuleOrder)[keyof typeof RuleOrder] | (string & {});

export const ruleOrderSchema: EnumSchema<RuleOrder> = s.enumOf<RuleOrder>(RuleOrder);
