import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetProtectionStatus = {
  Awsfms20180101GetProtectionStatus: "AWSFMS_20180101.GetProtectionStatus",
} as const;
export type XAmzTargetGetProtectionStatus =
  | (typeof XAmzTargetGetProtectionStatus)[keyof typeof XAmzTargetGetProtectionStatus]
  | (string & {});

export const xAmzTargetGetProtectionStatusSchema: EnumSchema<XAmzTargetGetProtectionStatus> =
  s.enumOf<XAmzTargetGetProtectionStatus>(XAmzTargetGetProtectionStatus);
