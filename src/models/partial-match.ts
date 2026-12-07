import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PartialMatch = {
  /** The reference rule from the primary security group of the Firewall Manager policy. */
  reference?: string;
  /** The violation reason. */
  targetViolationReasons?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const partialMatchSchema: Schema<PartialMatch> = s.object<PartialMatch>(
  {
    reference: s.optional(s.string()),
    targetViolationReasons: s.optional(s.array(s.string())),
    _keysMap: {
      reference: "Reference",
      targetViolationReasons: "TargetViolationReasons",
    },
  },
  { additionalProperties: s.json() },
);
