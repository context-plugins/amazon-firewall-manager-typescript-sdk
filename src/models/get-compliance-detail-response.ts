import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policyComplianceDetailSchema, type PolicyComplianceDetail } from "./policy-compliance-detail.js";

export type GetComplianceDetailResponse = {
  policyComplianceDetail?: PolicyComplianceDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getComplianceDetailResponseSchema: Schema<GetComplianceDetailResponse> =
  s.object<GetComplianceDetailResponse>(
    {
      policyComplianceDetail: s.optional(s.lazy(() => policyComplianceDetailSchema)),
      _keysMap: {
        policyComplianceDetail: "PolicyComplianceDetail",
      },
    },
    { additionalProperties: s.json() },
  );
