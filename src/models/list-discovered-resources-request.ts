import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListDiscoveredResourcesRequest = {
  /**
   * The Amazon Web Services account IDs to discover resources in. Only one account is supported per
   * request. The account must be a member of your organization.
   */
  memberAccountIds: string[];
  /** The type of resources to discover. */
  resourceType: string;
  /**
   * The maximum number of objects that you want Firewall Manager to return for this request. If
   * more objects are available, in the response, Firewall Manager provides a NextToken value that
   * you can use in a subsequent call to get the next batch of objects.
   */
  maxResults?: number;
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

export const listDiscoveredResourcesRequestSchema: Schema<ListDiscoveredResourcesRequest> =
  s.object<ListDiscoveredResourcesRequest>(
    {
      memberAccountIds: s.array(s.string()),
      resourceType: s.string(),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        memberAccountIds: "MemberAccountIds",
        resourceType: "ResourceType",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
