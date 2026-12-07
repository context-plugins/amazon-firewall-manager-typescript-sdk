import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SecurityGroupRuleDescription = {
  /** The IPv4 ranges for the security group rule. */
  ipv4Range?: string;
  /** The IPv6 ranges for the security group rule. */
  ipv6Range?: string;
  /** The ID of the prefix list for the security group rule. */
  prefixListId?: string;
  /** The IP protocol name (tcp, udp, icmp, icmpv6) or number. */
  protocol?: string;
  /**
   * The start of the port range for the TCP and UDP protocols, or an ICMP/ICMPv6 type number. A
   * value of -1 indicates all ICMP/ICMPv6 types.
   */
  fromPort?: number;
  /**
   * The end of the port range for the TCP and UDP protocols, or an ICMP/ICMPv6 code. A value of -1
   * indicates all ICMP/ICMPv6 codes.
   */
  toPort?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const securityGroupRuleDescriptionSchema: Schema<SecurityGroupRuleDescription> =
  s.object<SecurityGroupRuleDescription>(
    {
      ipv4Range: s.optional(s.string()),
      ipv6Range: s.optional(s.string()),
      prefixListId: s.optional(s.string()),
      protocol: s.optional(s.string()),
      fromPort: s.optional(s.int()),
      toPort: s.optional(s.int()),
      _keysMap: {
        ipv4Range: "IPV4Range",
        ipv6Range: "IPV6Range",
        prefixListId: "PrefixListId",
        protocol: "Protocol",
        fromPort: "FromPort",
        toPort: "ToPort",
      },
    },
    { additionalProperties: s.json() },
  );
