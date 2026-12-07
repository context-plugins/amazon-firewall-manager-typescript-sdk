import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListResourceSetResources = {
  Awsfms20180101ListResourceSetResources: "AWSFMS_20180101.ListResourceSetResources",
} as const;
export type XAmzTargetListResourceSetResources =
  | (typeof XAmzTargetListResourceSetResources)[keyof typeof XAmzTargetListResourceSetResources]
  | (string & {});

export const xAmzTargetListResourceSetResourcesSchema: EnumSchema<XAmzTargetListResourceSetResources> =
  s.enumOf<XAmzTargetListResourceSetResources>(XAmzTargetListResourceSetResources);
