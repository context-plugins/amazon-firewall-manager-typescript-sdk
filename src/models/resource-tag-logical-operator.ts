import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to combine multiple resource tags with AND, so that a resource must have all
 * tags to be included or excluded, or OR, so that a resource must have at least one tag. Default:
 * AND
 */
export const ResourceTagLogicalOperator = {
  And: "AND",
  Or: "OR",
} as const;
export type ResourceTagLogicalOperator =
  | (typeof ResourceTagLogicalOperator)[keyof typeof ResourceTagLogicalOperator]
  | (string & {});

export const resourceTagLogicalOperatorSchema: EnumSchema<ResourceTagLogicalOperator> =
  s.enumOf<ResourceTagLogicalOperator>(ResourceTagLogicalOperator);
