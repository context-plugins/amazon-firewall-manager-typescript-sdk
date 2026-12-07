import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetPolicyRequest = {
  /** The ID of the Firewall Manager policy that you want the details for. */
  policyId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPolicyRequestSchema: Schema<GetPolicyRequest> = s.object<GetPolicyRequest>(
  {
    policyId: s.string(),
    _keysMap: {
      policyId: "PolicyId",
    },
  },
  { additionalProperties: s.json() },
);
