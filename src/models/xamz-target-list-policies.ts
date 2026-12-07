import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListPolicies = {
  Awsfms20180101ListPolicies: "AWSFMS_20180101.ListPolicies",
} as const;
export type XAmzTargetListPolicies =
  | (typeof XAmzTargetListPolicies)[keyof typeof XAmzTargetListPolicies]
  | (string & {});

export const xAmzTargetListPoliciesSchema: EnumSchema<XAmzTargetListPolicies> =
  s.enumOf<XAmzTargetListPolicies>(XAmzTargetListPolicies);
