import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListComplianceStatus = {
  Awsfms20180101ListComplianceStatus: "AWSFMS_20180101.ListComplianceStatus",
} as const;
export type XAmzTargetListComplianceStatus =
  | (typeof XAmzTargetListComplianceStatus)[keyof typeof XAmzTargetListComplianceStatus]
  | (string & {});

export const xAmzTargetListComplianceStatusSchema: EnumSchema<XAmzTargetListComplianceStatus> =
  s.enumOf<XAmzTargetListComplianceStatus>(XAmzTargetListComplianceStatus);
