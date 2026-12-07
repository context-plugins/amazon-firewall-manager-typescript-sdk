import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The service type that is protected by the policy. Currently, this is always SHIELD_ADVANCED. */
export const ServiceType = {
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
export type ServiceType = (typeof ServiceType)[keyof typeof ServiceType] | (string & {});

export const serviceTypeSchema: EnumSchema<ServiceType> = s.enumOf<ServiceType>(ServiceType);
