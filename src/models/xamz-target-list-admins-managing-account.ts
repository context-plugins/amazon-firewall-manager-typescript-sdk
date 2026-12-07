import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListAdminsManagingAccount = {
  Awsfms20180101ListAdminsManagingAccount: "AWSFMS_20180101.ListAdminsManagingAccount",
} as const;
export type XAmzTargetListAdminsManagingAccount =
  | (typeof XAmzTargetListAdminsManagingAccount)[keyof typeof XAmzTargetListAdminsManagingAccount]
  | (string & {});

export const xAmzTargetListAdminsManagingAccountSchema: EnumSchema<XAmzTargetListAdminsManagingAccount> =
  s.enumOf<XAmzTargetListAdminsManagingAccount>(XAmzTargetListAdminsManagingAccount);
