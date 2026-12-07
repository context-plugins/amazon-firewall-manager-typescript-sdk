import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccountScope = {
  /**
   * The list of accounts within the organization that the specified Firewall Manager administrator
   * either can or cannot apply policies to, based on the value of ExcludeSpecifiedAccounts. If
   * ExcludeSpecifiedAccounts is set to true, then the Firewall Manager administrator can apply
   * policies to all members of the organization except for the accounts in this list. If
   * ExcludeSpecifiedAccounts is set to false, then the Firewall Manager administrator can only
   * apply policies to the accounts in this list.
   */
  accounts?: string[];
  /**
   * A boolean value that indicates if the administrator can apply policies to all accounts within
   * an organization. If true, the administrator can apply policies to all accounts within the
   * organization. You can either enable management of all accounts through this operation, or you
   * can specify a list of accounts to manage in AccountScope$Accounts. You cannot specify both.
   */
  allAccountsEnabled?: boolean;
  /**
   * A boolean value that excludes the accounts in AccountScope$Accounts from the administrator's
   * scope. If true, the Firewall Manager administrator can apply policies to all members of the
   * organization except for the accounts listed in AccountScope$Accounts. You can either specify a
   * list of accounts to exclude by AccountScope$Accounts, or you can enable management of all
   * accounts by AccountScope$AllAccountsEnabled. You cannot specify both.
   */
  excludeSpecifiedAccounts?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountScopeSchema: Schema<AccountScope> = s.object<AccountScope>(
  {
    accounts: s.optional(s.array(s.string())),
    allAccountsEnabled: s.optional(s.boolean()),
    excludeSpecifiedAccounts: s.optional(s.boolean()),
    _keysMap: {
      accounts: "Accounts",
      allAccountsEnabled: "AllAccountsEnabled",
      excludeSpecifiedAccounts: "ExcludeSpecifiedAccounts",
    },
  },
  { additionalProperties: s.json() },
);
