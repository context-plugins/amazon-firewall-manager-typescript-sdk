import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetPolicy = {
  Awsfms20180101GetPolicy: "AWSFMS_20180101.GetPolicy",
} as const;
export type XAmzTargetGetPolicy =
  | (typeof XAmzTargetGetPolicy)[keyof typeof XAmzTargetGetPolicy]
  | (string & {});

export const xAmzTargetGetPolicySchema: EnumSchema<XAmzTargetGetPolicy> =
  s.enumOf<XAmzTargetGetPolicy>(XAmzTargetGetPolicy);
