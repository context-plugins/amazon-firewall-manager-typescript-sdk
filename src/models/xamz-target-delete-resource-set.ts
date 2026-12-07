import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteResourceSet = {
  Awsfms20180101DeleteResourceSet: "AWSFMS_20180101.DeleteResourceSet",
} as const;
export type XAmzTargetDeleteResourceSet =
  | (typeof XAmzTargetDeleteResourceSet)[keyof typeof XAmzTargetDeleteResourceSet]
  | (string & {});

export const xAmzTargetDeleteResourceSetSchema: EnumSchema<XAmzTargetDeleteResourceSet> =
  s.enumOf<XAmzTargetDeleteResourceSet>(XAmzTargetDeleteResourceSet);
