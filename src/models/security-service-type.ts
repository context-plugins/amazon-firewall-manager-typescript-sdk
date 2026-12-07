import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The service that the policy is using to protect the resources. This specifies the type of policy
 * that is created, either an WAF policy, a Shield Advanced policy, or a security group policy.
 */
export const SecurityServiceType = {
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
export type SecurityServiceType =
  | (typeof SecurityServiceType)[keyof typeof SecurityServiceType]
  | (string & {});

export const securityServiceTypeSchema: EnumSchema<SecurityServiceType> =
  s.enumOf<SecurityServiceType>(SecurityServiceType);
