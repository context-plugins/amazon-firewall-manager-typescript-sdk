import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListDiscoveredResources = {
  Awsfms20180101ListDiscoveredResources: "AWSFMS_20180101.ListDiscoveredResources",
} as const;
export type XAmzTargetListDiscoveredResources =
  | (typeof XAmzTargetListDiscoveredResources)[keyof typeof XAmzTargetListDiscoveredResources]
  | (string & {});

export const xAmzTargetListDiscoveredResourcesSchema: EnumSchema<XAmzTargetListDiscoveredResources> =
  s.enumOf<XAmzTargetListDiscoveredResources>(XAmzTargetListDiscoveredResources);
