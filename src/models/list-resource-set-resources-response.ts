import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceSchema, type Resource } from "./resource.js";

export type ListResourceSetResourcesResponse = {
  /** An array of the associated resources' uniform resource identifiers (URI). */
  items: Resource[];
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

export const listResourceSetResourcesResponseSchema: Schema<ListResourceSetResourcesResponse> =
  s.object<ListResourceSetResourcesResponse>(
    {
      items: s.array(s.lazy(() => resourceSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        items: "Items",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
