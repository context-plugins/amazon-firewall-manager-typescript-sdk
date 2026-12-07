import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetViolationDetails = {
  Awsfms20180101GetViolationDetails: "AWSFMS_20180101.GetViolationDetails",
} as const;
export type XAmzTargetGetViolationDetails =
  | (typeof XAmzTargetGetViolationDetails)[keyof typeof XAmzTargetGetViolationDetails]
  | (string & {});

export const xAmzTargetGetViolationDetailsSchema: EnumSchema<XAmzTargetGetViolationDetails> =
  s.enumOf<XAmzTargetGetViolationDetails>(XAmzTargetGetViolationDetails);
