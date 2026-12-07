import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetAdminScope = {
  Awsfms20180101GetAdminScope: "AWSFMS_20180101.GetAdminScope",
} as const;
export type XAmzTargetGetAdminScope =
  | (typeof XAmzTargetGetAdminScope)[keyof typeof XAmzTargetGetAdminScope]
  | (string & {});

export const xAmzTargetGetAdminScopeSchema: EnumSchema<XAmzTargetGetAdminScope> =
  s.enumOf<XAmzTargetGetAdminScope>(XAmzTargetGetAdminScope);
