import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates how Network Firewall should handle traffic when a network connection breaks midstream.
 * DROP - Fail closed and drop all subsequent traffic going to the firewall. CONTINUE - Continue to
 * apply rules to subsequent traffic without context from traffic before the break. This impacts the
 * behavior of rules that depend on context. For example, with a stateful rule that drops HTTP
 * traffic, Network Firewall won't match subsequent traffic because the it won't have the context
 * from session initialization, which defines the application layer protocol as HTTP. However, a
 * TCP-layer rule using a flow
 */
export const StreamExceptionPolicy = {
  Drop: "DROP",
  Continue: "CONTINUE",
  Reject: "REJECT",
  FmsIgnore: "FMS_IGNORE",
} as const;
export type StreamExceptionPolicy =
  | (typeof StreamExceptionPolicy)[keyof typeof StreamExceptionPolicy]
  | (string & {});

export const streamExceptionPolicySchema: EnumSchema<StreamExceptionPolicy> =
  s.enumOf<StreamExceptionPolicy>(StreamExceptionPolicy);
