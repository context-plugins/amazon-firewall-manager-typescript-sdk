import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetComplianceDetailRequest = {
  /**
   * The ID of the policy that you want to get the details for. PolicyId is returned by PutPolicy
   * and by ListPolicies.
   */
  policyId: string;
  /**
   * The Amazon Web Services account that owns the resources that you want to get the details for.
   */
  memberAccount: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getComplianceDetailRequestSchema: Schema<GetComplianceDetailRequest> =
  s.object<GetComplianceDetailRequest>(
    {
      policyId: s.string(),
      memberAccount: s.string(),
      _keysMap: {
        policyId: "PolicyId",
        memberAccount: "MemberAccount",
      },
    },
    { additionalProperties: s.json() },
  );
