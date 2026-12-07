import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleOrderSchema, type RuleOrder } from "./rule-order.js";
import { streamExceptionPolicySchema, type StreamExceptionPolicy } from "./stream-exception-policy.js";

export type StatefulEngineOptions = {
  /**
   * Indicates how to manage the order of stateful rule evaluation for the policy. Stateful rules
   * are provided to the rule engine as Suricata compatible strings, and Suricata evaluates them
   * based on certain settings. For more information, see Evaluation order for stateful rules in the
   * Network Firewall Developer Guide. Default: DEFAULT_ACTION_ORDER
   */
  ruleOrder?: RuleOrder;
  /**
   * Indicates how Network Firewall should handle traffic when a network connection breaks
   * midstream. DROP - Fail closed and drop all subsequent traffic going to the firewall. CONTINUE -
   * Continue to apply rules to subsequent traffic without context from traffic before the break.
   * This impacts the behavior of rules that depend on context. For example, with a stateful rule
   * that drops HTTP traffic, Network Firewall won't match subsequent traffic because the it won't
   * have the context from session initialization, which defines the application layer protocol as
   * HTTP. However, a TCP-layer rule using a flow
   */
  streamExceptionPolicy?: StreamExceptionPolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const statefulEngineOptionsSchema: Schema<StatefulEngineOptions> = s.object<StatefulEngineOptions>(
  {
    ruleOrder: s.optional(s.lazy(() => ruleOrderSchema)),
    streamExceptionPolicy: s.optional(s.lazy(() => streamExceptionPolicySchema)),
    _keysMap: {
      ruleOrder: "RuleOrder",
      streamExceptionPolicy: "StreamExceptionPolicy",
    },
  },
  { additionalProperties: s.json() },
);
