import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetFirewallManagementServiceNotificationChannelApi = {
  Awsfms20180101DeleteNotificationChannel: "AWSFMS_20180101.DeleteNotificationChannel",
} as const;
export type XAmzTargetFirewallManagementServiceNotificationChannelApi =
  | (typeof XAmzTargetFirewallManagementServiceNotificationChannelApi)[keyof typeof XAmzTargetFirewallManagementServiceNotificationChannelApi]
  | (string & {});

export const xAmzTargetFirewallManagementServiceNotificationChannelApiSchema: EnumSchema<XAmzTargetFirewallManagementServiceNotificationChannelApi> =
  s.enumOf<XAmzTargetFirewallManagementServiceNotificationChannelApi>(
    XAmzTargetFirewallManagementServiceNotificationChannelApi,
  );
