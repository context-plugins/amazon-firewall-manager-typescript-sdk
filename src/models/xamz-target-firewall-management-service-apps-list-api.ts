import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetFirewallManagementServiceAppsListApi = {
  Awsfms20180101DeleteAppsList: "AWSFMS_20180101.DeleteAppsList",
} as const;
export type XAmzTargetFirewallManagementServiceAppsListApi =
  | (typeof XAmzTargetFirewallManagementServiceAppsListApi)[keyof typeof XAmzTargetFirewallManagementServiceAppsListApi]
  | (string & {});

export const xAmzTargetFirewallManagementServiceAppsListApiSchema: EnumSchema<XAmzTargetFirewallManagementServiceAppsListApi> =
  s.enumOf<XAmzTargetFirewallManagementServiceAppsListApi>(XAmzTargetFirewallManagementServiceAppsListApi);
