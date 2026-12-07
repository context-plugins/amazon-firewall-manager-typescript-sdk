import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetFirewallManagementServiceProtocolsListApi = {
  Awsfms20180101DeleteProtocolsList: "AWSFMS_20180101.DeleteProtocolsList",
} as const;
export type XAmzTargetFirewallManagementServiceProtocolsListApi =
  | (typeof XAmzTargetFirewallManagementServiceProtocolsListApi)[keyof typeof XAmzTargetFirewallManagementServiceProtocolsListApi]
  | (string & {});

export const xAmzTargetFirewallManagementServiceProtocolsListApiSchema: EnumSchema<XAmzTargetFirewallManagementServiceProtocolsListApi> =
  s.enumOf<XAmzTargetFirewallManagementServiceProtocolsListApi>(
    XAmzTargetFirewallManagementServiceProtocolsListApi,
  );
