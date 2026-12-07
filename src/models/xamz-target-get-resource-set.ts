import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetResourceSet = {
  Awsfms20180101GetResourceSet: "AWSFMS_20180101.GetResourceSet",
} as const;
export type XAmzTargetGetResourceSet =
  | (typeof XAmzTargetGetResourceSet)[keyof typeof XAmzTargetGetResourceSet]
  | (string & {});

export const xAmzTargetGetResourceSetSchema: EnumSchema<XAmzTargetGetResourceSet> =
  s.enumOf<XAmzTargetGetResourceSet>(XAmzTargetGetResourceSet);
