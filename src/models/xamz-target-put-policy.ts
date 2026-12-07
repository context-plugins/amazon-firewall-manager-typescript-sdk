import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutPolicy = {
  Awsfms20180101PutPolicy: "AWSFMS_20180101.PutPolicy",
} as const;
export type XAmzTargetPutPolicy =
  | (typeof XAmzTargetPutPolicy)[keyof typeof XAmzTargetPutPolicy]
  | (string & {});

export const xAmzTargetPutPolicySchema: EnumSchema<XAmzTargetPutPolicy> =
  s.enumOf<XAmzTargetPutPolicy>(XAmzTargetPutPolicy);
