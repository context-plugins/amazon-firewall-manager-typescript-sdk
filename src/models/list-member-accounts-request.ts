import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListMemberAccountsRequest = {
  /**
   * If you specify a value for MaxResults and you have more account IDs than the number that you
   * specify for MaxResults, Firewall Manager returns a NextToken value in the response that allows
   * you to list another group of IDs. For the second and subsequent ListMemberAccountsRequest
   * requests, specify the value of NextToken from the previous response to get information about
   * another batch of member account IDs.
   */
  nextToken?: string;
  /**
   * Specifies the number of member account IDs that you want Firewall Manager to return for this
   * request. If you have more IDs than the number that you specify for MaxResults, the response
   * includes a NextToken value that you can use to get another batch of member account IDs.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listMemberAccountsRequestSchema: Schema<ListMemberAccountsRequest> =
  s.object<ListMemberAccountsRequest>(
    {
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
