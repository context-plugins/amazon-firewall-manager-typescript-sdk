import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { adminAccountSummarySchema, type AdminAccountSummary } from "./admin-account-summary.js";

export type ListAdminAccountsForOrganizationResponse = {
  /**
   * A list of Firewall Manager administrator accounts within the organization that were onboarded
   * as administrators by AssociateAdminAccount or PutAdminAccount.
   */
  adminAccounts?: AdminAccountSummary[];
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

export const listAdminAccountsForOrganizationResponseSchema: Schema<ListAdminAccountsForOrganizationResponse> =
  s.object<ListAdminAccountsForOrganizationResponse>(
    {
      adminAccounts: s.optional(s.array(s.lazy(() => adminAccountSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        adminAccounts: "AdminAccounts",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
