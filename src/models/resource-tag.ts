import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceTag = {
  /** The resource tag key. */
  key: string;
  /**
   * The resource tag value. To specify an empty string value, either don't provide this or specify
   * it as "".
   */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceTagSchema: Schema<ResourceTag> = s.object<ResourceTag>(
  {
    key: s.string(),
    value: s.optional(s.string()),
    _keysMap: {
      key: "Key",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
