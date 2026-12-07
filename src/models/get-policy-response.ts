import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policySchema, type Policy } from "./policy.js";

export type GetPolicyResponse = {
  policy?: Policy;
  /** The Amazon Resource Name (ARN) of the specified policy. */
  policyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPolicyResponseSchema: Schema<GetPolicyResponse> = s.object<GetPolicyResponse>(
  {
    policy: s.optional(s.lazy(() => policySchema)),
    policyArn: s.optional(s.string()),
    _keysMap: {
      policy: "Policy",
      policyArn: "PolicyArn",
    },
  },
  { additionalProperties: s.json() },
);
