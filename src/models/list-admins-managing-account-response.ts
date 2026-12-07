import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListAdminsManagingAccountResponse = {
  /** The list of accounts who manage member accounts within their AdminScope. */
  adminAccounts?: string[];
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

export const listAdminsManagingAccountResponseSchema: Schema<ListAdminsManagingAccountResponse> =
  s.object<ListAdminsManagingAccountResponse>(
    {
      adminAccounts: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      _keysMap: {
        adminAccounts: "AdminAccounts",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
