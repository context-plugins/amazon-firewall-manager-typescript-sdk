import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PolicyType = {
  Waf: "WAF",
  Wafv2: "WAFV2",
  ShieldAdvanced: "SHIELD_ADVANCED",
  SecurityGroupsCommon: "SECURITY_GROUPS_COMMON",
  SecurityGroupsContentAudit: "SECURITY_GROUPS_CONTENT_AUDIT",
  SecurityGroupsUsageAudit: "SECURITY_GROUPS_USAGE_AUDIT",
  NetworkFirewall: "NETWORK_FIREWALL",
  DnsFirewall: "DNS_FIREWALL",
  ThirdPartyFirewall: "THIRD_PARTY_FIREWALL",
  ImportNetworkFirewall: "IMPORT_NETWORK_FIREWALL",
  NetworkAclCommon: "NETWORK_ACL_COMMON",
} as const;
export type PolicyType = (typeof PolicyType)[keyof typeof PolicyType] | (string & {});

export const policyTypeSchema: EnumSchema<PolicyType> = s.enumOf<PolicyType>(PolicyType);
