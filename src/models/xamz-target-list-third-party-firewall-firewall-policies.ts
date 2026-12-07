import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListThirdPartyFirewallFirewallPolicies = {
  Awsfms20180101ListThirdPartyFirewallFirewallPolicies:
    "AWSFMS_20180101.ListThirdPartyFirewallFirewallPolicies",
} as const;
export type XAmzTargetListThirdPartyFirewallFirewallPolicies =
  | (typeof XAmzTargetListThirdPartyFirewallFirewallPolicies)[keyof typeof XAmzTargetListThirdPartyFirewallFirewallPolicies]
  | (string & {});

export const xAmzTargetListThirdPartyFirewallFirewallPoliciesSchema: EnumSchema<XAmzTargetListThirdPartyFirewallFirewallPolicies> =
  s.enumOf<XAmzTargetListThirdPartyFirewallFirewallPolicies>(
    XAmzTargetListThirdPartyFirewallFirewallPolicies,
  );
