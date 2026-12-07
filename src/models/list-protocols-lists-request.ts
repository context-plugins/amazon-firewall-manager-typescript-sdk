import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListProtocolsListsRequest = {
  /** Specifies whether the lists to retrieve are default lists owned by Firewall Manager. */
  defaultLists?: boolean;
  /**
   * If you specify a value for MaxResults in your list request, and you have more objects than the
   * maximum, Firewall Manager returns this token in the response. For all but the first request,
   * you provide the token returned by the prior request in the request parameters, to retrieve the
   * next batch of objects.
   */
  nextToken?: string;
  /**
   * The maximum number of objects that you want Firewall Manager to return for this request. If
   * more objects are available, in the response, Firewall Manager provides a NextToken value that
   * you can use in a subsequent call to get the next batch of objects. If you don't specify this,
   * Firewall Manager returns all available objects.
   */
  maxResults: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listProtocolsListsRequestSchema: Schema<ListProtocolsListsRequest> =
  s.object<ListProtocolsListsRequest>(
    {
      defaultLists: s.optional(s.boolean()),
      nextToken: s.optional(s.string()),
      maxResults: s.int(),
      _keysMap: {
        defaultLists: "DefaultLists",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
