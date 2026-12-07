import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutAppsList = {
  Awsfms20180101PutAppsList: "AWSFMS_20180101.PutAppsList",
} as const;
export type XAmzTargetPutAppsList =
  | (typeof XAmzTargetPutAppsList)[keyof typeof XAmzTargetPutAppsList]
  | (string & {});

export const xAmzTargetPutAppsListSchema: EnumSchema<XAmzTargetPutAppsList> =
  s.enumOf<XAmzTargetPutAppsList>(XAmzTargetPutAppsList);
