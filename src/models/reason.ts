import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The reason the resource's association could not be updated. */
export const Reason = {
  NotValidArn: "NOT_VALID_ARN",
  NotValidPartition: "NOT_VALID_PARTITION",
  NotValidRegion: "NOT_VALID_REGION",
  NotValidService: "NOT_VALID_SERVICE",
  NotValidResourceType: "NOT_VALID_RESOURCE_TYPE",
  NotValidAccountId: "NOT_VALID_ACCOUNT_ID",
} as const;
export type Reason = (typeof Reason)[keyof typeof Reason] | (string & {});

export const reasonSchema: EnumSchema<Reason> = s.enumOf<Reason>(Reason);
