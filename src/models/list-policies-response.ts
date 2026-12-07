import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policySummarySchema, type PolicySummary } from "./policy-summary.js";

export type ListPoliciesResponse = {
  /** An array of PolicySummary objects. */
  policyList?: PolicySummary[];
  /**
   * If you have more PolicySummary objects than the number that you specified for MaxResults in the
   * request, the response includes a NextToken value. To list more PolicySummary objects, submit
   * another ListPolicies request, and specify the NextToken value from the response in the
   * NextToken value in the next request.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPoliciesResponseSchema: Schema<ListPoliciesResponse> = s.object<ListPoliciesResponse>(
  {
    policyList: s.optional(s.array(s.lazy(() => policySummarySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      policyList: "PolicyList",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
