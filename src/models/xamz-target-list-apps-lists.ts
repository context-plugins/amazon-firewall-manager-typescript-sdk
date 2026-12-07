import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListAppsLists = {
  Awsfms20180101ListAppsLists: "AWSFMS_20180101.ListAppsLists",
} as const;
export type XAmzTargetListAppsLists =
  | (typeof XAmzTargetListAppsLists)[keyof typeof XAmzTargetListAppsLists]
  | (string & {});

export const xAmzTargetListAppsListsSchema: EnumSchema<XAmzTargetListAppsLists> =
  s.enumOf<XAmzTargetListAppsLists>(XAmzTargetListAppsLists);
