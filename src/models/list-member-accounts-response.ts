import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListMemberAccountsResponse = {
  /** An array of account IDs. */
  memberAccounts?: string[];
  /**
   * If you have more member account IDs than the number that you specified for MaxResults in the
   * request, the response includes a NextToken value. To list more IDs, submit another
   * ListMemberAccounts request, and specify the NextToken value from the response in the NextToken
   * value in the next request.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listMemberAccountsResponseSchema: Schema<ListMemberAccountsResponse> =
  s.object<ListMemberAccountsResponse>(
    {
      memberAccounts: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      _keysMap: {
        memberAccounts: "MemberAccounts",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
