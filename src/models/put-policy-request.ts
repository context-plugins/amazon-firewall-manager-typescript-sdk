import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policySchema, type Policy } from "./policy.js";
import { tagSchema, type Tag } from "./tag.js";

export type PutPolicyRequest = {
  policy: Policy;
  /** The tags to add to the Amazon Web Services resource. */
  tagList?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putPolicyRequestSchema: Schema<PutPolicyRequest> = s.object<PutPolicyRequest>(
  {
    policy: policySchema,
    tagList: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      policy: "Policy",
      tagList: "TagList",
    },
  },
  { additionalProperties: s.json() },
);
