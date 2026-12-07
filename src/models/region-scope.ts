import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RegionScope = {
  /**
   * The Amazon Web Services Regions that the specified Firewall Manager administrator can perform
   * actions in.
   */
  regions?: string[];
  /**
   * Allows the specified Firewall Manager administrator to manage all Amazon Web Services Regions.
   */
  allRegionsEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const regionScopeSchema: Schema<RegionScope> = s.object<RegionScope>(
  {
    regions: s.optional(s.array(s.string())),
    allRegionsEnabled: s.optional(s.boolean()),
    _keysMap: {
      regions: "Regions",
      allRegionsEnabled: "AllRegionsEnabled",
    },
  },
  { additionalProperties: s.json() },
);
