import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetProtocolsList = {
  Awsfms20180101GetProtocolsList: "AWSFMS_20180101.GetProtocolsList",
} as const;
export type XAmzTargetGetProtocolsList =
  | (typeof XAmzTargetGetProtocolsList)[keyof typeof XAmzTargetGetProtocolsList]
  | (string & {});

export const xAmzTargetGetProtocolsListSchema: EnumSchema<XAmzTargetGetProtocolsList> =
  s.enumOf<XAmzTargetGetProtocolsList>(XAmzTargetGetProtocolsList);
