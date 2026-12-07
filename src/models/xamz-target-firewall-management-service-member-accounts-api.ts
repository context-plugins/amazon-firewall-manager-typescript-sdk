import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetFirewallManagementServiceMemberAccountsApi = {
  Awsfms20180101ListMemberAccounts: "AWSFMS_20180101.ListMemberAccounts",
} as const;
export type XAmzTargetFirewallManagementServiceMemberAccountsApi =
  | (typeof XAmzTargetFirewallManagementServiceMemberAccountsApi)[keyof typeof XAmzTargetFirewallManagementServiceMemberAccountsApi]
  | (string & {});

export const xAmzTargetFirewallManagementServiceMemberAccountsApiSchema: EnumSchema<XAmzTargetFirewallManagementServiceMemberAccountsApi> =
  s.enumOf<XAmzTargetFirewallManagementServiceMemberAccountsApi>(
    XAmzTargetFirewallManagementServiceMemberAccountsApi,
  );
