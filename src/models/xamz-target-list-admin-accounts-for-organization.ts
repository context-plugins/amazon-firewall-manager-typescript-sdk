import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListAdminAccountsForOrganization = {
  Awsfms20180101ListAdminAccountsForOrganization: "AWSFMS_20180101.ListAdminAccountsForOrganization",
} as const;
export type XAmzTargetListAdminAccountsForOrganization =
  | (typeof XAmzTargetListAdminAccountsForOrganization)[keyof typeof XAmzTargetListAdminAccountsForOrganization]
  | (string & {});

export const xAmzTargetListAdminAccountsForOrganizationSchema: EnumSchema<XAmzTargetListAdminAccountsForOrganization> =
  s.enumOf<XAmzTargetListAdminAccountsForOrganization>(XAmzTargetListAdminAccountsForOrganization);
