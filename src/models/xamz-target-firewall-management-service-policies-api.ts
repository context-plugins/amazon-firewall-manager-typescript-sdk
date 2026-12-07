import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetFirewallManagementServicePoliciesApi = {
  Awsfms20180101DeletePolicy: "AWSFMS_20180101.DeletePolicy",
} as const;
export type XAmzTargetFirewallManagementServicePoliciesApi =
  | (typeof XAmzTargetFirewallManagementServicePoliciesApi)[keyof typeof XAmzTargetFirewallManagementServicePoliciesApi]
  | (string & {});

export const xAmzTargetFirewallManagementServicePoliciesApiSchema: EnumSchema<XAmzTargetFirewallManagementServicePoliciesApi> =
  s.enumOf<XAmzTargetFirewallManagementServicePoliciesApi>(XAmzTargetFirewallManagementServicePoliciesApi);
