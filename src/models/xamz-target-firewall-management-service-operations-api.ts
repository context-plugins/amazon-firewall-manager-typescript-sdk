import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetFirewallManagementServiceOperationsApi = {
  Awsfms20180101AssociateThirdPartyFirewall: "AWSFMS_20180101.AssociateThirdPartyFirewall",
} as const;
export type XAmzTargetFirewallManagementServiceOperationsApi =
  | (typeof XAmzTargetFirewallManagementServiceOperationsApi)[keyof typeof XAmzTargetFirewallManagementServiceOperationsApi]
  | (string & {});

export const xAmzTargetFirewallManagementServiceOperationsApiSchema: EnumSchema<XAmzTargetFirewallManagementServiceOperationsApi> =
  s.enumOf<XAmzTargetFirewallManagementServiceOperationsApi>(
    XAmzTargetFirewallManagementServiceOperationsApi,
  );
