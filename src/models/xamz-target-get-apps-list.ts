import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetAppsList = {
  Awsfms20180101GetAppsList: "AWSFMS_20180101.GetAppsList",
} as const;
export type XAmzTargetGetAppsList =
  | (typeof XAmzTargetGetAppsList)[keyof typeof XAmzTargetGetAppsList]
  | (string & {});

export const xAmzTargetGetAppsListSchema: EnumSchema<XAmzTargetGetAppsList> =
  s.enumOf<XAmzTargetGetAppsList>(XAmzTargetGetAppsList);
