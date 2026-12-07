import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetFirewallManagementServiceResourcesApi = {
  Awsfms20180101BatchAssociateResource: "AWSFMS_20180101.BatchAssociateResource",
} as const;
export type XAmzTargetFirewallManagementServiceResourcesApi =
  | (typeof XAmzTargetFirewallManagementServiceResourcesApi)[keyof typeof XAmzTargetFirewallManagementServiceResourcesApi]
  | (string & {});

export const xAmzTargetFirewallManagementServiceResourcesApiSchema: EnumSchema<XAmzTargetFirewallManagementServiceResourcesApi> =
  s.enumOf<XAmzTargetFirewallManagementServiceResourcesApi>(XAmzTargetFirewallManagementServiceResourcesApi);
