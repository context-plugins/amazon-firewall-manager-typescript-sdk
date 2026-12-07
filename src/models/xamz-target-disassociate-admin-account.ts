import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDisassociateAdminAccount = {
  Awsfms20180101DisassociateAdminAccount: "AWSFMS_20180101.DisassociateAdminAccount",
} as const;
export type XAmzTargetDisassociateAdminAccount =
  | (typeof XAmzTargetDisassociateAdminAccount)[keyof typeof XAmzTargetDisassociateAdminAccount]
  | (string & {});

export const xAmzTargetDisassociateAdminAccountSchema: EnumSchema<XAmzTargetDisassociateAdminAccount> =
  s.enumOf<XAmzTargetDisassociateAdminAccount>(XAmzTargetDisassociateAdminAccount);
