import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListProtocolsLists = {
  Awsfms20180101ListProtocolsLists: "AWSFMS_20180101.ListProtocolsLists",
} as const;
export type XAmzTargetListProtocolsLists =
  | (typeof XAmzTargetListProtocolsLists)[keyof typeof XAmzTargetListProtocolsLists]
  | (string & {});

export const xAmzTargetListProtocolsListsSchema: EnumSchema<XAmzTargetListProtocolsLists> =
  s.enumOf<XAmzTargetListProtocolsLists>(XAmzTargetListProtocolsLists);
