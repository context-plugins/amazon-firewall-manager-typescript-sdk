import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetBatchDisassociateResource = {
  Awsfms20180101BatchDisassociateResource: "AWSFMS_20180101.BatchDisassociateResource",
} as const;
export type XAmzTargetBatchDisassociateResource =
  | (typeof XAmzTargetBatchDisassociateResource)[keyof typeof XAmzTargetBatchDisassociateResource]
  | (string & {});

export const xAmzTargetBatchDisassociateResourceSchema: EnumSchema<XAmzTargetBatchDisassociateResource> =
  s.enumOf<XAmzTargetBatchDisassociateResource>(XAmzTargetBatchDisassociateResource);
