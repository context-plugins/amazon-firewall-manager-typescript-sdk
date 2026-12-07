import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetFirewallManagementServiceComplianceApi = {
  Awsfms20180101GetComplianceDetail: "AWSFMS_20180101.GetComplianceDetail",
} as const;
export type XAmzTargetFirewallManagementServiceComplianceApi =
  | (typeof XAmzTargetFirewallManagementServiceComplianceApi)[keyof typeof XAmzTargetFirewallManagementServiceComplianceApi]
  | (string & {});

export const xAmzTargetFirewallManagementServiceComplianceApiSchema: EnumSchema<XAmzTargetFirewallManagementServiceComplianceApi> =
  s.enumOf<XAmzTargetFirewallManagementServiceComplianceApi>(
    XAmzTargetFirewallManagementServiceComplianceApi,
  );
