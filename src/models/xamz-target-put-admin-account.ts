import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutAdminAccount = {
  Awsfms20180101PutAdminAccount: "AWSFMS_20180101.PutAdminAccount",
} as const;
export type XAmzTargetPutAdminAccount =
  | (typeof XAmzTargetPutAdminAccount)[keyof typeof XAmzTargetPutAdminAccount]
  | (string & {});

export const xAmzTargetPutAdminAccountSchema: EnumSchema<XAmzTargetPutAdminAccount> =
  s.enumOf<XAmzTargetPutAdminAccount>(XAmzTargetPutAdminAccount);
