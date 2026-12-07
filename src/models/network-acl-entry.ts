import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { networkAclIcmpTypeCodeSchema, type NetworkAclIcmpTypeCode } from "./network-acl-icmp-type-code.js";
import { networkAclPortRangeSchema, type NetworkAclPortRange } from "./network-acl-port-range.js";
import { ruleActionSchema, type RuleAction } from "./rule-action.js";

export type NetworkAclEntry = {
  icmpTypeCode?: NetworkAclIcmpTypeCode;
  /** The protocol number. A value of "-1" means all protocols. */
  protocol: string;
  portRange?: NetworkAclPortRange;
  /** The IPv4 network range to allow or deny, in CIDR notation. */
  cidrBlock?: string;
  /** The IPv6 network range to allow or deny, in CIDR notation. */
  ipv6CidrBlock?: string;
  /** Indicates whether to allow or deny the traffic that matches the rule. */
  ruleAction: RuleAction;
  /**
   * Indicates whether the rule is an egress, or outbound, rule (applied to traffic leaving the
   * subnet). If it's not an egress rule, then it's an ingress, or inbound, rule.
   */
  egress: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkAclEntrySchema: Schema<NetworkAclEntry> = s.object<NetworkAclEntry>(
  {
    icmpTypeCode: s.optional(s.lazy(() => networkAclIcmpTypeCodeSchema)),
    protocol: s.string(),
    portRange: s.optional(s.lazy(() => networkAclPortRangeSchema)),
    cidrBlock: s.optional(s.string()),
    ipv6CidrBlock: s.optional(s.string()),
    ruleAction: ruleActionSchema,
    egress: s.boolean(),
    _keysMap: {
      icmpTypeCode: "IcmpTypeCode",
      protocol: "Protocol",
      portRange: "PortRange",
      cidrBlock: "CidrBlock",
      ipv6CidrBlock: "Ipv6CidrBlock",
      ruleAction: "RuleAction",
      egress: "Egress",
    },
  },
  { additionalProperties: s.json() },
);
