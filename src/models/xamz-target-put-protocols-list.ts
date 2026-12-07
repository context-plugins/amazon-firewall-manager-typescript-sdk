import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutProtocolsList = {
  Awsfms20180101PutProtocolsList: "AWSFMS_20180101.PutProtocolsList",
} as const;
export type XAmzTargetPutProtocolsList =
  | (typeof XAmzTargetPutProtocolsList)[keyof typeof XAmzTargetPutProtocolsList]
  | (string & {});

export const xAmzTargetPutProtocolsListSchema: EnumSchema<XAmzTargetPutProtocolsList> =
  s.enumOf<XAmzTargetPutProtocolsList>(XAmzTargetPutProtocolsList);
