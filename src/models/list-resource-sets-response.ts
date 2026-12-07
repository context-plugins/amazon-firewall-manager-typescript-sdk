import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceSetSummarySchema, type ResourceSetSummary } from "./resource-set-summary.js";

export type ListResourceSetsResponse = {
  /** An array of ResourceSetSummary objects. */
  resourceSets?: ResourceSetSummary[];
  /**
   * When you request a list of objects with a MaxResults setting, if the number of objects that are
   * still available for retrieval exceeds the maximum you requested, Firewall Manager returns a
   * NextToken value in the response. To retrieve the next batch of objects, use the token returned
   * from the prior request in your next request.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listResourceSetsResponseSchema: Schema<ListResourceSetsResponse> =
  s.object<ListResourceSetsResponse>(
    {
      resourceSets: s.optional(s.array(s.lazy(() => resourceSetSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        resourceSets: "ResourceSets",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
