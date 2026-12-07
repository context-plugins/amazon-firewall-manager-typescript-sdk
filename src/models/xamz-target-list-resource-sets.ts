import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListResourceSets = {
  Awsfms20180101ListResourceSets: "AWSFMS_20180101.ListResourceSets",
} as const;
export type XAmzTargetListResourceSets =
  | (typeof XAmzTargetListResourceSets)[keyof typeof XAmzTargetListResourceSets]
  | (string & {});

export const xAmzTargetListResourceSetsSchema: EnumSchema<XAmzTargetListResourceSets> =
  s.enumOf<XAmzTargetListResourceSets>(XAmzTargetListResourceSets);
