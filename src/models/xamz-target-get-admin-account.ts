import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetAdminAccount = {
  Awsfms20180101GetAdminAccount: "AWSFMS_20180101.GetAdminAccount",
} as const;
export type XAmzTargetGetAdminAccount =
  | (typeof XAmzTargetGetAdminAccount)[keyof typeof XAmzTargetGetAdminAccount]
  | (string & {});

export const xAmzTargetGetAdminAccountSchema: EnumSchema<XAmzTargetGetAdminAccount> =
  s.enumOf<XAmzTargetGetAdminAccount>(XAmzTargetGetAdminAccount);
