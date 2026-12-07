import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policyComplianceStatusSchema, type PolicyComplianceStatus } from "./policy-compliance-status.js";

export type ListComplianceStatusResponse = {
  /** An array of PolicyComplianceStatus objects. */
  policyComplianceStatusList?: PolicyComplianceStatus[];
  /**
   * If you have more PolicyComplianceStatus objects than the number that you specified for
   * MaxResults in the request, the response includes a NextToken value. To list more
   * PolicyComplianceStatus objects, submit another ListComplianceStatus request, and specify the
   * NextToken value from the response in the NextToken value in the next request.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listComplianceStatusResponseSchema: Schema<ListComplianceStatusResponse> =
  s.object<ListComplianceStatusResponse>(
    {
      policyComplianceStatusList: s.optional(s.array(s.lazy(() => policyComplianceStatusSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        policyComplianceStatusList: "PolicyComplianceStatusList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
