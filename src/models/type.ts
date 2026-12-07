import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The service that the policy is using to protect the resources. This specifies the type of policy
 * that is created, either an WAF policy, a Shield Advanced policy, or a security group policy. For
 * security group policies, Firewall Manager supports one security group for each common policy and
 * for each content audit policy. This is an adjustable limit that you can increase by contacting
 * Amazon Web Services Support.
 */
export const Type = {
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
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);
