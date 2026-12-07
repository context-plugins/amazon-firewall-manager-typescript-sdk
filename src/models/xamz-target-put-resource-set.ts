import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutResourceSet = {
  Awsfms20180101PutResourceSet: "AWSFMS_20180101.PutResourceSet",
} as const;
export type XAmzTargetPutResourceSet =
  | (typeof XAmzTargetPutResourceSet)[keyof typeof XAmzTargetPutResourceSet]
  | (string & {});

export const xAmzTargetPutResourceSetSchema: EnumSchema<XAmzTargetPutResourceSet> =
  s.enumOf<XAmzTargetPutResourceSet>(XAmzTargetPutResourceSet);
